import { t, type UnwrapSchema } from 'elysia'
import { FaxSchema } from '../../components/schemas'

export const FaxesModel = {
  ListFaxesQuery: t.Object({
    'filter[created_at][gte]': t.Optional(t.Date({ example: '2020-02-02T22:25:27.521992Z' })),
    'filter[created_at][gt]': t.Optional(t.Date({ example: '2020-02-02T22:25:27.521992Z' })),
    'filter[created_at][lte]': t.Optional(t.Date({ example: '2020-02-02T22:25:27.521992Z' })),
    'filter[created_at][lt]': t.Optional(t.Date({ example: '2020-02-02T22:25:27.521992Z' })),
    'filter[direction][eq]': t.Optional(t.String({ example: 'inbound' })),
    'filter[from][eq]': t.Optional(t.String({ example: '+13127367276' })),
    'page[size]': t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    'page[number]': t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
  }),
  ListFaxesResponse200: t.Object(
    {
      data: t.Optional(t.Array(FaxSchema)),
      meta: t.Optional(
        t.Object(
          {},
          { example: { page_number: 2, page_size: 1, total_pages: 3, total_results: 3 } },
        ),
      ),
    },
    { title: 'List Faxes Response' },
  ),
  SendFaxResponse202: t.Object({ data: t.Optional(FaxSchema) }, { title: 'Send Fax Response' }),
  ViewFaxParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  ViewFaxResponse200: t.Object({ data: t.Optional(FaxSchema) }, { title: 'Get Fax Response' }),
  DeleteFaxParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  RefreshFaxParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  RefreshFaxResponse200: t.Object(
    { result: t.Optional(t.String({ example: 'ok' })) },
    { example: { data: { result: 'ok' } }, title: 'Refresh Fax Response' },
  ),
} as const

export type FaxesModel = { [k in keyof typeof FaxesModel]: UnwrapSchema<(typeof FaxesModel)[k]> }
