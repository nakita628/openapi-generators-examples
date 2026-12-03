import { Elysia } from 'elysia'
import {
  DeleteQualificationTypeRequestSchema,
  DeleteQualificationTypeResponseSchema,
  EntityIdSchema,
  RequestErrorSchema,
  ServiceFaultSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117DeletequalificationtypeModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Deletequalificationtype = new Elysia()
  .model({
    DeleteQualificationTypeRequest: DeleteQualificationTypeRequestSchema,
    DeleteQualificationTypeResponse: DeleteQualificationTypeResponseSchema,
    EntityId: EntityIdSchema,
    RequestError: RequestErrorSchema,
    ServiceFault: ServiceFaultSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetMturkrequesterservicev20170117DeletequalificationtypeModel.DeleteQualificationTypeHeaders,
      body: 'DeleteQualificationTypeRequest',
      response: {
        200: 'DeleteQualificationTypeResponse',
        480: 'ServiceFault',
        481: 'RequestError',
      },
      detail: {
        tags: [],
        description:
          '<p> The <code>DeleteQualificationType</code> deletes a Qualification type and deletes any HIT types that are associated with the Qualification type. </p> <p>This operation does not revoke Qualifications already assigned to Workers because the Qualifications might be needed for active HITs. If there are any pending requests for the Qualification type, Amazon Mechanical Turk rejects those requests. After you delete a Qualification type, you can no longer use it to create HITs or HIT types.</p> <note> <p>DeleteQualificationType must wait for all the HITs that use the deleted Qualification type to be deleted before completing. It may take up to 48 hours before DeleteQualificationType completes and the unique name of the Qualification type is available for reuse with CreateQualificationType.</p> </note>',
        operationId: 'DeleteQualificationType',
      },
    },
  )
