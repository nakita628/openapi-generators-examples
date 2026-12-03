import { Elysia, t } from 'elysia'
import {
  DeletedShareSchema,
  LookupSchema,
  OCSMetaSchema,
  RemoteShareSchema,
  ShareSchema,
  ShareeSchema,
  ShareeCircleSchema,
  ShareeEmailSchema,
  ShareeGroupSchema,
  ShareeLookupSchema,
  ShareeRemoteSchema,
  ShareeRemoteGroupSchema,
  ShareeRoomSchema,
  ShareeUserSchema,
  ShareeValueSchema,
  ShareesRecommendedResultSchema,
  ShareesSearchResultSchema,
} from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({
    DeletedShare: DeletedShareSchema,
    Lookup: LookupSchema,
    OCSMeta: OCSMetaSchema,
    RemoteShare: RemoteShareSchema,
    Share: ShareSchema,
    Sharee: ShareeSchema,
    ShareeCircle: ShareeCircleSchema,
    ShareeEmail: ShareeEmailSchema,
    ShareeGroup: ShareeGroupSchema,
    ShareeLookup: ShareeLookupSchema,
    ShareeRemote: ShareeRemoteSchema,
    ShareeRemoteGroup: ShareeRemoteGroupSchema,
    ShareeRoom: ShareeRoomSchema,
    ShareeUser: ShareeUserSchema,
    ShareeValue: ShareeValueSchema,
    ShareesRecommendedResult: ShareesRecommendedResultSchema,
    ShareesSearchResult: ShareesSearchResultSchema,
  })
  .get('/ocs/v2.php/apps/files_sharing/api/v1/shares', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.shareapiGetSharesQuery,
    headers: OcsModel.shareapiGetSharesHeaders,
    response: {
      200: OcsModel.shareapiGetSharesResponse200,
      401: OcsModel.shareapiGetSharesResponse401,
      404: OcsModel.shareapiGetSharesResponse404,
    },
    detail: {
      tags: ['shareapi'],
      summary: 'Get shares of the current user',
      operationId: 'shareapi-get-shares',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/files_sharing/api/v1/shares', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.shareapiCreateShareHeaders,
    body: OcsModel.shareapiCreateShareBody,
    response: {
      200: OcsModel.shareapiCreateShareResponse200,
      400: OcsModel.shareapiCreateShareResponse400,
      401: OcsModel.shareapiCreateShareResponse401,
      403: OcsModel.shareapiCreateShareResponse403,
      404: OcsModel.shareapiCreateShareResponse404,
    },
    detail: {
      tags: ['shareapi'],
      summary: 'Create a share',
      operationId: 'shareapi-create-share',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/files_sharing/api/v1/shares/inherited', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.shareapiGetInheritedSharesQuery,
    headers: OcsModel.shareapiGetInheritedSharesHeaders,
    response: {
      200: OcsModel.shareapiGetInheritedSharesResponse200,
      401: OcsModel.shareapiGetInheritedSharesResponse401,
      404: OcsModel.shareapiGetInheritedSharesResponse404,
      500: t.Void(),
    },
    detail: {
      tags: ['shareapi'],
      summary: 'Get all shares relative to a file, including parent folders shares rights',
      operationId: 'shareapi-get-inherited-shares',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/files_sharing/api/v1/shares/pending', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.shareapiPendingSharesHeaders,
    response: {
      200: OcsModel.shareapiPendingSharesResponse200,
      401: OcsModel.shareapiPendingSharesResponse401,
    },
    detail: {
      tags: ['shareapi'],
      summary: 'Get all shares that are still pending',
      operationId: 'shareapi-pending-shares',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/files_sharing/api/v1/shares/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.shareapiGetShareParams,
    query: OcsModel.shareapiGetShareQuery,
    headers: OcsModel.shareapiGetShareHeaders,
    response: {
      200: OcsModel.shareapiGetShareResponse200,
      401: OcsModel.shareapiGetShareResponse401,
      404: OcsModel.shareapiGetShareResponse404,
    },
    detail: {
      tags: ['shareapi'],
      summary: 'Get a specific share by id',
      operationId: 'shareapi-get-share',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/apps/files_sharing/api/v1/shares/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.shareapiUpdateShareParams,
    headers: OcsModel.shareapiUpdateShareHeaders,
    body: OcsModel.shareapiUpdateShareBody,
    response: {
      200: OcsModel.shareapiUpdateShareResponse200,
      400: OcsModel.shareapiUpdateShareResponse400,
      401: OcsModel.shareapiUpdateShareResponse401,
      403: OcsModel.shareapiUpdateShareResponse403,
      404: OcsModel.shareapiUpdateShareResponse404,
    },
    detail: {
      tags: ['shareapi'],
      summary: 'Update a share',
      operationId: 'shareapi-update-share',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/files_sharing/api/v1/shares/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.shareapiDeleteShareParams,
    headers: OcsModel.shareapiDeleteShareHeaders,
    response: {
      200: OcsModel.shareapiDeleteShareResponse200,
      401: OcsModel.shareapiDeleteShareResponse401,
      403: OcsModel.shareapiDeleteShareResponse403,
      404: OcsModel.shareapiDeleteShareResponse404,
    },
    detail: {
      tags: ['shareapi'],
      summary: 'Delete a share',
      operationId: 'shareapi-delete-share',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/:id/send-email',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.shareapiSendShareEmailParams,
      headers: OcsModel.shareapiSendShareEmailHeaders,
      body: OcsModel.shareapiSendShareEmailBody,
      response: {
        200: OcsModel.shareapiSendShareEmailResponse200,
        400: OcsModel.shareapiSendShareEmailResponse400,
        401: OcsModel.shareapiSendShareEmailResponse401,
        403: OcsModel.shareapiSendShareEmailResponse403,
        404: OcsModel.shareapiSendShareEmailResponse404,
      },
      detail: {
        tags: ['shareapi'],
        summary:
          'Send a mail notification again for a share. The mail_send option must be enabled for the given share.',
        operationId: 'shareapi-send-share-email',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post('/ocs/v2.php/apps/files_sharing/api/v1/shares/pending/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.shareapiAcceptShareParams,
    headers: OcsModel.shareapiAcceptShareHeaders,
    response: {
      200: OcsModel.shareapiAcceptShareResponse200,
      400: OcsModel.shareapiAcceptShareResponse400,
      401: OcsModel.shareapiAcceptShareResponse401,
      404: OcsModel.shareapiAcceptShareResponse404,
    },
    detail: {
      tags: ['shareapi'],
      summary: 'Accept a share',
      operationId: 'shareapi-accept-share',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/files_sharing/api/v1/deletedshares', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.deletedShareapiIndexHeaders,
    response: {
      200: OcsModel.deletedShareapiIndexResponse200,
      401: OcsModel.deletedShareapiIndexResponse401,
    },
    detail: {
      tags: ['deleted_shareapi'],
      summary: 'Get a list of all deleted shares',
      operationId: 'deleted_shareapi-index',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/files_sharing/api/v1/deletedshares/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.deletedShareapiUndeleteParams,
    headers: OcsModel.deletedShareapiUndeleteHeaders,
    response: {
      200: OcsModel.deletedShareapiUndeleteResponse200,
      401: OcsModel.deletedShareapiUndeleteResponse401,
      404: OcsModel.deletedShareapiUndeleteResponse404,
    },
    detail: {
      tags: ['deleted_shareapi'],
      summary: 'Undelete a deleted share',
      operationId: 'deleted_shareapi-undelete',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/files_sharing/api/v1/sharees', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.shareesapiSearchQuery,
    headers: OcsModel.shareesapiSearchHeaders,
    response: {
      200: OcsModel.shareesapiSearchResponse200,
      400: OcsModel.shareesapiSearchResponse400,
      401: OcsModel.shareesapiSearchResponse401,
    },
    detail: {
      tags: ['shareesapi'],
      summary: 'Search for sharees',
      operationId: 'shareesapi-search',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/files_sharing/api/v1/sharees_recommended', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.shareesapiFindRecommendedQuery,
    headers: OcsModel.shareesapiFindRecommendedHeaders,
    response: {
      200: OcsModel.shareesapiFindRecommendedResponse200,
      401: OcsModel.shareesapiFindRecommendedResponse401,
    },
    detail: {
      tags: ['shareesapi'],
      summary: 'Find recommended sharees',
      operationId: 'shareesapi-find-recommended',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/files_sharing/api/v1/remote_shares', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.remoteGetSharesHeaders,
    response: {
      200: OcsModel.remoteGetSharesResponse200,
      401: OcsModel.remoteGetSharesResponse401,
    },
    detail: {
      tags: ['remote'],
      summary: 'Get a list of accepted remote shares',
      operationId: 'remote-get-shares',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.remoteGetOpenSharesHeaders,
    response: {
      200: OcsModel.remoteGetOpenSharesResponse200,
      401: OcsModel.remoteGetOpenSharesResponse401,
    },
    detail: {
      tags: ['remote'],
      summary: 'Get list of pending remote shares',
      operationId: 'remote-get-open-shares',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post(
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending/:id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.remoteAcceptShareParams,
      headers: OcsModel.remoteAcceptShareHeaders,
      response: {
        200: OcsModel.remoteAcceptShareResponse200,
        401: OcsModel.remoteAcceptShareResponse401,
        404: OcsModel.remoteAcceptShareResponse404,
      },
      detail: {
        tags: ['remote'],
        summary: 'Accept a remote share.',
        operationId: 'remote-accept-share',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending/:id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.remoteDeclineShareParams,
      headers: OcsModel.remoteDeclineShareHeaders,
      response: {
        200: OcsModel.remoteDeclineShareResponse200,
        401: OcsModel.remoteDeclineShareResponse401,
        404: OcsModel.remoteDeclineShareResponse404,
      },
      detail: {
        tags: ['remote'],
        summary: 'Decline a remote share.',
        operationId: 'remote-decline-share',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get('/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.remoteGetShareParams,
    headers: OcsModel.remoteGetShareHeaders,
    response: {
      200: OcsModel.remoteGetShareResponse200,
      401: OcsModel.remoteGetShareResponse401,
      404: OcsModel.remoteGetShareResponse404,
    },
    detail: {
      tags: ['remote'],
      summary: 'Get info of a remote share',
      operationId: 'remote-get-share',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.remoteUnshareParams,
    headers: OcsModel.remoteUnshareHeaders,
    response: {
      200: OcsModel.remoteUnshareResponse200,
      401: OcsModel.remoteUnshareResponse401,
      403: OcsModel.remoteUnshareResponse403,
      404: OcsModel.remoteUnshareResponse404,
    },
    detail: {
      tags: ['remote'],
      summary: 'Unshare a remote share',
      operationId: 'remote-unshare',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/files_sharing/api/v1/token', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.shareapiGenerateTokenHeaders,
    response: {
      200: OcsModel.shareapiGenerateTokenResponse200,
      401: OcsModel.shareapiGenerateTokenResponse401,
    },
    detail: {
      tags: ['shareapi'],
      summary: 'Get a unique share token',
      operationId: 'shareapi-generate-token',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
