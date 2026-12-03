import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('query', z.object({ NextToken: z.string().exactOptional() })),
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
    }),
  ),
  validator(
    'json',
    z.object({
      InsightId: z
        .string()
        .regex(/^[\w-]*$/)
        .min(1)
        .max(100)
        .meta({ description: ' The ID of the requested insight. ' }),
      NextToken: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .length(36)
        .meta({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        })
        .exactOptional(),
      Locale: z
        .enum([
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
        ])
        .meta({ description: 'A locale that specifies the language to use for recommendations.' })
        .exactOptional(),
      AccountId: z
        .string()
        .regex(/^\d{12}$/)
        .length(12)
        .meta({ description: 'The ID of the Amazon Web Services account. ' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
