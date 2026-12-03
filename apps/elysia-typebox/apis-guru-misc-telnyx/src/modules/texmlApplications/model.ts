import { t, type UnwrapSchema } from 'elysia'
import { PaginationMetaSchema, TexmlApplicationSchema } from '../../components/schemas'

export const TexmlApplicationsModel = {
  findTexmlApplicationsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[friendly_name][contains]': t.Optional(t.String({ default: 'null' })),
    'filter[outbound_voice_profile_id]': t.Optional(t.String({ example: '1293384261075731499' })),
    sort: t.Optional(
      t.UnionEnum(['created_at', 'connection_name', 'active'], {
        example: 'connection_name',
        default: 'created_at',
      }),
    ),
  }),
  findTexmlApplicationsResponse200: t.Object(
    { data: t.Optional(t.Array(TexmlApplicationSchema)), meta: t.Optional(PaginationMetaSchema) },
    { title: 'Get All Texml Applications Response' },
  ),
  CreateTexmlApplicationResponse201: t.Object(
    { data: t.Optional(TexmlApplicationSchema) },
    { title: 'Texml Application Response' },
  ),
  getTexmlApplicationParams: t.Object({ id: t.String({ example: '1293384261075731499' }) }),
  getTexmlApplicationResponse200: t.Object(
    { data: t.Optional(TexmlApplicationSchema) },
    { title: 'Texml Application Response' },
  ),
  DeleteTexmlApplicationParams: t.Object({ id: t.String({ example: '1293384261075731499' }) }),
  DeleteTexmlApplicationResponse200: t.Object(
    { data: t.Optional(TexmlApplicationSchema) },
    { title: 'Texml Application Response' },
  ),
  UpdateTexmlApplicationParams: t.Object({ id: t.String({ example: '1293384261075731499' }) }),
  UpdateTexmlApplicationResponse200: t.Object(
    { data: t.Optional(TexmlApplicationSchema) },
    { title: 'Texml Application Response' },
  ),
} as const

export type TexmlApplicationsModel = {
  [k in keyof typeof TexmlApplicationsModel]: UnwrapSchema<(typeof TexmlApplicationsModel)[k]>
}
