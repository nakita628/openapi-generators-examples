import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputSchema,
  DuplicateRequestSchema,
  NamespaceNotFoundSchema,
  ResourceInUseSchema,
  UpdatePublicDnsNamespaceResponseSchema,
  UpdatePublicDnsNamespaceRequestSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace',
  describeRoute({
    operationId: 'UpdatePublicDnsNamespace',
    description: 'Updates a public DNS namespace.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdatePublicDnsNamespaceResponseSchema)),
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
        'x-amz-target': Schema.Literal('Route53AutoNaming_v20170314.UpdatePublicDnsNamespace'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdatePublicDnsNamespaceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
