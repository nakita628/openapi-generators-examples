import { Elysia } from 'elysia'
import {
  OperationSchema,
  StatusSchema,
  V2AndroidApplicationSchema,
  V2AndroidKeyRestrictionsSchema,
  V2ApiTargetSchema,
  V2BrowserKeyRestrictionsSchema,
  V2GetKeyStringResponseSchema,
  V2IosKeyRestrictionsSchema,
  V2KeySchema,
  V2ListKeysResponseSchema,
  V2LookupKeyResponseSchema,
  V2RestrictionsSchema,
  V2ServerKeyRestrictionsSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    Operation: OperationSchema,
    Status: StatusSchema,
    V2AndroidApplication: V2AndroidApplicationSchema,
    V2AndroidKeyRestrictions: V2AndroidKeyRestrictionsSchema,
    V2ApiTarget: V2ApiTargetSchema,
    V2BrowserKeyRestrictions: V2BrowserKeyRestrictionsSchema,
    V2GetKeyStringResponse: V2GetKeyStringResponseSchema,
    V2IosKeyRestrictions: V2IosKeyRestrictionsSchema,
    V2Key: V2KeySchema,
    V2ListKeysResponse: V2ListKeysResponseSchema,
    V2LookupKeyResponse: V2LookupKeyResponseSchema,
    V2Restrictions: V2RestrictionsSchema,
    V2ServerKeyRestrictions: V2ServerKeyRestrictionsSchema,
  })
  .get('/v2/keys:lookupKey', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.apikeysKeysLookupKeyQuery,
    response: { 200: 'V2LookupKeyResponse' },
    detail: {
      tags: ['keys'],
      description:
        'Find the parent project and resource name of the API key that matches the key string in the request. If the API key has been purged, resource name will not be set. The service account must have the `apikeys.keys.lookup` permission on the parent project.',
      operationId: 'apikeys.keys.lookupKey',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .get('/v2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.apikeysProjectsLocationsKeysGetParams,
    query: V2Model.apikeysProjectsLocationsKeysGetQuery,
    response: { 200: 'V2Key' },
    detail: {
      tags: ['projects'],
      description:
        "Gets the metadata for an API key. The key string of the API key isn't included in the response. NOTE: Key is a global resource; hence the only supported value for location is `global`.",
      operationId: 'apikeys.projects.locations.keys.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .delete('/v2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.apikeysProjectsLocationsKeysDeleteParams,
    query: V2Model.apikeysProjectsLocationsKeysDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes an API key. Deleted key can be retrieved within 30 days of deletion. Afterward, key will be purged from the project. NOTE: Key is a global resource; hence the only supported value for location is `global`.',
      operationId: 'apikeys.projects.locations.keys.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v2/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.apikeysProjectsLocationsKeysPatchParams,
    query: V2Model.apikeysProjectsLocationsKeysPatchQuery,
    body: 'V2Key',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        "Patches the modifiable fields of an API key. The key string of the API key isn't included in the response. NOTE: Key is a global resource; hence the only supported value for location is `global`.",
      operationId: 'apikeys.projects.locations.keys.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/keyString', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.apikeysProjectsLocationsKeysGetKeyStringParams,
    query: V2Model.apikeysProjectsLocationsKeysGetKeyStringQuery,
    response: { 200: 'V2GetKeyStringResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Get the key string for an API key. NOTE: Key is a global resource; hence the only supported value for location is `global`.',
      operationId: 'apikeys.projects.locations.keys.getKeyString',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .get('/v2/:parent/keys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.apikeysProjectsLocationsKeysListParams,
    query: V2Model.apikeysProjectsLocationsKeysListQuery,
    response: { 200: 'V2ListKeysResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists the API keys owned by a project. The key string of the API key isn't included in the response. NOTE: Key is a global resource; hence the only supported value for location is `global`.",
      operationId: 'apikeys.projects.locations.keys.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/v2/:parent/keys', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.apikeysProjectsLocationsKeysCreateParams,
    query: V2Model.apikeysProjectsLocationsKeysCreateQuery,
    body: 'V2Key',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new API key. NOTE: Key is a global resource; hence the only supported value for location is `global`.',
      operationId: 'apikeys.projects.locations.keys.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
