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

export const featureTypeHandler = new Hono().get(
  '/feature-type',
  describeRoute({
    description: 'Return a collection of Feature Types.',
    operationId: 'listFeatureTypes',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value:
                  '{\n\t"hasNext": false,\n\t"total": 3,\n\t"item": [{\n\t\t\t"id": "15426f44-eabc-52f0-b208-8e19cbb1ab58",\n\t\t\t"name": "Monthly Now TV Entertainment",\n\t\t\t"namespace": "monthly-now-tv-entertainment"\n\t\t},\n\t\t{\n\t\t\t"id": "1def4c60-ce2b-59cd-a6b1-885168370456",\n\t\t\t"name": "Monthly Amazon Prime",\n\t\t\t"namespace": "monthly-amazon-prime"\n\t\t},\n\t\t{\n\t\t\t"id": "8a6ee958-efdb-5111-ac5c-f42afc5b5ec6",\n\t\t\t"name": "Monthly All4",\n\t\t\t"namespace": "monthly-all4"\n\t\t}\n\t]\n}',
              },
            },
            schema: resolver(toStandardSchemaV1(Type.Object({}))),
          },
        },
        description: '',
      },
    },
    security: [{ apikey: [] }],
    summary: 'Feature Type Collection',
    tags: ['Feature'],
  }),
  (c) => { throw new Error('Not implemented') },
)
