import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const remindersHandler = new Hono()
  .get('/reminders', (c) => { throw new Error('Not implemented') })
  .post(
    '/reminders',
    sValidator(
      'form',
      z.object({
        message_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'The ID of the previously sent message to reference in the reminder message.\n',
            examples: [1],
          })
          .exactOptional(),
        scheduled_delivery_timestamp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'The UNIX timestamp for when the reminder will be sent,\nin UTC seconds.\n',
            examples: [5681662420],
          })
          .exactOptional(),
        note: z
          .string()
          .meta({
            description:
              'A note associated with the reminder shown in the Notification Bot message.\n\n**Changes**: New in Zulip 11.0 (feature level 415).\n',
            examples: ['This is a reminder note.'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reminders/:reminder_id',
    sValidator(
      'param',
      z.object({
        reminder_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
