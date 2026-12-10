import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorNotFoundSchema,
  ServiceCredentialSchema,
  ServiceCredentialsCollectionSchema,
} from '../components'

export const serviceCredentialsHandler = new Hono()
  .get(
    '/service_credentials',
    describeRoute({
      tags: ['ServiceCredential'],
      summary: 'List ServiceCredentials',
      operationId: 'listServiceCredentials',
      description: 'Returns an array of ServiceCredential objects',
      responses: {
        '200': {
          description: 'ServiceCredentials collection',
          content: { 'application/json': { schema: resolver(ServiceCredentialsCollectionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type({}),
        'sort_by?': type({}),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_credentials/:id',
    describeRoute({
      tags: ['ServiceCredential'],
      summary: 'Show an existing ServiceCredential',
      operationId: 'showServiceCredential',
      description: 'Returns a ServiceCredential object',
      responses: {
        '200': {
          description: 'ServiceCredential info',
          content: { 'application/json': { schema: resolver(ServiceCredentialSchema) } },
        },
        '404': {
          description: 'Not found',
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
        },
      },
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
