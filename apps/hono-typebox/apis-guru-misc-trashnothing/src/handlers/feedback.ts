import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const feedbackHandler = new Hono().post(
  '/feedback',
  tbValidator(
    'form',
    Type.Object({
      message: Type.String({ description: 'The message.' }),
      meta: Type.Optional(
        Type.String({
          description:
            'Extra information set by the client that may be useful to contextualize the feedback (eg. operating system details, browser details, app details, device details).\n',
        }),
      ),
      subject: Type.String({ description: 'The subject.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
