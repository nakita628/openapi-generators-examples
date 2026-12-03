import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const validateForVoiceHandler = new Hono().post(
  '/validate_for_voice',
  describeRoute({
    operationId: 'ValidateForVoice',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({ 'code?': 'string', 'error?': 'string', 'success?': 'boolean' }),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['validate_for_voice'],
  }),
  validator('query', type({ number: 'string', 'callback?': 'string.url' })),
  (c) => { throw new Error('Not implemented') },
)
