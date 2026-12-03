import { t, type UnwrapSchema } from 'elysia'

export const DocsModel = {
  createDocHeaders: t.Object({ 'x-readme-version': t.String() }),
  searchDocsQuery: t.Object({ search: t.String() }),
  searchDocsHeaders: t.Object({ 'x-readme-version': t.String() }),
  getDocParams: t.Object({ slug: t.String() }),
  getDocHeaders: t.Object({ 'x-readme-version': t.String() }),
  updateDocParams: t.Object({ slug: t.String() }),
  updateDocHeaders: t.Object({ 'x-readme-version': t.String() }),
  deleteDocParams: t.Object({ slug: t.String() }),
  deleteDocHeaders: t.Object({ 'x-readme-version': t.String() }),
} as const

export type DocsModel = { [k in keyof typeof DocsModel]: UnwrapSchema<(typeof DocsModel)[k]> }
