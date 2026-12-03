import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { NewsSchema } from '../components'

export const formatHandler = new Hono()
  .get(
    '/:format/RotoBallerPremiumNews',
    describeRoute({
      operationId: 'PremiumNews',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NewsSchema)) } },
          description: '',
        },
      },
      summary: 'Premium News',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RotoBallerPremiumNewsByDate/:date',
    describeRoute({
      operationId: 'PremiumNewsByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NewsSchema)) } },
          description: '',
        },
      },
      summary: 'Premium News by Date',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RotoBallerPremiumNewsByPlayerID/:playerid',
    describeRoute({
      operationId: 'PremiumNewsByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NewsSchema)) } },
          description: '',
        },
      },
      summary: 'Premium News by Player',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), playerid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RotoBallerPremiumNewsByTeam/:team',
    describeRoute({
      operationId: 'PremiumNewsByTeam',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NewsSchema)) } },
          description: '',
        },
      },
      summary: 'Premium News by Team',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), team: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
