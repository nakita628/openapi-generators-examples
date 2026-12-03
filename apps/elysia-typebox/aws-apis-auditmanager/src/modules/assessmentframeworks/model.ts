import { t, type UnwrapSchema } from 'elysia'
import {
  CreateAssessmentFrameworkControlSetSchema,
  TagValueSchema,
  UpdateAssessmentFrameworkControlSetSchema,
} from '../../components/schemas'

export const AssessmentframeworksModel = {
  CreateAssessmentFrameworkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAssessmentFrameworkBody: t.Object({
    name: t.String({
      pattern: '^[^\\\\]*$',
      minLength: 1,
      maxLength: 300,
      description: ' The name of the new custom framework. ',
    }),
    description: t.Optional(
      t.String({
        pattern: '^[\\w\\W\\s\\S]*$',
        minLength: 1,
        maxLength: 1000,
        description: ' An optional description for the new custom framework. ',
      }),
    ),
    complianceType: t.Optional(
      t.String({
        pattern: '^[\\w\\W\\s\\S]*$',
        maxLength: 100,
        description:
          ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
      }),
    ),
    controlSets: t.Array(CreateAssessmentFrameworkControlSetSchema, {
      minItems: 1,
      description: ' The control sets that are associated with the framework. ',
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description: ' The tags that are associated with the framework. ',
      }),
    ),
  }),
  GetAssessmentFrameworkParams: t.Object({
    frameworkId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  GetAssessmentFrameworkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAssessmentFrameworkParams: t.Object({
    frameworkId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  UpdateAssessmentFrameworkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAssessmentFrameworkBody: t.Object({
    name: t.String({
      pattern: '^[^\\\\]*$',
      minLength: 1,
      maxLength: 300,
      description: ' The name of the framework to be updated. ',
    }),
    description: t.Optional(
      t.String({
        pattern: '^[\\w\\W\\s\\S]*$',
        minLength: 1,
        maxLength: 1000,
        description: ' The description of the updated framework. ',
      }),
    ),
    complianceType: t.Optional(
      t.String({
        pattern: '^[\\w\\W\\s\\S]*$',
        maxLength: 100,
        description:
          ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
      }),
    ),
    controlSets: t.Array(UpdateAssessmentFrameworkControlSetSchema, {
      minItems: 1,
      description: ' The control sets that are associated with the framework. ',
    }),
  }),
  DeleteAssessmentFrameworkParams: t.Object({
    frameworkId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  DeleteAssessmentFrameworkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartAssessmentFrameworkShareParams: t.Object({
    frameworkId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  StartAssessmentFrameworkShareHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartAssessmentFrameworkShareBody: t.Object({
    destinationAccount: t.String({
      pattern: '^[0-9]{12}$',
      minLength: 12,
      maxLength: 12,
      description: ' The Amazon Web Services account of the recipient. ',
    }),
    destinationRegion: t.String({
      pattern: '^[a-z]{2}-[a-z]+-[0-9]{1}$',
      description: ' The Amazon Web Services Region of the recipient. ',
    }),
    comment: t.Optional(
      t.String({
        pattern: '^[\\w\\W\\s\\S]*$',
        maxLength: 500,
        description: ' An optional comment from the sender about the share request. ',
      }),
    ),
  }),
} as const

export type AssessmentframeworksModel = {
  [k in keyof typeof AssessmentframeworksModel]: UnwrapSchema<(typeof AssessmentframeworksModel)[k]>
}
