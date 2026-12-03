import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CardIdSchema,
  CardDescriptionSchema,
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
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
    validator('form', CardEditableSchema),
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
    validator('param', v.object({ card_id: CardIdSchema })),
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
    validator('param', v.object({ card_id: CardIdSchema })),
    validator('json', CardUpdatableSchema),
    validator(
      'form',
      v.partial(
        v.object({
          description: CardDescriptionSchema,
          auto_reorder: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Allows for auto reordering'),
          ),
          reorder_quantity: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 10000, maximum: 10000000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(10000),
              v.maxValue(10000000),
            ),
            v.description(
              'The quantity of items to be reordered (only required when auto_reorder is true).',
            ),
          ),
        }),
      ),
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
    validator('param', v.object({ card_id: CardIdSchema })),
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
    validator('param', v.object({ card_id: CardIdSchema })),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
    validator('param', v.object({ card_id: CardIdSchema })),
    validator('json', CardOrderEditableSchema),
    validator(
      'form',
      v.object({
        quantity: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 10000, maximum: 10000000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(10000),
            v.maxValue(10000000),
          ),
          v.description('The quantity of cards in the order (minimum 10,000).'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
