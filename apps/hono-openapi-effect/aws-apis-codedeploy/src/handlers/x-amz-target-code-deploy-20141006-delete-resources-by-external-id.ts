import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DeleteResourcesByExternalIdOutputSchema,
  DeleteResourcesByExternalIdInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006DeleteResourcesByExternalIdHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.DeleteResourcesByExternalId',
  describeRoute({
    operationId: 'DeleteResourcesByExternalId',
    description: 'Deletes resources linked to an external ID.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteResourcesByExternalIdOutputSchema)),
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.DeleteResourcesByExternalId'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteResourcesByExternalIdInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
