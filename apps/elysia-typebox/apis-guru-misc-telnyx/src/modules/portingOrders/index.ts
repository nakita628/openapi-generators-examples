import { Elysia, t } from 'elysia'
import {
  ActivationStatusSchema,
  CreatePortingOrderSchema,
  CreatePortingOrderCommentSchema,
  PaginationMetaSchema,
  PortingEndUserSchema,
  PortingOrderSchema,
  PortingOrderActivationSettingsSchema,
  PortingOrderEndUserAdminSchema,
  PortingOrderEndUserLocationSchema,
  PortingOrderMiscSchema,
  PortingOrderPhoneNumberConfigurationSchema,
  PortingOrderRequirementSchema,
  PortingOrderStatusSchema,
  PortingOrderTypeSchema,
  PortingOrderUserFeedbackSchema,
  PortingOrdersActivationJobSchema,
  PortingOrdersCommentSchema,
  PortingOrdersExceptionTypeSchema,
  RemainingNumbersActionSchema,
  UpdatePortingOrderSchema,
  UpdatePortingOrderRequirementSchema,
} from '../../components/schemas'
import { PortingOrdersModel } from './model'

export const portingOrders = new Elysia()
  .model({
    ActivationStatus: ActivationStatusSchema,
    CreatePortingOrder: CreatePortingOrderSchema,
    CreatePortingOrderComment: CreatePortingOrderCommentSchema,
    PaginationMeta: PaginationMetaSchema,
    PortingEndUser: PortingEndUserSchema,
    PortingOrder: PortingOrderSchema,
    PortingOrderActivationSettings: PortingOrderActivationSettingsSchema,
    PortingOrderEndUserAdmin: PortingOrderEndUserAdminSchema,
    PortingOrderEndUserLocation: PortingOrderEndUserLocationSchema,
    PortingOrderMisc: PortingOrderMiscSchema,
    PortingOrderPhoneNumberConfiguration: PortingOrderPhoneNumberConfigurationSchema,
    PortingOrderRequirement: PortingOrderRequirementSchema,
    PortingOrderStatus: PortingOrderStatusSchema,
    PortingOrderType: PortingOrderTypeSchema,
    PortingOrderUserFeedback: PortingOrderUserFeedbackSchema,
    PortingOrdersActivationJob: PortingOrdersActivationJobSchema,
    PortingOrdersComment: PortingOrdersCommentSchema,
    PortingOrdersExceptionType: PortingOrdersExceptionTypeSchema,
    RemainingNumbersAction: RemainingNumbersActionSchema,
    UpdatePortingOrder: UpdatePortingOrderSchema,
    UpdatePortingOrderRequirement: UpdatePortingOrderRequirementSchema,
  })
  .get('/porting_orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: PortingOrdersModel.listPortingOrdersQuery,
    response: {
      200: PortingOrdersModel.listPortingOrdersResponse200,
      401: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Porting Order'],
      summary: 'List all porting orders',
      description: 'Returns a list of your porting order.',
      operationId: 'listPortingOrders',
    },
  })
  .post('/porting_orders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePortingOrder',
    response: {
      201: PortingOrdersModel.createPortingOrderResponse201,
      401: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Porting Order'],
      summary: 'Create a porting order',
      description: 'Creates a new porting order object.',
      operationId: 'createPortingOrder',
    },
  })
  .get('/porting_orders/exception_types', () => { throw new Error('Not implemented') }, {
    response: {
      200: PortingOrdersModel.listPortingOrdersExceptionTypesResponse200,
      401: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Porting Order'],
      summary: 'List all exception types',
      description: 'Returns a list of all possible exception types for a porting order.',
      operationId: 'listPortingOrdersExceptionTypes',
    },
  })
  .get('/porting_orders/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PortingOrdersModel.getPortingOrderParams,
    query: PortingOrdersModel.getPortingOrderQuery,
    response: { 200: PortingOrdersModel.getPortingOrderResponse200, 401: t.Void() },
    detail: {
      tags: ['Porting Order'],
      summary: 'Retrieve a porting order',
      description: 'Retrieves the details of an existing porting order.',
      operationId: 'getPortingOrder',
    },
  })
  .delete('/porting_orders/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PortingOrdersModel.deletePortingOrderParams,
    response: { 200: PortingOrdersModel.deletePortingOrderResponse200, 401: t.Void() },
    detail: {
      tags: ['Porting Order'],
      summary: 'Request cancellation',
      description: 'Request the cancellation of a porting order.',
      operationId: 'deletePortingOrder',
    },
  })
  .patch('/porting_orders/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PortingOrdersModel.updatePortingOrderParams,
    body: 'UpdatePortingOrder',
    response: {
      200: PortingOrdersModel.updatePortingOrderResponse200,
      401: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Porting Order'],
      summary: 'Edit a porting order',
      description:
        'Edits the details of an existing porting order.\n\nAny or all of a porting order’s attributes may be included in the resource object included in a PATCH request.\n\nIf a request does not include all of the attributes for a resource, the system will interpret the missing attributes as if they were included with their current values. To explicitly set something to null, it must be included in the request with a null value.',
      operationId: 'updatePortingOrder',
    },
  })
  .post('/porting_orders/:id/actions/activate', ({ params }) => { throw new Error('Not implemented') }, {
    params: PortingOrdersModel.activatePortingOrderParams,
    response: {
      202: PortingOrdersModel.activatePortingOrderResponse202,
      401: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Porting Order'],
      summary: 'Activates every number on a porting order.',
      description: 'Activate every numbers of a porting order asynchronously.',
      operationId: 'activatePortingOrder',
    },
  })
  .post('/porting_orders/:id/actions/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: PortingOrdersModel.cancelPortingOrderParams,
    response: {
      200: PortingOrdersModel.cancelPortingOrderResponse200,
      401: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Porting Order'],
      summary: 'Cancel this porting order',
      description: 'Cancel this porting order',
      operationId: 'cancelPortingOrder',
    },
  })
  .post('/porting_orders/:id/actions/confirm', ({ params }) => { throw new Error('Not implemented') }, {
    params: PortingOrdersModel.confirmPortingOrderParams,
    response: {
      200: PortingOrdersModel.confirmPortingOrderResponse200,
      401: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Porting Order'],
      summary: 'Confirms the porting order is ready to be actioned.',
      description: 'Confirm your porting order.',
      operationId: 'confirmPortingOrder',
    },
  })
  .get('/porting_orders/:id/activation_jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PortingOrdersModel.listPortingOrdersActivationJobsParams,
    query: PortingOrdersModel.listPortingOrdersActivationJobsQuery,
    response: {
      200: PortingOrdersModel.listPortingOrdersActivationJobsResponse200,
      401: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Porting Order'],
      summary: 'List all porting activation jobs',
      description: 'Returns a list of your porting activation jobs.',
      operationId: 'listPortingOrdersActivationJobs',
    },
  })
  .get('/porting_orders/:id/activation_jobs/:activationJobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PortingOrdersModel.getPortingOrdersActivationJobParams,
    response: {
      200: PortingOrdersModel.getPortingOrdersActivationJobResponse200,
      401: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Porting Order'],
      summary: 'Retrieve a porting activation job',
      description: 'Returns a porting activation job.',
      operationId: 'getPortingOrdersActivationJob',
    },
  })
  .get('/porting_orders/:id/comments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PortingOrdersModel.listPortingOrdersCommentsParams,
    query: PortingOrdersModel.listPortingOrdersCommentsQuery,
    response: {
      200: PortingOrdersModel.listPortingOrdersCommentsResponse200,
      401: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Porting Order'],
      summary: 'List all comments of a porting order',
      description: 'Returns a list of all comments of a porting order.',
      operationId: 'listPortingOrdersComments',
    },
  })
  .post('/porting_orders/:id/comments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PortingOrdersModel.createPortingOrderCommentParams,
    body: 'CreatePortingOrderComment',
    response: {
      201: PortingOrdersModel.createPortingOrderCommentResponse201,
      401: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Porting Order'],
      summary: 'Create a comment for a porting order',
      description: 'Creates a new comment for a porting order.',
      operationId: 'createPortingOrderComment',
    },
  })
  .get('/porting_orders/:id/loa_template', ({ params }) => { throw new Error('Not implemented') }, {
    params: PortingOrdersModel.getPortingOrderLOATemplateParams,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Porting Order'],
      summary: 'Download a porting order loa template',
      description: 'Download a porting order loa template',
      operationId: 'getPortingOrderLOATemplate',
    },
  })
