import { Elysia, t } from 'elysia'
import { ContactAddressExportsModel } from './model'

export const contactAddressExports = new Elysia().get(
  '/contact_address_exports',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: ContactAddressExportsModel.contact_address_exports_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['contact_address_exports'],
      description:
        'This view has multiple renderer classes available: `json` and `xlsx`. In order to export the data as an excel file, just set query argument `format` to `xlsx`.When downloading `xlsx` format, use Accept header `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet; version=...`\n\nThe user can request what fields and in what order will be rendered using query argument `fields`. This is a comma separated list of field names used in the API.\n\nWhen exporting to **excel**, the column names may be changed based on pre-defined field names and width mapping.\n\nAvailable since version 2.2.1',
      operationId: 'contact_address_exports_list',
      security: [{ tokenAuth: [] }],
    },
  },
)
