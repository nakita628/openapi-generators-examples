import { t } from 'elysia'

export const MoveFilesRequestRequestBodySchema = t.Object({
  source: t.String({ example: 'inbox' }),
  destination: t.String({ example: 'archive' }),
  files: t.Array(t.String()),
})
