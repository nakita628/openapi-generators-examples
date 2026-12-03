import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidResourceIdSchema,
  InternalServerErrorSchema,
  DeregisterPatchBaselineForPatchGroupResultSchema,
  DeregisterPatchBaselineForPatchGroupRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDeregisterPatchBaselineForPatchGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup',
  describeRoute({
    operationId: 'DeregisterPatchBaselineForPatchGroup',
    description: 'Removes a patch group from a patch baseline.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DeregisterPatchBaselineForPatchGroupResultSchema),
            ),
          },
        },
      },
      '480': {
        description: 'InvalidResourceId',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceIdSchema)),
          },
        },
      },
      '481': {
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
        'x-amz-target': Schema.Literal('AmazonSSM.DeregisterPatchBaselineForPatchGroup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeregisterPatchBaselineForPatchGroupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
