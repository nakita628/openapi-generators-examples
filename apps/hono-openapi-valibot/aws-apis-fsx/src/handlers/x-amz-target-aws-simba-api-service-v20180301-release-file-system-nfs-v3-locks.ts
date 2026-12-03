import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BadRequestSchema,
  FileSystemNotFoundSchema,
  InternalServerErrorSchema,
  ServiceLimitExceededSchema,
  IncompatibleParameterErrorSchema,
  ReleaseFileSystemNfsV3LocksResponseSchema,
  ReleaseFileSystemNfsV3LocksRequestSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301ReleaseFileSystemNfsV3LocksHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.ReleaseFileSystemNfsV3Locks',
    describeRoute({
      operationId: 'ReleaseFileSystemNfsV3Locks',
      description: 'Releases the file system lock from an Amazon FSx for OpenZFS file system.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ReleaseFileSystemNfsV3LocksResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequest',
          content: { 'application/json': { schema: resolver(BadRequestSchema) } },
        },
        '481': {
          description: 'IncompatibleParameterError',
          content: { 'application/json': { schema: resolver(IncompatibleParameterErrorSchema) } },
        },
        '482': {
          description: 'FileSystemNotFound',
          content: { 'application/json': { schema: resolver(FileSystemNotFoundSchema) } },
        },
        '483': {
          description: 'ServiceLimitExceeded',
          content: { 'application/json': { schema: resolver(ServiceLimitExceededSchema) } },
        },
        '484': {
          description: 'InternalServerError',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
        'x-amz-target': v.literal('AWSSimbaAPIService_v20180301.ReleaseFileSystemNfsV3Locks'),
      }),
    ),
    validator('json', ReleaseFileSystemNfsV3LocksRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
