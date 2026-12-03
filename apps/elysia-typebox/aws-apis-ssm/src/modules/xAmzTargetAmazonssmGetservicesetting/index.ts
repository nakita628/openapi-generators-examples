import { Elysia } from 'elysia'
import {
  DateTimeSchema,
  GetServiceSettingRequestSchema,
  GetServiceSettingResultSchema,
  InternalServerErrorSchema,
  ServiceSettingSchema,
  ServiceSettingIdSchema,
  ServiceSettingNotFoundSchema,
  ServiceSettingValueSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmGetservicesettingModel } from './model'

export const xAmzTargetAmazonssmGetservicesetting = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    GetServiceSettingRequest: GetServiceSettingRequestSchema,
    GetServiceSettingResult: GetServiceSettingResultSchema,
    InternalServerError: InternalServerErrorSchema,
    ServiceSetting: ServiceSettingSchema,
    ServiceSettingId: ServiceSettingIdSchema,
    ServiceSettingNotFound: ServiceSettingNotFoundSchema,
    ServiceSettingValue: ServiceSettingValueSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.GetServiceSetting', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmGetservicesettingModel.GetServiceSettingHeaders,
    body: 'GetServiceSettingRequest',
    response: {
      200: 'GetServiceSettingResult',
      480: 'InternalServerError',
      481: 'ServiceSettingNotFound',
    },
    detail: {
      tags: [],
      description:
        "<p> <code>ServiceSetting</code> is an account-level setting for an Amazon Web Services service. This setting defines how a user interacts with or uses a service or a feature of a service. For example, if an Amazon Web Services service charges money to the account based on feature or service usage, then the Amazon Web Services service team might create a default setting of <code>false</code>. This means the user can't use this feature unless they change the setting to <code>true</code> and intentionally opt in for a paid feature.</p> <p>Services map a <code>SettingId</code> object to a setting value. Amazon Web Services services teams define the default value for a <code>SettingId</code>. You can't create a new <code>SettingId</code>, but you can overwrite the default value if you have the <code>ssm:UpdateServiceSetting</code> permission for the setting. Use the <a>UpdateServiceSetting</a> API operation to change the default setting. Or use the <a>ResetServiceSetting</a> to change the value back to the original value defined by the Amazon Web Services service team.</p> <p>Query the current service setting for the Amazon Web Services account. </p>",
      operationId: 'GetServiceSetting',
    },
  })
