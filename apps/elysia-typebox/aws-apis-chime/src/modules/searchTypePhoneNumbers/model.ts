import { t, type UnwrapSchema } from 'elysia'

export const SearchTypePhoneNumbersModel = {
  SearchAvailablePhoneNumbersQuery: t.Object({
    'area-code': t.Optional(t.String()),
    city: t.Optional(t.String()),
    country: t.Optional(t.String({ pattern: '[A-Z]{2}' })),
    state: t.Optional(t.String()),
    'toll-free-prefix': t.Optional(
      t.String({ pattern: '^8(00|33|44|55|66|77|88)$', minLength: 3, maxLength: 3 }),
    ),
    'phone-number-type': t.Optional(t.UnionEnum(['Local', 'TollFree'], { default: undefined })),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    'next-token': t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    type: t.Literal('phone-numbers'),
  }),
  SearchAvailablePhoneNumbersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type SearchTypePhoneNumbersModel = {
  [k in keyof typeof SearchTypePhoneNumbersModel]: UnwrapSchema<
    (typeof SearchTypePhoneNumbersModel)[k]
  >
}
