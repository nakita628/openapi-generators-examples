import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  AccessDeniedFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  ResourceAlreadyExistsFaultSchema,
  ModifyEndpointResponseSchema,
  ModifyEndpointMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101ModifyEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint',
  describeRoute({
    operationId: 'ModifyEndpoint',
    description:
      "<p>Modifies the specified endpoint.</p> <note> <p>For a MySQL source or target endpoint, don't explicitly specify the database using the <code>DatabaseName</code> request parameter on the <code>ModifyEndpoint</code> API call. Specifying <code>DatabaseName</code> when you modify a MySQL endpoint replicates all the task tables to this single database. For MySQL endpoints, you specify the database only when you specify the schema in the table-mapping rules of the DMS task.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ModifyEndpointResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidResourceStateFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceStateFaultSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundFaultSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceAlreadyExistsFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceAlreadyExistsFaultSchema)),
          },
        },
      },
      '483': {
        description: 'KMSKeyNotAccessibleFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)),
          },
        },
      },
      '484': {
        description: 'AccessDeniedFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedFaultSchema)),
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
        'x-amz-target': Schema.Literal('AmazonDMSv20160101.ModifyEndpoint'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ModifyEndpointMessageSchema)),
  (c) => { throw new Error('Not implemented') },
)
