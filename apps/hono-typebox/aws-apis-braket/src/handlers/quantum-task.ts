import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StringSchema } from '../components'

export const quantumTaskHandler = new Hono()
  .put(
    '/quantum-task/:quantumTaskArn/cancel',
    tbValidator(
      'param',
      Type.Object({ quantumTaskArn: Type.String({ minLength: 1, maxLength: 256 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        clientToken: Type.String({
          minLength: 1,
          maxLength: 64,
          description: 'The client token associated with the request.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quantum-task',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        action: Type.String({ description: 'The action associated with the task.' }),
        clientToken: Type.String({
          minLength: 1,
          maxLength: 64,
          description: 'The client token associated with the request.',
        }),
        deviceArn: Type.String({
          minLength: 1,
          maxLength: 256,
          description: 'The ARN of the device to run the task on.',
        }),
        deviceParameters: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 48000,
            description: 'The parameters for the device to run the task on.',
          }),
        ),
        jobToken: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 128,
            description:
              'The token for an Amazon Braket job that associates it with the quantum task.',
          }),
        ),
        outputS3Bucket: Type.String({
          minLength: 3,
          maxLength: 63,
          description: 'The S3 bucket to store task result files in.',
        }),
        outputS3KeyPrefix: Type.String({
          minLength: 1,
          maxLength: 1024,
          description: 'The key prefix for the location in the S3 bucket to store task results in.',
        }),
        shots: Type.Integer({
          minimum: 0,
          description: 'The number of shots to use for the task.',
        }),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: "Tags to be added to the quantum task you're creating.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quantum-task/:quantumTaskArn',
    tbValidator(
      'param',
      Type.Object({ quantumTaskArn: Type.String({ minLength: 1, maxLength: 256 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
