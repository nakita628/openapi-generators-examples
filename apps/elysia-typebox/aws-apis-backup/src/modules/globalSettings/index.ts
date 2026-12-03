import { Elysia, t } from 'elysia'
import {
  DescribeGlobalSettingsOutputSchema,
  GlobalSettingsSchema,
  GlobalSettingsValueSchema,
  InvalidParameterValueExceptionSchema,
  InvalidRequestExceptionSchema,
  MissingParameterValueExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { GlobalSettingsModel } from './model'

export const globalSettings = new Elysia()
  .model({
    DescribeGlobalSettingsOutput: DescribeGlobalSettingsOutputSchema,
    GlobalSettings: GlobalSettingsSchema,
    GlobalSettingsValue: GlobalSettingsValueSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    MissingParameterValueException: MissingParameterValueExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .get('/global-settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: GlobalSettingsModel.DescribeGlobalSettingsHeaders,
    response: {
      200: 'DescribeGlobalSettingsOutput',
      480: 'InvalidRequestException',
      481: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Describes whether the Amazon Web Services account is opted in to cross-account backup. Returns an error if the account is not a member of an Organizations organization. Example: <code>describe-global-settings --region us-west-2</code> ',
      operationId: 'DescribeGlobalSettings',
    },
  })
  .put('/global-settings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GlobalSettingsModel.UpdateGlobalSettingsHeaders,
    body: GlobalSettingsModel.UpdateGlobalSettingsBody,
    response: {
      200: t.Void(),
      480: 'ServiceUnavailableException',
      481: 'MissingParameterValueException',
      482: 'InvalidParameterValueException',
      483: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Updates whether the Amazon Web Services account is opted in to cross-account backup. Returns an error if the account is not an Organizations management account. Use the <code>DescribeGlobalSettings</code> API to determine the current settings.',
      operationId: 'UpdateGlobalSettings',
    },
  })
