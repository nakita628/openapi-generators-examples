import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        includeChannelId: z.string().exactOptional(),
        includeStatus: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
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
        endTime: z
          .string()
          .meta({ description: 'The end of the time-window which will be harvested\n' }),
        id: z
          .string()
          .meta({
            description:
              'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted\n',
          }),
        originEndpointId: z
          .string()
          .meta({
            description:
              'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
          }),
        s3Destination: z
          .object({
            BucketName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of an S3 bucket within which harvested content will be exported\n',
                  }),
              )
              .exactOptional(),
            ManifestKey: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The key in the specified S3 bucket where the harvested top-level manifest will be placed.\n',
                  }),
              )
              .exactOptional(),
            RoleArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({ description: 'The IAM role used to write to the specified S3 bucket\n' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Configuration parameters for where in an S3 bucket to place the harvested content\n',
          }),
        startTime: z
          .string()
          .meta({ description: 'The start of the time-window which will be harvested\n' }),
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
    validator('param', z.object({ id: z.string() })),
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
    (c) => { throw new Error('Not implemented') },
  )
