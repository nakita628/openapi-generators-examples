import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  GetRegexPatternSetResponseSchema,
  GetRegexPatternSetRequestSchema,
} from '../components'

export const xAmzTargetAwswafRegional20161128GetRegexPatternSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.GetRegexPatternSet',
  describeRoute({
    operationId: 'GetRegexPatternSet',
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns the <a>RegexPatternSet</a> specified by <code>RegexPatternSetId</code>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetRegexPatternSetResponseSchema) } },
      },
      '480': {
        description: 'WAFInternalErrorException',
        content: { 'application/json': { schema: resolver(WAFInternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'WAFInvalidAccountException',
        content: { 'application/json': { schema: resolver(WAFInvalidAccountExceptionSchema) } },
      },
      '482': {
        description: 'WAFNonexistentItemException',
        content: { 'application/json': { schema: resolver(WAFNonexistentItemExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSWAF_Regional_20161128.GetRegexPatternSet'),
    }),
  ),
  validator('json', GetRegexPatternSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
