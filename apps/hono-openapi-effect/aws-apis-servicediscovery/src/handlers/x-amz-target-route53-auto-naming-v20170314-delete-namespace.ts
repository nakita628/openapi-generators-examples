import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputSchema,
  DuplicateRequestSchema,
  NamespaceNotFoundSchema,
  DeleteNamespaceResponseSchema,
  DeleteNamespaceRequestSchema,
  ResourceInUseSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314DeleteNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace',
  describeRoute({
    operationId: 'DeleteNamespace',
    description:
      'Deletes a namespace from the current account. If the namespace still contains one or more services, the request fails.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteNamespaceResponseSchema)),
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
        'x-amz-target': Schema.Literal('Route53AutoNaming_v20170314.DeleteNamespace'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteNamespaceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
