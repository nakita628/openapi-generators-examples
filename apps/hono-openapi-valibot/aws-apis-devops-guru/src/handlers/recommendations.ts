import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ NextToken: v.string() }))),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      InsightId: v.pipe(
        v.pipe(v.string(), v.regex(/^[\w-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description(' The ID of the requested insight. '),
      ),
      NextToken: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.codePoints(36),
          ),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ),
      Locale: v.optional(
        v.pipe(
          v.picklist([
            'DE_DE',
            'EN_US',
            'EN_GB',
            'ES_ES',
            'FR_FR',
            'IT_IT',
            'JA_JP',
            'KO_KR',
            'PT_BR',
            'ZH_CN',
            'ZH_TW',
          ]),
          v.description('A locale that specifies the language to use for recommendations.'),
        ),
      ),
      AccountId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12)),
          v.description('The ID of the Amazon Web Services account. '),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
