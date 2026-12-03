import { t, type UnwrapSchema } from 'elysia'

export const AutomationModel = {
  getAutomationSequences202609Query: t.Object({
    userId: t.String({ example: null }),
    after: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    name: t.Optional(t.String({ example: null })),
  }),
  postAutomationSequences202609EnrollmentsQuery: t.Object({ userId: t.String({ example: null }) }),
  getAutomationSequences202609EnrollmentsContactContactIdParams: t.Object({
    contactId: t.String({ example: null }),
  }),
  getAutomationSequences202609ServiceaccountsSequencesQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    name: t.Optional(t.String({ example: null })),
  }),
  getAutomationSequences202609ServiceaccountsSequencesSequenceIdParams: t.Object({
    sequenceId: t.String({ example: null }),
  }),
  putAutomationSequences202609ServiceaccountsSequencesSequenceIdParams: t.Object({
    sequenceId: t.String({ example: null }),
  }),
  deleteAutomationSequences202609ServiceaccountsSequencesSequenceIdParams: t.Object({
    sequenceId: t.String({ example: null }),
  }),
  deleteAutomationSequences202609ServiceaccountsSequencesSequenceIdQuery: t.Object({
    overrideActiveEnrollment: t.Optional(t.Boolean({ example: null })),
  }),
  getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceParams: t.Object({
    sequenceId: t.String({ example: null }),
  }),
  getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformanceQuery: t.Object({
    timelineInterval: t.Optional(t.String({ example: null, default: 'WEEK' })),
  }),
  getAutomationSequences202609SequenceIdParams: t.Object({
    sequenceId: t.String({ example: null }),
  }),
  getAutomationSequences202609SequenceIdQuery: t.Object({ userId: t.String({ example: null }) }),
} as const

export type AutomationModel = {
  [k in keyof typeof AutomationModel]: UnwrapSchema<(typeof AutomationModel)[k]>
}
