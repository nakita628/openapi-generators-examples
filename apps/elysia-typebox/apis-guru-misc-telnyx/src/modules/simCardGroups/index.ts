import { Elysia } from 'elysia'
import {
  ConsumedDataSchema,
  ErrorSchema,
  ErrorsSchema,
  PaginationMetaSchema,
  SIMCardGroupSchema,
  SIMCardGroupActionSchema,
  SIMCardGroupCreateSchema,
  SIMCardGroupPatchSchema,
} from '../../components/schemas'
import { SimCardGroupsModel } from './model'

export const simCardGroups = new Elysia()
  .model({
    ConsumedData: ConsumedDataSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    PaginationMeta: PaginationMetaSchema,
    SIMCardGroup: SIMCardGroupSchema,
    SIMCardGroupAction: SIMCardGroupActionSchema,
    SIMCardGroupCreate: SIMCardGroupCreateSchema,
    SIMCardGroupPatch: SIMCardGroupPatchSchema,
  })
  .get('/sim_card_groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: SimCardGroupsModel.SimCardGroupsGetAllQuery,
    response: { 200: SimCardGroupsModel.SimCardGroupsGetAllResponse200, default: 'Errors' },
    detail: {
      tags: ['SIM Card Groups'],
      summary: 'Get all SIM card groups',
      description: 'Get all SIM card groups belonging to the user that match the given filters.',
      operationId: 'SimCardGroupsGetAll',
    },
  })
  .post('/sim_card_groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SIMCardGroupCreate',
    response: { 200: SimCardGroupsModel.SimCardGroupsPostResponse200, default: 'Errors' },
    detail: {
      tags: ['SIM Card Groups'],
      summary: 'Create a SIM card group',
      description: 'Creates a new SIM card group object',
      operationId: 'SimCardGroupsPost',
    },
  })
  .get('/sim_card_groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimCardGroupsModel.SimCardGroupsGetParams,
    response: { 200: SimCardGroupsModel.SimCardGroupsGetResponse200, default: 'Errors' },
    detail: {
      tags: ['SIM Card Groups'],
      summary: 'Get SIM card group',
      description: 'Returns the details regarding a specific SIM card group',
      operationId: 'SimCardGroupsGet',
    },
  })
  .delete('/sim_card_groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimCardGroupsModel.SimCardGroupDeleteParams,
    response: { 200: SimCardGroupsModel.SimCardGroupDeleteResponse200, default: 'Errors' },
    detail: {
      tags: ['SIM Card Groups'],
      summary: 'Delete a SIM card group',
      description: 'Permanently deletes a SIM card group',
      operationId: 'SimCardGroupDelete',
    },
  })
  .patch('/sim_card_groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SimCardGroupsModel.SimCardGroupUpdateParams,
    body: 'SIMCardGroupPatch',
    response: { 200: SimCardGroupsModel.SimCardGroupUpdateResponse200, default: 'Errors' },
    detail: {
      tags: ['SIM Card Groups'],
      summary: 'Update a SIM card group',
      description: 'Updates a SIM card group',
      operationId: 'SimCardGroupUpdate',
    },
  })
  .post('/sim_card_groups/:id/actions/remove_private_wireless_gateway', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimCardGroupsModel.RemoveSIMCardGroupPrivateWirelessGatewayParams,
    response: {
      202: SimCardGroupsModel.RemoveSIMCardGroupPrivateWirelessGatewayResponse202,
      default: 'Errors',
    },
    detail: {
      tags: ['SIM Card Groups'],
      summary: 'Request Private Wireless Gateway removal from SIM card group',
      description:
        "This action will asynchronously remove an existing Private Wireless Gateway definition from a SIM card group. Completing this operation defines that all SIM cards in the SIM card group will get their traffic handled by Telnyx's default mobile network configuration.",
      operationId: 'RemoveSIMCardGroupPrivateWirelessGateway',
    },
  })
  .post('/sim_card_groups/:id/actions/set_private_wireless_gateway', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SimCardGroupsModel.SetSIMCardGroupPrivateWirelessGatewayParams,
    body: SimCardGroupsModel.SetSIMCardGroupPrivateWirelessGatewayBody,
    response: {
      202: SimCardGroupsModel.SetSIMCardGroupPrivateWirelessGatewayResponse202,
      default: 'Errors',
    },
    detail: {
      tags: ['SIM Card Groups'],
      summary: 'Request Private Wireless Gateway assignment for SIM card group',
      description:
        "This action will asynchronously assign a provisioned Private Wireless Gateway to the SIM card group. Completing this operation defines that all SIM cards in the SIM card group will get their traffic controlled by the associated Private Wireless Gateway. This operation will also imply that new SIM cards assigned to a group will inherit its network definitions. If it's moved to a different group that doesn't have a Private Wireless Gateway, it'll use Telnyx's default mobile network configuration.",
      operationId: 'SetSIMCardGroupPrivateWirelessGateway',
    },
  })
