import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ bg_id: BgIdSchema })),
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
    validator('param', v.object({ bg_id: BgIdSchema })),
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
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        date_created: v.optional(DateFilterSchema),
        date_modified: v.optional(DateFilterSchema),
        sort_by: v.optional(
          v.intersect([
            v.partial(
              v.object({
                date_created: v.picklist(['asc', 'desc']),
                date_modified: v.picklist(['asc', 'desc']),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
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
