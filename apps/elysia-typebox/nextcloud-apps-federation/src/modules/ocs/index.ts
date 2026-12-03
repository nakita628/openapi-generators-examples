import { Elysia } from 'elysia'
import { OCSMetaSchema } from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({ OCSMeta: OCSMetaSchema })
  .get('/ocs/v2.php/apps/federation/api/v1/shared-secret', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.ocsAuthapiGetSharedSecretLegacyQuery,
    headers: OcsModel.ocsAuthapiGetSharedSecretLegacyHeaders,
    response: {
      200: OcsModel.ocsAuthapiGetSharedSecretLegacyResponse200,
      403: OcsModel.ocsAuthapiGetSharedSecretLegacyResponse403,
    },
    detail: {
      tags: ['ocs_authapi'],
      summary: 'Create shared secret and return it, for legacy end-points',
      operationId: 'ocs_authapi-get-shared-secret-legacy',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/federation/api/v1/request-shared-secret', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.ocsAuthapiRequestSharedSecretLegacyHeaders,
    body: OcsModel.ocsAuthapiRequestSharedSecretLegacyBody,
    response: {
      200: OcsModel.ocsAuthapiRequestSharedSecretLegacyResponse200,
      403: OcsModel.ocsAuthapiRequestSharedSecretLegacyResponse403,
    },
    detail: {
      tags: ['ocs_authapi'],
      summary: 'Request received to ask remote server for a shared secret, for legacy end-points',
      operationId: 'ocs_authapi-request-shared-secret-legacy',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/cloud/shared-secret', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.ocsAuthapiGetSharedSecretQuery,
    headers: OcsModel.ocsAuthapiGetSharedSecretHeaders,
    response: {
      200: OcsModel.ocsAuthapiGetSharedSecretResponse200,
      403: OcsModel.ocsAuthapiGetSharedSecretResponse403,
    },
    detail: {
      tags: ['ocs_authapi'],
      summary: 'Create shared secret and return it',
      operationId: 'ocs_authapi-get-shared-secret',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/cloud/shared-secret', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.ocsAuthapiRequestSharedSecretHeaders,
    body: OcsModel.ocsAuthapiRequestSharedSecretBody,
    response: {
      200: OcsModel.ocsAuthapiRequestSharedSecretResponse200,
      403: OcsModel.ocsAuthapiRequestSharedSecretResponse403,
    },
    detail: {
      tags: ['ocs_authapi'],
      summary: 'Request received to ask remote server for a shared secret',
      operationId: 'ocs_authapi-request-shared-secret',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/federation/trusted-servers', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.settingsGetServersHeaders,
    response: {
      200: OcsModel.settingsGetServersResponse200,
      401: OcsModel.settingsGetServersResponse401,
      403: OcsModel.settingsGetServersResponse403,
    },
    detail: {
      tags: ['settings'],
      summary: 'List all trusted servers',
      description: 'This endpoint requires admin access',
      operationId: 'settings-get-servers',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/federation/trusted-servers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.settingsAddServerHeaders,
    body: OcsModel.settingsAddServerBody,
    response: {
      200: OcsModel.settingsAddServerResponse200,
      401: OcsModel.settingsAddServerResponse401,
      403: OcsModel.settingsAddServerResponse403,
      404: OcsModel.settingsAddServerResponse404,
      409: OcsModel.settingsAddServerResponse409,
    },
    detail: {
      tags: ['settings'],
      summary: 'Add server to the list of trusted Nextcloud servers',
      description: 'This endpoint requires admin access',
      operationId: 'settings-add-server',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/federation/trusted-servers/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.settingsRemoveServerParams,
    headers: OcsModel.settingsRemoveServerHeaders,
    response: {
      200: OcsModel.settingsRemoveServerResponse200,
      401: OcsModel.settingsRemoveServerResponse401,
      403: OcsModel.settingsRemoveServerResponse403,
      404: OcsModel.settingsRemoveServerResponse404,
    },
    detail: {
      tags: ['settings'],
      summary: 'Add server to the list of trusted Nextcloud servers',
      description: 'This endpoint requires admin access',
      operationId: 'settings-remove-server',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
