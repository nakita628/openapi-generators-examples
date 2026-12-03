import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  WAFInternalErrorExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFStaleDataExceptionSchema,
  DeleteLoggingConfigurationResponseSchema,
  DeleteLoggingConfigurationRequestSchema,
} from '../components'

export const xAmzTargetAwswafRegional20161128DeleteLoggingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteLoggingConfiguration',
  describeRoute({
    operationId: 'DeleteLoggingConfiguration',
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Permanently deletes the <a>LoggingConfiguration</a> from the specified web ACL.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteLoggingConfigurationResponseSchema) },
        },
      },
      '480': {
        description: 'WAFInternalErrorException',
        content: { 'application/json': { schema: resolver(WAFInternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'WAFNonexistentItemException',
        content: { 'application/json': { schema: resolver(WAFNonexistentItemExceptionSchema) } },
      },
      '482': {
        description: 'WAFStaleDataException',
        content: { 'application/json': { schema: resolver(WAFStaleDataExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSWAF_Regional_20161128.DeleteLoggingConfiguration'),
    }),
  ),
  validator('json', DeleteLoggingConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
