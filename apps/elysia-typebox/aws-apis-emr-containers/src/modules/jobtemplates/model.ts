import { t, type UnwrapSchema } from 'elysia'
import {
  JobDriverSchema,
  ParametricConfigurationOverridesSchema,
  ParametricIAMRoleArnSchema,
  ParametricReleaseLabelSchema,
  StringEmpty256Schema,
  TagMapSchema,
  TemplateParameterConfigurationMapSchema,
} from '../../components/schemas'

export const JobtemplatesModel = {
  ListJobTemplatesQuery: t.Object({
    createdAfter: t.Optional(t.Date()),
    createdBefore: t.Optional(t.Date()),
    maxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    nextToken: t.Optional(t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 1024 })),
  }),
  ListJobTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateJobTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateJobTemplateBody: t.Object({
    name: t.String({
      pattern: '[\\.\\-_/#A-Za-z0-9]+',
      minLength: 1,
      maxLength: 64,
      description: 'The specified name of the job template.',
    }),
    clientToken: t.String({
      pattern: '.*\\S.*',
      minLength: 1,
      maxLength: 64,
      description: 'The client token of the job template.',
    }),
    jobTemplateData: t.Object(
      {
        executionRoleArn: t.Optional(t.Intersect([ParametricIAMRoleArnSchema, t.Unknown()])),
        releaseLabel: t.Optional(t.Intersect([ParametricReleaseLabelSchema, t.Unknown()])),
        configurationOverrides: t.Optional(
          t.Intersect([ParametricConfigurationOverridesSchema, t.Unknown()]),
        ),
        jobDriver: t.Optional(JobDriverSchema),
        parameterConfiguration: t.Optional(
          t.Intersect([TemplateParameterConfigurationMapSchema, t.Unknown()]),
        ),
        jobTags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
      },
      {
        description:
          'The values of StartJobRun API requests used in job runs started using the job template.',
      },
    ),
    tags: t.Optional(
      t.Record(t.String(), StringEmpty256Schema, {
        minProperties: 0,
        maxProperties: 50,
        description: 'The tags that are associated with the job template.',
      }),
    ),
    kmsKeyArn: t.Optional(
      t.String({
        pattern:
          '^(arn:(aws[a-zA-Z0-9-]*):kms:([a-zA-Z0-9]+-?)+:(\\d{12})?:key\\/[(0-9a-zA-Z)-?]+|\\$\\{[a-zA-Z]\\w*\\})$',
        minLength: 3,
        maxLength: 2048,
        description: 'The KMS key ARN used to encrypt the job template.',
      }),
    ),
  }),
  DescribeJobTemplateParams: t.Object({
    templateId: t.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
  }),
  DescribeJobTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteJobTemplateParams: t.Object({
    templateId: t.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
  }),
  DeleteJobTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type JobtemplatesModel = {
  [k in keyof typeof JobtemplatesModel]: UnwrapSchema<(typeof JobtemplatesModel)[k]>
}
