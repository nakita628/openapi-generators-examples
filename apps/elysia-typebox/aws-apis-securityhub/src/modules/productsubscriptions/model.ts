import { t, type UnwrapSchema } from 'elysia'

export const ProductsubscriptionsModel = {
  DisableImportFindingsForProductParams: t.Object({
    ProductSubscriptionArn: t.String({ pattern: '.*\\S.*' }),
  }),
  DisableImportFindingsForProductHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListEnabledProductsForImportQuery: t.Object({
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListEnabledProductsForImportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  EnableImportFindingsForProductHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  EnableImportFindingsForProductBody: t.Object({
    ProductArn: t.String({
      pattern: '.*\\S.*',
      description: 'The ARN of the product to enable the integration for.',
    }),
  }),
} as const

export type ProductsubscriptionsModel = {
  [k in keyof typeof ProductsubscriptionsModel]: UnwrapSchema<(typeof ProductsubscriptionsModel)[k]>
}
