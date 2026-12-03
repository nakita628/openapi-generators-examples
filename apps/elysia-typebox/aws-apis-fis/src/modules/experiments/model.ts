import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const ExperimentsModel = {
  GetExperimentParams: t.Object({ id: t.String({ pattern: '[\\S]+', maxLength: 64 }) }),
  GetExperimentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StopExperimentParams: t.Object({ id: t.String({ pattern: '[\\S]+', maxLength: 64 }) }),
  StopExperimentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListExperimentsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String({ pattern: '[\\S]+', minLength: 1, maxLength: 1024 })),
  }),
  ListExperimentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartExperimentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartExperimentBody: t.Object({
    clientToken: t.String({
      pattern: '[\\S]+',
      minLength: 1,
      maxLength: 1024,
      description:
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    }),
    experimentTemplateId: t.String({
      pattern: '[\\S]+',
      maxLength: 64,
      description: 'The ID of the experiment template.',
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        maxProperties: 50,
        description: 'The tags to apply to the experiment.',
      }),
    ),
  }),
} as const

export type ExperimentsModel = {
  [k in keyof typeof ExperimentsModel]: UnwrapSchema<(typeof ExperimentsModel)[k]>
}
