import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const emailListsHandler = new Hono()
  .get(
    '/email-lists',
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email-lists',
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    sValidator(
      'json',
      z.object({
        emails: z
          .array(z.string())
          .meta({
            description: 'Array of email addresses to include in the email list. ',
            examples: [['johns@example.com', 'jdoe@example.com']],
          }),
        name: z
          .string()
          .meta({ description: 'Name of the email list. ', examples: ['My friends list'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email-lists/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/email-lists/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/email-lists/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    sValidator(
      'json',
      z.object({
        emails: z
          .array(z.string())
          .meta({
            description: 'Email addresses that replace existing list.',
            examples: [['yuk@example.com', 'jdoe@example.com']],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the email list.', examples: ['My friends list'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
