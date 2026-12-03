import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  PlanListSchema,
  FindOrganizationDevicesCategoriesParameterInnerSchema,
  FindPlansTypeParameterSchema,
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

export const plansHandler = new Hono().get(
  '/plans',
  describeRoute({
    description: 'Provides a listing of available plans to provision your device on.',
    operationId: 'findPlans',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlanListSchema)) } },
        description: 'ok',
      },
      '401': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'unauthorized',
      },
    },
    summary: 'Retrieve all plans',
    tags: ['Plans'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        categories: Type.Optional(
          Type.Array(FindOrganizationDevicesCategoriesParameterInnerSchema),
        ),
        type: Type.Optional(FindPlansTypeParameterSchema),
        slug: Type.Optional(Type.String({ examples: ['c3.small.x86'] })),
        include: Type.Optional(Type.Array(Type.String())),
        exclude: Type.Optional(Type.Array(Type.String())),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
