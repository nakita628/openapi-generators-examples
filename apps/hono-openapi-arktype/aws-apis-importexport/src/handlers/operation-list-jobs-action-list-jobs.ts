import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'text/xml': { schema: resolver(ListJobsOutputSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'InvalidAccessKeyIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidAccessKeyIdExceptionSchema) } },
        },
        '482': {
          description: 'InvalidVersionException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidVersionExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'ListJobs'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2010-06-01'",
        Signature: 'string',
        'MaxJobs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Sets the maximum number of jobs returned in the response. If there are additional jobs that were not returned because MaxJobs was exceeded, the response contains &lt;IsTruncated&gt;true&lt;/IsTruncated&gt;. To return the additional jobs, see Marker.',
          ),
        'Marker?': type('string').describe(
          'Specifies the JOBID to start after when listing the jobs created with your account. AWS Import/Export lists your jobs in reverse chronological order. See MaxJobs.',
        ),
        'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
        Operation: "'ListJobs'",
      }),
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
          content: { 'text/xml': { schema: resolver(ListJobsOutputSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'InvalidAccessKeyIdException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidAccessKeyIdExceptionSchema) } },
        },
        '482': {
          description: 'InvalidVersionException',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidVersionExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'ListJobs'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2010-06-01'",
        Signature: 'string',
        'MaxJobs?': 'string',
        'Marker?': 'string',
        Operation: "'ListJobs'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
