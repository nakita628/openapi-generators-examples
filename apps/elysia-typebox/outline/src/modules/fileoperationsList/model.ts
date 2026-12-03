import { t, type UnwrapSchema } from 'elysia'
import { FileOperationSchema, PaginationSchema, SortingSchema } from '../../components/schemas'

export const FileoperationsListModel = {
  fileOperationsListBody: t.Intersect([
    PaginationSchema,
    SortingSchema,
    t.Object({
      type: t.UnionEnum(['export', 'import'], {
        example: 'export',
        description: 'The type of fileOperation',
        default: undefined,
      }),
    }),
  ]),
  fileOperationsListResponse200: t.Object({
    data: t.Optional(t.Array(FileOperationSchema)),
    pagination: t.Optional(PaginationSchema),
  }),
  fileOperationsListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type FileoperationsListModel = {
  [k in keyof typeof FileoperationsListModel]: UnwrapSchema<(typeof FileoperationsListModel)[k]>
}
