import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DirectoryConfigurationSettingNameSchema,
  DirectoryConfigurationSettingValueSchema,
  DirectoryDoesNotExistExceptionSchema,
  DirectoryIdSchema,
  DirectoryUnavailableExceptionSchema,
  IncompatibleSettingsExceptionSchema,
  InvalidParameterExceptionSchema,
  ServiceExceptionSchema,
  SettingSchema,
  SettingsSchema,
  UnsupportedOperationExceptionSchema,
  UnsupportedSettingsExceptionSchema,
  UpdateSettingsRequestSchema,
  UpdateSettingsResultSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416UpdatesettingsModel } from './model'

export const xAmzTargetDirectoryservice20150416Updatesettings = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DirectoryConfigurationSettingName: DirectoryConfigurationSettingNameSchema,
    DirectoryConfigurationSettingValue: DirectoryConfigurationSettingValueSchema,
    DirectoryDoesNotExistException: DirectoryDoesNotExistExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    IncompatibleSettingsException: IncompatibleSettingsExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    Setting: SettingSchema,
    Settings: SettingsSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    UnsupportedSettingsException: UnsupportedSettingsExceptionSchema,
    UpdateSettingsRequest: UpdateSettingsRequestSchema,
    UpdateSettingsResult: UpdateSettingsResultSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.UpdateSettings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416UpdatesettingsModel.UpdateSettingsHeaders,
    body: 'UpdateSettingsRequest',
    response: {
      200: 'UpdateSettingsResult',
      480: 'DirectoryDoesNotExistException',
      481: 'UnsupportedOperationException',
      482: 'DirectoryUnavailableException',
      483: 'IncompatibleSettingsException',
      484: 'UnsupportedSettingsException',
      485: 'InvalidParameterException',
      486: 'ClientException',
      487: 'ServiceException',
    },
    detail: {
      tags: [],
      description: 'Updates the configurable settings for the specified directory.',
      operationId: 'UpdateSettings',
    },
  })
