import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    '/buckslips',
    sValidator('json', BuckslipEditableSchema),
    sValidator('form', BuckslipEditableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckslips/:buckslip_id',
    sValidator('param', v.object({ buckslip_id: BuckslipIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckslips/:buckslip_id',
    sValidator('param', v.object({ buckslip_id: BuckslipIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/buckslips/:buckslip_id',
    sValidator('param', v.object({ buckslip_id: BuckslipIdSchema })),
    sValidator('json', BuckslipUpdatableSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          description: BuckslipDescriptionSchema,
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
              v.metadata({ type: 'number', minimum: 5000, maximum: 10000000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(5000),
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
  .get(
    '/buckslips/:buckslip_id/orders',
    sValidator('param', v.object({ buckslip_id: BuckslipIdSchema })),
    sValidator(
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
    '/buckslips/:buckslip_id/orders',
    sValidator('param', v.object({ buckslip_id: BuckslipIdSchema })),
    sValidator('json', BuckslipOrderEditableSchema),
    sValidator(
      'form',
      v.object({
        quantity: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 5000, maximum: 10000000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(5000),
            v.maxValue(10000000),
          ),
          v.description('The quantity of buckslips in the order (minimum 5,000).'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
