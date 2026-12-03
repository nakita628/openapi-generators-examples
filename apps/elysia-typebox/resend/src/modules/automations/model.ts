import { t, type UnwrapSchema } from 'elysia'

export const AutomationsModel = {
  automationsListQuery: t.Object({
    status: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  automationsGetParams: t.Object({ automation_id: t.String({ format: 'uuid' }) }),
  automationsRemoveParams: t.Object({ automation_id: t.String({ format: 'uuid' }) }),
  automationsUpdateParams: t.Object({ automation_id: t.String({ format: 'uuid' }) }),
  automationsDuplicateParams: t.Object({ automation_id: t.String({ format: 'uuid' }) }),
  automationsStopParams: t.Object({ automation_id: t.String({ format: 'uuid' }) }),
  automationsListRunsParams: t.Object({ automation_id: t.String({ format: 'uuid' }) }),
  automationsListRunsQuery: t.Object({
    status: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  automationsGetRunParams: t.Object({
    automation_id: t.String({ format: 'uuid' }),
    run_id: t.String({ format: 'uuid' }),
  }),
  automationsCancelRunParams: t.Object({
    automation_id: t.String({ format: 'uuid' }),
    run_id: t.String({ format: 'uuid' }),
  }),
} as const

export type AutomationsModel = {
  [k in keyof typeof AutomationsModel]: UnwrapSchema<(typeof AutomationsModel)[k]>
}
