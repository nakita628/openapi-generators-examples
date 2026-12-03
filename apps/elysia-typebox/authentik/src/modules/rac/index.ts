import { Elysia, t } from 'elysia'
import {
  AutocompleteSchema,
  ConnectionTokenSchema,
  ConnectionTokenRequestSchema,
  GenericErrorSchema,
  PaginatedConnectionTokenListSchema,
  PaginatedRACDeviceListSchema,
  PaginationSchema,
  PartialUserSchema,
  PatchedConnectionTokenRequestSchema,
  RACDeviceSchema,
  RACDeviceProtocolSchema,
  RACProviderSchema,
  RACProviderAuthModeEnumSchema,
  UsedBySchema,
  UsedByActionEnumSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { RacModel } from './model'

export const rac = new Elysia()
  .model({
    Autocomplete: AutocompleteSchema,
    ConnectionToken: ConnectionTokenSchema,
    ConnectionTokenRequest: ConnectionTokenRequestSchema,
    GenericError: GenericErrorSchema,
    PaginatedConnectionTokenList: PaginatedConnectionTokenListSchema,
    PaginatedRACDeviceList: PaginatedRACDeviceListSchema,
    Pagination: PaginationSchema,
    PartialUser: PartialUserSchema,
    PatchedConnectionTokenRequest: PatchedConnectionTokenRequestSchema,
    RACDevice: RACDeviceSchema,
    RACDeviceProtocol: RACDeviceProtocolSchema,
    RACProvider: RACProviderSchema,
    RACProviderAuthModeEnum: RACProviderAuthModeEnumSchema,
    UsedBy: UsedBySchema,
    UsedByActionEnum: UsedByActionEnumSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/rac/connection_tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: RacModel.rac_connection_tokens_listQuery,
    response: { 200: 'PaginatedConnectionTokenList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rac'],
      description: 'ConnectionToken Viewset',
      operationId: 'rac_connection_tokens_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/rac/connection_tokens/:connection_token_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RacModel.rac_connection_tokens_retrieveParams,
    response: { 200: 'ConnectionToken', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rac'],
      description: 'ConnectionToken Viewset',
      operationId: 'rac_connection_tokens_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/rac/connection_tokens/:connection_token_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RacModel.rac_connection_tokens_updateParams,
    body: 'ConnectionTokenRequest',
    response: { 200: 'ConnectionToken', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rac'],
      description: 'ConnectionToken Viewset',
      operationId: 'rac_connection_tokens_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/rac/connection_tokens/:connection_token_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RacModel.rac_connection_tokens_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rac'],
      description: 'ConnectionToken Viewset',
      operationId: 'rac_connection_tokens_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/rac/connection_tokens/:connection_token_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RacModel.rac_connection_tokens_partial_updateParams,
    body: 'PatchedConnectionTokenRequest',
    response: { 200: 'ConnectionToken', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['rac'],
      description: 'ConnectionToken Viewset',
      operationId: 'rac_connection_tokens_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/rac/connection_tokens/:connection_token_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: RacModel.rac_connection_tokens_used_by_listParams,
    response: {
      200: RacModel.rac_connection_tokens_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['rac'],
      description: 'Get a list of all objects that use this object',
      operationId: 'rac_connection_tokens_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/rac/devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: RacModel.rac_devices_listQuery,
    response: { 200: 'PaginatedRACDeviceList', 400: t.Void(), 403: 'GenericError' },
    detail: {
      tags: ['rac'],
      description: 'List devices accessible through a RAC provider',
      operationId: 'rac_devices_list',
      security: [{ authentik: [] }],
    },
  })
