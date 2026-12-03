import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const validateForVoiceHandler = new Hono().post(
  '/validate_for_voice',
  describeRoute({
    operationId: 'ValidateForVoice',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(v.object({ code: v.string(), error: v.string(), success: v.boolean() })),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['validate_for_voice'],
  }),
  validator(
    'query',
    v.object({ number: v.string(), callback: v.optional(v.pipe(v.string(), v.url())) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
