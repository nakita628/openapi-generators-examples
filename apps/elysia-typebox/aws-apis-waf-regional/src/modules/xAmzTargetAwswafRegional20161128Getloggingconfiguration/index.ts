import { Elysia } from 'elysia'
import {
  FieldToMatchSchema,
  GetLoggingConfigurationRequestSchema,
  GetLoggingConfigurationResponseSchema,
  LogDestinationConfigsSchema,
  LoggingConfigurationSchema,
  MatchFieldDataSchema,
  MatchFieldTypeSchema,
  RedactedFieldsSchema,
  ResourceArnSchema,
  WAFInternalErrorExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128GetloggingconfigurationModel } from './model'

export const xAmzTargetAwswafRegional20161128Getloggingconfiguration = new Elysia()
  .model({
    FieldToMatch: FieldToMatchSchema,
    GetLoggingConfigurationRequest: GetLoggingConfigurationRequestSchema,
    GetLoggingConfigurationResponse: GetLoggingConfigurationResponseSchema,
    LogDestinationConfigs: LogDestinationConfigsSchema,
    LoggingConfiguration: LoggingConfigurationSchema,
    MatchFieldData: MatchFieldDataSchema,
    MatchFieldType: MatchFieldTypeSchema,
    RedactedFields: RedactedFieldsSchema,
    ResourceArn: ResourceArnSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSWAF_Regional_20161128.GetLoggingConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwswafRegional20161128GetloggingconfigurationModel.GetLoggingConfigurationHeaders,
      body: 'GetLoggingConfigurationRequest',
      response: {
        200: 'GetLoggingConfigurationResponse',
        480: 'WAFInternalErrorException',
        481: 'WAFNonexistentItemException',
      },
      detail: {
        tags: [],
        description:
          '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns the <a>LoggingConfiguration</a> for the specified web ACL.</p>',
        operationId: 'GetLoggingConfiguration',
      },
    },
  )
