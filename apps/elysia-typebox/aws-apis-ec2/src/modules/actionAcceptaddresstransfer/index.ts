import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionAcceptaddresstransferModel } from './model'

export const actionAcceptaddresstransfer = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=AcceptAddressTransfer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAcceptaddresstransferModel.GET_AcceptAddressTransferQuery,
    headers: ActionAcceptaddresstransferModel.GET_AcceptAddressTransferHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Accepts an Elastic IP address transfer. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-eips.html#using-instance-addressing-eips-transfer-accept">Accept a transferred Elastic IP address</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
      operationId: 'GET_AcceptAddressTransfer',
    },
  })
  .post('/#Action=AcceptAddressTransfer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAcceptaddresstransferModel.POST_AcceptAddressTransferQuery,
    headers: ActionAcceptaddresstransferModel.POST_AcceptAddressTransferHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Accepts an Elastic IP address transfer. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-eips.html#using-instance-addressing-eips-transfer-accept">Accept a transferred Elastic IP address</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
      operationId: 'POST_AcceptAddressTransfer',
    },
  })
