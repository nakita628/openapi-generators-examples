import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PlayByPlaySchema } from '../components'

export const formatHandler = new Hono()
  .get(
    '/:format/PlayByPlay/:gameid',
    describeRoute({
      operationId: 'PlayByPlay',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlayByPlaySchema) } },
          description: '',
        },
      },
      summary: 'Play By Play',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", gameid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayByPlayDelta/:date/:minutes',
    describeRoute({
      operationId: 'PlayByPlayDelta',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PlayByPlaySchema).array()) } },
          description: '',
        },
      },
      summary: 'Play By Play Delta',
    }),
    validator('param', type({ format: "'XML' | 'JSON'", date: 'string', minutes: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
