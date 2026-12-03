import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CancelJobOutputSchema,
  InvalidJobIdExceptionSchema,
  ExpiredJobIdExceptionSchema,
  CanceledJobIdExceptionSchema,
  UnableToCancelJobIdExceptionSchema,
  InvalidAccessKeyIdExceptionSchema,
  InvalidVersionExceptionSchema,
} from '../components'

export const operationCancelJobActionCancelJobHandler = new Hono()
  .get(
    '/#Operation=CancelJob&Action=CancelJob',
    describeRoute({
      operationId: 'GET_CancelJob',
      description:
        'This operation cancels a specified job. Only the job owner can cancel it. The operation fails if the job has already started or is complete.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CancelJobOutputSchema)) },
          },
        },
        '480': {
          description: 'InvalidJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidJobIdExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ExpiredJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ExpiredJobIdExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'CanceledJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CanceledJobIdExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnableToCancelJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnableToCancelJobIdExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidAccessKeyIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAccessKeyIdExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidVersionException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidVersionExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('CancelJob'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2010-06-01'),
          Signature: Schema.String,
          JobId: Schema.String.annotate({
            description: 'A unique identifier which refers to a particular job.',
          }),
          APIVersion: Schema.optionalKey(
            Schema.String.annotate({ description: 'Specifies the version of the client tool.' }),
          ),
          Operation: Schema.Literal('CancelJob'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Operation=CancelJob&Action=CancelJob',
    describeRoute({
      operationId: 'POST_CancelJob',
      description:
        'This operation cancels a specified job. Only the job owner can cancel it. The operation fails if the job has already started or is complete.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CancelJobOutputSchema)) },
          },
        },
        '480': {
          description: 'InvalidJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidJobIdExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ExpiredJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ExpiredJobIdExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'CanceledJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CanceledJobIdExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnableToCancelJobIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnableToCancelJobIdExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidAccessKeyIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAccessKeyIdExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidVersionException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidVersionExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('CancelJob'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2010-06-01'),
          Signature: Schema.String,
          Operation: Schema.Literal('CancelJob'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
