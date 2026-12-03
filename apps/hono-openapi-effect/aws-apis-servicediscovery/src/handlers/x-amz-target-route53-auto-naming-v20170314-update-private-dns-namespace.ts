import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputSchema,
  DuplicateRequestSchema,
  NamespaceNotFoundSchema,
  ResourceInUseSchema,
  UpdatePrivateDnsNamespaceResponseSchema,
  UpdatePrivateDnsNamespaceRequestSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace',
  describeRoute({
    operationId: 'UpdatePrivateDnsNamespace',
    description: 'Updates a private DNS namespace.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdatePrivateDnsNamespaceResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidInput',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidInputSchema)) },
        },
      },
      '481': {
        description: 'NamespaceNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NamespaceNotFoundSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceInUse',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ResourceInUseSchema)) },
        },
      },
      '483': {
        description: 'DuplicateRequest',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DuplicateRequestSchema)),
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
        'x-amz-target': Schema.Literal('Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdatePrivateDnsNamespaceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
