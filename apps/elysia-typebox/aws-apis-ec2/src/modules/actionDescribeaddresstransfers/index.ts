import { Elysia, t } from 'elysia'
import { ActionDescribeaddresstransfersModel } from './model'

export const actionDescribeaddresstransfers = new Elysia()
  .get('/#Action=DescribeAddressTransfers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeaddresstransfersModel.GET_DescribeAddressTransfersQuery,
    headers: ActionDescribeaddresstransfersModel.GET_DescribeAddressTransfersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes an Elastic IP address transfer. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-eips.html#transfer-EIPs-intro">Transfer Elastic IP addresses</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
      operationId: 'GET_DescribeAddressTransfers',
    },
  })
  .post('/#Action=DescribeAddressTransfers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeaddresstransfersModel.POST_DescribeAddressTransfersQuery,
    headers: ActionDescribeaddresstransfersModel.POST_DescribeAddressTransfersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes an Elastic IP address transfer. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-eips.html#transfer-EIPs-intro">Transfer Elastic IP addresses</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
      operationId: 'POST_DescribeAddressTransfers',
    },
  })
