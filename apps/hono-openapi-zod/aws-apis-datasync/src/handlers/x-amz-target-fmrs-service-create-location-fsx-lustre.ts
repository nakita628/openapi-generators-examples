import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  CreateLocationFsxLustreResponseSchema,
  CreateLocationFsxLustreRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceCreateLocationFsxLustreHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationFsxLustre',
  describeRoute({
    operationId: 'CreateLocationFsxLustre',
    description: 'Creates an endpoint for an Amazon FSx for Lustre file system.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateLocationFsxLustreResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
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
      'x-amz-target': z.literal('FmrsService.CreateLocationFsxLustre'),
    }),
  ),
  validator('json', CreateLocationFsxLustreRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
