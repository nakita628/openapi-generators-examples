import { Elysia } from 'elysia'
import {
  FieldToMatchSchema,
  LogDestinationConfigsSchema,
  LoggingConfigurationSchema,
  MatchFieldDataSchema,
  MatchFieldTypeSchema,
  PutLoggingConfigurationRequestSchema,
  PutLoggingConfigurationResponseSchema,
  RedactedFieldsSchema,
  ResourceArnSchema,
  WAFInternalErrorExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFServiceLinkedRoleErrorExceptionSchema,
  WAFStaleDataExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128PutloggingconfigurationModel } from './model'

export const xAmzTargetAwswafRegional20161128Putloggingconfiguration = new Elysia()
  .model({
    FieldToMatch: FieldToMatchSchema,
    LogDestinationConfigs: LogDestinationConfigsSchema,
    LoggingConfiguration: LoggingConfigurationSchema,
    MatchFieldData: MatchFieldDataSchema,
    MatchFieldType: MatchFieldTypeSchema,
    PutLoggingConfigurationRequest: PutLoggingConfigurationRequestSchema,
    PutLoggingConfigurationResponse: PutLoggingConfigurationResponseSchema,
    RedactedFields: RedactedFieldsSchema,
    ResourceArn: ResourceArnSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WAFServiceLinkedRoleErrorException: WAFServiceLinkedRoleErrorExceptionSchema,
    WAFStaleDataException: WAFStaleDataExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSWAF_Regional_20161128.PutLoggingConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwswafRegional20161128PutloggingconfigurationModel.PutLoggingConfigurationHeaders,
      body: 'PutLoggingConfigurationRequest',
      response: {
        200: 'PutLoggingConfigurationResponse',
        480: 'WAFInternalErrorException',
        481: 'WAFNonexistentItemException',
        482: 'WAFStaleDataException',
        483: 'WAFServiceLinkedRoleErrorException',
      },
      detail: {
        tags: [],
        description:
          '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Associates a <a>LoggingConfiguration</a> with a specified web ACL.</p> <p>You can access information about all traffic that AWS WAF inspects using the following steps:</p> <ol> <li> <p>Create an Amazon Kinesis Data Firehose. </p> <p>Create the data firehose with a PUT source and in the region that you are operating. However, if you are capturing logs for Amazon CloudFront, always create the firehose in US East (N. Virginia). </p> <note> <p>Do not create the data firehose using a <code>Kinesis stream</code> as your source.</p> </note> </li> <li> <p>Associate that firehose to your web ACL using a <code>PutLoggingConfiguration</code> request.</p> </li> </ol> <p>When you successfully enable logging using a <code>PutLoggingConfiguration</code> request, AWS WAF will create a service linked role with the necessary permissions to write logs to the Amazon Kinesis Data Firehose. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/logging.html">Logging Web ACL Traffic Information</a> in the <i>AWS WAF Developer Guide</i>.</p>',
        operationId: 'PutLoggingConfiguration',
      },
    },
  )
