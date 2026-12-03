import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const operationListJobsActionListJobsHandler = new Hono()
  .get(
    '/#Operation=ListJobs&Action=ListJobs',
    sValidator(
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
    sValidator(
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
