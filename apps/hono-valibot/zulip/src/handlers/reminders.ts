import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const remindersHandler = new Hono()
  .get('/reminders', (c) => { throw new Error('Not implemented') })
  .post(
    '/reminders',
    sValidator(
      'form',
      v.partial(
        v.object({
          message_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'The ID of the previously sent message to reference in the reminder message.\n',
            ),
            v.metadata({ examples: [1] }),
          ),
          scheduled_delivery_timestamp: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'The UNIX timestamp for when the reminder will be sent,\nin UTC seconds.\n',
            ),
            v.metadata({ examples: [5681662420] }),
          ),
          note: v.pipe(
            v.string(),
            v.description(
              'A note associated with the reminder shown in the Notification Bot message.\n\n**Changes**: New in Zulip 11.0 (feature level 415).\n',
            ),
            v.metadata({ examples: ['This is a reminder note.'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reminders/:reminder_id',
    sValidator(
      'param',
      v.object({
        reminder_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
