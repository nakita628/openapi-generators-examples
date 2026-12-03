import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, SpotMarketRequestSchema } from '../components'

export const spotMarketRequestsHandler = new Hono()
  .get(
    '/spot-market-requests/:id',
    describeRoute({
      description: 'Returns a single spot market request',
      operationId: 'findSpotMarketRequestById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpotMarketRequestSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve a spot market request',
      tags: ['SpotMarket'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spot-market-requests/:id',
    describeRoute({
      description: 'Deletes the spot market request.',
      operationId: 'deleteSpotMarketRequest',
      responses: {
        '204': { description: 'no content' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Delete the spot market request',
      tags: ['SpotMarket'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'force_termination?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
