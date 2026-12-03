import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  FacilityListSchema,
  FindFacilitiesIncludeParameterInnerSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const facilitiesHandler = new Hono().get(
  '/facilities',
  describeRoute({
    deprecated: true,
    description:
      'Provides a listing of available datacenters where you can provision Packet devices.',
    operationId: 'findFacilities',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(FacilityListSchema)) },
        },
        description: 'ok',
      },
      '401': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'unauthorized',
      },
    },
    summary: 'Retrieve all facilities',
    tags: ['Facilities'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        include: Type.Optional(Type.Array(FindFacilitiesIncludeParameterInnerSchema)),
        exclude: Type.Optional(
          Type.Array(FindFacilitiesIncludeParameterInnerSchema, { default: ['address'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
