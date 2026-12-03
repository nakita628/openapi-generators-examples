import { t, type UnwrapSchema } from 'elysia'
import { FormFieldSetEntitySchema } from '../../components/schemas'

export const FormFieldSetsModel = {
  GetFormFieldSetsQuery: t.Object({
    user_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetFormFieldSetsResponse200: t.Array(FormFieldSetEntitySchema),
  GetFormFieldSetsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  DeleteFormFieldSetsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchFormFieldSetsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type FormFieldSetsModel = {
  [k in keyof typeof FormFieldSetsModel]: UnwrapSchema<(typeof FormFieldSetsModel)[k]>
}
