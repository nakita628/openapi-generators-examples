import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorNotFoundSchema,
  ServiceCredentialTypeSchema,
  ServiceCredentialTypesCollectionSchema,
} from '../components'

export const serviceCredentialTypesHandler = new Hono()
  .get(
    '/service_credential_types',
    describeRoute({
      description: 'Returns an array of ServiceCredentialType objects',
      operationId: 'listServiceCredentialTypes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ServiceCredentialTypesCollectionSchema) },
          },
          description: 'ServiceCredentialTypes collection',
        },
      },
      summary: 'List ServiceCredentialTypes',
      tags: ['ServiceCredentialType'],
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
    '/service_credential_types/:id',
    describeRoute({
      description: 'Returns a ServiceCredentialType object',
      operationId: 'showServiceCredentialType',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceCredentialTypeSchema) } },
          description: 'ServiceCredentialType info',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'Show an existing ServiceCredentialType',
      tags: ['ServiceCredentialType'],
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
