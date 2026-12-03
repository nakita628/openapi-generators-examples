import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  CreateLocationNfsResponseSchema,
  CreateLocationNfsRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceCreateLocationNfsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationNfs',
  describeRoute({
    operationId: 'CreateLocationNfs',
    description:
      'Defines a file system on a Network File System (NFS) server that can be read from or written to.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateLocationNfsResponseSchema) } },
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('FmrsService.CreateLocationNfs'),
    }),
  ),
  validator('json', CreateLocationNfsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
