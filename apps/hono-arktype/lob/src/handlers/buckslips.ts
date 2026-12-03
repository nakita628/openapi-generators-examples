import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BuckslipDescriptionSchema,
  BuckslipIdSchema,
  BuckslipEditableSchema,
  BuckslipUpdatableSchema,
  BuckslipOrderEditableSchema,
} from '../components'

export const buckslipsHandler = new Hono()
  .get(
    '/buckslips',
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
    '/buckslips',
    sValidator('json', BuckslipEditableSchema),
    sValidator('form', BuckslipEditableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckslips/:buckslip_id',
    sValidator('param', type({ buckslip_id: BuckslipIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckslips/:buckslip_id',
    sValidator('param', type({ buckslip_id: BuckslipIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/buckslips/:buckslip_id',
    sValidator('param', type({ buckslip_id: BuckslipIdSchema })),
    sValidator('json', BuckslipUpdatableSchema),
    sValidator(
      'form',
      type({
        'description?': BuckslipDescriptionSchema,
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
          .to('number >= 5000 & number <= 10000000')
          .describe(
            'The quantity of items to be reordered (only required when auto_reorder is true).',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckslips/:buckslip_id/orders',
    sValidator('param', type({ buckslip_id: BuckslipIdSchema })),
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
    '/buckslips/:buckslip_id/orders',
    sValidator('param', type({ buckslip_id: BuckslipIdSchema })),
    sValidator('json', BuckslipOrderEditableSchema),
    sValidator(
      'form',
      type({
        quantity: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 5000 & number.integer <= 10000000')
          .describe('The quantity of buckslips in the order (minimum 5,000).'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
