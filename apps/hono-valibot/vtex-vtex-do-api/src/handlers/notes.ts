import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const notesHandler = new Hono()
  .get(
    '/notes',
    sValidator(
      'query',
      v.object({
        'target.id': v.pipe(
          v.string(),
          v.description('ID of the order.'),
          v.metadata({ examples: ['1172452900788-01'] }),
        ),
        perPage: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of notes per page. Maximum: 30.'),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of the page to be retrieved.'),
            v.metadata({ examples: [3] }),
          ),
        ),
        reason: v.optional(v.pipe(v.string(), v.metadata({ examples: ['data-validation'] }))),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notes',
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator(
      'json',
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Note description. Maximum number of characters: 2000.'),
          v.metadata({ examples: ['Order ID in the marketplace is 786-09.'] }),
        ),
        domain: v.pipe(
          v.string(),
          v.description('Note domain.'),
          v.metadata({ examples: ['oms'] }),
        ),
        target: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('Target ID.'),
                v.metadata({ examples: ['v964735bdev-01'] }),
              ),
              type: v.pipe(
                v.string(),
                v.description('Target type.'),
                v.metadata({ examples: ['order'] }),
              ),
              url: v.pipe(
                v.string(),
                v.description('Target URL.'),
                v.metadata({
                  examples: [
                    'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
                  ],
                }),
              ),
            }),
          ),
          v.description('Target.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notes/:noteId',
    sValidator(
      'param',
      v.object({
        noteId: v.pipe(
          v.string(),
          v.description("Note's ID."),
          v.metadata({ examples: ['654321cba'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
