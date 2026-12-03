import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const menusHandler = new Hono()
  .get('/menus', (c) => { throw new Error('Not implemented') })
  .post(
    '/menus/:menuId/documents',
    sValidator(
      'param',
      v.object({ menuId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Document'] })),
          }),
        ),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    ),
    sValidator(
      'form',
      v.object({
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        File: v.file(),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
