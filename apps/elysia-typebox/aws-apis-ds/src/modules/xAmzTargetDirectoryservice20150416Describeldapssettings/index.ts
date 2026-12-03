import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DescribeLDAPSSettingsRequestSchema,
  DescribeLDAPSSettingsResultSchema,
  DirectoryDoesNotExistExceptionSchema,
  DirectoryIdSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  LDAPSSettingInfoSchema,
  LDAPSSettingsInfoSchema,
  LDAPSStatusSchema,
  LDAPSStatusReasonSchema,
  LDAPSTypeSchema,
  LastUpdatedDateTimeSchema,
  NextTokenSchema,
  PageLimitSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416DescribeldapssettingsModel } from './model'

export const xAmzTargetDirectoryservice20150416Describeldapssettings = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DescribeLDAPSSettingsRequest: DescribeLDAPSSettingsRequestSchema,
    DescribeLDAPSSettingsResult: DescribeLDAPSSettingsResultSchema,
    DirectoryDoesNotExistException: DirectoryDoesNotExistExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LDAPSSettingInfo: LDAPSSettingInfoSchema,
    LDAPSSettingsInfo: LDAPSSettingsInfoSchema,
    LDAPSStatus: LDAPSStatusSchema,
    LDAPSStatusReason: LDAPSStatusReasonSchema,
    LDAPSType: LDAPSTypeSchema,
    LastUpdatedDateTime: LastUpdatedDateTimeSchema,
    NextToken: NextTokenSchema,
    PageLimit: PageLimitSchema,
    ServiceException: ServiceExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.DescribeLDAPSSettings',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetDirectoryservice20150416DescribeldapssettingsModel.DescribeLDAPSSettingsQuery,
      headers:
        XAmzTargetDirectoryservice20150416DescribeldapssettingsModel.DescribeLDAPSSettingsHeaders,
      body: 'DescribeLDAPSSettingsRequest',
      response: {
        200: 'DescribeLDAPSSettingsResult',
        480: 'DirectoryDoesNotExistException',
        481: 'UnsupportedOperationException',
        482: 'InvalidNextTokenException',
        483: 'InvalidParameterException',
        484: 'ClientException',
        485: 'ServiceException',
      },
      detail: {
        tags: [],
        description: 'Describes the status of LDAP security for the specified directory.',
        operationId: 'DescribeLDAPSSettings',
      },
    },
  )
