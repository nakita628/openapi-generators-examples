import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  StringSchema,
  DBProxyEndpointAlreadyExistsFaultSchema,
  InvalidDBProxyStateFaultSchema,
  DBProxyEndpointNotFoundFaultSchema,
  InvalidDBProxyEndpointStateFaultSchema,
  ModifyDBProxyEndpointResponseSchema,
} from '../components'

export const actionModifyDbProxyEndpointHandler = new Hono()
  .get(
    '/#Action=ModifyDBProxyEndpoint',
    describeRoute({
      operationId: 'GET_ModifyDBProxyEndpoint',
      description: 'Changes the settings for an existing DB proxy endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ModifyDBProxyEndpointResponseSchema)),
            },
          },
        },
        '480': {
          description: 'DBProxyEndpointNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBProxyEndpointNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'DBProxyEndpointAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBProxyEndpointAlreadyExistsFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidDBProxyEndpointStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBProxyEndpointStateFaultSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidDBProxyStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBProxyStateFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBProxyEndpointName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ),
          NewDBProxyEndpointName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ),
          ),
          VpcSecurityGroupIds: Schema.optionalKey(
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
          Action: Schema.Literal('ModifyDBProxyEndpoint'),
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
    '/#Action=ModifyDBProxyEndpoint',
    describeRoute({
      operationId: 'POST_ModifyDBProxyEndpoint',
      description: 'Changes the settings for an existing DB proxy endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ModifyDBProxyEndpointResponseSchema)),
            },
          },
        },
        '480': {
          description: 'DBProxyEndpointNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBProxyEndpointNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'DBProxyEndpointAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBProxyEndpointAlreadyExistsFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidDBProxyEndpointStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBProxyEndpointStateFaultSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidDBProxyStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBProxyStateFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyDBProxyEndpoint'),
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
