import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const notesHandler = new Hono()
  .get(
    '/notes',
    sValidator(
      'query',
      z.object({
        'target.id': z
          .string()
          .meta({ description: 'ID of the order.', examples: ['1172452900788-01'] }),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of notes per page. Maximum: 30.', examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of the page to be retrieved.', examples: [3] })
          .exactOptional(),
        reason: z
          .string()
          .meta({ examples: ['data-validation'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notes',
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .meta({
            description: 'Note description. Maximum number of characters: 2000.',
            examples: ['Order ID in the marketplace is 786-09.'],
          }),
        domain: z.string().meta({ description: 'Note domain.', examples: ['oms'] }),
        target: z
          .object({
            id: z
              .string()
              .meta({ description: 'Target ID.', examples: ['v964735bdev-01'] })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'Target type.', examples: ['order'] })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description: 'Target URL.',
                examples: [
                  'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
                ],
              })
              .exactOptional(),
          })
          .meta({ description: 'Target.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notes/:noteId',
    sValidator(
      'param',
      z.object({ noteId: z.string().meta({ description: "Note's ID.", examples: ['654321cba'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        reason: z
          .string()
          .meta({ examples: ['data-validation'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
