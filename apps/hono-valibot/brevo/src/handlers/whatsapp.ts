import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const whatsappHandler = new Hono()
  .post(
    '/whatsapp/sendMessage',
    sValidator(
      'json',
      v.union([
        v.object({
          contactNumbers: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('WhatsApp Number with country code. Example, 85264318721'),
                v.metadata({ examples: [919876543210] }),
              ),
            ),
            v.description('List of phone numbers of the contacts'),
          ),
          params: v.optional(
            v.pipe(
              v.object({}),
              v.description(
                'Pass the set of attributes to customize the template. For example, {"FNAME":"Joe", "LNAME":"Doe"}.',
              ),
              v.metadata({ examples: [{ FNAME: 'Joe', LNAME: 'Doe' }] }),
            ),
          ),
          senderNumber: v.pipe(
            v.string(),
            v.description('WhatsApp Number with country code. Example, 85264318721'),
            v.metadata({ examples: [919876543210] }),
          ),
          templateId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('ID of the template to send'),
            v.metadata({ examples: [123] }),
          ),
        }),
        v.object({
          contactNumbers: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('WhatsApp Number with country code. Example, 85264318721'),
                v.metadata({ examples: [919876543210] }),
              ),
            ),
            v.description('List of phone numbers of the contacts'),
          ),
          senderNumber: v.pipe(
            v.string(),
            v.description('WhatsApp Number with country code. Example, 85264318721'),
            v.metadata({ examples: [919876543210] }),
          ),
          text: v.pipe(
            v.string(),
            v.description(
              'Text to be sent as message body (will be overridden if templateId is passed in the same request)',
            ),
            v.metadata({ examples: ['Hi! There i am a message'] }),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whatsapp/statistics/events',
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(10000n),
          ),
          '2500',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        days: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        contactNumber: v.optional(v.string()),
        event: v.optional(
          v.picklist(['sent', 'delivered', 'read', 'error', 'unsubscribe', 'reply', 'soft-bounce']),
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
