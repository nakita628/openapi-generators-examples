import { Elysia, t } from 'elysia'
import {
  AutocompleteSchema,
  ExpiringBaseGrantModelSchema,
  GenericErrorSchema,
  PaginatedExpiringBaseGrantModelListSchema,
  PaginatedTokenModelListSchema,
  PaginationSchema,
  PartialGroupSchema,
  ProviderSchema,
  RoleSchema,
  TokenModelSchema,
  UsedBySchema,
  UsedByActionEnumSchema,
  UserSchema,
  UserTypeEnumSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { Oauth2Model } from './model'

export const oauth2 = new Elysia()
  .model({
    Autocomplete: AutocompleteSchema,
    ExpiringBaseGrantModel: ExpiringBaseGrantModelSchema,
    GenericError: GenericErrorSchema,
    PaginatedExpiringBaseGrantModelList: PaginatedExpiringBaseGrantModelListSchema,
    PaginatedTokenModelList: PaginatedTokenModelListSchema,
    Pagination: PaginationSchema,
    PartialGroup: PartialGroupSchema,
    Provider: ProviderSchema,
    Role: RoleSchema,
    TokenModel: TokenModelSchema,
    UsedBy: UsedBySchema,
    UsedByActionEnum: UsedByActionEnumSchema,
    User: UserSchema,
    UserTypeEnum: UserTypeEnumSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/oauth2/access_tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: Oauth2Model.oauth2_access_tokens_listQuery,
    response: { 200: 'PaginatedTokenModelList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['oauth2'],
      description: 'AccessToken Viewset',
      operationId: 'oauth2_access_tokens_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/oauth2/access_tokens/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: Oauth2Model.oauth2_access_tokens_retrieveParams,
    response: { 200: 'TokenModel', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['oauth2'],
      description: 'AccessToken Viewset',
      operationId: 'oauth2_access_tokens_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/oauth2/access_tokens/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: Oauth2Model.oauth2_access_tokens_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['oauth2'],
      description: 'AccessToken Viewset',
      operationId: 'oauth2_access_tokens_destroy',
      security: [{ authentik: [] }],
    },
  })
  .get('/oauth2/access_tokens/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: Oauth2Model.oauth2_access_tokens_used_by_listParams,
    response: {
      200: Oauth2Model.oauth2_access_tokens_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['oauth2'],
      description: 'Get a list of all objects that use this object',
      operationId: 'oauth2_access_tokens_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/oauth2/authorization_codes', ({ query }) => { throw new Error('Not implemented') }, {
    query: Oauth2Model.oauth2_authorization_codes_listQuery,
    response: {
      200: 'PaginatedExpiringBaseGrantModelList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['oauth2'],
      description: 'AuthorizationCode Viewset',
      operationId: 'oauth2_authorization_codes_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/oauth2/authorization_codes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: Oauth2Model.oauth2_authorization_codes_retrieveParams,
    response: { 200: 'ExpiringBaseGrantModel', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['oauth2'],
      description: 'AuthorizationCode Viewset',
      operationId: 'oauth2_authorization_codes_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/oauth2/authorization_codes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: Oauth2Model.oauth2_authorization_codes_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['oauth2'],
      description: 'AuthorizationCode Viewset',
      operationId: 'oauth2_authorization_codes_destroy',
      security: [{ authentik: [] }],
    },
  })
  .get('/oauth2/authorization_codes/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: Oauth2Model.oauth2_authorization_codes_used_by_listParams,
    response: {
      200: Oauth2Model.oauth2_authorization_codes_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['oauth2'],
      description: 'Get a list of all objects that use this object',
      operationId: 'oauth2_authorization_codes_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/oauth2/refresh_tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: Oauth2Model.oauth2_refresh_tokens_listQuery,
    response: { 200: 'PaginatedTokenModelList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['oauth2'],
      description: 'RefreshToken Viewset',
      operationId: 'oauth2_refresh_tokens_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/oauth2/refresh_tokens/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: Oauth2Model.oauth2_refresh_tokens_retrieveParams,
    response: { 200: 'TokenModel', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['oauth2'],
      description: 'RefreshToken Viewset',
      operationId: 'oauth2_refresh_tokens_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/oauth2/refresh_tokens/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: Oauth2Model.oauth2_refresh_tokens_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['oauth2'],
      description: 'RefreshToken Viewset',
      operationId: 'oauth2_refresh_tokens_destroy',
      security: [{ authentik: [] }],
    },
  })
  .get('/oauth2/refresh_tokens/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: Oauth2Model.oauth2_refresh_tokens_used_by_listParams,
    response: {
      200: Oauth2Model.oauth2_refresh_tokens_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['oauth2'],
      description: 'Get a list of all objects that use this object',
      operationId: 'oauth2_refresh_tokens_used_by_list',
      security: [{ authentik: [] }],
    },
  })
