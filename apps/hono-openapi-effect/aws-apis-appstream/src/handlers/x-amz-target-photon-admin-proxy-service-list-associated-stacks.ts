import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ListAssociatedStacksResultSchema, ListAssociatedStacksRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceListAssociatedStacksHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks',
  describeRoute({
    operationId: 'ListAssociatedStacks',
    description: 'Retrieves the name of the stack with which the specified fleet is associated.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListAssociatedStacksResultSchema)),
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
        'x-amz-target': Schema.Literal('PhotonAdminProxyService.ListAssociatedStacks'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListAssociatedStacksRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
