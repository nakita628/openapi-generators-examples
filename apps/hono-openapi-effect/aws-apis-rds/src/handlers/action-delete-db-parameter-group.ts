import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DBParameterGroupNotFoundFaultSchema,
  InvalidDBParameterGroupStateFaultSchema,
} from '../components'

export const actionDeleteDbParameterGroupHandler = new Hono()
  .get(
    '/#Action=DeleteDBParameterGroup',
    describeRoute({
      operationId: 'GET_DeleteDBParameterGroup',
      description:
        "Deletes a specified DB parameter group. The DB parameter group to be deleted can't be associated with any DB instances.",
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidDBParameterGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBParameterGroupStateFaultSchema)),
            },
          },
        },
        '481': {
          description: 'DBParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBParameterGroupNotFoundFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBParameterGroupName: Schema.String,
          Action: Schema.Literal('DeleteDBParameterGroup'),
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
    '/#Action=DeleteDBParameterGroup',
    describeRoute({
      operationId: 'POST_DeleteDBParameterGroup',
      description:
        "Deletes a specified DB parameter group. The DB parameter group to be deleted can't be associated with any DB instances.",
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidDBParameterGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBParameterGroupStateFaultSchema)),
            },
          },
        },
        '481': {
          description: 'DBParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBParameterGroupNotFoundFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteDBParameterGroup'),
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
