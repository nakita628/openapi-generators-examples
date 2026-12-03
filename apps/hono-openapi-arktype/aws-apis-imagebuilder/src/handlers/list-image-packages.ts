import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ServiceExceptionSchema,
  ClientExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InvalidRequestExceptionSchema,
  ForbiddenExceptionSchema,
  CallRateLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidPaginationTokenExceptionSchema,
  ListImagePackagesResponseSchema,
} from '../components'

export const listImagePackagesHandler = new Hono().post(
  '/ListImagePackages',
  describeRoute({
    operationId: 'ListImagePackages',
    description:
      'List the Packages that are associated with an Image Build Version, as determined by Amazon Web Services Systems Manager Inventory at build time.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListImagePackagesResponseSchema) } },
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
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '486': {
        description: 'ForbiddenException',
        content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
      },
      '487': {
        description: 'CallRateLimitExceededException',
        content: { 'application/json': { schema: resolver(CallRateLimitExceededExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      imageBuildVersionArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
        )
        .describe(
          'Filter results for the ListImagePackages request by the Image Build Version ARN',
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 25').describe(
        'The maximum items to return in a request.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
        .describe(
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
