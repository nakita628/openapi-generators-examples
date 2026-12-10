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
      tags: ['ServiceCredentialType'],
      summary: 'List ServiceCredentialTypes',
      operationId: 'listServiceCredentialTypes',
      description: 'Returns an array of ServiceCredentialType objects',
      responses: {
        '200': {
          description: 'ServiceCredentialTypes collection',
          content: {
            'application/json': { schema: resolver(ServiceCredentialTypesCollectionSchema) },
          },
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
    '/service_credential_types/:id',
    describeRoute({
      tags: ['ServiceCredentialType'],
      summary: 'Show an existing ServiceCredentialType',
      operationId: 'showServiceCredentialType',
      description: 'Returns a ServiceCredentialType object',
      responses: {
        '200': {
          description: 'ServiceCredentialType info',
          content: { 'application/json': { schema: resolver(ServiceCredentialTypeSchema) } },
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
