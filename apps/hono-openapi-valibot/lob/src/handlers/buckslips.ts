import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ buckslip_id: BuckslipIdSchema })),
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
    validator('param', v.object({ buckslip_id: BuckslipIdSchema })),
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
    validator('param', v.object({ buckslip_id: BuckslipIdSchema })),
    validator('json', BuckslipUpdatableSchema),
    validator(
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
    validator('param', v.object({ buckslip_id: BuckslipIdSchema })),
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
    validator('param', v.object({ buckslip_id: BuckslipIdSchema })),
    validator('json', BuckslipOrderEditableSchema),
    validator(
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
