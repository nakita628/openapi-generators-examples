import { Elysia, t } from 'elysia'
import {
  ApiKeySchema,
  ApiKeyAutomatedTopupSchema,
  ApiKeyCurrentPurchaseSchema,
  ApiKeyDailyLimitSchema,
  ApiKeyDatasetsSchema,
  ApiKeyDetailsSchema,
  ApiKeyDetailsResponseSchema,
  ApiKeyIndividualLimitSchema,
  ApiKeyNotificationsSchema,
  ApiKeyResponseSchema,
  ApiKeyUsageResponseSchema,
  AvailableContextsSchema,
  BadRequestResponseSchema,
  ConfigSchema,
  ConfigNewParamSchema,
  ConfigResponseSchema,
  ConfigUpdateParamSchema,
  ConfigsResponseSchema,
  ContextSchema,
  ErrorResponseSchema,
  KeyUsageResultSchema,
  LicenseeSchema,
  LicenseeEditableSchema,
  LicenseeResponseSchema,
  LicenseesResponseSchema,
  NoContextSchema,
  NotFoundResponseSchema,
  UnauthorizedResponseSchema,
} from '../../components/schemas'
import { KeysModel } from './model'

export const keys = new Elysia()
  .model({
    ApiKey: ApiKeySchema,
    ApiKeyAutomatedTopup: ApiKeyAutomatedTopupSchema,
    ApiKeyCurrentPurchase: ApiKeyCurrentPurchaseSchema,
    ApiKeyDailyLimit: ApiKeyDailyLimitSchema,
    ApiKeyDatasets: ApiKeyDatasetsSchema,
    ApiKeyDetails: ApiKeyDetailsSchema,
    ApiKeyDetailsResponse: ApiKeyDetailsResponseSchema,
    ApiKeyIndividualLimit: ApiKeyIndividualLimitSchema,
    ApiKeyNotifications: ApiKeyNotificationsSchema,
    ApiKeyResponse: ApiKeyResponseSchema,
    ApiKeyUsageResponse: ApiKeyUsageResponseSchema,
    AvailableContexts: AvailableContextsSchema,
    BadRequestResponse: BadRequestResponseSchema,
    Config: ConfigSchema,
    ConfigNewParam: ConfigNewParamSchema,
    ConfigResponse: ConfigResponseSchema,
    ConfigUpdateParam: ConfigUpdateParamSchema,
    ConfigsResponse: ConfigsResponseSchema,
    Context: ContextSchema,
    ErrorResponse: ErrorResponseSchema,
    KeyUsageResult: KeyUsageResultSchema,
    Licensee: LicenseeSchema,
    LicenseeEditable: LicenseeEditableSchema,
    LicenseeResponse: LicenseeResponseSchema,
    LicenseesResponse: LicenseesResponseSchema,
    NoContext: NoContextSchema,
    NotFoundResponse: NotFoundResponseSchema,
    UnauthorizedResponse: UnauthorizedResponseSchema,
  })
  .get('/keys/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeysModel.KeyAvailabilityParams,
    response: { 200: 'ApiKeyResponse', 404: 'ErrorResponse' },
    detail: {
      tags: ['Keys'],
      summary: 'Availability',
      description:
        'Returns public information on key. Currently only returns whether the key is currently useable via the `available` property. Use this to discover if the key is useable before making further requests.\n\nYou may pass both API Keys (beginning `ak_`) and Sub-licensed Keys (beginning `sl_`).\n## Testing\n\nTo test your implementation of our API, you may use the following test keys.\n\n- **iddqd** Availability will return as `true`\n- **idkfa** Availability will return as `false`\n\n',
      operationId: 'KeyAvailability',
    },
  })
  .get('/keys/:key/configs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KeysModel.ListConfigsParams,
    query: KeysModel.ListConfigsQuery,
    response: { 200: 'ConfigsResponse', 400: 'BadRequestResponse', 401: 'UnauthorizedResponse' },
    detail: {
      tags: ['Configs'],
      summary: 'List',
      description: 'Lists configurations associated with a key',
      operationId: 'ListConfigs',
    },
  })
  .post('/keys/:key/configs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: KeysModel.CreateConfigParams,
    query: KeysModel.CreateConfigQuery,
    body: 'ConfigNewParam',
    response: { 200: 'ConfigResponse', 400: 'BadRequestResponse', 401: 'UnauthorizedResponse' },
    detail: {
      tags: ['Configs'],
      summary: 'Create',
      description: 'Create a config',
      operationId: 'CreateConfig',
    },
  })
  .get('/keys/:key/configs/:config', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeysModel.RetrieveConfigParams,
    response: { 200: 'ConfigResponse', 400: 'BadRequestResponse', 404: 'NotFoundResponse' },
    detail: {
      tags: ['Configs'],
      summary: 'Retrieve',
      description: 'Retrieve config object by name',
      operationId: 'RetrieveConfig',
    },
  })
  .post('/keys/:key/configs/:config', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: KeysModel.UpdateConfigParams,
    query: KeysModel.UpdateConfigQuery,
    body: 'ConfigUpdateParam',
    response: {
      200: 'ConfigResponse',
      400: 'BadRequestResponse',
      401: 'UnauthorizedResponse',
      404: 'NotFoundResponse',
    },
    detail: {
      tags: ['Configs'],
      summary: 'Update',
      description: 'Updates configuration object',
      operationId: 'UpdateConfig',
    },
  })
  .delete('/keys/:key/configs/:config', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KeysModel.DeleteConfigParams,
    query: KeysModel.DeleteConfigQuery,
    response: {
      200: KeysModel.DeleteConfigResponse200,
      400: 'BadRequestResponse',
      401: 'UnauthorizedResponse',
      404: 'NotFoundResponse',
    },
    detail: {
      tags: ['Configs'],
      summary: 'Delete',
      description: 'Permanently deletes a configuration object.',
      operationId: 'DeleteConfig',
    },
  })
  .get('/keys/:key/details', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KeysModel.KeyDetailsParams,
    query: KeysModel.KeyDetailsQuery,
    response: { 200: 'ApiKeyDetailsResponse', 401: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: {
      tags: ['Keys'],
      summary: 'Details',
      description:
        'Returns private data on the key including remaining lookups, available datasets and usage limits.\n',
      operationId: 'KeyDetails',
    },
  })
  .get('/keys/:key/licensees', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KeysModel.ListLicenseesParams,
    query: KeysModel.ListLicenseesQuery,
    response: { 200: 'LicenseesResponse', 400: 'BadRequestResponse' },
    detail: {
      tags: ['Licensees'],
      summary: 'List',
      description: 'Returns a list of licensees for a key.',
      operationId: 'ListLicensees',
    },
  })
  .post('/keys/:key/licensees', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: KeysModel.CreateLicenseeParams,
    query: KeysModel.CreateLicenseeQuery,
    body: 'LicenseeEditable',
    response: { 200: 'LicenseeResponse', 400: 'BadRequestResponse' },
    detail: {
      tags: ['Licensees'],
      summary: 'Create',
      description: 'Create a licensee for the specified API Key.',
      operationId: 'CreateLicensee',
    },
  })
  .get('/keys/:key/licensees/:licensee', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KeysModel.RetrieveLicenseeParams,
    query: KeysModel.RetrieveLicenseeQuery,
    response: { 200: 'LicenseeResponse', 400: 'BadRequestResponse' },
    detail: {
      tags: ['Licensees'],
      summary: 'Retrieve',
      description: 'Returns licensee information as identified by the licensee key.',
      operationId: 'RetrieveLicensee',
    },
  })
  .put('/keys/:key/licensees/:licensee', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: KeysModel.UpdateLicenseeParams,
    query: KeysModel.UpdateLicenseeQuery,
    body: 'LicenseeEditable',
    response: { 200: 'LicenseeResponse', 400: 'BadRequestResponse' },
    detail: {
      tags: ['Licensees'],
      summary: 'Update',
      description: 'Update Licensee',
      operationId: 'UpdateLicensee',
    },
  })
  .delete('/keys/:key/licensees/:licensee', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KeysModel.DeleteLicenseeParams,
    query: KeysModel.DeleteLicenseeQuery,
    response: { 200: KeysModel.DeleteLicenseeResponse200, 400: 'BadRequestResponse' },
    detail: {
      tags: ['Licensees'],
      summary: 'Cancel',
      description:
        'Cancels a licensee key. This renders a licensee unusable. This action can be reversed if you get in contact with us.',
      operationId: 'DeleteLicensee',
    },
  })
  .get('/keys/:key/lookups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KeysModel.KeyLogsParams,
    query: KeysModel.KeyLogsQuery,
    response: { 200: t.Void(), 400: 'BadRequestResponse' },
    detail: {
      tags: ['Keys'],
      summary: 'Logs (CSV)',
      description:
        'Reports lookup information on a key for paid lookups.\n\nThis method requires a `user_token`, which can be found on your [accounts page](https://ideal-postcodes.co.uk/account).\n\nA maximum interval of 90 days can be provided for analysis. If no start or end date is provided, the last 21 days will be used as the default interval.\n\n## Download Usage History (CSV)\n\n`GET /keys/:key/lookups`\n\nReturns a CSV download of lookups performed and associated information.\n\nNote that the Content-Type returned will be CSV (text/csv). For a non 200 response, the `Content-Type` will revert to JSON with the error code and message embedded.\n\n## Data Redaction\n\nPersonally Identifiable Data (PII) caught in this your usage log (including IP, search term and URL data) will be redacted on a weekly basis.\n\nBy default, PII will be redacted if it is older than 21 days. This timeframe can be configured from your dashboard.\n\nYou may prevent PII collection altogether by setting the interval to `0` days.\n',
      operationId: 'KeyLogs',
    },
  })
  .get('/keys/:key/usage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KeysModel.KeyUsageParams,
    query: KeysModel.KeyUsageQuery,
    response: { 200: 'ApiKeyUsageResponse', 400: 'BadRequestResponse' },
    detail: {
      tags: ['Keys'],
      summary: 'Usage Stats',
      description:
        'Reports the number of lookups consumed on a key for a range of days.\n\nA maximum interval of 90 days can be provided for analysis. If no start or end date is provided, the last 21 days will be used as the default interval.\n',
      operationId: 'KeyUsage',
    },
  })
