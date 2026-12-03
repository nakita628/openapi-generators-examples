import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatecarriergatewayModel } from './model'

export const actionCreatecarriergateway = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateCarrierGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatecarriergatewayModel.GET_CreateCarrierGatewayQuery,
    headers: ActionCreatecarriergatewayModel.GET_CreateCarrierGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a carrier gateway. For more information about carrier gateways, see <a href="https://docs.aws.amazon.com/wavelength/latest/developerguide/how-wavelengths-work.html#wavelength-carrier-gateway">Carrier gateways</a> in the <i>Amazon Web Services Wavelength Developer Guide</i>.',
      operationId: 'GET_CreateCarrierGateway',
    },
  })
  .post('/#Action=CreateCarrierGateway', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatecarriergatewayModel.POST_CreateCarrierGatewayQuery,
    headers: ActionCreatecarriergatewayModel.POST_CreateCarrierGatewayHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a carrier gateway. For more information about carrier gateways, see <a href="https://docs.aws.amazon.com/wavelength/latest/developerguide/how-wavelengths-work.html#wavelength-carrier-gateway">Carrier gateways</a> in the <i>Amazon Web Services Wavelength Developer Guide</i>.',
      operationId: 'POST_CreateCarrierGateway',
    },
  })
