import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ isAvailable: Schema.optionalKey(Schema.Boolean) }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ rank: Schema.optionalKey(Schema.Number) }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:domain/whois',
    describeRoute({
      description: 'WHOIS query for a domain',
      operationId: 'whois',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['raw', 'formatted', 'json'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
