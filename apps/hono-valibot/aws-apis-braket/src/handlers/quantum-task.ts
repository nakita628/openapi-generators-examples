import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const quantumTaskHandler = new Hono()
  .put(
    '/quantum-task/:quantumTaskArn/cancel',
    sValidator(
      'param',
      v.object({ quantumTaskArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The client token associated with the request.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quantum-task',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        action: v.pipe(v.string(), v.description('The action associated with the task.')),
        clientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The client token associated with the request.'),
        ),
        deviceArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The ARN of the device to run the task on.'),
        ),
        deviceParameters: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(48000)),
            v.description('The parameters for the device to run the task on.'),
          ),
        ),
        jobToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description(
              'The token for an Amazon Braket job that associates it with the quantum task.',
            ),
          ),
        ),
        outputS3Bucket: v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(63)),
          v.description('The S3 bucket to store task result files in.'),
        ),
        outputS3KeyPrefix: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description(
            'The key prefix for the location in the S3 bucket to store task results in.',
          ),
        ),
        shots: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The number of shots to use for the task.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description("Tags to be added to the quantum task you're creating."),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quantum-task/:quantumTaskArn',
    sValidator(
      'param',
      v.object({ quantumTaskArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
