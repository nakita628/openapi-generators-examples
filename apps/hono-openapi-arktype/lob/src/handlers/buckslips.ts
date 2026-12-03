import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BuckslipDescriptionSchema,
  BuckslipIdSchema,
  BuckslipEditableSchema,
  BuckslipUpdatableSchema,
  BuckslipOrderEditableSchema,
  BuckslipErrorResponse,
  BuckslipDeletedResponse,
  BuckslipOrderErrorResponse,
} from '../components'

export const buckslipsHandler = new Hono()
  .get(
    '/buckslips',
    describeRoute({
      operationId: 'buckslips_list',
      summary: 'List',
      description:
        'Returns a list of your buckslips. The buckslips are returned sorted by creation date, with the most recently created buckslips appearing first.',
      tags: ['Buckslips'],
      responses: {
        '200': {
          description: 'Returns a list of buckslip objects',
          content: { $ref: '#/components/mediaTypes/all_buckslips' },
        },
        default: BuckslipErrorResponse,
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
    '/buckslips',
    describeRoute({
      operationId: 'buckslip_create',
      summary: 'Create',
      description: 'Creates a new buckslip given information',
      tags: ['Buckslips'],
      responses: {
        '200': {
          description: 'Buckslip created successfully',
          content: { $ref: '#/components/mediaTypes/buckslip' },
        },
        default: BuckslipErrorResponse,
      },
    }),
    validator('json', BuckslipEditableSchema),
    validator('form', BuckslipEditableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckslips/:buckslip_id',
    describeRoute({
      operationId: 'buckslip_retrieve',
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing buckslip. You need only supply the unique customer identifier that was returned upon buckslip creation.',
      tags: ['Buckslips'],
      responses: {
        '200': {
          description: 'Returns a buckslip object',
          content: { $ref: '#/components/mediaTypes/buckslip' },
        },
        default: BuckslipErrorResponse,
      },
    }),
    validator('param', type({ buckslip_id: BuckslipIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckslips/:buckslip_id',
    describeRoute({
      operationId: 'buckslip_delete',
      summary: 'Delete',
      description:
        'Delete an existing buckslip. You need only supply the unique identifier that was returned upon buckslip creation.',
      tags: ['Buckslips'],
      responses: { '200': BuckslipDeletedResponse, default: BuckslipErrorResponse },
    }),
    validator('param', type({ buckslip_id: BuckslipIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/buckslips/:buckslip_id',
    describeRoute({
      operationId: 'buckslip_update',
      summary: 'Update',
      description:
        'Update the details of an existing buckslip. You need only supply the unique identifier that was returned upon buckslip creation.',
      tags: ['Buckslips'],
      responses: {
        '200': {
          description: 'Returns a buckslip object',
          content: { $ref: '#/components/mediaTypes/buckslip' },
        },
        default: BuckslipErrorResponse,
      },
    }),
    validator('param', type({ buckslip_id: BuckslipIdSchema })),
    validator('json', BuckslipUpdatableSchema),
    validator(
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
    describeRoute({
      operationId: 'buckslip_orders_retrieve',
      summary: 'Retrieve',
      description: 'Retrieves the buckslip orders associated with the given buckslip id.',
      tags: ['Buckslip Orders'],
      responses: {
        '200': {
          description: 'Returns the buckslip orders associated with the given buckslip id',
          content: { $ref: '#/components/mediaTypes/all_buckslip_orders' },
        },
        default: BuckslipOrderErrorResponse,
      },
    }),
    validator('param', type({ buckslip_id: BuckslipIdSchema })),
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
    '/buckslips/:buckslip_id/orders',
    describeRoute({
      operationId: 'buckslip_order_create',
      summary: 'Create',
      description: 'Creates a new buckslip order given information',
      tags: ['Buckslip Orders'],
      responses: {
        '200': {
          description: 'Buckslip order created successfully',
          content: { $ref: '#/components/mediaTypes/buckslip_order' },
        },
        default: BuckslipErrorResponse,
      },
    }),
    validator('param', type({ buckslip_id: BuckslipIdSchema })),
    validator('json', BuckslipOrderEditableSchema),
    validator(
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
