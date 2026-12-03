import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), gameid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayByPlayDelta/:date/:minutes',
    describeRoute({
      operationId: 'PlayByPlayDelta',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PlayByPlaySchema)) } },
          description: '',
        },
      },
      summary: 'Play By Play Delta',
    }),
    validator(
      'param',
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        date: v.string(),
        minutes: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
