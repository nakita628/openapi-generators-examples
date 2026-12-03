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
  .put(
    '/domains/:domain/records',
    describeRoute({
      description: '',
      operationId: 'replaceDomainsByDomainRecords',
      security: [],
      tags: [],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ recordIds: Type.Array(Type.String()) })),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
        '415': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          domain: Type.String({ description: 'The domain name', examples: ['example.com'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/records/:recordId',
    describeRoute({
      description: '',
      operationId: 'getDomainsRecordsByRecordId',
      security: [],
      tags: [],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    comment: Type.Optional(Type.String()),
                    createdAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                    creator: Type.String(),
                    domain: Type.String(),
                    id: Type.String(),
                    name: Type.String(),
                    recordType: Type.Union([
                      Type.Literal('A'),
                      Type.Literal('AAAA'),
                      Type.Literal('ALIAS'),
                      Type.Literal('CAA'),
                      Type.Literal('CNAME'),
                      Type.Literal('HTTPS'),
                      Type.Literal('MX'),
                      Type.Literal('NS'),
                      Type.Literal('SRV'),
                      Type.Literal('TXT'),
                    ]),
                    ttl: Type.Optional(Type.Number()),
                    type: Type.Union([
                      Type.Literal('A'),
                      Type.Literal('AAAA'),
                      Type.Literal('ALIAS'),
                      Type.Literal('CAA'),
                      Type.Literal('CNAME'),
                      Type.Literal('HTTPS'),
                      Type.Literal('MX'),
                      Type.Literal('NS'),
                      Type.Literal('SRV'),
                      Type.Literal('TXT'),
                    ]),
                    value: Type.String(),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ recordId: Type.String({ description: 'The unique ID of the DNS record' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
