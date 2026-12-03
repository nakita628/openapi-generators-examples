import { t } from 'elysia'

export const DocNameParamsSchema = t.String({ example: 'My document' })

export const FormatParamsSchema = t.UnionEnum(['pdf', 'html', 'zip', 'xlsx'], {
  example: 'pdf',
  default: 'pdf',
})

export const OutputParamsSchema = t.UnionEnum(['base64', 'url', 'I'], {
  example: 'base64',
  default: 'base64',
})

export const TemplateIdParamsSchema = t.Integer({ maximum: 9007199254740991, example: 19375 })

export const WorkspaceIdParamsSchema = t.String()
