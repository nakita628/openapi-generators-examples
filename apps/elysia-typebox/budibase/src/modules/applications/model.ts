import { t, type UnwrapSchema } from 'elysia'

export const ApplicationsModel = {
  appCreateHeaders: t.Object({ 'x-budibase-app-id': t.String({ default: '{{appId}}' }) }),
  appGetByIdParams: t.Object({ appId: t.String({ default: '{{appId}}' }) }),
  appUpdateParams: t.Object({ appId: t.String({ default: '{{appId}}' }) }),
  appDestroyParams: t.Object({ appId: t.String({ default: '{{appId}}' }) }),
  appUnpublishParams: t.Object({ appId: t.String({ default: '{{appId}}' }) }),
  appPublishParams: t.Object({ appId: t.String({ default: '{{appId}}' }) }),
  appImportParams: t.Object({ appId: t.String({ default: '{{appId}}' }) }),
  appImportBody: t.Form({
    encryptedPassword: t.Optional(
      t.String({ description: 'Password for the export if it is encrypted.' }),
    ),
    appExport: t.File({ description: 'The app export to import.' }),
  }),
  appExportParams: t.Object({ appId: t.String({ default: '{{appId}}' }) }),
} as const

export type ApplicationsModel = {
  [k in keyof typeof ApplicationsModel]: UnwrapSchema<(typeof ApplicationsModel)[k]>
}
