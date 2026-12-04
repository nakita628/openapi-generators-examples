import { t, type UnwrapSchema } from 'elysia'
import { ApiResponseSchema, BackupDataSchema } from '../../components/schemas'

export const DumpdataModel = {
  dumpdataQuery: t.Object({
    'output-file': t.Optional(t.String()),
    'output-data': t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    indent: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    scopes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'users',
            'folders',
            'groups',
            'admins',
            'api_keys',
            'shares',
            'actions',
            'rules',
            'roles',
            'ip_lists',
            'configs',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  dumpdataResponse200: t.Union([ApiResponseSchema, BackupDataSchema]),
} as const

export type DumpdataModel = {
  [k in keyof typeof DumpdataModel]: UnwrapSchema<(typeof DumpdataModel)[k]>
}
