import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getApiV1ScansQuery: t.Object({ name: t.Optional(t.String()), per_page: t.Optional(t.String()) }),
  getApiV1ScansByIdParams: t.Object({ id: t.String() }),
  getApiV1ScansByIdFilesByFile_idParams: t.Object({ id: t.String(), file_id: t.String() }),
  getApiV1ScansByIdFilesByFile_idQuery: t.Object({ per_page: t.Optional(t.String()) }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
