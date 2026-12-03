import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const operationListJobsActionListJobsHandler = new Hono()
  .get(
    '/#Operation=ListJobs&Action=ListJobs',
    sValidator(
      'query',
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('ListJobs'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2010-06-01'),
        Signature: v.string(),
        MaxJobs: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Sets the maximum number of jobs returned in the response. If there are additional jobs that were not returned because MaxJobs was exceeded, the response contains &lt;IsTruncated&gt;true&lt;/IsTruncated&gt;. To return the additional jobs, see Marker.',
            ),
          ),
        ),
        Marker: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the JOBID to start after when listing the jobs created with your account. AWS Import/Export lists your jobs in reverse chronological order. See MaxJobs.',
            ),
          ),
        ),
        APIVersion: v.optional(
          v.pipe(v.string(), v.description('Specifies the version of the client tool.')),
        ),
        Operation: v.literal('ListJobs'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Operation=ListJobs&Action=ListJobs',
    sValidator(
      'query',
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('ListJobs'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2010-06-01'),
        Signature: v.string(),
        MaxJobs: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Operation: v.literal('ListJobs'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
