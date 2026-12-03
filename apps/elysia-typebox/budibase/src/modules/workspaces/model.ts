import { t, type UnwrapSchema } from 'elysia'

export const WorkspacesModel = {
  workspaceGetByIdParams: t.Object({ workspaceId: t.String({ default: '{{workspaceId}}' }) }),
  workspaceUpdateParams: t.Object({ workspaceId: t.String({ default: '{{workspaceId}}' }) }),
  workspaceDestroyParams: t.Object({ workspaceId: t.String({ default: '{{workspaceId}}' }) }),
  workspacePublishParams: t.Object({ workspaceId: t.String({ default: '{{workspaceId}}' }) }),
  workspaceUnpublishParams: t.Object({ workspaceId: t.String({ default: '{{workspaceId}}' }) }),
  workspaceImportParams: t.Object({ workspaceId: t.String({ default: '{{workspaceId}}' }) }),
  workspaceImportBody: t.Form({
    encryptedPassword: t.Optional(
      t.String({ description: 'Password for the file if it is encrypted.' }),
    ),
    file: t.File({ description: 'The export to import.' }),
  }),
  workspaceExportParams: t.Object({ workspaceId: t.String({ default: '{{workspaceId}}' }) }),
  workspaceListGroupsParams: t.Object({ workspaceId: t.String({ default: '{{workspaceId}}' }) }),
} as const

export type WorkspacesModel = {
  [k in keyof typeof WorkspacesModel]: UnwrapSchema<(typeof WorkspacesModel)[k]>
}
