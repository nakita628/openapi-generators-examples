import { t, type UnwrapSchema } from 'elysia'

export const ArchivesModel = {
  exportModuleQuery: t.Object({
    rules: t.Optional(t.Array(t.Unknown())),
    directives: t.Optional(t.Array(t.Unknown())),
    techniques: t.Optional(t.Array(t.Unknown())),
    groups: t.Optional(t.Array(t.Unknown())),
    include: t.Optional(
      t.Array(
        t.UnionEnum(['all (default)', 'none', 'directives', 'techniques', 'groups'], {
          default: undefined,
        }),
      ),
    ),
  }),
  importModuleBody: t.Form({
    archive: t.Optional(
      t.File({
        description:
          'The ZIP archive file containing policies in a conventional layout and serialization format',
      }),
    ),
  }),
  importModuleResponse200: t.Object({
    action: t.Literal('import', { description: 'The id of the action' }),
    data: t.Object(
      { archiveImported: t.Optional(t.Boolean()) },
      { description: 'Details about archive import process' },
    ),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
} as const

export type ArchivesModel = {
  [k in keyof typeof ArchivesModel]: UnwrapSchema<(typeof ArchivesModel)[k]>
}
