import { Elysia, t } from 'elysia'
import {
  CallControlApplicationSchema,
  CallControlApplicationInboundSchema,
  CallControlApplicationOutboundSchema,
  CreateCallControlApplicationRequestSchema,
  PaginationMetaSchema,
  UpdateCallControlApplicationRequestSchema,
} from '../../components/schemas'
import { CallControlApplicationsModel } from './model'

export const callControlApplications = new Elysia()
  .model({
    CallControlApplication: CallControlApplicationSchema,
    CallControlApplicationInbound: CallControlApplicationInboundSchema,
    CallControlApplicationOutbound: CallControlApplicationOutboundSchema,
    CreateCallControlApplicationRequest: CreateCallControlApplicationRequestSchema,
    PaginationMeta: PaginationMetaSchema,
    UpdateCallControlApplicationRequest: UpdateCallControlApplicationRequestSchema,
  })
  .get('/call_control_applications', ({ query }) => { throw new Error('Not implemented') }, {
    query: CallControlApplicationsModel.listCallControlApplicationsQuery,
    response: {
      200: CallControlApplicationsModel.listCallControlApplicationsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Call Control Applications'],
      summary: 'List call control applications',
      description: 'Return a list of call control applications.',
      operationId: 'listCallControlApplications',
    },
  })
  .post('/call_control_applications', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateCallControlApplicationRequest',
    response: {
      201: CallControlApplicationsModel.createCallControlApplicationResponse201,
      422: t.Void(),
    },
    detail: {
      tags: ['Call Control Applications'],
      summary: 'Create a call control application',
      description: 'Create a call control application.',
      operationId: 'createCallControlApplication',
    },
  })
  .get('/call_control_applications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CallControlApplicationsModel.retrieveCallControlApplicationParams,
    response: {
      200: CallControlApplicationsModel.retrieveCallControlApplicationResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Call Control Applications'],
      summary: 'Retrieve a call control application',
      description: 'Retrieves the details of an existing call control application.',
      operationId: 'retrieveCallControlApplication',
    },
  })
  .delete('/call_control_applications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CallControlApplicationsModel.deleteCallControlApplicationParams,
    response: {
      200: CallControlApplicationsModel.deleteCallControlApplicationResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Call Control Applications'],
      summary: 'Delete a call control application',
      description: 'Deletes a call control application.',
      operationId: 'deleteCallControlApplication',
    },
  })
  .patch('/call_control_applications/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallControlApplicationsModel.updateCallControlApplicationParams,
    body: 'UpdateCallControlApplicationRequest',
    response: {
      200: CallControlApplicationsModel.updateCallControlApplicationResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Call Control Applications'],
      summary: 'Update a call control application',
      description: 'Updates settings of an existing call control application.',
      operationId: 'updateCallControlApplication',
    },
  })
