import { Elysia } from 'elysia'
import {
  DeleteInterconnectRequestSchema,
  DeleteInterconnectResponseSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectServerExceptionSchema,
  InterconnectIdSchema,
  InterconnectStateSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceDeleteinterconnectModel } from './model'

export const xAmzTargetOvertureserviceDeleteinterconnect = new Elysia()
  .model({
    DeleteInterconnectRequest: DeleteInterconnectRequestSchema,
    DeleteInterconnectResponse: DeleteInterconnectResponseSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    InterconnectId: InterconnectIdSchema,
    InterconnectState: InterconnectStateSchema,
  })
  .post('/#X-Amz-Target=OvertureService.DeleteInterconnect', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOvertureserviceDeleteinterconnectModel.DeleteInterconnectHeaders,
    body: 'DeleteInterconnectRequest',
    response: {
      200: 'DeleteInterconnectResponse',
      480: 'DirectConnectServerException',
      481: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified interconnect.</p> <note> <p>Intended for use by Direct Connect Partners only.</p> </note>',
      operationId: 'DeleteInterconnect',
    },
  })
