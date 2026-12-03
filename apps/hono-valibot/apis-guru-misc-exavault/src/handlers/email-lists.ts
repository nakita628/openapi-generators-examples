import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const emailListsHandler = new Hono()
  .get(
    '/email-lists',
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email-lists',
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    sValidator(
      'json',
      v.object({
        emails: v.pipe(
          v.array(v.string()),
          v.description('Array of email addresses to include in the email list. '),
          v.metadata({ examples: [['johns@example.com', 'jdoe@example.com']] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the email list. '),
          v.metadata({ examples: ['My friends list'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email-lists/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/email-lists/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/email-lists/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          emails: v.pipe(
            v.array(v.string()),
            v.description('Email addresses that replace existing list.'),
            v.metadata({ examples: [['yuk@example.com', 'jdoe@example.com']] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Name of the email list.'),
            v.metadata({ examples: ['My friends list'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
