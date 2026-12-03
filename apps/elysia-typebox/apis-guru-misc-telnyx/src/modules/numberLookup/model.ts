import { t, type UnwrapSchema } from 'elysia'
import { NumberLookupRecordSchema } from '../../components/schemas'

export const NumberLookupModel = {
  NumberLookupParams: t.Object({ phone_number: t.String({ example: '+18665552368' }) }),
  NumberLookupQuery: t.Object({
    type: t.Optional(t.UnionEnum(['carrier', 'caller-name'], { default: undefined })),
  }),
  NumberLookupResponse200: t.Object(
    { data: t.Optional(NumberLookupRecordSchema) },
    { title: 'Number Lookup Response' },
  ),
} as const

export type NumberLookupModel = {
  [k in keyof typeof NumberLookupModel]: UnwrapSchema<(typeof NumberLookupModel)[k]>
}
