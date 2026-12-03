import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const operationListJobsActionListJobsHandler = new Hono()
  .get(
    '/#Operation=ListJobs&Action=ListJobs',
    sValidator(
      'query',
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('ListJobs'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2010-06-01'),
        Signature: z.string(),
        MaxJobs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Sets the maximum number of jobs returned in the response. If there are additional jobs that were not returned because MaxJobs was exceeded, the response contains &lt;IsTruncated&gt;true&lt;/IsTruncated&gt;. To return the additional jobs, see Marker.',
          })
          .exactOptional(),
        Marker: z
          .string()
          .meta({
            description:
              'Specifies the JOBID to start after when listing the jobs created with your account. AWS Import/Export lists your jobs in reverse chronological order. See MaxJobs.',
          })
          .exactOptional(),
        APIVersion: z
          .string()
          .meta({ description: 'Specifies the version of the client tool.' })
          .exactOptional(),
        Operation: z.literal('ListJobs'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Operation=ListJobs&Action=ListJobs',
    sValidator(
      'query',
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('ListJobs'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2010-06-01'),
        Signature: z.string(),
        MaxJobs: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Operation: z.literal('ListJobs'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
