import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientAuthenticationSettingInfoSchema,
  ClientAuthenticationSettingsInfoSchema,
  ClientAuthenticationStatusSchema,
  ClientAuthenticationTypeSchema,
  ClientExceptionSchema,
  DescribeClientAuthenticationSettingsRequestSchema,
  DescribeClientAuthenticationSettingsResultSchema,
  DirectoryDoesNotExistExceptionSchema,
  DirectoryIdSchema,
  InvalidParameterExceptionSchema,
  LastUpdatedDateTimeSchema,
  NextTokenSchema,
  PageLimitSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416DescribeclientauthenticationsettingsModel } from './model'

export const xAmzTargetDirectoryservice20150416Describeclientauthenticationsettings = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientAuthenticationSettingInfo: ClientAuthenticationSettingInfoSchema,
    ClientAuthenticationSettingsInfo: ClientAuthenticationSettingsInfoSchema,
    ClientAuthenticationStatus: ClientAuthenticationStatusSchema,
    ClientAuthenticationType: ClientAuthenticationTypeSchema,
    ClientException: ClientExceptionSchema,
    DescribeClientAuthenticationSettingsRequest: DescribeClientAuthenticationSettingsRequestSchema,
    DescribeClientAuthenticationSettingsResult: DescribeClientAuthenticationSettingsResultSchema,
    DirectoryDoesNotExistException: DirectoryDoesNotExistExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LastUpdatedDateTime: LastUpdatedDateTimeSchema,
    NextToken: NextTokenSchema,
    PageLimit: PageLimitSchema,
    ServiceException: ServiceExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.DescribeClientAuthenticationSettings',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetDirectoryservice20150416DescribeclientauthenticationsettingsModel.DescribeClientAuthenticationSettingsQuery,
      headers:
        XAmzTargetDirectoryservice20150416DescribeclientauthenticationsettingsModel.DescribeClientAuthenticationSettingsHeaders,
      body: 'DescribeClientAuthenticationSettingsRequest',
      response: {
        200: 'DescribeClientAuthenticationSettingsResult',
        480: 'DirectoryDoesNotExistException',
        481: 'UnsupportedOperationException',
        482: 'AccessDeniedException',
        483: 'InvalidParameterException',
        484: 'ClientException',
        485: 'ServiceException',
      },
      detail: {
        tags: [],
        description:
          'Retrieves information about the type of client authentication for the specified directory, if the type is specified. If no type is specified, information about all client authentication types that are supported for the specified directory is retrieved. Currently, only <code>SmartCard</code> is supported. ',
        operationId: 'DescribeClientAuthenticationSettings',
      },
    },
  )
