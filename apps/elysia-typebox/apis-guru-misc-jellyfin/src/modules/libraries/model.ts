import { t, type UnwrapSchema } from 'elysia'

export const LibrariesModel = {
  GetLibraryOptionsInfoQuery: t.Object({
    libraryContentType: t.Optional(
      t.Union([t.String({ description: 'Library content type.' }), t.Null()]),
    ),
    isNewLibrary: t.Optional(t.Boolean({ description: 'Whether this is a new library.' })),
  }),
} as const

export type LibrariesModel = {
  [k in keyof typeof LibrariesModel]: UnwrapSchema<(typeof LibrariesModel)[k]>
}
