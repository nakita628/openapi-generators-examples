import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const feedbackHandler = new Hono().post(
  '/feedback',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        message: Schema.String.annotate({ description: 'The message.' }),
        meta: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Extra information set by the client that may be useful to contextualize the feedback (eg. operating system details, browser details, app details, device details).\n',
          }),
        ),
        subject: Schema.String.annotate({ description: 'The subject.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
