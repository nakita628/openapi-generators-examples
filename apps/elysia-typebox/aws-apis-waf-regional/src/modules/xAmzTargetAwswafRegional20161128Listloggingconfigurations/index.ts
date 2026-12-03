import { Elysia } from 'elysia'
import {
  FieldToMatchSchema,
  ListLoggingConfigurationsRequestSchema,
  ListLoggingConfigurationsResponseSchema,
  LogDestinationConfigsSchema,
  LoggingConfigurationSchema,
  LoggingConfigurationsSchema,
  MatchFieldDataSchema,
  MatchFieldTypeSchema,
  NextMarkerSchema,
  PaginationLimitSchema,
  RedactedFieldsSchema,
  ResourceArnSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128ListloggingconfigurationsModel } from './model'

export const xAmzTargetAwswafRegional20161128Listloggingconfigurations = new Elysia()
  .model({
    FieldToMatch: FieldToMatchSchema,
    ListLoggingConfigurationsRequest: ListLoggingConfigurationsRequestSchema,
    ListLoggingConfigurationsResponse: ListLoggingConfigurationsResponseSchema,
    LogDestinationConfigs: LogDestinationConfigsSchema,
    LoggingConfiguration: LoggingConfigurationSchema,
    LoggingConfigurations: LoggingConfigurationsSchema,
    MatchFieldData: MatchFieldDataSchema,
    MatchFieldType: MatchFieldTypeSchema,
    NextMarker: NextMarkerSchema,
    PaginationLimit: PaginationLimitSchema,
    RedactedFields: RedactedFieldsSchema,
    ResourceArn: ResourceArnSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSWAF_Regional_20161128.ListLoggingConfigurations',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwswafRegional20161128ListloggingconfigurationsModel.ListLoggingConfigurationsHeaders,
      body: 'ListLoggingConfigurationsRequest',
      response: {
        200: 'ListLoggingConfigurationsResponse',
        480: 'WAFInternalErrorException',
        481: 'WAFNonexistentItemException',
        482: 'WAFInvalidParameterException',
      },
      detail: {
        tags: [],
        description:
          '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns an array of <a>LoggingConfiguration</a> objects.</p>',
        operationId: 'ListLoggingConfigurations',
      },
    },
  )
