import { t, type UnwrapSchema } from 'elysia'
import { SubmissionSchema } from '../../components/schemas'

export const FormsModel = {
  listFormSubmissionsParams: t.Object({ form_id: t.String() }),
  listFormSubmissionsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  listFormSubmissionsResponse200: t.Array(SubmissionSchema),
} as const

export type FormsModel = { [k in keyof typeof FormsModel]: UnwrapSchema<(typeof FormsModel)[k]> }
