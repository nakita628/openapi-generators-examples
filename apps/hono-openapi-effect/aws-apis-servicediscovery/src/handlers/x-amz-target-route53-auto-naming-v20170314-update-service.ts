import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputSchema,
  DuplicateRequestSchema,
  ServiceNotFoundSchema,
  UpdateServiceResponseSchema,
  UpdateServiceRequestSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314UpdateServiceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService',
  describeRoute({
    operationId: 'UpdateService',
    description:
      "<p>Submits a request to perform the following operations:</p> <ul> <li> <p>Update the TTL setting for existing <code>DnsRecords</code> configurations</p> </li> <li> <p>Add, update, or delete <code>HealthCheckConfig</code> for a specified service</p> <note> <p>You can't add, update, or delete a <code>HealthCheckCustomConfig</code> configuration.</p> </note> </li> </ul> <p>For public and private DNS namespaces, note the following:</p> <ul> <li> <p>If you omit any existing <code>DnsRecords</code> or <code>HealthCheckConfig</code> configurations from an <code>UpdateService</code> request, the configurations are deleted from the service.</p> </li> <li> <p>If you omit an existing <code>HealthCheckCustomConfig</code> configuration from an <code>UpdateService</code> request, the configuration isn't deleted from the service.</p> </li> </ul> <p>When you update settings for a service, Cloud Map also updates the corresponding settings in all the records and health checks that were created by using the specified service.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateServiceResponseSchema)),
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
        'x-amz-target': Schema.Literal('Route53AutoNaming_v20170314.UpdateService'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateServiceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
