import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  InvalidAccessKeyIdExceptionSchema,
  InvalidVersionExceptionSchema,
  InvalidParameterExceptionSchema,
  ListJobsOutputSchema,
} from '../components'

export const operationListJobsActionListJobsHandler = new Hono()
  .get(
    '/#Operation=ListJobs&Action=ListJobs',
    describeRoute({
      operationId: 'GET_ListJobs',
      description:
        'This operation returns the jobs associated with the requester. AWS Import/Export lists the jobs in reverse chronological order based on the date of creation. For example if Job Test1 was created 2009Dec30 and Test2 was created 2010Feb05, the ListJobs operation would return Test2 followed by Test1.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ListJobsOutputSchema)) },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidAccessKeyIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAccessKeyIdExceptionSchema)),
            },
          },
        },
        '482': {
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
          Action: Schema.Literal('ListJobs'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2010-06-01'),
          Signature: Schema.String,
          MaxJobs: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description:
                  'Sets the maximum number of jobs returned in the response. If there are additional jobs that were not returned because MaxJobs was exceeded, the response contains &lt;IsTruncated&gt;true&lt;/IsTruncated&gt;. To return the additional jobs, see Marker.',
              }),
          ),
          Marker: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the JOBID to start after when listing the jobs created with your account. AWS Import/Export lists your jobs in reverse chronological order. See MaxJobs.',
            }),
          ),
          APIVersion: Schema.optionalKey(
            Schema.String.annotate({ description: 'Specifies the version of the client tool.' }),
          ),
          Operation: Schema.Literal('ListJobs'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Operation=ListJobs&Action=ListJobs',
    describeRoute({
      operationId: 'POST_ListJobs',
      description:
        'This operation returns the jobs associated with the requester. AWS Import/Export lists the jobs in reverse chronological order based on the date of creation. For example if Job Test1 was created 2009Dec30 and Test2 was created 2010Feb05, the ListJobs operation would return Test2 followed by Test1.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ListJobsOutputSchema)) },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidAccessKeyIdException',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidAccessKeyIdExceptionSchema)),
            },
          },
        },
        '482': {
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
          Action: Schema.Literal('ListJobs'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2010-06-01'),
          Signature: Schema.String,
          MaxJobs: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
          Operation: Schema.Literal('ListJobs'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
