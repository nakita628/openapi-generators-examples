import { Elysia, t } from 'elysia'
import {
  DescribeRegionSettingsOutputSchema,
  InvalidParameterValueExceptionSchema,
  IsEnabledSchema,
  MissingParameterValueExceptionSchema,
  ResourceTypeManagementPreferenceSchema,
  ResourceTypeOptInPreferenceSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { AccountSettingsModel } from './model'

export const accountSettings = new Elysia()
  .model({
    DescribeRegionSettingsOutput: DescribeRegionSettingsOutputSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    IsEnabled: IsEnabledSchema,
    MissingParameterValueException: MissingParameterValueExceptionSchema,
    ResourceTypeManagementPreference: ResourceTypeManagementPreferenceSchema,
    ResourceTypeOptInPreference: ResourceTypeOptInPreferenceSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .get('/account-settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AccountSettingsModel.DescribeRegionSettingsHeaders,
    response: { 200: 'DescribeRegionSettingsOutput', 480: 'ServiceUnavailableException' },
    detail: {
      tags: [],
      description:
        "Returns the current service opt-in settings for the Region. If service opt-in is enabled for a service, Backup tries to protect that service's resources in this Region, when the resource is included in an on-demand backup or scheduled backup plan. Otherwise, Backup does not try to protect that service's resources in this Region.",
      operationId: 'DescribeRegionSettings',
    },
  })
  .put('/account-settings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AccountSettingsModel.UpdateRegionSettingsHeaders,
    body: AccountSettingsModel.UpdateRegionSettingsBody,
    response: {
      200: t.Void(),
      480: 'ServiceUnavailableException',
      481: 'MissingParameterValueException',
      482: 'InvalidParameterValueException',
    },
    detail: {
      tags: [],
      description:
        "Updates the current service opt-in settings for the Region. If service-opt-in is enabled for a service, Backup tries to protect that service's resources in this Region, when the resource is included in an on-demand backup or scheduled backup plan. Otherwise, Backup does not try to protect that service's resources in this Region. Use the <code>DescribeRegionSettings</code> API to determine the resource types that are supported.",
      operationId: 'UpdateRegionSettings',
    },
  })
