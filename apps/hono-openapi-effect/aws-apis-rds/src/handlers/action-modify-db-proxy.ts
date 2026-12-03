import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  DBProxyNotFoundFaultSchema,
  StringSchema,
  UserAuthConfigSchema,
  DBProxyAlreadyExistsFaultSchema,
  InvalidDBProxyStateFaultSchema,
  ModifyDBProxyResponseSchema,
} from '../components'

export const actionModifyDbProxyHandler = new Hono()
  .get(
    '/#Action=ModifyDBProxy',
    describeRoute({
      operationId: 'GET_ModifyDBProxy',
      description: 'Changes the settings for an existing DB proxy.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ModifyDBProxyResponseSchema)),
            },
          },
        },
        '480': {
          description: 'DBProxyNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(DBProxyNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'DBProxyAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBProxyAlreadyExistsFaultSchema)),
            },
          },
        },
        '482': {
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
          DBProxyName: Schema.String,
          NewDBProxyName: Schema.optionalKey(Schema.String),
          Auth: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(UserAuthConfigSchema)),
            ),
          ),
          RequireTLS: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          IdleClientTimeout: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          DebugLogging: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          RoleArn: Schema.optionalKey(Schema.String),
          SecurityGroups: Schema.optionalKey(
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
          Action: Schema.Literal('ModifyDBProxy'),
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
    '/#Action=ModifyDBProxy',
    describeRoute({
      operationId: 'POST_ModifyDBProxy',
      description: 'Changes the settings for an existing DB proxy.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ModifyDBProxyResponseSchema)),
            },
          },
        },
        '480': {
          description: 'DBProxyNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(DBProxyNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'DBProxyAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBProxyAlreadyExistsFaultSchema)),
            },
          },
        },
        '482': {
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
          Action: Schema.Literal('ModifyDBProxy'),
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
