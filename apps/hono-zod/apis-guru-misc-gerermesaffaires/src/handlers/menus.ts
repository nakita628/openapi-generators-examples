import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const menusHandler = new Hono()
  .get('/menus', (c) => { throw new Error('Not implemented') })
  .post(
    '/menus/:menuId/documents',
    sValidator('param', z.object({ menuId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    sValidator(
      'json',
      z.object({
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        File: z.object({
          Content64Encoded: z
            .string()
            .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Mon Document'] })
            .exactOptional(),
        }),
        Title: z.string().meta({ examples: ['Facture décembre'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        File: z.file(),
        Title: z.string().meta({ examples: ['Facture décembre'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
