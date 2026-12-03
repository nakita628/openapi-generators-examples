import { t, type UnwrapSchema } from 'elysia'
import { FaxApplicationSchema, PaginationMetaSchema } from '../../components/schemas'

export const FaxApplicationsModel = {
  listFaxApplicationsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[application_name][contains]': t.Optional(t.String({ default: 'null' })),
    'filter[outbound_voice_profile_id]': t.Optional(t.String({ example: '1293384261075731499' })),
    sort: t.Optional(
      t.UnionEnum(['created_at', 'connection_name', 'active'], {
        example: 'connection_name',
        default: 'created_at',
      }),
    ),
  }),
  listFaxApplicationsResponse200: t.Object(
    { data: t.Optional(t.Array(FaxApplicationSchema)), meta: t.Optional(PaginationMetaSchema) },
    { title: 'Get All Fax Applications Response' },
  ),
  CreateFaxApplicationResponse201: t.Object(
    { data: t.Optional(FaxApplicationSchema) },
    { title: 'Fax Application Response' },
  ),
  getFaxApplicationParams: t.Object({ id: t.String({ example: '1293384261075731499' }) }),
  getFaxApplicationResponse200: t.Object(
    { data: t.Optional(FaxApplicationSchema) },
    { title: 'Fax Application Response' },
  ),
  DeleteFaxApplicationParams: t.Object({ id: t.String({ example: '1293384261075731499' }) }),
  DeleteFaxApplicationResponse200: t.Object(
    { data: t.Optional(FaxApplicationSchema) },
    { title: 'Fax Application Response' },
  ),
  UpdateFaxApplicationParams: t.Object({ id: t.String({ example: '1293384261075731499' }) }),
  UpdateFaxApplicationResponse200: t.Object(
    { data: t.Optional(FaxApplicationSchema) },
    { title: 'Fax Application Response' },
  ),
} as const

export type FaxApplicationsModel = {
  [k in keyof typeof FaxApplicationsModel]: UnwrapSchema<(typeof FaxApplicationsModel)[k]>
}
