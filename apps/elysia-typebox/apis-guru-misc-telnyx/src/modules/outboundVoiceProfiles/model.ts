import { t, type UnwrapSchema } from 'elysia'
import { OutboundVoiceProfileSchema, PaginationMetaSchema } from '../../components/schemas'

export const OutboundVoiceProfilesModel = {
  listOutboundVoiceProfilesQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[name][contains]': t.Optional(t.String({ example: 'office-profile' })),
    sort: t.Optional(
      t.UnionEnum(
        [
          'enabled',
          '-enabled',
          'created_at',
          '-created_at',
          'name',
          '-name',
          'service_plan',
          '-service_plan',
          'traffic_type',
          '-traffic_type',
          'usage_payment_method',
          '-usage_payment_method',
        ],
        { example: 'name', default: '-created_at' },
      ),
    ),
  }),
  listOutboundVoiceProfilesResponse200: t.Object(
    {
      data: t.Optional(t.Array(OutboundVoiceProfileSchema)),
      meta: t.Optional(PaginationMetaSchema),
    },
    { title: 'List Outbound Voice Profiles Response' },
  ),
  createOutboundVoiceProfileResponse200: t.Object(
    { data: t.Optional(OutboundVoiceProfileSchema) },
    { title: 'Outbound Voice Profile Response' },
  ),
  retrieveOutboundVoiceProfileParams: t.Object({
    id: t.String({ example: '1293384261075731499' }),
  }),
  retrieveOutboundVoiceProfileResponse200: t.Object(
    { data: t.Optional(OutboundVoiceProfileSchema) },
    { title: 'Outbound Voice Profile Response' },
  ),
  deleteOutboundVoiceProfileParams: t.Object({ id: t.String({ example: '1293384261075731499' }) }),
  deleteOutboundVoiceProfileResponse200: t.Object(
    { data: t.Optional(OutboundVoiceProfileSchema) },
    { title: 'Outbound Voice Profile Response' },
  ),
  updateOutboundVoiceProfileParams: t.Object({ id: t.String({ example: '1293384261075731499' }) }),
  updateOutboundVoiceProfileResponse200: t.Object(
    { data: t.Optional(OutboundVoiceProfileSchema) },
    { title: 'Outbound Voice Profile Response' },
  ),
} as const

export type OutboundVoiceProfilesModel = {
  [k in keyof typeof OutboundVoiceProfilesModel]: UnwrapSchema<
    (typeof OutboundVoiceProfilesModel)[k]
  >
}
