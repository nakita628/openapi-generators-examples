import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ContainerInUseExceptionSchema,
  InternalServerErrorSchema,
  ContainerNotFoundExceptionSchema,
  PolicyNotFoundExceptionSchema,
  DeleteLifecyclePolicyOutputSchema,
  DeleteLifecyclePolicyInputSchema,
} from '../components'

export const xAmzTargetMediaStore20170901DeleteLifecyclePolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy',
  describeRoute({
    operationId: 'DeleteLifecyclePolicy',
    description:
      'Removes an object lifecycle policy from a container. It takes up to 20 minutes for the change to take effect.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteLifecyclePolicyOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ContainerInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ContainerInUseExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ContainerNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ContainerNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'PolicyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PolicyNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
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
        'x-amz-target': Schema.Literal('MediaStore_20170901.DeleteLifecyclePolicy'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteLifecyclePolicyInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
