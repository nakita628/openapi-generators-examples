import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('json', UpdateBillingGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
