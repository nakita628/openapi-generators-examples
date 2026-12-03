import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  AuthorizationErrorExceptionSchema,
  ThrottledExceptionSchema,
  ListOriginationNumbersResultSchema,
  ValidationExceptionSchema,
} from '../components'

export const actionListOriginationNumbersHandler = new Hono()
  .get(
    '/#Action=ListOriginationNumbers',
    describeRoute({
      operationId: 'GET_ListOriginationNumbers',
      description:
        'Lists the calling Amazon Web Services account\'s dedicated origination numbers and their metadata. For more information about origination numbers, see <a href="https://docs.aws.amazon.com/sns/latest/dg/channels-sms-originating-identities-origination-numbers.html">Origination numbers</a> in the <i>Amazon SNS Developer Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListOriginationNumbersResultSchema) } },
        },
        '480': {
          description: 'InternalErrorException',
          content: { 'text/xml': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '481': {
          description: 'AuthorizationErrorException',
          content: { 'text/xml': { schema: resolver(AuthorizationErrorExceptionSchema) } },
        },
        '482': {
          description: 'ThrottledException',
          content: { 'text/xml': { schema: resolver(ThrottledExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '484': {
          description: 'ValidationException',
          content: { 'text/xml': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'NextToken?': 'string',
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 30'),
        Action: "'ListOriginationNumbers'",
        Version: "'2010-03-31'",
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ListOriginationNumbers',
    describeRoute({
      operationId: 'POST_ListOriginationNumbers',
      description:
        'Lists the calling Amazon Web Services account\'s dedicated origination numbers and their metadata. For more information about origination numbers, see <a href="https://docs.aws.amazon.com/sns/latest/dg/channels-sms-originating-identities-origination-numbers.html">Origination numbers</a> in the <i>Amazon SNS Developer Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListOriginationNumbersResultSchema) } },
        },
        '480': {
          description: 'InternalErrorException',
          content: { 'text/xml': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '481': {
          description: 'AuthorizationErrorException',
          content: { 'text/xml': { schema: resolver(AuthorizationErrorExceptionSchema) } },
        },
        '482': {
          description: 'ThrottledException',
          content: { 'text/xml': { schema: resolver(ThrottledExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '484': {
          description: 'ValidationException',
          content: { 'text/xml': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'ListOriginationNumbers'",
        Version: "'2010-03-31'",
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
