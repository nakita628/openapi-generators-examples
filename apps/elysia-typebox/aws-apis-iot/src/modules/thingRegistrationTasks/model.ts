import { t, type UnwrapSchema } from 'elysia'

export const ThingRegistrationTasksModel = {
  DescribeThingRegistrationTaskParams: t.Object({ taskId: t.String({ maxLength: 40 }) }),
  DescribeThingRegistrationTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListThingRegistrationTaskReportsParams: t.Object({ taskId: t.String({ maxLength: 40 }) }),
  ListThingRegistrationTaskReportsQuery: t.Object({
    reportType: t.UnionEnum(['ERRORS', 'RESULTS'], { default: undefined }),
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListThingRegistrationTaskReportsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListThingRegistrationTasksQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    status: t.Optional(
      t.UnionEnum(['InProgress', 'Completed', 'Failed', 'Cancelled', 'Cancelling'], {
        default: undefined,
      }),
    ),
  }),
  ListThingRegistrationTasksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartThingRegistrationTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartThingRegistrationTaskBody: t.Object({
    templateBody: t.String({
      pattern: '[\\s\\S]*',
      minLength: 0,
      maxLength: 10240,
      description: 'The provisioning template.',
    }),
    inputFileBucket: t.String({
      pattern: '[a-zA-Z0-9._-]+',
      minLength: 3,
      maxLength: 256,
      description: 'The S3 bucket that contains the input file.',
    }),
    inputFileKey: t.String({
      pattern: "[a-zA-Z0-9!_.*'()-\\/]+",
      minLength: 1,
      maxLength: 1024,
      description:
        'The name of input file within the S3 bucket. This file contains a newline delimited JSON file. Each line contains the parameter values to provision one device (thing).',
    }),
    roleArn: t.String({
      minLength: 20,
      maxLength: 2048,
      description: 'The IAM role ARN that grants permission the input file.',
    }),
  }),
  StopThingRegistrationTaskParams: t.Object({ taskId: t.String({ maxLength: 40 }) }),
  StopThingRegistrationTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ThingRegistrationTasksModel = {
  [k in keyof typeof ThingRegistrationTasksModel]: UnwrapSchema<
    (typeof ThingRegistrationTasksModel)[k]
  >
}
