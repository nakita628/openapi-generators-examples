import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UnauthorizedExceptionSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  TooManyRequestsExceptionSchema,
  ListFleetsResponseSchema,
} from '../components'

export const listFleetsHandler = new Hono().post(
  '/listFleets',
  describeRoute({
    deprecated: true,
    operationId: 'ListFleets',
    description: 'Retrieves a list of fleets for the current account and Region.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListFleetsResponseSchema) } },
      },
      '480': {
        description: 'UnauthorizedException',
        content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerErrorException',
        content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
      },
      '482': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '483': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    v.partial(
      v.object({
        NextToken: v.pipe(
          v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
          v.description(
            'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
        MaxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The maximum number of results to be included in the next page.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
