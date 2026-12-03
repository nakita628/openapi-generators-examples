import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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
  MailpieceErrorResponse,
  CardDeletedResponse,
  CardOrderErrorResponse,
} from '../components'

export const cardsHandler = new Hono()
  .get(
    '/cards',
    describeRoute({
      operationId: 'cards_list',
      summary: 'List',
      description:
        'Returns a list of your cards. The cards are returned sorted by creation date, with the most recently created addresses appearing first.',
      tags: ['Cards'],
      responses: {
        '200': {
          description: 'Returns a list of card objects',
          content: { $ref: '#/components/mediaTypes/all_cards' },
        },
        default: MailpieceErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'card_create',
      summary: 'Create',
      description: 'Creates a new card given information',
      tags: ['Cards'],
      responses: {
        '200': {
          description: 'Card created successfully',
          content: { $ref: '#/components/mediaTypes/card' },
        },
        default: MailpieceErrorResponse,
      },
    }),
    validator('json', CardEditableSchema),
    validator(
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
  .get(
    '/cards/:card_id',
    describeRoute({
      operationId: 'card_retrieve',
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing card. You need only supply the unique customer identifier that was returned upon card creation.',
      tags: ['Cards'],
      responses: {
        '200': {
          description: 'Returns a card object',
          content: { $ref: '#/components/mediaTypes/card' },
        },
        default: MailpieceErrorResponse,
      },
    }),
    validator('param', z.object({ card_id: CardIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:card_id',
    describeRoute({
      operationId: 'card_update',
      summary: 'Update',
      description:
        'Update the details of an existing card. You need only supply the unique identifier that was returned upon card creation.',
      tags: ['Cards'],
      responses: {
        '200': {
          description: 'Returns a card object',
          content: { $ref: '#/components/mediaTypes/card' },
        },
        default: MailpieceErrorResponse,
      },
    }),
    validator('param', z.object({ card_id: CardIdSchema })),
    validator('json', CardUpdatableSchema),
    validator(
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
  .delete(
    '/cards/:card_id',
    describeRoute({
      operationId: 'card_delete',
      summary: 'Delete',
      description:
        'Delete an existing card. You need only supply the unique identifier that was returned upon card creation.',
      tags: ['Cards'],
      responses: { '200': CardDeletedResponse, default: MailpieceErrorResponse },
    }),
    validator('param', z.object({ card_id: CardIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:card_id/orders',
    describeRoute({
      operationId: 'card_orders_retrieve',
      summary: 'Retrieve',
      description: 'Retrieves the card orders associated with the given card id.',
      tags: ['Card Orders'],
      responses: {
        '200': {
          description: 'Returns the card orders associated with the given card id',
          content: { $ref: '#/components/mediaTypes/all_card_orders' },
        },
        default: CardOrderErrorResponse,
      },
    }),
    validator('param', z.object({ card_id: CardIdSchema })),
    validator(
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
    describeRoute({
      operationId: 'card_order_create',
      summary: 'Create',
      description: 'Creates a new card order given information',
      tags: ['Card Orders'],
      responses: {
        '200': {
          description: 'Card order created successfully',
          content: { $ref: '#/components/mediaTypes/card_order' },
        },
        default: MailpieceErrorResponse,
      },
    }),
    validator('param', z.object({ card_id: CardIdSchema })),
    validator('json', CardOrderEditableSchema),
    validator(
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
