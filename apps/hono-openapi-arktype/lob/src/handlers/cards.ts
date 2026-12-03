import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    validator('param', type({ card_id: CardIdSchema })),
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
    validator('param', type({ card_id: CardIdSchema })),
    validator('json', CardUpdatableSchema),
    validator(
      'form',
      type({
        'description?': CardDescriptionSchema,
        'auto_reorder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows for auto reordering'),
        'reorder_quantity?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 10000 & number <= 10000000')
          .describe(
            'The quantity of items to be reordered (only required when auto_reorder is true).',
          ),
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
    validator('param', type({ card_id: CardIdSchema })),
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
    validator('param', type({ card_id: CardIdSchema })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    validator('param', type({ card_id: CardIdSchema })),
    validator('json', CardOrderEditableSchema),
    validator(
      'form',
      type({
        quantity: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 10000 & number.integer <= 10000000')
          .describe('The quantity of cards in the order (minimum 10,000).'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
