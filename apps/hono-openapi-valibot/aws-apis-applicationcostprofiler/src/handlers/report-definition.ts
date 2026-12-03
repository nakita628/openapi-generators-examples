import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DeleteReportDefinitionResultSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  GetReportDefinitionResultSchema,
  S3BucketSchema,
  ListReportDefinitionsResultSchema,
  PutReportDefinitionResultSchema,
  S3PrefixSchema,
  ServiceQuotaExceededExceptionSchema,
  UpdateReportDefinitionResultSchema,
} from '../components'

export const reportDefinitionHandler = new Hono()
  .get(
    '/reportDefinition/:reportId',
    describeRoute({
      operationId: 'GetReportDefinition',
      description:
        'Retrieves the definition of a report already configured in AWS Application Cost Profiler.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetReportDefinitionResultSchema) } },
        },
        '480': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        reportId: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z\.\-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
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
  .put(
    '/reportDefinition/:reportId',
    describeRoute({
      operationId: 'UpdateReportDefinition',
      description: 'Updates existing report in AWS Application Cost Profiler.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateReportDefinitionResultSchema) } },
        },
        '480': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        reportId: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z\.\-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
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
    validator(
      'json',
      v.object({
        reportDescription: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Required. Description of the report.'),
        ),
        reportFrequency: v.pipe(
          v.picklist(['MONTHLY', 'DAILY', 'ALL']),
          v.description('Required. The cadence to generate the report.'),
        ),
        format: v.pipe(
          v.picklist(['CSV', 'PARQUET']),
          v.description('Required. The format to use for the generated report.'),
        ),
        destinationS3Location: v.pipe(
          v.partial(
            v.object({
              bucket: v.intersect([
                S3BucketSchema,
                v.pipe(v.any(), v.description('Name of the S3 bucket.')),
              ]),
              prefix: v.intersect([
                S3PrefixSchema,
                v.pipe(v.any(), v.description('Prefix for the location to write to.')),
              ]),
            }),
          ),
          v.description(
            'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reportDefinition/:reportId',
    describeRoute({
      operationId: 'DeleteReportDefinition',
      description:
        'Deletes the specified report definition in AWS Application Cost Profiler. This stops the report from being generated.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteReportDefinitionResultSchema) } },
        },
        '480': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        reportId: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z\.\-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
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
  .get(
    '/reportDefinition',
    describeRoute({
      operationId: 'ListReportDefinitions',
      description:
        '<p>Retrieves a list of all reports and their configurations for your AWS account.</p> <p>The maximum number of reports is one.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListReportDefinitionsResultSchema) } },
        },
        '480': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          nextToken: v.pipe(
            v.string(),
            v.regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
            v.minCodePoints(1),
            v.maxCodePoints(102400),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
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
    '/reportDefinition',
    describeRoute({
      operationId: 'PutReportDefinition',
      description: 'Creates the report definition for a report in Application Cost Profiler.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PutReportDefinitionResultSchema) } },
        },
        '480': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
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
        reportId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9A-Za-z\.\-_]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description(
            'Required. ID of the report. You can choose any valid string matching the pattern for the ID.',
          ),
        ),
        reportDescription: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Required. Description of the report.'),
        ),
        reportFrequency: v.pipe(
          v.picklist(['MONTHLY', 'DAILY', 'ALL']),
          v.description('Required. The cadence to generate the report.'),
        ),
        format: v.pipe(
          v.picklist(['CSV', 'PARQUET']),
          v.description('Required. The format to use for the generated report.'),
        ),
        destinationS3Location: v.pipe(
          v.partial(
            v.object({
              bucket: v.intersect([
                S3BucketSchema,
                v.pipe(v.any(), v.description('Name of the S3 bucket.')),
              ]),
              prefix: v.intersect([
                S3PrefixSchema,
                v.pipe(v.any(), v.description('Prefix for the location to write to.')),
              ]),
            }),
          ),
          v.description(
            'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
