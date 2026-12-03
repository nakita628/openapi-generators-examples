import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputSchema,
  NamespaceNotFoundSchema,
  ServiceNotFoundSchema,
  DiscoverInstancesResponseSchema,
  DiscoverInstancesRequestSchema,
  RequestLimitExceededSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314DiscoverInstancesHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances',
  describeRoute({
    operationId: 'DiscoverInstances',
    description:
      'Discovers registered instances for a specified namespace and service. You can use <code>DiscoverInstances</code> to discover instances for any type of namespace. For public and private DNS namespaces, you can also use DNS queries to discover instances.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DiscoverInstancesResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ServiceNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceNotFoundSchema)),
          },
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
        description: 'InvalidInput',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidInputSchema)) },
        },
      },
      '483': {
        description: 'RequestLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RequestLimitExceededSchema)),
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
        'x-amz-target': Schema.Literal('Route53AutoNaming_v20170314.DiscoverInstances'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DiscoverInstancesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
