import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NewBillingGroupSchema,
  UpdateBillingGroupSchema,
  CreateBillingGroupResponseResponse,
  DeleteBillingGroupResponseResponse,
  GenericErrorResponseResponse,
  ListBillingGroupsResponseResponse,
  RetrieveBillingGroupResponseResponse,
  UpdateBillingGroupResponseResponse,
} from '../components'

export const billingGroupsHandler = new Hono()
  .get(
    '/billing_groups',
    describeRoute({
      operationId: 'listBillingGroups',
      responses: {
        '200': ListBillingGroupsResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'List all billing groups',
      tags: ['Billing Groups'],
    }),
    validator(
      'query',
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing_groups',
    describeRoute({
      operationId: 'createBillingGroup',
      responses: {
        '200': CreateBillingGroupResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Create a billing group',
      tags: ['Billing Groups'],
    }),
    validator('json', NewBillingGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing_groups/:id',
    describeRoute({
      operationId: 'retrieveBillingGroup',
      responses: {
        '200': RetrieveBillingGroupResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a billing group',
      tags: ['Billing Groups'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/billing_groups/:id',
    describeRoute({
      operationId: 'deleteBillingGroup',
      responses: {
        '200': DeleteBillingGroupResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a billing group',
      tags: ['Billing Groups'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/billing_groups/:id',
    describeRoute({
      operationId: 'updateBillingGroup',
      responses: {
        '200': UpdateBillingGroupResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Update a billing group',
      tags: ['Billing Groups'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', UpdateBillingGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
