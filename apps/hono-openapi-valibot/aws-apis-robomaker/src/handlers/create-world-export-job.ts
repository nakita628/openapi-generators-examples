import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ArnSchema,
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  IdempotentParameterMismatchExceptionSchema,
  S3BucketSchema,
  S3KeySchema,
  ServiceUnavailableExceptionSchema,
  CreateWorldExportJobResponseSchema,
} from '../components'

export const createWorldExportJobHandler = new Hono().post(
  '/createWorldExportJob',
  describeRoute({
    operationId: 'CreateWorldExportJob',
    description: 'Creates a world export job.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateWorldExportJobResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '484': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': { schema: resolver(IdempotentParameterMismatchExceptionSchema) },
        },
      },
      '485': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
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
      clientRequestToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-=]*/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          ),
        ),
      ),
      worlds: v.pipe(
        v.pipe(v.array(ArnSchema), v.minLength(1), v.maxLength(100)),
        v.description(
          'A list of Amazon Resource Names (arns) that correspond to worlds to export.',
        ),
      ),
      outputLocation: v.pipe(
        v.partial(
          v.object({
            s3Bucket: v.intersect([
              S3BucketSchema,
              v.pipe(v.any(), v.description('The S3 bucket for output.')),
            ]),
            s3Prefix: v.intersect([
              S3KeySchema,
              v.pipe(
                v.any(),
                v.description(
                  'The S3 folder in the <code>s3Bucket</code> where output files will be placed.',
                ),
              ),
            ]),
          }),
        ),
        v.description('The output location.'),
      ),
      iamRole: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/arn:aws:iam::\w+:role\/.*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        v.description(
          'The IAM role that the world export process uses to access the Amazon S3 bucket and put the export.',
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'A map that contains tag keys and tag values that are attached to the world export job.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
