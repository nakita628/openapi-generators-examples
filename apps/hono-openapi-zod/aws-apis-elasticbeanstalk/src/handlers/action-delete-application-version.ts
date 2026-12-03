import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InsufficientPrivilegesExceptionSchema,
  S3LocationNotInServiceRegionExceptionSchema,
  OperationInProgressExceptionSchema,
  SourceBundleDeletionExceptionSchema,
} from '../components'

export const actionDeleteApplicationVersionHandler = new Hono()
  .get(
    '/#Action=DeleteApplicationVersion',
    describeRoute({
      operationId: 'GET_DeleteApplicationVersion',
      description:
        '<p>Deletes the specified version from the specified application.</p> <note> <p>You cannot delete an application version that is associated with a running environment.</p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'SourceBundleDeletionException',
          content: { 'text/xml': { schema: resolver(SourceBundleDeletionExceptionSchema) } },
        },
        '481': {
          description: 'InsufficientPrivilegesException',
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
        '482': {
          description: 'OperationInProgressException',
          content: { 'text/xml': { schema: resolver(OperationInProgressExceptionSchema) } },
        },
        '483': {
          description: 'S3LocationNotInServiceRegionException',
          content: {
            'text/xml': { schema: resolver(S3LocationNotInServiceRegionExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ApplicationName: z.string().min(1).max(100),
        VersionLabel: z.string().min(1).max(100),
        DeleteSourceBundle: z.stringbool().exactOptional(),
        Action: z.literal('DeleteApplicationVersion'),
        Version: z.literal('2010-12-01'),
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
    '/#Action=DeleteApplicationVersion',
    describeRoute({
      operationId: 'POST_DeleteApplicationVersion',
      description:
        '<p>Deletes the specified version from the specified application.</p> <note> <p>You cannot delete an application version that is associated with a running environment.</p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'SourceBundleDeletionException',
          content: { 'text/xml': { schema: resolver(SourceBundleDeletionExceptionSchema) } },
        },
        '481': {
          description: 'InsufficientPrivilegesException',
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
        '482': {
          description: 'OperationInProgressException',
          content: { 'text/xml': { schema: resolver(OperationInProgressExceptionSchema) } },
        },
        '483': {
          description: 'S3LocationNotInServiceRegionException',
          content: {
            'text/xml': { schema: resolver(S3LocationNotInServiceRegionExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteApplicationVersion'), Version: z.literal('2010-12-01') }),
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
