import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  RemoteFileUrlSchema,
  LocalFilePathSchema,
  CardIdSchema,
  CardDescriptionSchema,
  CardBaseSchema,
  CardEditableSchema,
  CardUpdatableSchema,
  CardOrderEditableSchema,
} from '../components'

export const cardsHandler = new Hono()
  .get(
    '/cards',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards',
    sValidator('json', CardEditableSchema),
    sValidator(
      'form',
      z.intersection(
        CardBaseSchema,
        z.object({
          front: z
            .union([RemoteFileUrlSchema, LocalFilePathSchema])
            .meta({ description: 'A PDF template for the front of the card' }),
          back: z
            .union([RemoteFileUrlSchema, LocalFilePathSchema])
            .default(
              'https://s3.us-west-2.amazonaws.com/public.lob.com/assets/card_blank_horizontal.pdf',
            )
            .meta({ description: 'A PDF template for the back of the card' })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/cards/:card_id', sValidator('param', z.object({ card_id: CardIdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/cards/:card_id',
    sValidator('param', z.object({ card_id: CardIdSchema })),
    sValidator('json', CardUpdatableSchema),
    sValidator(
      'form',
      z.object({
        description: CardDescriptionSchema.exactOptional(),
        auto_reorder: z
          .stringbool()
          .meta({ description: 'Allows for auto reordering' })
          .exactOptional(),
        reorder_quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(10000).max(10000000),
          )
          .meta({
            description:
              'The quantity of items to be reordered (only required when auto_reorder is true).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/cards/:card_id', sValidator('param', z.object({ card_id: CardIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/cards/:card_id/orders',
    sValidator('param', z.object({ card_id: CardIdSchema })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:card_id/orders',
    sValidator('param', z.object({ card_id: CardIdSchema })),
    sValidator('json', CardOrderEditableSchema),
    sValidator(
      'form',
      z.object({
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(10000).max(10000000),
          )
          .meta({ description: 'The quantity of cards in the order (minimum 10,000).' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
