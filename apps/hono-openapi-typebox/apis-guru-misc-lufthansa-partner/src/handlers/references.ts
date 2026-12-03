import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const referencesHandler = new Hono().get(
  '/references/seatdetails/:aircraftCode/:cabinCode',
  describeRoute({
    description:
      'A description of all available seat details by aircraft type. You can retrieve the full set or details for a particular aircraft type.',
    operationId: 'Seat Details',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: '',
      },
    },
    security: [{ auth: [] }],
    summary: 'Seat Details',
    tags: ['Reference Data'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        aircraftCode: Type.String(),
        cabinCode: Type.Optional(Type.String({ default: 'C' })),
      }),
    ),
  ),
  validator('query', toStandardSchemaV1(Type.Object({ lang: Type.Optional(Type.String()) }))),
  validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
