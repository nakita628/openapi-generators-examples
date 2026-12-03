import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ force_termination: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
