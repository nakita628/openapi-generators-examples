import { t, type UnwrapSchema } from 'elysia'

export const MessageDetailRecordsModel = {
  getPaginatedMdrsQuery: t.Object({
    start_date: t.Date({ example: '2020-07-01T00:00:00-06:00' }),
    end_date: t.Date({ example: '2020-07-01T00:00:00-06:00' }),
    id: t.Optional(
      t.String({ example: 'e093fbe0-5bde-11eb-ae93-0242ac130002', description: 'Message uuid' }),
    ),
    direction: t.Optional(t.UnionEnum(['INBOUND', 'OUTBOUND'], { default: undefined })),
    outbound_profile_id: t.Optional(
      t.String({
        example: '30ef55db-c4a2-4c4a-9804-a68077973d07',
        description:
          'Configured profile id. New profiles can be created and configured on Telnyx portal',
      }),
    ),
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
      t.UnionEnum(
        [
          'audio',
          'contacts',
          'document',
          'hsm',
          'image',
          'location',
          'template',
          'text',
          'video',
          'voice',
          'unknown',
        ],
        { title: 'Message Type', description: 'type of the message', default: 'text' },
      ),
    ),
    country_iso: t.Optional(
      t.String({ example: 'US', description: 'Destination number ISO country code' }),
    ),
    error: t.Optional(t.String({ example: '40001', description: 'Reported error code' })),
    normalized_carrier: t.Optional(t.String({ example: 'Verizon', description: 'Carrier' })),
    tag: t.Optional(t.String({ example: 'Tag1', description: 'Specified tag' })),
    mcc: t.Optional(t.String({ example: '204', description: 'Mobile country code' })),
    mnc: t.Optional(t.String({ example: '01', description: 'Mobile network code' })),
    product: t.Optional(
      t.UnionEnum(
        ['LONG_CODE', 'SHORT_CODE', 'SHORT_CODE_FTEU', 'TOLL_FREE', 'ALPHANUMERIC_ID', 'RCS'],
        { example: 'LONG_CODE', description: 'Used product', default: undefined },
      ),
    ),
    'page[number]': t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 }),
    ),
    'page[size]': t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 50, default: 20 })),
    sort: t.Optional(
      t.Array(t.String(), {
        example: 'created_at',
        description:
          "Field used to order the data. If no field is specified, default value is 'created_at'",
        default: 'created_at',
      }),
    ),
  }),
  getMdrMessageBodyParams: t.Object({
    id: t.String({ example: 'ee5d9b20-15db-4b86-a5d7-9c32bfa7b47e' }),
  }),
} as const

export type MessageDetailRecordsModel = {
  [k in keyof typeof MessageDetailRecordsModel]: UnwrapSchema<(typeof MessageDetailRecordsModel)[k]>
}
