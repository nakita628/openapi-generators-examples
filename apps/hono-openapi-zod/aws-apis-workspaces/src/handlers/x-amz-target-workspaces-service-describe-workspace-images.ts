import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  DescribeWorkspaceImagesResultSchema,
  DescribeWorkspaceImagesRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceDescribeWorkspaceImagesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages',
  describeRoute({
    operationId: 'DescribeWorkspaceImages',
    description:
      'Retrieves a list that describes one or more specified images, if the image identifiers are provided. Otherwise, all images in the account are described. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeWorkspaceImagesResultSchema) } },
      },
      '480': {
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
      'x-amz-target': z.literal('WorkspacesService.DescribeWorkspaceImages'),
    }),
  ),
  validator('json', DescribeWorkspaceImagesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
