import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { MessageSchema } from '../components'

export const inputsHandler = new Hono().post(
  '/inputs/messages',
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      messages: v.pipe(
        v.pipe(v.array(MessageSchema), v.minLength(1)),
        v.description(
          'The list of messages to send. Each message has the following format: <code>\'{ "messageId": "string", "inputName": "string", "payload": "string"}\'</code> ',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
