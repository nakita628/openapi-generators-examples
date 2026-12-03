import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidClusterStateFaultSchema,
  TagQuotaPerResourceExceededSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  ClusterNotFoundFaultSchema,
  InvalidARNFaultSchema,
  TagResourceResponseSchema,
  TagResourceRequestSchema,
} from '../components'

export const xAmzTargetAmazonDaxv3TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.TagResource',
  describeRoute({
    operationId: 'TagResource',
    description:
      'Associates a set of tags with a DAX resource. You can call <code>TagResource</code> up to 5 times per second, per account. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TagResourceResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ClusterNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClusterNotFoundFaultSchema)),
          },
        },
      },
      '481': {
        description: 'TagQuotaPerResourceExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TagQuotaPerResourceExceededSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidARNFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidARNFaultSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidClusterStateFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidClusterStateFaultSchema)),
          },
        },
      },
      '484': {
        description: 'ServiceLinkedRoleNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AmazonDAXV3.TagResource'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(TagResourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
