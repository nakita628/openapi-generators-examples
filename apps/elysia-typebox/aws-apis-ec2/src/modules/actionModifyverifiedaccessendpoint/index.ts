import { Elysia, t } from 'elysia'
import {
  ModifyVerifiedAccessEndpointSubnetIdListSchema,
  SubnetIdSchema,
  VerifiedAccessEndpointPortNumberSchema,
  VerifiedAccessEndpointProtocolSchema,
} from '../../components/schemas'
import { ActionModifyverifiedaccessendpointModel } from './model'

export const actionModifyverifiedaccessendpoint = new Elysia()
  .model({
    ModifyVerifiedAccessEndpointSubnetIdList: ModifyVerifiedAccessEndpointSubnetIdListSchema,
    SubnetId: SubnetIdSchema,
    VerifiedAccessEndpointPortNumber: VerifiedAccessEndpointPortNumberSchema,
    VerifiedAccessEndpointProtocol: VerifiedAccessEndpointProtocolSchema,
  })
  .get('/#Action=ModifyVerifiedAccessEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyverifiedaccessendpointModel.GET_ModifyVerifiedAccessEndpointQuery,
    headers: ActionModifyverifiedaccessendpointModel.GET_ModifyVerifiedAccessEndpointHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the configuration of an Amazon Web Services Verified Access endpoint.',
      operationId: 'GET_ModifyVerifiedAccessEndpoint',
    },
  })
  .post('/#Action=ModifyVerifiedAccessEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyverifiedaccessendpointModel.POST_ModifyVerifiedAccessEndpointQuery,
    headers: ActionModifyverifiedaccessendpointModel.POST_ModifyVerifiedAccessEndpointHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the configuration of an Amazon Web Services Verified Access endpoint.',
      operationId: 'POST_ModifyVerifiedAccessEndpoint',
    },
  })
