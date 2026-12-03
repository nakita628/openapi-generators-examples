import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AssociationDoesNotExistSchema,
  StartAssociationsOnceResultSchema,
  StartAssociationsOnceRequestSchema,
  InvalidAssociationSchema,
} from '../components'

export const xAmzTargetAmazonSsmStartAssociationsOnceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.StartAssociationsOnce',
  describeRoute({
    operationId: 'StartAssociationsOnce',
    description:
      'Runs an association immediately and only one time. This operation can be helpful when troubleshooting associations.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StartAssociationsOnceResultSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidAssociation',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidAssociationSchema)),
          },
        },
      },
      '481': {
        description: 'AssociationDoesNotExist',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AssociationDoesNotExistSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.StartAssociationsOnce'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StartAssociationsOnceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
