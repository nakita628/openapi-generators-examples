import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const operationCreateJobActionCreateJobHandler = new Hono()
  .get(
    '/#Operation=CreateJob&Action=CreateJob',
    sValidator(
      'query',
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('CreateJob'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2010-06-01'),
        Signature: z.string(),
        JobType: z
          .enum(['Import', 'Export'])
          .meta({
            description: 'Specifies whether the job to initiate is an import or export job.',
          }),
        Manifest: z.string().meta({ description: 'The UTF-8 encoded text of the manifest file.' }),
        ManifestAddendum: z
          .string()
          .meta({ description: 'For internal use only.' })
          .exactOptional(),
        ValidateOnly: z
          .stringbool()
          .meta({
            description:
              'Validate the manifest and parameter values in the request but do not actually create a job.',
          }),
        APIVersion: z
          .string()
          .meta({ description: 'Specifies the version of the client tool.' })
          .exactOptional(),
        Operation: z.literal('CreateJob'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Operation=CreateJob&Action=CreateJob',
    sValidator(
      'query',
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('CreateJob'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2010-06-01'),
        Signature: z.string(),
        Operation: z.literal('CreateJob'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
