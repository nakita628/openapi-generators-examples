import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  DescribeImageBuildersResultSchema,
  DescribeImageBuildersRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeImageBuildersHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders',
  describeRoute({
    operationId: 'DescribeImageBuilders',
    description:
      'Retrieves a list that describes one or more specified image builders, if the image builder names are provided. Otherwise, all image builders in the account are described.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeImageBuildersResultSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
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
        'x-amz-target': Schema.Literal('PhotonAdminProxyService.DescribeImageBuilders'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeImageBuildersRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
