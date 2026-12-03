import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeWorkspaceImagesResultSchema)),
          },
        },
      },
      '480': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('WorkspacesService.DescribeWorkspaceImages'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeWorkspaceImagesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
