import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.CreateLocationNfs'",
    }),
  ),
  validator('json', CreateLocationNfsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
