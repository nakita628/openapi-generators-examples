import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreatePortingOrderSchema,
  CreatePortingOrderCommentSchema,
  PortingOrderTypeSchema,
  PortingOrdersExceptionTypeSchema,
  UpdatePortingOrderSchema,
  DownloadLOATemplateResponse,
  ListPortingOrderResponse,
  ListPortingOrderWithoutPaginationResponse,
  ListPortingOrdersActivationJobsResponse,
  ListPortingOrdersCommentsResponse,
  ListPortingOrdersExceptionTypesResponse,
  ShowPortingOrderResponse,
  ShowPortingOrdersActivationJobResponse,
  ShowPortingOrdersCommentResponse,
} from '../components'

export const portingOrdersHandler = new Hono()
  .get(
    '/porting_orders',
    describeRoute({
      description: 'Returns a list of your porting order.',
      operationId: 'listPortingOrders',
      responses: {
        '200': ListPortingOrderResponse,
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'List all porting orders',
      tags: ['Porting Order'],
    }),
    validator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        include_phone_numbers: z.stringbool().default(true).exactOptional(),
        'filter[status]': z
          .object({
            details: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(PortingOrdersExceptionTypeSchema),
              )
              .meta({
                description: "A list of 0 or more details about this porting order's status",
              })
              .exactOptional(),
            value: z
              .enum([
                'draft',
                'in-process',
                'submitted',
                'exception',
                'foc-date-confirmed',
                'ported',
                'canceled',
                'cancel-pending',
              ])
              .meta({
                description: 'The current status of the porting order',
                examples: ['ported'],
              })
              .exactOptional(),
          })
          .meta({ description: 'Porting order status' })
          .exactOptional(),
        'filter[customer_reference]': z.string().exactOptional(),
        'filter[phone_numbers][country_code]': z.string().exactOptional(),
        'filter[phone_numbers][carrier_name]': z.string().exactOptional(),
        'filter[misc][type]': PortingOrderTypeSchema.exactOptional(),
        'filter[end_user][admin][entity_name]': z.string().exactOptional(),
        'filter[end_user][admin][auth_person_name]': z.string().exactOptional(),
        'filter[activation_settings][fast_port_eligible]': z.stringbool().exactOptional(),
        'filter[activation_settings][foc_datetime_requested][gt]': z.string().exactOptional(),
        'filter[activation_settings][foc_datetime_requested][lt]': z.string().exactOptional(),
        sort: z
          .enum([
            'created_at',
            '-created_at',
            'activation_settings.foc_datetime_requested',
            '-activation_settings.foc_datetime_requested',
          ])
          .meta({ examples: ['created_at'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/porting_orders',
    describeRoute({
      description: 'Creates a new porting order object.',
      operationId: 'createPortingOrder',
      responses: {
        '201': ListPortingOrderWithoutPaginationResponse,
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Create a porting order',
      tags: ['Porting Order'],
    }),
    validator('json', CreatePortingOrderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/porting_orders/exception_types',
    describeRoute({
      description: 'Returns a list of all possible exception types for a porting order.',
      operationId: 'listPortingOrdersExceptionTypes',
      responses: {
        '200': ListPortingOrdersExceptionTypesResponse,
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'List all exception types',
      tags: ['Porting Order'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/porting_orders/:id',
    describeRoute({
      description: 'Retrieves the details of an existing porting order.',
      operationId: 'getPortingOrder',
      responses: { '200': ShowPortingOrderResponse, '401': { description: 'Unauthorized' } },
      summary: 'Retrieve a porting order',
      tags: ['Porting Order'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({ include_phone_numbers: z.stringbool().default(true).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/porting_orders/:id',
    describeRoute({
      description: 'Request the cancellation of a porting order.',
      operationId: 'deletePortingOrder',
      responses: { '200': ShowPortingOrderResponse, '401': { description: 'Unauthorized' } },
      summary: 'Request cancellation',
      tags: ['Porting Order'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/porting_orders/:id',
    describeRoute({
      description:
        'Edits the details of an existing porting order.\n\nAny or all of a porting order’s attributes may be included in the resource object included in a PATCH request.\n\nIf a request does not include all of the attributes for a resource, the system will interpret the missing attributes as if they were included with their current values. To explicitly set something to null, it must be included in the request with a null value.',
      operationId: 'updatePortingOrder',
      responses: {
        '200': ShowPortingOrderResponse,
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Edit a porting order',
      tags: ['Porting Order'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('json', UpdatePortingOrderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/porting_orders/:id/actions/activate',
    describeRoute({
      description: 'Activate every numbers of a porting order asynchronously.',
      operationId: 'activatePortingOrder',
      responses: {
        '202': ShowPortingOrdersActivationJobResponse,
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Activates every number on a porting order.',
      tags: ['Porting Order'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/porting_orders/:id/actions/cancel',
    describeRoute({
      description: 'Cancel this porting order',
      operationId: 'cancelPortingOrder',
      responses: {
        '200': ShowPortingOrderResponse,
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Cancel this porting order',
      tags: ['Porting Order'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/porting_orders/:id/actions/confirm',
    describeRoute({
      description: 'Confirm your porting order.',
      operationId: 'confirmPortingOrder',
      responses: {
        '200': ShowPortingOrderResponse,
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Confirms the porting order is ready to be actioned.',
      tags: ['Porting Order'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/porting_orders/:id/activation_jobs',
    describeRoute({
      description: 'Returns a list of your porting activation jobs.',
      operationId: 'listPortingOrdersActivationJobs',
      responses: {
        '200': ListPortingOrdersActivationJobsResponse,
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'List all porting activation jobs',
      tags: ['Porting Order'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/porting_orders/:id/activation_jobs/:activationJobId',
    describeRoute({
      description: 'Returns a porting activation job.',
      operationId: 'getPortingOrdersActivationJob',
      responses: {
        '200': ShowPortingOrdersActivationJobResponse,
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Retrieve a porting activation job',
      tags: ['Porting Order'],
    }),
    validator('param', z.object({ id: z.uuid(), activationJobId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/porting_orders/:id/comments',
    describeRoute({
      description: 'Returns a list of all comments of a porting order.',
      operationId: 'listPortingOrdersComments',
      responses: {
        '200': ListPortingOrdersCommentsResponse,
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'List all comments of a porting order',
      tags: ['Porting Order'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/porting_orders/:id/comments',
    describeRoute({
      description: 'Creates a new comment for a porting order.',
      operationId: 'createPortingOrderComment',
      responses: {
        '201': ShowPortingOrdersCommentResponse,
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Create a comment for a porting order',
      tags: ['Porting Order'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('json', CreatePortingOrderCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/porting_orders/:id/loa_template',
    describeRoute({
      description: 'Download a porting order loa template',
      operationId: 'getPortingOrderLOATemplate',
      responses: { '200': DownloadLOATemplateResponse, '401': { description: 'Unauthorized' } },
      summary: 'Download a porting order loa template',
      tags: ['Porting Order'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
