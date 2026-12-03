import { Elysia, t } from 'elysia'
import { ActionDisableaddresstransferModel } from './model'

export const actionDisableaddresstransfer = new Elysia()
  .get('/#Action=DisableAddressTransfer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisableaddresstransferModel.GET_DisableAddressTransferQuery,
    headers: ActionDisableaddresstransferModel.GET_DisableAddressTransferHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Disables Elastic IP address transfer. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-eips.html#transfer-EIPs-intro">Transfer Elastic IP addresses</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
      operationId: 'GET_DisableAddressTransfer',
    },
  })
  .post('/#Action=DisableAddressTransfer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisableaddresstransferModel.POST_DisableAddressTransferQuery,
    headers: ActionDisableaddresstransferModel.POST_DisableAddressTransferHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Disables Elastic IP address transfer. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-eips.html#transfer-EIPs-intro">Transfer Elastic IP addresses</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
      operationId: 'POST_DisableAddressTransfer',
    },
  })
