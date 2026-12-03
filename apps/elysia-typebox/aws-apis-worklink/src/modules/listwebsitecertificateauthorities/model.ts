import { t, type UnwrapSchema } from 'elysia'

export const ListwebsitecertificateauthoritiesModel = {
  ListWebsiteCertificateAuthoritiesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListWebsiteCertificateAuthoritiesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListWebsiteCertificateAuthoritiesBody: t.Object({
    FleetArn: t.String({ minLength: 20, maxLength: 2048, description: 'The ARN of the fleet.' }),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'The maximum number of results to be included in the next page.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        pattern: '[\\w\\-]+',
        minLength: 1,
        maxLength: 4096,
        description:
          'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      }),
    ),
  }),
} as const

export type ListwebsitecertificateauthoritiesModel = {
  [k in keyof typeof ListwebsitecertificateauthoritiesModel]: UnwrapSchema<
    (typeof ListwebsitecertificateauthoritiesModel)[k]
  >
}
