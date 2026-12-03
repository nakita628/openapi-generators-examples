import { Elysia } from 'elysia'
import {
  DeleteLoggingConfigurationRequestSchema,
  DeleteLoggingConfigurationResponseSchema,
  ResourceArnSchema,
  WAFInternalErrorExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFStaleDataExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20150824DeleteloggingconfigurationModel } from './model'

export const xAmzTargetAwswaf20150824Deleteloggingconfiguration = new Elysia()
  .model({
    DeleteLoggingConfigurationRequest: DeleteLoggingConfigurationRequestSchema,
    DeleteLoggingConfigurationResponse: DeleteLoggingConfigurationResponseSchema,
    ResourceArn: ResourceArnSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WAFStaleDataException: WAFStaleDataExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwswaf20150824DeleteloggingconfigurationModel.DeleteLoggingConfigurationHeaders,
    body: 'DeleteLoggingConfigurationRequest',
    response: {
      200: 'DeleteLoggingConfigurationResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFNonexistentItemException',
      482: 'WAFStaleDataException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Permanently deletes the <a>LoggingConfiguration</a> from the specified web ACL.</p>',
      operationId: 'DeleteLoggingConfiguration',
    },
  })
