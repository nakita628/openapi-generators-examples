import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const QuantumTaskModel = {
  CancelQuantumTaskParams: t.Object({ quantumTaskArn: t.String({ minLength: 1, maxLength: 256 }) }),
  CancelQuantumTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CancelQuantumTaskBody: t.Object({
    clientToken: t.String({
      minLength: 1,
      maxLength: 64,
      description: 'The client token associated with the request.',
    }),
  }),
  CreateQuantumTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateQuantumTaskBody: t.Object({
    action: t.String({ description: 'The action associated with the task.' }),
    clientToken: t.String({
      minLength: 1,
      maxLength: 64,
      description: 'The client token associated with the request.',
    }),
    deviceArn: t.String({
      minLength: 1,
      maxLength: 256,
      description: 'The ARN of the device to run the task on.',
    }),
    deviceParameters: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 48000,
        description: 'The parameters for the device to run the task on.',
      }),
    ),
    jobToken: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 128,
        description: 'The token for an Amazon Braket job that associates it with the quantum task.',
      }),
    ),
    outputS3Bucket: t.String({
      minLength: 3,
      maxLength: 63,
      description: 'The S3 bucket to store task result files in.',
    }),
    outputS3KeyPrefix: t.String({
      minLength: 1,
      maxLength: 1024,
      description: 'The key prefix for the location in the S3 bucket to store task results in.',
    }),
    shots: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'The number of shots to use for the task.',
    }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description: "Tags to be added to the quantum task you're creating.",
      }),
    ),
  }),
  GetQuantumTaskParams: t.Object({ quantumTaskArn: t.String({ minLength: 1, maxLength: 256 }) }),
  GetQuantumTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type QuantumTaskModel = {
  [k in keyof typeof QuantumTaskModel]: UnwrapSchema<(typeof QuantumTaskModel)[k]>
}
