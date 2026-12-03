import { Elysia } from 'elysia'
import {
  CknSchema,
  ConnectionIdSchema,
  DirectConnectClientExceptionSchema,
  DirectConnectServerExceptionSchema,
  DisassociateMacSecKeyRequestSchema,
  DisassociateMacSecKeyResponseSchema,
  MacSecKeySchema,
  MacSecKeyListSchema,
  SecretARNSchema,
  StartOnDateSchema,
  StateSchema,
} from '../../components/schemas'
import { XAmzTargetOvertureserviceDisassociatemacseckeyModel } from './model'

export const xAmzTargetOvertureserviceDisassociatemacseckey = new Elysia()
  .model({
    Ckn: CknSchema,
    ConnectionId: ConnectionIdSchema,
    DirectConnectClientException: DirectConnectClientExceptionSchema,
    DirectConnectServerException: DirectConnectServerExceptionSchema,
    DisassociateMacSecKeyRequest: DisassociateMacSecKeyRequestSchema,
    DisassociateMacSecKeyResponse: DisassociateMacSecKeyResponseSchema,
    MacSecKey: MacSecKeySchema,
    MacSecKeyList: MacSecKeyListSchema,
    SecretARN: SecretARNSchema,
    StartOnDate: StartOnDateSchema,
    State: StateSchema,
  })
  .post('/#X-Amz-Target=OvertureService.DisassociateMacSecKey', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOvertureserviceDisassociatemacseckeyModel.DisassociateMacSecKeyHeaders,
    body: 'DisassociateMacSecKeyRequest',
    response: {
      200: 'DisassociateMacSecKeyResponse',
      480: 'DirectConnectServerException',
      481: 'DirectConnectClientException',
    },
    detail: {
      tags: [],
      description:
        'Removes the association between a MAC Security (MACsec) security key and an Direct Connect dedicated connection.',
      operationId: 'DisassociateMacSecKey',
    },
  })
