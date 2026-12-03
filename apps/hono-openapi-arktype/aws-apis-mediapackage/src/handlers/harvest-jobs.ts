import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  StringSchema,
  UnprocessableEntityExceptionSchema,
  InternalServerErrorExceptionSchema,
  ForbiddenExceptionSchema,
  NotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TooManyRequestsExceptionSchema,
  CreateHarvestJobResponseSchema,
  DescribeHarvestJobResponseSchema,
  ListHarvestJobsResponseSchema,
} from '../components'

export const harvestJobsHandler = new Hono()
  .get(
    '/harvest_jobs',
    describeRoute({
      operationId: 'ListHarvestJobs',
      description: 'Returns a collection of HarvestJob records.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListHarvestJobsResponseSchema) } },
        },
        '480': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'includeChannelId?': 'string',
        'includeStatus?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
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
    '/harvest_jobs',
    describeRoute({
      operationId: 'CreateHarvestJob',
      description: 'Creates a new HarvestJob record.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateHarvestJobResponseSchema) } },
        },
        '480': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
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
      }),
    ),
    validator(
      'json',
      type({
        endTime: type('string').describe('The end of the time-window which will be harvested\n'),
        id: type('string').describe(
          'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted\n',
        ),
        originEndpointId: type('string').describe(
          'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
        ),
        s3Destination: type({
          'BucketName?': type(StringSchema).and(
            type('unknown').describe(
              'The name of an S3 bucket within which harvested content will be exported\n',
            ),
          ),
          'ManifestKey?': type(StringSchema).and(
            type('unknown').describe(
              'The key in the specified S3 bucket where the harvested top-level manifest will be placed.\n',
            ),
          ),
          'RoleArn?': type(StringSchema).and(
            type('unknown').describe('The IAM role used to write to the specified S3 bucket\n'),
          ),
        }).describe(
          'Configuration parameters for where in an S3 bucket to place the harvested content\n',
        ),
        startTime: type('string').describe(
          'The start of the time-window which will be harvested\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/harvest_jobs/:id',
    describeRoute({
      operationId: 'DescribeHarvestJob',
      description: 'Gets details about an existing HarvestJob.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeHarvestJobResponseSchema) } },
        },
        '480': {
          description: 'UnprocessableEntityException',
          content: { 'application/json': { schema: resolver(UnprocessableEntityExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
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
