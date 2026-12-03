import { Elysia } from 'elysia'
import {
  GoogleCloudResourcesettingsV1ListSettingsResponseSchema,
  GoogleCloudResourcesettingsV1SettingSchema,
  GoogleCloudResourcesettingsV1SettingMetadataSchema,
  GoogleCloudResourcesettingsV1ValueSchema,
  GoogleCloudResourcesettingsV1ValueEnumValueSchema,
  GoogleCloudResourcesettingsV1ValueStringMapSchema,
  GoogleCloudResourcesettingsV1ValueStringSetSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    GoogleCloudResourcesettingsV1ListSettingsResponse:
      GoogleCloudResourcesettingsV1ListSettingsResponseSchema,
    GoogleCloudResourcesettingsV1Setting: GoogleCloudResourcesettingsV1SettingSchema,
    GoogleCloudResourcesettingsV1SettingMetadata:
      GoogleCloudResourcesettingsV1SettingMetadataSchema,
    GoogleCloudResourcesettingsV1Value: GoogleCloudResourcesettingsV1ValueSchema,
    GoogleCloudResourcesettingsV1ValueEnumValue: GoogleCloudResourcesettingsV1ValueEnumValueSchema,
    GoogleCloudResourcesettingsV1ValueStringMap: GoogleCloudResourcesettingsV1ValueStringMapSchema,
    GoogleCloudResourcesettingsV1ValueStringSet: GoogleCloudResourcesettingsV1ValueStringSetSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.resourcesettingsProjectsSettingsGetParams,
    query: V1Model.resourcesettingsProjectsSettingsGetQuery,
    response: { 200: 'GoogleCloudResourcesettingsV1Setting' },
    detail: {
      tags: ['projects'],
      description:
        'Returns a specified setting. Returns a `google.rpc.Status` with `google.rpc.Code.NOT_FOUND` if the setting does not exist.',
      operationId: 'resourcesettings.projects.settings.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.resourcesettingsProjectsSettingsPatchParams,
    query: V1Model.resourcesettingsProjectsSettingsPatchQuery,
    body: 'GoogleCloudResourcesettingsV1Setting',
    response: { 200: 'GoogleCloudResourcesettingsV1Setting' },
    detail: {
      tags: ['projects'],
      description:
        'Updates a specified setting. Returns a `google.rpc.Status` with `google.rpc.Code.NOT_FOUND` if the setting does not exist. Returns a `google.rpc.Status` with `google.rpc.Code.FAILED_PRECONDITION` if the setting is flagged as read only. Returns a `google.rpc.Status` with `google.rpc.Code.ABORTED` if the etag supplied in the request does not match the persisted etag of the setting value. On success, the response will contain only `name`, `local_value` and `etag`. The `metadata` and `effective_value` cannot be updated through this API. Note: the supplied setting will perform a full overwrite of the `local_value` field.',
      operationId: 'resourcesettings.projects.settings.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.resourcesettingsProjectsSettingsListParams,
    query: V1Model.resourcesettingsProjectsSettingsListQuery,
    response: { 200: 'GoogleCloudResourcesettingsV1ListSettingsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all the settings that are available on the Cloud resource `parent`.',
      operationId: 'resourcesettings.projects.settings.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
