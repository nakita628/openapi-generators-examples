import { Elysia, t } from 'elysia'
import { ActionEnableaddresstransferModel } from './model'

export const actionEnableaddresstransfer = new Elysia()
  .get('/#Action=EnableAddressTransfer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnableaddresstransferModel.GET_EnableAddressTransferQuery,
    headers: ActionEnableaddresstransferModel.GET_EnableAddressTransferHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Enables Elastic IP address transfer. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-eips.html#transfer-EIPs-intro">Transfer Elastic IP addresses</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
      operationId: 'GET_EnableAddressTransfer',
    },
  })
  .post('/#Action=EnableAddressTransfer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnableaddresstransferModel.POST_EnableAddressTransferQuery,
    headers: ActionEnableaddresstransferModel.POST_EnableAddressTransferHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Enables Elastic IP address transfer. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-eips.html#transfer-EIPs-intro">Transfer Elastic IP addresses</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
      operationId: 'POST_EnableAddressTransfer',
    },
  })
