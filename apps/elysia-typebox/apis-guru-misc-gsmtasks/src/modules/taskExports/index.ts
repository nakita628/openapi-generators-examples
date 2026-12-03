import { Elysia, t } from 'elysia'
import { TaskExportsModel } from './model'

export const taskExports = new Elysia().get('/task_exports', ({ query }) => { throw new Error('Not implemented') }, {
  query: TaskExportsModel.task_exports_listQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['task_exports'],
    description:
      "This view has multiple renderer classes available: `json` and `xlsx`. In order to export the data as an excel file, just set query argument `format` to `xlsx`.When downloading `xlsx` format, use Accept header `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet; version=...`\n\nThe user can request what fields and in what order will be rendered using query argument `fields`. This is a comma separated list of field names used in the API. Available fields are visible in the example.\nAlso metafields can be added to the response. For this just add them as fields, using structure `metafields__{metafield.namespace}:{metafield.key}`. \n\nWhen exporting to **excel**, the column names may be changed based on account metafield names or pre-defined field name and width mapping.\n\nChanges in version 2.2.1:\n * field names have been updated to reflect the Task fields schema and filters.\n * Invalid fields in fields request will return a ValidationError.\n * Account filter is required.\n * AccountRole display name is annotated to user objects.\n * 'task_event_notes' is dropped.\n * 'contact_phone' and 'contact_email' is replaced with 'contact_phones' and 'contact_emails'.\n",
    operationId: 'task_exports_list',
    security: [{ tokenAuth: [] }],
  },
})
