import { Elysia } from 'elysia'
import {
  AssociateQualificationWithWorkerRequestSchema,
  AssociateQualificationWithWorkerResponseSchema,
  BooleanSchema,
  CustomerIdSchema,
  EntityIdSchema,
  IntegerSchema,
  RequestErrorSchema,
  ServiceFaultSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117AssociatequalificationwithworkerModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Associatequalificationwithworker = new Elysia()
  .model({
    AssociateQualificationWithWorkerRequest: AssociateQualificationWithWorkerRequestSchema,
    AssociateQualificationWithWorkerResponse: AssociateQualificationWithWorkerResponseSchema,
    Boolean: BooleanSchema,
    CustomerId: CustomerIdSchema,
    EntityId: EntityIdSchema,
    Integer: IntegerSchema,
    RequestError: RequestErrorSchema,
    ServiceFault: ServiceFaultSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetMturkrequesterservicev20170117AssociatequalificationwithworkerModel.AssociateQualificationWithWorkerHeaders,
      body: 'AssociateQualificationWithWorkerRequest',
      response: {
        200: 'AssociateQualificationWithWorkerResponse',
        480: 'ServiceFault',
        481: 'RequestError',
      },
      detail: {
        tags: [],
        description:
          '<p> The <code>AssociateQualificationWithWorker</code> operation gives a Worker a Qualification. <code>AssociateQualificationWithWorker</code> does not require that the Worker submit a Qualification request. It gives the Qualification directly to the Worker. </p> <p> You can only assign a Qualification of a Qualification type that you created (using the <code>CreateQualificationType</code> operation). </p> <note> <p> Note: <code>AssociateQualificationWithWorker</code> does not affect any pending Qualification requests for the Qualification by the Worker. If you assign a Qualification to a Worker, then later grant a Qualification request made by the Worker, the granting of the request may modify the Qualification score. To resolve a pending Qualification request without affecting the Qualification the Worker already has, reject the request with the <code>RejectQualificationRequest</code> operation. </p> </note>',
        operationId: 'AssociateQualificationWithWorker',
      },
    },
  )
