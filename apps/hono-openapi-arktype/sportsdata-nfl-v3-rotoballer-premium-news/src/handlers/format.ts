import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { NewsSchema } from '../components'

export const formatHandler = new Hono()
  .get(
    '/:format/RotoBallerPremiumNews',
    describeRoute({
      operationId: 'PremiumNews',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NewsSchema).array()) } },
          description: '',
        },
      },
      summary: 'Premium News',
    }),
    validator('param', type({ format: "'xml' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RotoBallerPremiumNewsByDate/:date',
    describeRoute({
      operationId: 'PremiumNewsByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NewsSchema).array()) } },
          description: '',
        },
      },
      summary: 'Premium News by Date',
    }),
    validator('param', type({ format: "'xml' | 'json'", date: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RotoBallerPremiumNewsByPlayerID/:playerid',
    describeRoute({
      operationId: 'PremiumNewsByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NewsSchema).array()) } },
          description: '',
        },
      },
      summary: 'Premium News by Player',
    }),
    validator('param', type({ format: "'xml' | 'json'", playerid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RotoBallerPremiumNewsByTeam/:team',
    describeRoute({
      operationId: 'PremiumNewsByTeam',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NewsSchema).array()) } },
          description: '',
        },
      },
      summary: 'Premium News by Team',
    }),
    validator('param', type({ format: "'xml' | 'json'", team: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
