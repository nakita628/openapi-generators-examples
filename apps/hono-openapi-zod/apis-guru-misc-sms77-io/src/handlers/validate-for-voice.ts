import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const validateForVoiceHandler = new Hono().post(
  '/validate_for_voice',
  describeRoute({
    operationId: 'ValidateForVoice',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                code: z.string().exactOptional(),
                error: z.string().exactOptional(),
                success: z.boolean().exactOptional(),
              }),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['validate_for_voice'],
  }),
  validator('query', z.object({ number: z.string(), callback: z.url().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
