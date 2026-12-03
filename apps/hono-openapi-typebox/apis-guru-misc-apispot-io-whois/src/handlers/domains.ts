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

export const domainsHandler = new Hono()
  .get(
    '/domains/:domain/check',
    describeRoute({
      description: 'Check domain availability',
      operationId: 'checkDomain',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ isAvailable: Type.Optional(Type.Boolean()) })),
              ),
            },
          },
          description: 'OK',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:domain/rank',
    describeRoute({
      description: 'Check domain rank (authority).',
      operationId: 'domainRank',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ rank: Type.Optional(Type.Number()) })),
              ),
            },
          },
          description: 'OK',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:domain/whois',
    describeRoute({
      description: 'WHOIS query for a domain',
      operationId: 'whois',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('raw'), Type.Literal('formatted'), Type.Literal('json')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
