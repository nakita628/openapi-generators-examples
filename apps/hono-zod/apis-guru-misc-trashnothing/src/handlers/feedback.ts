import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const feedbackHandler = new Hono().post(
  '/feedback',
  sValidator(
    'form',
    z.object({
      message: z.string().meta({ description: 'The message.' }),
      meta: z
        .string()
        .meta({
          description:
            'Extra information set by the client that may be useful to contextualize the feedback (eg. operating system details, browser details, app details, device details).\n',
        })
        .exactOptional(),
      subject: z.string().meta({ description: 'The subject.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
