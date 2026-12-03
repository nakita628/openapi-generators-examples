import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ListAssessmentFrameworkShareRequestsResponseSchema,
} from '../components'

export const assessmentFrameworkShareRequestsRequestTypeHandler = new Hono().get(
  '/assessmentFrameworkShareRequests#requestType',
  describeRoute({
    operationId: 'ListAssessmentFrameworkShareRequests',
    description:
      ' Returns a list of sent or received share requests for custom frameworks in Audit Manager. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(ListAssessmentFrameworkShareRequestsResponseSchema),
          },
        },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    v.object({
      requestType: v.picklist(['SENT', 'RECEIVED']),
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9+\/=]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(1000),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          v.description('Max results in the page.'),
        ),
      ),
    }),
  ),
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
  (c) => { throw new Error('Not implemented') },
)
