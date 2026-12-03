import { t, type UnwrapSchema } from 'elysia'

export const DatasourcekeywordsSourceModel = {
  ListKeywordsForDataSourceQuery: t.Object({
    source: t.UnionEnum(
      ['AWS_Cloudtrail', 'AWS_Config', 'AWS_Security_Hub', 'AWS_API_Call', 'MANUAL'],
      { default: undefined },
    ),
    nextToken: t.Optional(
      t.String({ pattern: '^[A-Za-z0-9+\\/=]*$', minLength: 1, maxLength: 1000 }),
    ),
    maxResults: t.Optional(
      t.Integer({ minimum: 1, maximum: 1000, description: 'Max results in the page.' }),
    ),
  }),
  ListKeywordsForDataSourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DatasourcekeywordsSourceModel = {
  [k in keyof typeof DatasourcekeywordsSourceModel]: UnwrapSchema<
    (typeof DatasourcekeywordsSourceModel)[k]
  >
}
