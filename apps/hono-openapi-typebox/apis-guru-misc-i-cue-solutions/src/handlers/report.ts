import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PortfolioModelSchema } from '../components'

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

export const reportHandler = new Hono()
  .get(
    '/report/performance/sku-rationalization/:planningLevelId',
    describeRoute({
      description: 'SKU rationalization report',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PortfolioModelSchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(PortfolioModelSchema))) },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(PortfolioModelSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'SKU rationalization report',
      tags: ['Reporting and Monitoring'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          planningLevelId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/performance/:planningLevelId',
    describeRoute({
      description: 'Month over month performance per planning level',
      responses: { '200': { description: 'Success' } },
      summary: 'Month over month performance per planning level',
      tags: ['Reporting and Monitoring'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ planningLevelId: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/planning-level/organization',
    describeRoute({
      description: 'Get list of plannign levels by organization',
      responses: { '200': { description: 'Success' } },
      summary: 'Get list of plannign levels by organization',
      tags: ['Reporting and Monitoring'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/planning-level/user',
    describeRoute({
      description: 'Get list of plannign levels by user',
      responses: { '200': { description: 'Success' } },
      summary: 'Get list of plannign levels by user',
      tags: ['Reporting and Monitoring'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/user',
    describeRoute({
      description: 'Get usage statistics per user',
      responses: { '200': { description: 'Success' } },
      summary: 'Get usage statistics per user',
      tags: ['Reporting and Monitoring'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
