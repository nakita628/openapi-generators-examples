import { Elysia } from 'elysia'
import {
  CustomerIdSchema,
  DisassociateQualificationFromWorkerRequestSchema,
  DisassociateQualificationFromWorkerResponseSchema,
  EntityIdSchema,
  RequestErrorSchema,
  ServiceFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117DisassociatequalificationfromworkerModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Disassociatequalificationfromworker =
  new Elysia()
    .model({
      CustomerId: CustomerIdSchema,
      DisassociateQualificationFromWorkerRequest: DisassociateQualificationFromWorkerRequestSchema,
      DisassociateQualificationFromWorkerResponse:
        DisassociateQualificationFromWorkerResponseSchema,
      EntityId: EntityIdSchema,
      RequestError: RequestErrorSchema,
      ServiceFault: ServiceFaultSchema,
      String: StringSchema,
    })
    .post(
      '/#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetMturkrequesterservicev20170117DisassociatequalificationfromworkerModel.DisassociateQualificationFromWorkerHeaders,
        body: 'DisassociateQualificationFromWorkerRequest',
        response: {
          200: 'DisassociateQualificationFromWorkerResponse',
          480: 'ServiceFault',
          481: 'RequestError',
        },
        detail: {
          tags: [],
          description:
            '<p> The <code>DisassociateQualificationFromWorker</code> revokes a previously granted Qualification from a user. </p> <p> You can provide a text message explaining why the Qualification was revoked. The user who had the Qualification can see this message. </p>',
          operationId: 'DisassociateQualificationFromWorker',
        },
      },
    )
