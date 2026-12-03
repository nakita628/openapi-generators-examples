import { t, type UnwrapSchema } from 'elysia'
import { ImportStatusSchema } from '../../components/schemas'

export const ImportModel = {
  getImportSubscribersResponse200: t.Object({ data: t.Optional(ImportStatusSchema) }),
  importSubscribersBody: t.Form({
    params: t.Optional(
      t.String({
        example:
          '{"mode":"subscribe", "subscription_status":"confirmed", "delim":",", "lists":[1, 2], "overwrite": true}',
        description:
          'JSON string containing import parameters for more detail https://listmonk.app/docs/apis/import/#params-json-string',
      }),
    ),
    file: t.Optional(t.File({ description: 'File for upload.' })),
  }),
  importSubscribersResponse200: t.Object({ data: t.Optional(ImportStatusSchema) }),
  stopImportSubscribersResponse200: t.Object({ data: t.Optional(ImportStatusSchema) }),
  getImportSubscriberLogsResponse200: t.Object({ data: t.Optional(t.String()) }),
} as const

export type ImportModel = { [k in keyof typeof ImportModel]: UnwrapSchema<(typeof ImportModel)[k]> }
