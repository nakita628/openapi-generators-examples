import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFLimitsExceededExceptionSchema,
  WAFDuplicateItemExceptionSchema,
  WAFOptimisticLockExceptionSchema,
  WAFTagOperationExceptionSchema,
  WAFTagOperationInternalErrorExceptionSchema,
  CreateRegexPatternSetResponseSchema,
  CreateRegexPatternSetRequestSchema,
} from '../components'

export const xAmzTargetAwswaf20190729CreateRegexPatternSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet',
  describeRoute({
    operationId: 'CreateRegexPatternSet',
    description:
      'Creates a <a>RegexPatternSet</a>, which you reference in a <a>RegexPatternSetReferenceStatement</a>, to have WAF inspect a web request component for the specified patterns.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateRegexPatternSetResponseSchema) } },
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
        description: 'WAFDuplicateItemException',
        content: { 'application/json': { schema: resolver(WAFDuplicateItemExceptionSchema) } },
      },
      '483': {
        description: 'WAFOptimisticLockException',
        content: { 'application/json': { schema: resolver(WAFOptimisticLockExceptionSchema) } },
      },
      '484': {
        description: 'WAFLimitsExceededException',
        content: { 'application/json': { schema: resolver(WAFLimitsExceededExceptionSchema) } },
      },
      '485': {
        description: 'WAFTagOperationException',
        content: { 'application/json': { schema: resolver(WAFTagOperationExceptionSchema) } },
      },
      '486': {
        description: 'WAFTagOperationInternalErrorException',
        content: {
          'application/json': { schema: resolver(WAFTagOperationInternalErrorExceptionSchema) },
        },
      },
      '487': {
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
      'x-amz-target': "'AWSWAF_20190729.CreateRegexPatternSet'",
    }),
  ),
  validator('json', CreateRegexPatternSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
