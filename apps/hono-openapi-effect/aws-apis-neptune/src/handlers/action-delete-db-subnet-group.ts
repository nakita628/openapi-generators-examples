import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DBSubnetGroupNotFoundFaultSchema,
  InvalidDBSubnetGroupStateFaultSchema,
  InvalidDBSubnetStateFaultSchema,
} from '../components'

export const actionDeleteDbSubnetGroupHandler = new Hono()
  .get(
    '/#Action=DeleteDBSubnetGroup',
    describeRoute({
      operationId: 'GET_DeleteDBSubnetGroup',
      description:
        '<p>Deletes a DB subnet group.</p> <note> <p>The specified database subnet group must not be associated with any DB instances.</p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidDBSubnetGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBSubnetGroupStateFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidDBSubnetStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBSubnetStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'DBSubnetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBSubnetGroupNotFoundFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBSubnetGroupName: Schema.String,
          Action: Schema.Literal('DeleteDBSubnetGroup'),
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
    '/#Action=DeleteDBSubnetGroup',
    describeRoute({
      operationId: 'POST_DeleteDBSubnetGroup',
      description:
        '<p>Deletes a DB subnet group.</p> <note> <p>The specified database subnet group must not be associated with any DB instances.</p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidDBSubnetGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBSubnetGroupStateFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidDBSubnetStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDBSubnetStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'DBSubnetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DBSubnetGroupNotFoundFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteDBSubnetGroup'),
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
