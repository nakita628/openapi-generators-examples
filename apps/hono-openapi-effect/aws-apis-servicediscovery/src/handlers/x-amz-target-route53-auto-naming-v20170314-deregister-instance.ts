import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputSchema,
  DuplicateRequestSchema,
  ResourceInUseSchema,
  ServiceNotFoundSchema,
  DeregisterInstanceResponseSchema,
  DeregisterInstanceRequestSchema,
  InstanceNotFoundSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314DeregisterInstanceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance',
  describeRoute({
    operationId: 'DeregisterInstance',
    description:
      'Deletes the Amazon Route 53 DNS records and health check, if any, that Cloud Map created for the specified instance.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeregisterInstanceResponseSchema)),
          },
        },
      },
      '480': {
        description: 'DuplicateRequest',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DuplicateRequestSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidInput',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidInputSchema)) },
        },
      },
      '482': {
        description: 'InstanceNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InstanceNotFoundSchema)),
          },
        },
      },
      '483': {
        description: 'ResourceInUse',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ResourceInUseSchema)) },
        },
      },
      '484': {
        description: 'ServiceNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceNotFoundSchema)),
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
        'x-amz-target': Schema.Literal('Route53AutoNaming_v20170314.DeregisterInstance'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeregisterInstanceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
