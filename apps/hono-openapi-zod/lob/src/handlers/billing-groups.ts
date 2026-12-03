import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DateFilterSchema,
  BgIdSchema,
  BillingGroupBaseSchema,
  BillingGroupEditableSchema,
  BillingGroupListErrorResponse,
  BillingGroupErrorResponse,
  PostBillingGroupResponse,
} from '../components'

export const billingGroupsHandler = new Hono()
  .get(
    '/billing_groups/:bg_id',
    describeRoute({
      operationId: 'billing_group_retrieve',
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing billing_group. You need only supply the unique billing_group identifier that was returned upon billing_group creation.',
      tags: ['Billing Groups'],
      responses: {
        '200': {
          description: 'Returns a billing_group object.',
          content: { $ref: '#/components/mediaTypes/billing_group' },
        },
        default: BillingGroupListErrorResponse,
      },
    }),
    validator('param', z.object({ bg_id: BgIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing_groups/:bg_id',
    describeRoute({
      operationId: 'billing_group_update',
      summary: 'Update',
      description: 'Updates all editable attributes of the billing_group with the given id.',
      tags: ['Billing Groups'],
      responses: { '200': PostBillingGroupResponse, default: BillingGroupErrorResponse },
    }),
    validator('param', z.object({ bg_id: BgIdSchema })),
    validator('json', BillingGroupBaseSchema),
    validator('form', BillingGroupBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing_groups',
    describeRoute({
      operationId: 'billing_groups_list',
      summary: 'List',
      description:
        'Returns a list of your billing_groups. The billing_groups are returned sorted by creation date, with the most recently created billing_groups appearing first.',
      tags: ['Billing Groups'],
      responses: {
        '200': {
          description: 'Returns a list of billing_groups.',
          content: { $ref: '#/components/mediaTypes/all_billing_groups' },
        },
        default: BillingGroupListErrorResponse,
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
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
        date_modified: DateFilterSchema.exactOptional(),
        sort_by: z
          .intersection(
            z.object({
              date_created: z.enum(['asc', 'desc']).exactOptional(),
              date_modified: z.enum(['asc', 'desc']).exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing_groups',
    describeRoute({
      operationId: 'billing_group_create',
      summary: 'Create',
      description: 'Creates a new billing_group with the provided properties.',
      tags: ['Billing Groups'],
      responses: { '200': PostBillingGroupResponse, default: BillingGroupErrorResponse },
    }),
    validator('json', BillingGroupEditableSchema),
    validator('form', BillingGroupEditableSchema),
    (c) => { throw new Error('Not implemented') },
  )
