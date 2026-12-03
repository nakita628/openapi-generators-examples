import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema } from '../components'

export const quantumTaskHandler = new Hono()
  .put(
    '/quantum-task/:quantumTaskArn/cancel',
    sValidator('param', z.object({ quantumTaskArn: z.string().min(1).max(256) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clientToken: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The client token associated with the request.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quantum-task',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        action: z.string().meta({ description: 'The action associated with the task.' }),
        clientToken: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The client token associated with the request.' }),
        deviceArn: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The ARN of the device to run the task on.' }),
        deviceParameters: z
          .string()
          .min(1)
          .max(48000)
          .meta({ description: 'The parameters for the device to run the task on.' })
          .exactOptional(),
        jobToken: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description:
              'The token for an Amazon Braket job that associates it with the quantum task.',
          })
          .exactOptional(),
        outputS3Bucket: z
          .string()
          .min(3)
          .max(63)
          .meta({ description: 'The S3 bucket to store task result files in.' }),
        outputS3KeyPrefix: z
          .string()
          .min(1)
          .max(1024)
          .meta({
            description:
              'The key prefix for the location in the S3 bucket to store task results in.',
          }),
        shots: z.int().min(0).meta({ description: 'The number of shots to use for the task.' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: "Tags to be added to the quantum task you're creating." })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quantum-task/:quantumTaskArn',
    sValidator('param', z.object({ quantumTaskArn: z.string().min(1).max(256) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
