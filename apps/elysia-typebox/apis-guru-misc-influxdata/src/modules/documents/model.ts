import { t, type UnwrapSchema } from 'elysia'

export const DocumentsModel = {
  GetDocumentsTemplatesQuery: t.Object({
    org: t.Optional(t.String()),
    orgID: t.Optional(t.String()),
  }),
  GetDocumentsTemplatesHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostDocumentsTemplatesHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetDocumentsTemplatesIDParams: t.Object({ templateID: t.String() }),
  GetDocumentsTemplatesIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PutDocumentsTemplatesIDParams: t.Object({ templateID: t.String() }),
  PutDocumentsTemplatesIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteDocumentsTemplatesIDParams: t.Object({ templateID: t.String() }),
  DeleteDocumentsTemplatesIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetDocumentsTemplatesIDLabelsParams: t.Object({ templateID: t.String() }),
  GetDocumentsTemplatesIDLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostDocumentsTemplatesIDLabelsParams: t.Object({ templateID: t.String() }),
  PostDocumentsTemplatesIDLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteDocumentsTemplatesIDLabelsIDParams: t.Object({
    templateID: t.String(),
    labelID: t.String(),
  }),
  DeleteDocumentsTemplatesIDLabelsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type DocumentsModel = {
  [k in keyof typeof DocumentsModel]: UnwrapSchema<(typeof DocumentsModel)[k]>
}
