import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputSchema,
  GetOperationDetailResponseSchema,
  GetOperationDetailRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515GetOperationDetailHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail',
  describeRoute({
    operationId: 'GetOperationDetail',
    description: 'This operation returns the current status of an operation that is not completed.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetOperationDetailResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidInput',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidInputSchema)) },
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
        'x-amz-target': Schema.Literal('Route53Domains_v20140515.GetOperationDetail'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetOperationDetailRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
