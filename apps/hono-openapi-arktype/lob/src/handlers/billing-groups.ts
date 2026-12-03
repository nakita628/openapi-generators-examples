import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ bg_id: BgIdSchema })),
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
    validator('param', type({ bg_id: BgIdSchema })),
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
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_created?': DateFilterSchema,
        'date_modified?': DateFilterSchema,
        'sort_by?': type(
          type({ 'date_created?': "'asc' | 'desc'", 'date_modified?': "'asc' | 'desc'" }),
        ).and('unknown | unknown'),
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
