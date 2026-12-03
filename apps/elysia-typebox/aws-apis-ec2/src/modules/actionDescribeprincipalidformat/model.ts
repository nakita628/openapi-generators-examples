import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeprincipalidformatModel = {
  GET_DescribePrincipalIdFormatQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Resource: t.Optional(t.Array(t.String())),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribePrincipalIdFormat'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribePrincipalIdFormatHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribePrincipalIdFormatQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribePrincipalIdFormat'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribePrincipalIdFormatHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeprincipalidformatModel = {
  [k in keyof typeof ActionDescribeprincipalidformatModel]: UnwrapSchema<
    (typeof ActionDescribeprincipalidformatModel)[k]
  >
}
