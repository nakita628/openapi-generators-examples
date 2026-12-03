import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  RemoteFileUrlSchema,
  BuckslipDescriptionSchema,
  BuckslipBaseSchema,
  BuckslipIdSchema,
  LocalFilePathSchema,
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
    validator(
      'form',
      z.intersection(
        BuckslipBaseSchema,
        z.object({
          front: z
            .union([RemoteFileUrlSchema, LocalFilePathSchema])
            .meta({ description: 'A PDF template for the front of the buckslip' }),
          back: z
            .union([RemoteFileUrlSchema, LocalFilePathSchema])
            .meta({ description: 'A PDF template for the back of the buckslip' })
            .exactOptional(),
        }),
      ),
    ),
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
    validator('param', z.object({ buckslip_id: BuckslipIdSchema })),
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
    validator('param', z.object({ buckslip_id: BuckslipIdSchema })),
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
    validator('param', z.object({ buckslip_id: BuckslipIdSchema })),
    validator('json', BuckslipUpdatableSchema),
    validator(
      'form',
      z.object({
        description: BuckslipDescriptionSchema.exactOptional(),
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
            z.number().min(5000).max(10000000),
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
    validator('param', z.object({ buckslip_id: BuckslipIdSchema })),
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
    validator('param', z.object({ buckslip_id: BuckslipIdSchema })),
    validator('json', BuckslipOrderEditableSchema),
    validator(
      'form',
      z.object({
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(5000).max(10000000),
          )
          .meta({ description: 'The quantity of buckslips in the order (minimum 5,000).' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
