import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ServiceExceptionSchema,
  ClientExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InvalidRequestExceptionSchema,
  ForbiddenExceptionSchema,
  CallRateLimitExceededExceptionSchema,
  InvalidPaginationTokenExceptionSchema,
  ListImageScanFindingsResponseSchema,
  ImageScanFindingsFilterSchema,
} from '../components'

export const listImageScanFindingsHandler = new Hono().post(
  '/ListImageScanFindings',
  describeRoute({
    operationId: 'ListImageScanFindings',
    description: 'Returns a list of image scan findings for your account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListImageScanFindingsResponseSchema) } },
      },
      '480': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '481': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '482': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '483': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '484': {
        description: 'InvalidPaginationTokenException',
        content: {
          'application/json': { schema: resolver(InvalidPaginationTokenExceptionSchema) },
        },
      },
      '485': {
        description: 'ForbiddenException',
        content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
      },
      '486': {
        description: 'CallRateLimitExceededException',
        content: { 'application/json': { schema: resolver(CallRateLimitExceededExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
        filters: v.pipe(
          v.pipe(v.array(ImageScanFindingsFilterSchema), v.length(1)),
          v.description(
            "<p>An array of name value pairs that you can use to filter your results. You can use the following filters to streamline results:</p> <ul> <li> <p> <code>imageBuildVersionArn</code> </p> </li> <li> <p> <code>imagePipelineArn</code> </p> </li> <li> <p> <code>vulnerabilityId</code> </p> </li> <li> <p> <code>severity</code> </p> </li> </ul> <p>If you don't request a filter, then all findings in your account are listed.</p>",
          ),
        ),
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
          v.description('The maximum items to return in a request.'),
        ),
        nextToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
          v.description(
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
