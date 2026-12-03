import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  InvalidDBClusterStateFaultSchema,
  DBInstanceNotFoundFaultSchema,
  StringSchema,
  InvalidDBInstanceStateFaultSchema,
  InvalidDBClusterEndpointStateFaultSchema,
  DBClusterEndpointNotFoundFaultSchema,
  ModifyDBClusterEndpointOutputSchema,
} from '../components'

export const actionModifyDbClusterEndpointHandler = new Hono()
  .get(
    '/#Action=ModifyDBClusterEndpoint',
    describeRoute({
      operationId: 'GET_ModifyDBClusterEndpoint',
      description: 'Modifies the properties of an endpoint in an Amazon Neptune DB cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ModifyDBClusterEndpointOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidDBClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBClusterStateFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidDBClusterEndpointStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBClusterEndpointStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'DBClusterEndpointNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBClusterEndpointNotFoundFaultSchema)),
            },
          },
        },
        '483': {
          description: 'DBInstanceNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBInstanceNotFoundFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidDBInstanceStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBInstanceStateFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBClusterEndpointIdentifier: Schema.String,
          EndpointType: Schema.optionalKey(Schema.String),
          StaticMembers: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(StringSchema)),
            ),
          ),
          ExcludedMembers: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(StringSchema)),
            ),
          ),
          Action: Schema.Literal('ModifyDBClusterEndpoint'),
          Version: Schema.Literal('2014-10-31'),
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
    '/#Action=ModifyDBClusterEndpoint',
    describeRoute({
      operationId: 'POST_ModifyDBClusterEndpoint',
      description: 'Modifies the properties of an endpoint in an Amazon Neptune DB cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ModifyDBClusterEndpointOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidDBClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBClusterStateFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidDBClusterEndpointStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBClusterEndpointStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'DBClusterEndpointNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBClusterEndpointNotFoundFaultSchema)),
            },
          },
        },
        '483': {
          description: 'DBInstanceNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBInstanceNotFoundFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidDBInstanceStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBInstanceStateFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyDBClusterEndpoint'),
          Version: Schema.Literal('2014-10-31'),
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
