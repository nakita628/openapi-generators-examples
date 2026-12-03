import { Elysia } from 'elysia'
import { ChangeRequestSchema } from '../../components/schemas'
import { ChangerequestsModel } from './model'

export const changerequests = new Elysia()
  .model({ ChangeRequest: ChangeRequestSchema })
  .get('/changeRequests/:changeRequestId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChangerequestsModel.changeRequestDetailsParams,
    response: { 200: ChangerequestsModel.changeRequestDetailsResponse200 },
    detail: {
      tags: ['🧩 Change requests'],
      summary: 'Get a change request details',
      description: 'Get a change request details',
      operationId: 'changeRequestDetails',
    },
  })
  .post('/changeRequests/:changeRequestId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChangerequestsModel.updateChangeRequestParams,
    body: ChangerequestsModel.updateChangeRequestBody,
    response: { 200: ChangerequestsModel.updateChangeRequestResponse200 },
    detail: {
      tags: ['🧩 Change requests'],
      summary: 'Update a request details',
      description: 'Update a change request',
      operationId: 'updateChangeRequest',
    },
  })
  .delete('/changeRequests/:changeRequestId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChangerequestsModel.declineChangeRequestParams,
    response: { 200: ChangerequestsModel.declineChangeRequestResponse200 },
    detail: {
      tags: ['🧩 Change requests'],
      summary: 'Decline a request details',
      description: 'Refuse a change request',
      operationId: 'declineChangeRequest',
    },
  })
  .post('/changeRequests/:changeRequestId/accept', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChangerequestsModel.acceptChangeRequestParams,
    body: ChangerequestsModel.acceptChangeRequestBody,
    response: { 200: ChangerequestsModel.acceptChangeRequestResponse200 },
    detail: {
      tags: ['🧩 Change requests'],
      summary: 'Accept a request details',
      description: 'Accept a change request',
      operationId: 'acceptChangeRequest',
    },
  })
