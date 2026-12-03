import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  S3BucketSchema,
  S3KeySchema,
  UpdateWorldTemplateResponseSchema,
} from '../components'

export const updateWorldTemplateHandler = new Hono().post(
  '/updateWorldTemplate',
  describeRoute({
    operationId: 'UpdateWorldTemplate',
    description: 'Updates a world template.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateWorldTemplateResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      template: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (arn) of the world template to update.'),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(255)),
          v.description('The name of the template.'),
        ),
      ),
      templateBody: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[\S\s]+/), v.minCodePoints(1), v.maxCodePoints(262144)),
          v.description('The world template body.'),
        ),
      ),
      templateLocation: v.optional(
        v.pipe(
          v.partial(
            v.object({
              s3Bucket: v.intersect([
                S3BucketSchema,
                v.pipe(v.any(), v.description('The Amazon S3 bucket name.')),
              ]),
              s3Key: v.intersect([
                S3KeySchema,
                v.pipe(
                  v.any(),
                  v.description('The list of S3 keys identifying the data source files.'),
                ),
              ]),
            }),
          ),
          v.description('Information about a template location.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
