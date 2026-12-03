import { t, type UnwrapSchema } from 'elysia'

export const ReportsModel = {
  getCdrRequestsQuery: t.Object({
    'page[number]': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    'page[size]': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
  }),
  getMdrRequestParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteMdrRequestParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getUsageReportSyncQuery: t.Object({
    start_date: t.Optional(t.Date({ example: '2020-07-01T00:00:00-06:00' })),
    end_date: t.Optional(t.Date({ example: '2020-07-01T00:00:00-06:00' })),
    aggregation_type: t.UnionEnum(['NO_AGGREGATION', 'CONNECTION', 'TAG', 'BILLING_GROUP'], {
      example: 'no_aggregation',
      default: undefined,
    }),
    product_breakdown: t.UnionEnum(
      ['NO_BREAKDOWN', 'DID_VS_TOLL_FREE', 'COUNTRY', 'DID_VS_TOLL_FREE_PER_COUNTRY'],
      { example: 'no_breakdown', default: undefined },
    ),
    connections: t.Optional(
      t.Array(t.Number({ example: 1234567890123 }), { example: 1234567890123 }),
    ),
  }),
  getUsageReportsQuery: t.Object({
    'page[number]': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    'page[size]': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
  }),
  getUsageReportSync_1Query: t.Object({
    start_date: t.Optional(t.Date({ example: '2020-07-01T00:00:00-06:00' })),
    end_date: t.Optional(t.Date({ example: '2020-07-01T00:00:00-06:00' })),
    aggregation_type: t.UnionEnum(['NO_AGGREGATION', 'PROFILE', 'TAGS'], {
      example: 'profile',
      default: undefined,
    }),
    profiles: t.Optional(t.Array(t.String({ example: 'My profile' }), { example: 'My profile' })),
  }),
  getUsageReportParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteUsageReportParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getReportsMdrsQuery: t.Object({
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    id: t.Optional(
      t.String({ example: 'e093fbe0-5bde-11eb-ae93-0242ac130002', description: 'Message uuid' }),
    ),
    direction: t.Optional(
      t.UnionEnum(['INBOUND', 'OUTBOUND'], {
        example: 'INBOUND',
        description: 'Direction (inbound or outbound)',
        default: undefined,
      }),
    ),
    profile: t.Optional(t.String({ example: 'My profile', description: 'Name of the profile' })),
    cld: t.Optional(t.String({ example: '+15551237654', description: 'Destination number' })),
    cli: t.Optional(t.String({ example: '+15551237654', description: 'Origination number' })),
    status: t.Optional(
      t.UnionEnum(
        [
          'GW_TIMEOUT',
          'DELIVERED',
          'DLR_UNCONFIRMED',
          'DLR_TIMEOUT',
          'RECEIVED',
          'GW_REJECT',
          'FAILED',
        ],
        { example: 'DELIVERED', description: 'Message status', default: undefined },
      ),
    ),
    message_type: t.Optional(
      t.UnionEnum(['SMS', 'MMS'], {
        example: 'SMS',
        description: 'Type of message',
        default: undefined,
      }),
    ),
  }),
  getPaginatedWdrsQuery: t.Object({
    start_date: t.Optional(t.String({ example: '2021-05-01T00:00:00Z' })),
    end_date: t.Optional(t.String({ example: '2021-06-01T00:00:00Z' })),
    id: t.Optional(
      t.String({ example: 'e093fbe0-5bde-11eb-ae93-0242ac130002', description: 'WDR uuid' }),
    ),
    mcc: t.Optional(t.String({ example: '204', description: 'Mobile country code' })),
    mnc: t.Optional(t.String({ example: '01', description: 'Mobile network code' })),
    imsi: t.Optional(
      t.String({ example: '123456', description: 'International mobile subscriber identity' }),
    ),
    sim_group_name: t.Optional(t.String({ example: 'sim name', description: 'Sim group name' })),
    sim_group_id: t.Optional(
      t.String({
        example: 'f05a189f-7c46-4531-ac56-1460dc465a42',
        description: 'Sim group unique identifier',
      }),
    ),
    sim_card_id: t.Optional(
      t.String({
        example: '877f80a6-e5b2-4687-9a04-88076265720f',
        description: 'Sim card unique identifier',
      }),
    ),
    phone_number: t.Optional(t.String({ example: '+12345678910', description: 'Phone number' })),
    'page[number]': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    'page[size]': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(
      t.Array(t.String(), {
        example: 'created_at',
        description:
          "Field used to order the data. If no field is specified, default value is 'created_at'",
        default: 'created_at',
      }),
    ),
  }),
} as const

export type ReportsModel = {
  [k in keyof typeof ReportsModel]: UnwrapSchema<(typeof ReportsModel)[k]>
}
