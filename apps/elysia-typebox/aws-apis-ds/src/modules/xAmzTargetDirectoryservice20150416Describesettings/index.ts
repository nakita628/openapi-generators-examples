import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DescribeSettingsRequestSchema,
  DescribeSettingsResultSchema,
  DirectoryConfigurationSettingAllowedValuesSchema,
  DirectoryConfigurationSettingLastRequestedDateTimeSchema,
  DirectoryConfigurationSettingLastUpdatedDateTimeSchema,
  DirectoryConfigurationSettingNameSchema,
  DirectoryConfigurationSettingRequestDetailedStatusSchema,
  DirectoryConfigurationSettingRequestStatusMessageSchema,
  DirectoryConfigurationSettingTypeSchema,
  DirectoryConfigurationSettingValueSchema,
  DirectoryConfigurationStatusSchema,
  DirectoryDoesNotExistExceptionSchema,
  DirectoryIdSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  NextTokenSchema,
  ServiceExceptionSchema,
  SettingEntriesSchema,
  SettingEntrySchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416DescribesettingsModel } from './model'

export const xAmzTargetDirectoryservice20150416Describesettings = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DescribeSettingsRequest: DescribeSettingsRequestSchema,
    DescribeSettingsResult: DescribeSettingsResultSchema,
    DirectoryConfigurationSettingAllowedValues: DirectoryConfigurationSettingAllowedValuesSchema,
    DirectoryConfigurationSettingLastRequestedDateTime:
      DirectoryConfigurationSettingLastRequestedDateTimeSchema,
    DirectoryConfigurationSettingLastUpdatedDateTime:
      DirectoryConfigurationSettingLastUpdatedDateTimeSchema,
    DirectoryConfigurationSettingName: DirectoryConfigurationSettingNameSchema,
    DirectoryConfigurationSettingRequestDetailedStatus:
      DirectoryConfigurationSettingRequestDetailedStatusSchema,
    DirectoryConfigurationSettingRequestStatusMessage:
      DirectoryConfigurationSettingRequestStatusMessageSchema,
    DirectoryConfigurationSettingType: DirectoryConfigurationSettingTypeSchema,
    DirectoryConfigurationSettingValue: DirectoryConfigurationSettingValueSchema,
    DirectoryConfigurationStatus: DirectoryConfigurationStatusSchema,
    DirectoryDoesNotExistException: DirectoryDoesNotExistExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NextToken: NextTokenSchema,
    ServiceException: ServiceExceptionSchema,
    SettingEntries: SettingEntriesSchema,
    SettingEntry: SettingEntrySchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.DescribeSettings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416DescribesettingsModel.DescribeSettingsHeaders,
    body: 'DescribeSettingsRequest',
    response: {
      200: 'DescribeSettingsResult',
      480: 'DirectoryDoesNotExistException',
      481: 'UnsupportedOperationException',
      482: 'InvalidParameterException',
      483: 'InvalidNextTokenException',
      484: 'ClientException',
      485: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves information about the configurable settings for the specified directory.',
      operationId: 'DescribeSettings',
    },
  })
