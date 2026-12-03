import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  EnaSrdUdpSpecificationSchema,
  NetworkInterfaceAttachmentIdSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionModifynetworkinterfaceattributeModel } from './model'

export const actionModifynetworkinterfaceattribute = new Elysia()
  .model({
    Boolean: BooleanSchema,
    EnaSrdUdpSpecification: EnaSrdUdpSpecificationSchema,
    NetworkInterfaceAttachmentId: NetworkInterfaceAttachmentIdSchema,
    String: StringSchema,
  })
  .get('/#Action=ModifyNetworkInterfaceAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifynetworkinterfaceattributeModel.GET_ModifyNetworkInterfaceAttributeQuery,
    headers: ActionModifynetworkinterfaceattributeModel.GET_ModifyNetworkInterfaceAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies the specified network interface attribute. You can specify only one attribute at a time. You can use this action to attach and detach security groups from an existing EC2 instance.',
      operationId: 'GET_ModifyNetworkInterfaceAttribute',
    },
  })
  .post('/#Action=ModifyNetworkInterfaceAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifynetworkinterfaceattributeModel.POST_ModifyNetworkInterfaceAttributeQuery,
    headers: ActionModifynetworkinterfaceattributeModel.POST_ModifyNetworkInterfaceAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies the specified network interface attribute. You can specify only one attribute at a time. You can use this action to attach and detach security groups from an existing EC2 instance.',
      operationId: 'POST_ModifyNetworkInterfaceAttribute',
    },
  })
