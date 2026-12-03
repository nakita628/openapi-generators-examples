import { t, type UnwrapSchema } from 'elysia'

export const PhoneNumbersModel = {
  GetPhoneNumberParams: t.Object({ phoneNumberId: t.String() }),
  GetPhoneNumberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePhoneNumberParams: t.Object({ phoneNumberId: t.String() }),
  UpdatePhoneNumberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePhoneNumberBody: t.Object({
    ProductType: t.Optional(
      t.UnionEnum(['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn'], {
        description: 'The product type.',
        default: undefined,
      }),
    ),
    CallingName: t.Optional(
      t.String({
        pattern: '^$|^[a-zA-Z0-9 ]{2,15}$',
        description: 'The outbound calling name associated with the phone number.',
      }),
    ),
  }),
  DeletePhoneNumberParams: t.Object({ phoneNumberId: t.String() }),
  DeletePhoneNumberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListPhoneNumbersQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(
        [
          'AcquireInProgress',
          'AcquireFailed',
          'Unassigned',
          'Assigned',
          'ReleaseInProgress',
          'DeleteInProgress',
          'ReleaseFailed',
          'DeleteFailed',
        ],
        { default: undefined },
      ),
    ),
    'product-type': t.Optional(
      t.UnionEnum(['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn'], {
        default: undefined,
      }),
    ),
    'filter-name': t.Optional(
      t.UnionEnum(
        ['AccountId', 'UserId', 'VoiceConnectorId', 'VoiceConnectorGroupId', 'SipRuleId'],
        { default: undefined },
      ),
    ),
    'filter-value': t.Optional(t.String()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 99 })),
    'next-token': t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListPhoneNumbersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type PhoneNumbersModel = {
  [k in keyof typeof PhoneNumbersModel]: UnwrapSchema<(typeof PhoneNumbersModel)[k]>
}
