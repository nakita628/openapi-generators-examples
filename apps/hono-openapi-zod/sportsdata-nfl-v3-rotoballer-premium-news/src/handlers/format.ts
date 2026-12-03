import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { NewsSchema } from '../components'

export const formatHandler = new Hono()
  .get(
    '/:format/RotoBallerPremiumNews',
    describeRoute({
      operationId: 'PremiumNews',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NewsSchema)) } },
          description: '',
        },
      },
      summary: 'Premium News',
    }),
    validator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RotoBallerPremiumNewsByDate/:date',
    describeRoute({
      operationId: 'PremiumNewsByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NewsSchema)) } },
          description: '',
        },
      },
      summary: 'Premium News by Date',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RotoBallerPremiumNewsByPlayerID/:playerid',
    describeRoute({
      operationId: 'PremiumNewsByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NewsSchema)) } },
          description: '',
        },
      },
      summary: 'Premium News by Player',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RotoBallerPremiumNewsByTeam/:team',
    describeRoute({
      operationId: 'PremiumNewsByTeam',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NewsSchema)) } },
          description: '',
        },
      },
      summary: 'Premium News by Team',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), team: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
