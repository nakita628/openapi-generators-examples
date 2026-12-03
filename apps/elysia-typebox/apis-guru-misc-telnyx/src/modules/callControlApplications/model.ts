import { t, type UnwrapSchema } from 'elysia'
import { CallControlApplicationSchema, PaginationMetaSchema } from '../../components/schemas'

export const CallControlApplicationsModel = {
  listCallControlApplicationsQuery: t.Object({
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
  listCallControlApplicationsResponse200: t.Object(
    {
      data: t.Optional(t.Array(CallControlApplicationSchema)),
      meta: t.Optional(PaginationMetaSchema),
    },
    { title: 'List Call Control Applications Response' },
  ),
  createCallControlApplicationResponse201: t.Object(
    { data: t.Optional(CallControlApplicationSchema) },
    { title: 'Call Control Application Response' },
  ),
  retrieveCallControlApplicationParams: t.Object({
    id: t.String({ example: '1293384261075731499' }),
  }),
  retrieveCallControlApplicationResponse200: t.Object(
    { data: t.Optional(CallControlApplicationSchema) },
    { title: 'Call Control Application Response' },
  ),
  deleteCallControlApplicationParams: t.Object({
    id: t.String({ example: '1293384261075731499' }),
  }),
  deleteCallControlApplicationResponse200: t.Object(
    { data: t.Optional(CallControlApplicationSchema) },
    { title: 'Call Control Application Response' },
  ),
  updateCallControlApplicationParams: t.Object({
    id: t.String({ example: '1293384261075731499' }),
  }),
  updateCallControlApplicationResponse200: t.Object(
    { data: t.Optional(CallControlApplicationSchema) },
    { title: 'Call Control Application Response' },
  ),
} as const

export type CallControlApplicationsModel = {
  [k in keyof typeof CallControlApplicationsModel]: UnwrapSchema<
    (typeof CallControlApplicationsModel)[k]
  >
}
