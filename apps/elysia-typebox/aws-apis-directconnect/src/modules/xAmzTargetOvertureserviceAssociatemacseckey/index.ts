import { Elysia } from 'elysia'
import {
  AssociateMacSecKeyRequestSchema,
  AssociateMacSecKeyResponseSchema,
  CakSchema,
  CknSchema,
  ConnectionIdSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectServerExceptionSchema,
  MacSecKeySchema,
  MacSecKeyListSchema,
  SecretARNSchema,
  StartOnDateSchema,
  StateSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceAssociatemacseckeyModel } from './model'

export const xAmzTargetOvertureserviceAssociatemacseckey = new Elysia()
  .model({
    AssociateMacSecKeyRequest: AssociateMacSecKeyRequestSchema,
    AssociateMacSecKeyResponse: AssociateMacSecKeyResponseSchema,
    Cak: CakSchema,
    Ckn: CknSchema,
    ConnectionId: ConnectionIdSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    MacSecKey: MacSecKeySchema,
    MacSecKeyList: MacSecKeyListSchema,
    SecretARN: SecretARNSchema,
    StartOnDate: StartOnDateSchema,
    State: StateSchema,
  })
  .post('/#X-Amz-Target=OvertureService.AssociateMacSecKey', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOvertureserviceAssociatemacseckeyModel.AssociateMacSecKeyHeaders,
    body: 'AssociateMacSecKeyRequest',
    response: {
      200: 'AssociateMacSecKeyResponse',
      480: 'DirectConnectServerException',
      481: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description:
        '<p>Associates a MAC Security (MACsec) Connection Key Name (CKN)/ Connectivity Association Key (CAK) pair with an Direct Connect dedicated connection.</p> <p>You must supply either the <code>secretARN,</code> or the CKN/CAK (<code>ckn</code> and <code>cak</code>) pair in the request.</p> <p>For information about MAC Security (MACsec) key considerations, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-mac-sec-getting-started.html#mac-sec-key-consideration">MACsec pre-shared CKN/CAK key considerations </a> in the <i>Direct Connect User Guide</i>.</p>',
      operationId: 'AssociateMacSecKey',
    },
  })
