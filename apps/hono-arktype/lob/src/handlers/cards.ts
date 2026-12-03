import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CardIdSchema,
  CardDescriptionSchema,
  CardEditableSchema,
  CardUpdatableSchema,
  CardOrderEditableSchema,
} from '../components'

export const cardsHandler = new Hono()
  .get(
    '/cards',
    sValidator(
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
    sValidator('json', CardEditableSchema),
    sValidator('form', CardEditableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/cards/:card_id', sValidator('param', type({ card_id: CardIdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/cards/:card_id',
    sValidator('param', type({ card_id: CardIdSchema })),
    sValidator('json', CardUpdatableSchema),
    sValidator(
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
  .delete('/cards/:card_id', sValidator('param', type({ card_id: CardIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/cards/:card_id/orders',
    sValidator('param', type({ card_id: CardIdSchema })),
    sValidator(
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
    sValidator('param', type({ card_id: CardIdSchema })),
    sValidator('json', CardOrderEditableSchema),
    sValidator(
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
