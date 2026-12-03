import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  GetRegexPatternSetResponseSchema,
  GetRegexPatternSetRequestSchema,
} from '../components'

export const xAmzTargetAwswaf20190729GetRegexPatternSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet',
  describeRoute({
    operationId: 'GetRegexPatternSet',
    description: 'Retrieves the specified <a>RegexPatternSet</a>.',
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
        description: 'WAFInvalidParameterException',
        content: { 'application/json': { schema: resolver(WAFInvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'WAFNonexistentItemException',
        content: { 'application/json': { schema: resolver(WAFNonexistentItemExceptionSchema) } },
      },
      '483': {
        description: 'WAFInvalidOperationException',
        content: { 'application/json': { schema: resolver(WAFInvalidOperationExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.GetRegexPatternSet'",
    }),
  ),
  validator('json', GetRegexPatternSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
