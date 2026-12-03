import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  GetPatchBaselineForPatchGroupResultSchema,
  GetPatchBaselineForPatchGroupRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetPatchBaselineForPatchGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup',
  describeRoute({
    operationId: 'GetPatchBaselineForPatchGroup',
    description: 'Retrieves the patch baseline that should be used for the specified patch group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetPatchBaselineForPatchGroupResultSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.GetPatchBaselineForPatchGroup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetPatchBaselineForPatchGroupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
