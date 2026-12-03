import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ClusterNotFoundFaultSchema,
  InvalidClusterSecurityGroupStateFaultSchema,
  InvalidClusterStateFaultSchema,
  EndpointAccessSchema,
  InvalidEndpointStateFaultSchema,
  EndpointNotFoundFaultSchema,
} from '../components'

export const actionDeleteEndpointAccessHandler = new Hono()
  .get(
    '/#Action=DeleteEndpointAccess',
    describeRoute({
      operationId: 'GET_DeleteEndpointAccess',
      description: 'Deletes a Redshift-managed VPC endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(EndpointAccessSchema)) },
          },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidEndpointStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidEndpointStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidClusterSecurityGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidClusterSecurityGroupStateFaultSchema),
              ),
            },
          },
        },
        '483': {
          description: 'EndpointNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointNotFoundFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidClusterStateFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EndpointName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          Action: Schema.Literal('DeleteEndpointAccess'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DeleteEndpointAccess',
    describeRoute({
      operationId: 'POST_DeleteEndpointAccess',
      description: 'Deletes a Redshift-managed VPC endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(EndpointAccessSchema)) },
          },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'InvalidEndpointStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidEndpointStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidClusterSecurityGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidClusterSecurityGroupStateFaultSchema),
              ),
            },
          },
        },
        '483': {
          description: 'EndpointNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointNotFoundFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidClusterStateFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteEndpointAccess'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
