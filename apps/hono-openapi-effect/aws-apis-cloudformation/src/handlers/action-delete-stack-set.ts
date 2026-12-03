import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OperationInProgressExceptionSchema,
  DeleteStackSetOutputSchema,
  StackSetNotEmptyExceptionSchema,
} from '../components'

export const actionDeleteStackSetHandler = new Hono()
  .get(
    '/#Action=DeleteStackSet',
    describeRoute({
      operationId: 'GET_DeleteStackSet',
      description:
        'Deletes a stack set. Before you can delete a stack set, all its member stack instances must be deleted. For more information about how to complete this, see <a>DeleteStackInstances</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(DeleteStackSetOutputSchema)) },
          },
        },
        '480': {
          description: 'StackSetNotEmptyException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(StackSetNotEmptyExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'OperationInProgressException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OperationInProgressExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StackSetName: Schema.String,
          CallAs: Schema.optionalKey(Schema.Literals(['SELF', 'DELEGATED_ADMIN'])),
          Action: Schema.Literal('DeleteStackSet'),
          Version: Schema.Literal('2010-05-15'),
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
    '/#Action=DeleteStackSet',
    describeRoute({
      operationId: 'POST_DeleteStackSet',
      description:
        'Deletes a stack set. Before you can delete a stack set, all its member stack instances must be deleted. For more information about how to complete this, see <a>DeleteStackInstances</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(DeleteStackSetOutputSchema)) },
          },
        },
        '480': {
          description: 'StackSetNotEmptyException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(StackSetNotEmptyExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'OperationInProgressException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OperationInProgressExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteStackSet'),
          Version: Schema.Literal('2010-05-15'),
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
