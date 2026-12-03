import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  DescribeWorkspaceSnapshotsResultSchema,
  DescribeWorkspaceSnapshotsRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceDescribeWorkspaceSnapshotsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots',
  describeRoute({
    operationId: 'DescribeWorkspaceSnapshots',
    description: 'Describes the snapshots for the specified WorkSpace.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeWorkspaceSnapshotsResultSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': { schema: resolver(InvalidParameterValuesExceptionSchema) },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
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
      'x-amz-target': z.literal('WorkspacesService.DescribeWorkspaceSnapshots'),
    }),
  ),
  validator('json', DescribeWorkspaceSnapshotsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
