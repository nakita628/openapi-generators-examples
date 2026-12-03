import { Elysia, t } from 'elysia'
import {
  AlertGroupingSettingSchema,
  ContentBasedAlertGroupingConfigurationSchema,
  ContentBasedIntelligentAlertGroupingConfigurationSchema,
  ReferenceSchema,
  ServiceReferenceSchema,
} from '../../components/schemas'
import { AlertGroupingSettingsModel } from './model'

export const alertGroupingSettings = new Elysia()
  .model({
    AlertGroupingSetting: AlertGroupingSettingSchema,
    ContentBasedAlertGroupingConfiguration: ContentBasedAlertGroupingConfigurationSchema,
    ContentBasedIntelligentAlertGroupingConfiguration:
      ContentBasedIntelligentAlertGroupingConfigurationSchema,
    Reference: ReferenceSchema,
    ServiceReference: ServiceReferenceSchema,
  })
  .get('/alert_grouping_settings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AlertGroupingSettingsModel.listAlertGroupingSettingsQuery,
    headers: AlertGroupingSettingsModel.listAlertGroupingSettingsHeaders,
    response: {
      200: AlertGroupingSettingsModel.listAlertGroupingSettingsResponse200,
      401: AlertGroupingSettingsModel.listAlertGroupingSettingsResponse401,
    },
    detail: {
      tags: ['Alert Grouping Settings'],
      summary: 'List alert grouping settings',
      description:
        'List all of your alert grouping settings including both single service settings and global content based settings.\n\nThe settings part of Alert Grouper service allows us to create Alert Grouping Settings and configs that are required to be used during grouping of the alerts.\n\nScoped OAuth requires: `services.read`\n',
      operationId: 'listAlertGroupingSettings',
    },
  })
  .post('/alert_grouping_settings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AlertGroupingSettingsModel.postAlertGroupingSettingsHeaders,
    body: AlertGroupingSettingsModel.postAlertGroupingSettingsBody,
    response: {
      201: AlertGroupingSettingsModel.postAlertGroupingSettingsResponse201,
      400: AlertGroupingSettingsModel.postAlertGroupingSettingsResponse400,
      401: AlertGroupingSettingsModel.postAlertGroupingSettingsResponse401,
      403: AlertGroupingSettingsModel.postAlertGroupingSettingsResponse403,
    },
    detail: {
      tags: ['Alert Grouping Settings'],
      summary: 'Create an Alert Grouping Setting',
      description:
        'Create a new Alert Grouping Setting.\n\nThe settings part of Alert Grouper service allows us to create Alert Grouping Settings and configs that are required to be used during grouping of the alerts.\n\nThis endpoint will be used to create an instance of AlertGroupingSettings for either one service or many services that are in the alert group setting.\n\nScoped OAuth requires: `services.write`\n',
      operationId: 'postAlertGroupingSettings',
    },
  })
  .get('/alert_grouping_settings/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AlertGroupingSettingsModel.getAlertGroupingSettingParams,
    headers: AlertGroupingSettingsModel.getAlertGroupingSettingHeaders,
    response: {
      200: AlertGroupingSettingsModel.getAlertGroupingSettingResponse200,
      401: AlertGroupingSettingsModel.getAlertGroupingSettingResponse401,
      404: AlertGroupingSettingsModel.getAlertGroupingSettingResponse404,
    },
    detail: {
      tags: ['Alert Grouping Settings'],
      summary: 'Get an Alert Grouping Setting',
      description:
        'Get an existing Alert Grouping Setting.\n\nThe settings part of Alert Grouper service allows us to create Alert Grouping Settings and configs that are required to be used during grouping of the alerts.\n\nScoped OAuth requires: `services.read`\n',
      operationId: 'getAlertGroupingSetting',
    },
  })
  .put('/alert_grouping_settings/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AlertGroupingSettingsModel.putAlertGroupingSettingParams,
    headers: AlertGroupingSettingsModel.putAlertGroupingSettingHeaders,
    body: AlertGroupingSettingsModel.putAlertGroupingSettingBody,
    response: {
      200: AlertGroupingSettingsModel.putAlertGroupingSettingResponse200,
      400: AlertGroupingSettingsModel.putAlertGroupingSettingResponse400,
      401: AlertGroupingSettingsModel.putAlertGroupingSettingResponse401,
      404: AlertGroupingSettingsModel.putAlertGroupingSettingResponse404,
    },
    detail: {
      tags: ['Alert Grouping Settings'],
      summary: 'Update an Alert Grouping Setting',
      description:
        'Update an Alert Grouping Setting.\n\nThe settings part of Alert Grouper service allows us to create Alert Grouping Settings and configs that are required to be used during grouping of the alerts.\n\nif `services` are not provided in the request, then the existing services will not be removed from the setting.\n\nScoped OAuth requires: `services.write`\n',
      operationId: 'putAlertGroupingSetting',
    },
  })
  .delete('/alert_grouping_settings/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AlertGroupingSettingsModel.deleteAlertGroupingSettingParams,
    headers: AlertGroupingSettingsModel.deleteAlertGroupingSettingHeaders,
    response: {
      204: t.Void(),
      401: AlertGroupingSettingsModel.deleteAlertGroupingSettingResponse401,
      404: AlertGroupingSettingsModel.deleteAlertGroupingSettingResponse404,
    },
    detail: {
      tags: ['Alert Grouping Settings'],
      summary: 'Delete an Alert Grouping Setting',
      description:
        'Delete an existing Alert Grouping Setting.\n\nThe settings part of Alert Grouper service allows us to create Alert Grouping Settings and configs that are required to be used during grouping of the alerts.\n\nScoped OAuth requires: `services.write`\n',
      operationId: 'deleteAlertGroupingSetting',
    },
  })
