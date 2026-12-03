import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
  BatchDeleteImageResponseSchema,
  BatchDeleteImageRequestSchema,
} from '../components'

export const xAmzTargetSpencerFrontendServiceBatchDeleteImageHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.BatchDeleteImage',
  describeRoute({
    operationId: 'BatchDeleteImage',
    description:
      "<p>Deletes a list of specified images that are within a repository in a public registry. Images are specified with either an <code>imageTag</code> or <code>imageDigest</code>.</p> <p>You can remove a tag from an image by specifying the image's tag in your request. When you remove the last tag from an image, the image is deleted from your repository.</p> <p>You can completely delete an image (and all of its tags) by specifying the digest of the image in your request.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchDeleteImageResponseSchema) } },
      },
      '480': {
        description: 'ServerException',
        content: { 'application/json': { schema: resolver(ServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'RepositoryNotFoundException',
        content: { 'application/json': { schema: resolver(RepositoryNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'UnsupportedCommandException',
        content: { 'application/json': { schema: resolver(UnsupportedCommandExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SpencerFrontendService.BatchDeleteImage'),
    }),
  ),
  validator('json', BatchDeleteImageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
