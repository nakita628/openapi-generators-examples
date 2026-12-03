import { Elysia, t } from 'elysia'
import {
  IconSchema,
  IconSVGSchema,
  IconURLSchema,
  OCSMetaSchema,
  PermissionSchema,
  PropertySchema,
  PropertyBooleanSchema,
  PropertyDateSchema,
  PropertyEnumSchema,
  PropertyPasswordSchema,
  PropertyStringSchema,
  RecipientSchema,
  ShareSchema,
  SourceSchema,
  StateSchema,
  UserSchema,
  UserStatusSchema,
} from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({
    Icon: IconSchema,
    IconSVG: IconSVGSchema,
    IconURL: IconURLSchema,
    OCSMeta: OCSMetaSchema,
    Permission: PermissionSchema,
    Property: PropertySchema,
    PropertyBoolean: PropertyBooleanSchema,
    PropertyDate: PropertyDateSchema,
    PropertyEnum: PropertyEnumSchema,
    PropertyPassword: PropertyPasswordSchema,
    PropertyString: PropertyStringSchema,
    Recipient: RecipientSchema,
    Share: ShareSchema,
    Source: SourceSchema,
    State: StateSchema,
    User: UserSchema,
    UserStatus: UserStatusSchema,
  })
  .get('/ocs/v2.php/apps/sharing/api/v1/recipients', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.apiV1SearchRecipientsQuery,
    headers: OcsModel.apiV1SearchRecipientsHeaders,
    response: {
      200: OcsModel.apiV1SearchRecipientsResponse200,
      400: OcsModel.apiV1SearchRecipientsResponse400,
      401: OcsModel.apiV1SearchRecipientsResponse401,
      404: OcsModel.apiV1SearchRecipientsResponse404,
    },
    detail: {
      tags: ['api_v1'],
      summary: 'Search for recipients that can be added to a share.',
      operationId: 'api_v1-search-recipients',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/sharing/api/v1/secret', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.apiV1GenerateSecretHeaders,
    response: { 200: OcsModel.apiV1GenerateSecretResponse200 },
    detail: {
      tags: ['api_v1'],
      summary: 'Generate a new secret.',
      operationId: 'api_v1-generate-secret',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/sharing/api/v1/share', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.apiV1CreateShareHeaders,
    response: {
      201: OcsModel.apiV1CreateShareResponse201,
      401: OcsModel.apiV1CreateShareResponse401,
    },
    detail: {
      tags: ['api_v1'],
      summary: 'Create a new share.',
      operationId: 'api_v1-create-share',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/apps/sharing/api/v1/share/:id/state', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.apiV1UpdateShareStateParams,
    headers: OcsModel.apiV1UpdateShareStateHeaders,
    body: OcsModel.apiV1UpdateShareStateBody,
    response: {
      200: OcsModel.apiV1UpdateShareStateResponse200,
      400: OcsModel.apiV1UpdateShareStateResponse400,
      401: OcsModel.apiV1UpdateShareStateResponse401,
      403: OcsModel.apiV1UpdateShareStateResponse403,
      404: OcsModel.apiV1UpdateShareStateResponse404,
    },
    detail: {
      tags: ['api_v1'],
      summary: 'Update the state of a share.',
      operationId: 'api_v1-update-share-state',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/apps/sharing/api/v1/share/:id/user-status', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.apiV1UpdateShareUserStatusParams,
    headers: OcsModel.apiV1UpdateShareUserStatusHeaders,
    body: OcsModel.apiV1UpdateShareUserStatusBody,
    response: {
      200: OcsModel.apiV1UpdateShareUserStatusResponse200,
      400: OcsModel.apiV1UpdateShareUserStatusResponse400,
      401: OcsModel.apiV1UpdateShareUserStatusResponse401,
      404: OcsModel.apiV1UpdateShareUserStatusResponse404,
    },
    detail: {
      tags: ['api_v1'],
      summary: 'Update the user status for a share.',
      operationId: 'api_v1-update-share-user-status',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/sharing/api/v1/share/:id/source', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.apiV1AddShareSourceParams,
    headers: OcsModel.apiV1AddShareSourceHeaders,
    body: OcsModel.apiV1AddShareSourceBody,
    response: {
      200: OcsModel.apiV1AddShareSourceResponse200,
      400: OcsModel.apiV1AddShareSourceResponse400,
      401: OcsModel.apiV1AddShareSourceResponse401,
      403: OcsModel.apiV1AddShareSourceResponse403,
      404: OcsModel.apiV1AddShareSourceResponse404,
    },
    detail: {
      tags: ['api_v1'],
      summary: 'Add a new source to a share.',
      operationId: 'api_v1-add-share-source',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/sharing/api/v1/share/:id/source', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.apiV1RemoveShareSourceParams,
    query: OcsModel.apiV1RemoveShareSourceQuery,
    headers: OcsModel.apiV1RemoveShareSourceHeaders,
    response: {
      200: OcsModel.apiV1RemoveShareSourceResponse200,
      401: OcsModel.apiV1RemoveShareSourceResponse401,
      403: OcsModel.apiV1RemoveShareSourceResponse403,
      404: OcsModel.apiV1RemoveShareSourceResponse404,
    },
    detail: {
      tags: ['api_v1'],
      summary: 'Remove an existing source from a share.',
      operationId: 'api_v1-remove-share-source',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/sharing/api/v1/share/:id/recipient', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.apiV1AddShareRecipientParams,
    headers: OcsModel.apiV1AddShareRecipientHeaders,
    body: OcsModel.apiV1AddShareRecipientBody,
    response: {
      200: OcsModel.apiV1AddShareRecipientResponse200,
      400: OcsModel.apiV1AddShareRecipientResponse400,
      401: OcsModel.apiV1AddShareRecipientResponse401,
      403: OcsModel.apiV1AddShareRecipientResponse403,
      404: OcsModel.apiV1AddShareRecipientResponse404,
    },
    detail: {
      tags: ['api_v1'],
      summary: 'Add a new recipient to a share.',
      operationId: 'api_v1-add-share-recipient',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/recipient',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.apiV1RemoveShareRecipientParams,
      query: OcsModel.apiV1RemoveShareRecipientQuery,
      headers: OcsModel.apiV1RemoveShareRecipientHeaders,
      response: {
        200: OcsModel.apiV1RemoveShareRecipientResponse200,
        401: OcsModel.apiV1RemoveShareRecipientResponse401,
        403: OcsModel.apiV1RemoveShareRecipientResponse403,
        404: OcsModel.apiV1RemoveShareRecipientResponse404,
      },
      detail: {
        tags: ['api_v1'],
        summary: 'Remove an existing recipient from a share.',
        operationId: 'api_v1-remove-share-recipient',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/recipient/secret',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.apiV1UpdateShareRecipientSecretParams,
      headers: OcsModel.apiV1UpdateShareRecipientSecretHeaders,
      body: OcsModel.apiV1UpdateShareRecipientSecretBody,
      response: {
        200: OcsModel.apiV1UpdateShareRecipientSecretResponse200,
        400: OcsModel.apiV1UpdateShareRecipientSecretResponse400,
        401: OcsModel.apiV1UpdateShareRecipientSecretResponse401,
        403: OcsModel.apiV1UpdateShareRecipientSecretResponse403,
        404: OcsModel.apiV1UpdateShareRecipientSecretResponse404,
      },
      detail: {
        tags: ['api_v1'],
        summary: 'Update the secret of a recipient.',
        operationId: 'api_v1-update-share-recipient-secret',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put('/ocs/v2.php/apps/sharing/api/v1/share/:id/property', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.apiV1UpdateSharePropertyParams,
    headers: OcsModel.apiV1UpdateSharePropertyHeaders,
    body: OcsModel.apiV1UpdateSharePropertyBody,
    response: {
      200: OcsModel.apiV1UpdateSharePropertyResponse200,
      400: OcsModel.apiV1UpdateSharePropertyResponse400,
      401: OcsModel.apiV1UpdateSharePropertyResponse401,
      403: OcsModel.apiV1UpdateSharePropertyResponse403,
      404: OcsModel.apiV1UpdateSharePropertyResponse404,
    },
    detail: {
      tags: ['api_v1'],
      summary: 'Update a property of a share.',
      operationId: 'api_v1-update-share-property',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/apps/sharing/api/v1/share/:id/permission', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.apiV1UpdateSharePermissionParams,
    headers: OcsModel.apiV1UpdateSharePermissionHeaders,
    body: OcsModel.apiV1UpdateSharePermissionBody,
    response: {
      200: OcsModel.apiV1UpdateSharePermissionResponse200,
      400: OcsModel.apiV1UpdateSharePermissionResponse400,
      401: OcsModel.apiV1UpdateSharePermissionResponse401,
      403: OcsModel.apiV1UpdateSharePermissionResponse403,
      404: OcsModel.apiV1UpdateSharePermissionResponse404,
    },
    detail: {
      tags: ['api_v1'],
      summary: 'Update a permission of a share.',
      operationId: 'api_v1-update-share-permission',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/recipient/permission',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.apiV1UpdateShareRecipientPermissionParams,
      headers: OcsModel.apiV1UpdateShareRecipientPermissionHeaders,
      body: OcsModel.apiV1UpdateShareRecipientPermissionBody,
      response: {
        200: OcsModel.apiV1UpdateShareRecipientPermissionResponse200,
        401: OcsModel.apiV1UpdateShareRecipientPermissionResponse401,
        403: OcsModel.apiV1UpdateShareRecipientPermissionResponse403,
        404: OcsModel.apiV1UpdateShareRecipientPermissionResponse404,
      },
      detail: {
        tags: ['api_v1'],
        summary: 'Update a permission for a recipient of a share.',
        operationId: 'api_v1-update-share-recipient-permission',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/permission/preset',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.apiV1SelectSharePermissionPresetParams,
      headers: OcsModel.apiV1SelectSharePermissionPresetHeaders,
      body: OcsModel.apiV1SelectSharePermissionPresetBody,
      response: {
        200: OcsModel.apiV1SelectSharePermissionPresetResponse200,
        400: OcsModel.apiV1SelectSharePermissionPresetResponse400,
        401: OcsModel.apiV1SelectSharePermissionPresetResponse401,
        403: OcsModel.apiV1SelectSharePermissionPresetResponse403,
        404: OcsModel.apiV1SelectSharePermissionPresetResponse404,
      },
      detail: {
        tags: ['api_v1'],
        summary: 'Select a permission preset for a share.',
        operationId: 'api_v1-select-share-permission-preset',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post('/ocs/v2.php/apps/sharing/api/v1/share/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.apiV1GetShareParams,
    headers: OcsModel.apiV1GetShareHeaders,
    body: OcsModel.apiV1GetShareBody,
    response: { 200: OcsModel.apiV1GetShareResponse200, 404: OcsModel.apiV1GetShareResponse404 },
    detail: {
      tags: ['api_v1'],
      summary: 'Get a share.',
      operationId: 'api_v1-get-share',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/sharing/api/v1/share/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.apiV1DeleteShareParams,
    headers: OcsModel.apiV1DeleteShareHeaders,
    response: {
      204: t.Void(),
      401: OcsModel.apiV1DeleteShareResponse401,
      403: OcsModel.apiV1DeleteShareResponse403,
      404: OcsModel.apiV1DeleteShareResponse404,
    },
    detail: {
      tags: ['api_v1'],
      summary: 'Delete a share.',
      operationId: 'api_v1-delete-share',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/sharing/api/v1/shares', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.apiV1GetSharesQuery,
    headers: OcsModel.apiV1GetSharesHeaders,
    response: {
      200: OcsModel.apiV1GetSharesResponse200,
      400: OcsModel.apiV1GetSharesResponse400,
      401: OcsModel.apiV1GetSharesResponse401,
    },
    detail: {
      tags: ['api_v1'],
      summary: 'Get multiple shares.',
      operationId: 'api_v1-get-shares',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
