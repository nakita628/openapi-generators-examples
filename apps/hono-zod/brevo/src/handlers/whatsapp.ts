import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const whatsappHandler = new Hono()
  .post(
    '/whatsapp/sendMessage',
    sValidator(
      'json',
      z.xor([
        z.object({
          contactNumbers: z
            .array(
              z
                .string()
                .meta({
                  description: 'WhatsApp Number with country code. Example, 85264318721',
                  examples: [919876543210],
                }),
            )
            .meta({ description: 'List of phone numbers of the contacts' }),
          params: z
            .object({})
            .meta({
              description:
                'Pass the set of attributes to customize the template. For example, {"FNAME":"Joe", "LNAME":"Doe"}.',
              examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
            })
            .exactOptional(),
          senderNumber: z
            .string()
            .meta({
              description: 'WhatsApp Number with country code. Example, 85264318721',
              examples: [919876543210],
            }),
          templateId: z.int().meta({ description: 'ID of the template to send', examples: [123] }),
        }),
        z.object({
          contactNumbers: z
            .array(
              z
                .string()
                .meta({
                  description: 'WhatsApp Number with country code. Example, 85264318721',
                  examples: [919876543210],
                }),
            )
            .meta({ description: 'List of phone numbers of the contacts' }),
          senderNumber: z
            .string()
            .meta({
              description: 'WhatsApp Number with country code. Example, 85264318721',
              examples: [919876543210],
            }),
          text: z
            .string()
            .meta({
              description:
                'Text to be sent as message body (will be overridden if templateId is passed in the same request)',
              examples: ['Hi! There i am a message'],
            }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whatsapp/statistics/events',
    sValidator(
      'query',
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(10000n)).default(2500n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        days: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        contactNumber: z.string().exactOptional(),
        event: z
          .enum(['sent', 'delivered', 'read', 'error', 'unsubscribe', 'reply', 'soft-bounce'])
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
