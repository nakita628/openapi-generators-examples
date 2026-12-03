import { t, type UnwrapSchema } from 'elysia'
import { SubmissionSchema } from '../../components/schemas'

export const SubmissionsModel = {
  listFormSubmissionParams: t.Object({ submission_id: t.String() }),
  listFormSubmissionQuery: t.Object({
    query: t.Optional(t.String()),
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  listFormSubmissionResponse200: t.Array(SubmissionSchema),
  deleteSubmissionParams: t.Object({ submission_id: t.String() }),
} as const

export type SubmissionsModel = {
  [k in keyof typeof SubmissionsModel]: UnwrapSchema<(typeof SubmissionsModel)[k]>
}
