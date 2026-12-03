import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { UnauthorizedOperationSchema, ScheduledActionNotFoundFaultSchema } from '../components'

export const actionDeleteScheduledActionHandler = new Hono()
  .get(
    '/#Action=DeleteScheduledAction',
    describeRoute({
      operationId: 'GET_DeleteScheduledAction',
      description: 'Deletes a scheduled action. ',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ScheduledActionNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ScheduledActionNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperation',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ScheduledActionName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          Action: Schema.Literal('DeleteScheduledAction'),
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
    '/#Action=DeleteScheduledAction',
    describeRoute({
      operationId: 'POST_DeleteScheduledAction',
      description: 'Deletes a scheduled action. ',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ScheduledActionNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ScheduledActionNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'UnauthorizedOperation',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteScheduledAction'),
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
