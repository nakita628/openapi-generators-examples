import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          includeChannelId: v.string(),
          includeStatus: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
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
        endTime: v.pipe(
          v.string(),
          v.description('The end of the time-window which will be harvested\n'),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted\n',
          ),
        ),
        originEndpointId: v.pipe(
          v.string(),
          v.description(
            'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
          ),
        ),
        s3Destination: v.pipe(
          v.partial(
            v.object({
              BucketName: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The name of an S3 bucket within which harvested content will be exported\n',
                  ),
                ),
              ]),
              ManifestKey: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The key in the specified S3 bucket where the harvested top-level manifest will be placed.\n',
                  ),
                ),
              ]),
              RoleArn: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description('The IAM role used to write to the specified S3 bucket\n'),
                ),
              ]),
            }),
          ),
          v.description(
            'Configuration parameters for where in an S3 bucket to place the harvested content\n',
          ),
        ),
        startTime: v.pipe(
          v.string(),
          v.description('The start of the time-window which will be harvested\n'),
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
    validator('param', v.object({ id: v.string() })),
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
