import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  EnterpriseReferenceSchema,
  ShieldListSchema,
  ShieldListMiniSchema,
  ShieldListContentSchema,
  ShieldListContentCountrySchema,
  ShieldListContentDomainSchema,
  ShieldListContentEmailSchema,
  ShieldListContentIntegrationSchema,
  ShieldListContentIpSchema,
  ShieldListContentRequestSchema,
  ShieldListsSchema,
  ShieldListsCreateSchema,
  ShieldListsUpdateSchema,
} from '../../components/schemas'
import { ShieldListsModel } from './model'

export const shieldLists = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    EnterpriseReference: EnterpriseReferenceSchema,
    ShieldList: ShieldListSchema,
    ShieldListMini: ShieldListMiniSchema,
    ShieldListContent: ShieldListContentSchema,
    ShieldListContentCountry: ShieldListContentCountrySchema,
    ShieldListContentDomain: ShieldListContentDomainSchema,
    ShieldListContentEmail: ShieldListContentEmailSchema,
    ShieldListContentIntegration: ShieldListContentIntegrationSchema,
    ShieldListContentIp: ShieldListContentIpSchema,
    ShieldListContentRequest: ShieldListContentRequestSchema,
    ShieldLists: ShieldListsSchema,
    ShieldListsCreate: ShieldListsCreateSchema,
    ShieldListsUpdate: ShieldListsUpdateSchema,
  })
  .get('/shield_lists', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ShieldListsModel.getShieldListsV20250Headers,
    response: { 200: 'ShieldLists' },
    detail: {
      tags: ['Shield lists'],
      summary: 'Get all shield lists in enterprise',
      description: 'Retrieves all shield lists in the enterprise.',
      operationId: 'get_shield_lists_v2025.0',
    },
  })
  .post('/shield_lists', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ShieldListsModel.postShieldListsV20250Headers,
    body: 'ShieldListsCreate',
    response: { 200: 'ShieldList', 409: 'ClientError' },
    detail: {
      tags: ['Shield lists'],
      summary: 'Create shield list',
      description: 'Creates a shield list.',
      operationId: 'post_shield_lists_v2025.0',
    },
  })
  .get('/shield_lists/:shield_list_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShieldListsModel.getShieldListsIdV20250Params,
    headers: ShieldListsModel.getShieldListsIdV20250Headers,
    response: { 200: 'ShieldList', 404: 'ClientError' },
    detail: {
      tags: ['Shield lists'],
      summary: 'Get single shield list by shield list id',
      description: 'Retrieves a single shield list by its ID.',
      operationId: 'get_shield_lists_id_v2025.0',
    },
  })
  .put('/shield_lists/:shield_list_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ShieldListsModel.putShieldListsIdV20250Params,
    headers: ShieldListsModel.putShieldListsIdV20250Headers,
    body: 'ShieldListsUpdate',
    response: { 200: 'ShieldList', 404: 'ClientError', 409: 'ClientError' },
    detail: {
      tags: ['Shield lists'],
      summary: 'Update shield list',
      description: 'Updates a shield list.',
      operationId: 'put_shield_lists_id_v2025.0',
    },
  })
  .delete('/shield_lists/:shield_list_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShieldListsModel.deleteShieldListsIdV20250Params,
    headers: ShieldListsModel.deleteShieldListsIdV20250Headers,
    response: { 204: t.Void(), 400: 'ClientError', 404: 'ClientError' },
    detail: {
      tags: ['Shield lists'],
      summary: 'Delete single shield list by shield list id',
      description: 'Delete a single shield list by its ID.',
      operationId: 'delete_shield_lists_id_v2025.0',
    },
  })
