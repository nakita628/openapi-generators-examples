import { t, type UnwrapSchema } from 'elysia'

export const ExportChannelsModel = {
  GetExportChannelsStatusParams: t.Object({
    id: t.String({ title: 'ID', description: 'Task ID', writeOnly: true }),
  }),
} as const

export type ExportChannelsModel = {
  [k in keyof typeof ExportChannelsModel]: UnwrapSchema<(typeof ExportChannelsModel)[k]>
}
