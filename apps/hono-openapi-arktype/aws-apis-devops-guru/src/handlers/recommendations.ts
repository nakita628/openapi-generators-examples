import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  ListRecommendationsResponseSchema,
} from '../components'

export const recommendationsHandler = new Hono().post(
  '/recommendations',
  describeRoute({
    operationId: 'ListRecommendations',
    description:
      " Returns a list of a specified insight's recommendations. Each recommendation includes a list of related metrics and a list of related events. ",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListRecommendationsResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '484': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'NextToken?': 'string' })),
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
  validator(
    'json',
    type({
      InsightId: type('string')
        .and(/^[\w-]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(' The ID of the requested insight. '),
      'NextToken?': type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe(
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      'Locale?': type(
        "'DE_DE' | 'EN_US' | 'EN_GB' | 'ES_ES' | 'FR_FR' | 'IT_IT' | 'JA_JP' | 'KO_KR' | 'PT_BR' | 'ZH_CN' | 'ZH_TW'",
      ).describe('A locale that specifies the language to use for recommendations.'),
      'AccountId?': type('string')
        .and(/^\d{12}$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
        .describe('The ID of the Amazon Web Services account. '),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
