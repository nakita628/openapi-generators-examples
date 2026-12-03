import { t, type UnwrapSchema } from 'elysia'
import { MatchMultipleSchema } from '../../components/schemas'

export const SuggestionsModel = {
  GetsuggestionsQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
    q: t.Optional(t.String({ example: '' })),
    type: t.Optional(t.String({ example: 'new' })),
    seller: t.Optional(t.String({ example: '' })),
    status: t.Optional(t.String({ example: 'accepted' })),
    hasmapping: t.Optional(t.String({ example: 'true' })),
    matcherid: t.Optional(t.String({ default: 'vtex-matcher' })),
    _from: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    _to: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 50 })),
  }),
  GetsuggestionsHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetaccountconfigQuery: t.Object({ accountName: t.String({ default: 'apiexamples' }) }),
  GetaccountconfigHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetaccountconfigResponse200: t.Object({
    MatchFlux: t.Optional(
      t.String({
        description:
          'This field determines the type of approval configuration applied to SKUs received from a seller.',
      }),
    ),
    Matchers: t.Optional(
      t.Array(t.Unknown(), {
        description: 'All Matchers configured on the marketplace, and their respective details.',
      }),
    ),
    Rules: t.Optional(t.Object({}, { description: 'Items and products.' })),
    Score: t.Optional(
      t.Object(
        {},
        { description: 'Matcher scores for approving and rejecting SKUs received from sellers.' },
      ),
    ),
    SpecificationsMapping: t.Optional(
      t.Array(t.Unknown(), {
        description: 'Mapping of product and SKU specifications, per seller.',
      }),
    ),
  }),
  SaveaccountconfigQuery: t.Object({ accountName: t.String({ default: 'apiexamples' }) }),
  SaveaccountconfigHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  SaveaccountconfigResponse200: t.Object(
    {
      MatchFlux: t.Optional(
        t.String({
          description:
            "Type of approval configuration that apply to received SKUs sent by sellers. The possible values are: \n\n`default`: the matcher approves the SKU. \n\n`manual`: manual SKU's approvals. \n\n`AutoApprove`: automatic SKU's approvals.",
        }),
      ),
      Matchers: t.Optional(
        t.Array(t.Unknown(), {
          description:
            '[Matchers](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring) configurations for approving and rejecting [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) sent by sellers.',
        }),
      ),
      Rules: t.Optional(
        t.Object(
          {
            Item: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991, description: 'SKU ID.' }), {
                description: "SKUs' ID.",
              }),
            ),
            Product: t.Optional(
              t.Array(t.String({ description: 'Product name.' }), {
                description: "Product's name.",
              }),
            ),
          },
          { description: 'Items and products that belong to sellers.' },
        ),
      ),
      Score: t.Optional(
        t.Object(
          {
            Approve: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Score to approve SKUs sent by sellers.',
              }),
            ),
            Reject: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Score to reject SKUs sent by sellers.',
              }),
            ),
          },
          {
            example: { Approve: 80, Reject: 30 },
            description:
              "[Matcher's rates](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring) to approve or reject [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) sent by sellers.",
          },
        ),
      ),
      SpecificationsMapping: t.Optional(
        t.Array(t.Unknown(), {
          description:
            "This attribute maps product and SKU's specifications between the marketplace and the seller.",
        }),
      ),
    },
    {
      example: {
        MatchFlux: 'AutoApprove',
        Matchers: [
          {
            Description: 'Note',
            IsActive: true,
            MatcherId: 'vtex-matcher',
            UpdatesNotificationEndpoint: 'notification.endpoint',
            'hook-base-address': 'http://simple-suggestion-matcher.vtex.com.br',
          },
        ],
        Rules: { Item: [1], Product: ['Shirt'] },
        Score: { Approve: 80, Reject: 30 },
        SpecificationsMapping: [{ Mapping: { Yellow: 'Light yellow' }, SellerId: 'Store1' }],
      },
    },
  ),
  GetautoApprovevaluefromconfigQuery: t.Object({
    sellerId: t.String({ default: 'seller123' }),
    accountName: t.String({ default: 'apiexamples' }),
  }),
  GetautoApprovevaluefromconfigHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetautoApprovevaluefromconfigResponse200: t.Object({
    Enabled: t.Optional(
      t.Boolean({
        description:
          'If the auto-approve setting is active for a given seller (`true`) or not (`false`).',
      }),
    ),
  }),
  SaveautoapproveforaccountQuery: t.Object({ accountName: t.String({ default: 'apiexamples' }) }),
  SaveautoapproveforaccountHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  SaveautoapproveforaccountResponse200: t.Object({
    Enabled: t.Optional(
      t.Boolean({
        description: 'If the auto-approve setting is active (`true`) or not (`false`).',
      }),
    ),
  }),
  SaveautoapproveforaccountsellerParams: t.Object({ sellerId: t.String({ default: 'seller123' }) }),
  SaveautoapproveforaccountsellerQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
  }),
  SaveautoapproveforaccountsellerHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetselleraccountconfigParams: t.Object({ sellerId: t.String({ default: 'seller123' }) }),
  GetselleraccountconfigQuery: t.Object({ accountName: t.String({ default: 'apiexamples' }) }),
  GetselleraccountconfigHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  PutselleraccountconfigParams: t.Object({ sellerId: t.String({ default: 'seller123' }) }),
  PutselleraccountconfigQuery: t.Object({ accountName: t.String({ default: 'apiexamples' }) }),
  PutselleraccountconfigHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  MatchMultipleParams: t.Object({ actionName: t.String({ default: 'newprodcut' }) }),
  MatchMultipleQuery: t.Object({ accountName: t.String({ default: 'apiexamples' }) }),
  MatchMultipleHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  MatchMultipleBody: t.Array(MatchMultipleSchema),
  GetSuggestionParams: t.Object({
    sellerId: t.String({ default: 'seller123' }),
    sellerSkuId: t.String({ default: '1234' }),
  }),
  GetSuggestionQuery: t.Object({ accountName: t.String({ default: 'apiexamples' }) }),
  GetSuggestionHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  SaveSuggestionParams: t.Object({
    sellerId: t.String({ default: 'seller123' }),
    sellerSkuId: t.String({ default: '1234' }),
  }),
  SaveSuggestionQuery: t.Object({ accountName: t.String({ default: 'apiexamples' }) }),
  SaveSuggestionHeaders: t.Object({
    accept: t.String({
      example: 'application/vnd.vtex.suggestion.v0+json',
      default: 'application/json',
    }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  DeleteSuggestionParams: t.Object({
    sellerId: t.String({ default: 'seller123' }),
    sellerSkuId: t.String({ default: '1234' }),
  }),
  DeleteSuggestionQuery: t.Object({ accountName: t.String({ default: 'apiexamples' }) }),
  DeleteSuggestionHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetVersionsParams: t.Object({
    sellerId: t.String({ default: 'seller123' }),
    sellerSkuId: t.String({ default: '1234' }),
  }),
  GetVersionsQuery: t.Object({ accountName: t.String({ default: 'apiexamples' }) }),
  GetVersionsHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetSuggestionbyversionParams: t.Object({
    sellerId: t.String({ default: 'seller123' }),
    sellerSkuId: t.String({ default: '1234' }),
    version: t.String({ default: '09072021142808277' }),
  }),
  GetSuggestionbyversionQuery: t.Object({ accountName: t.String({ default: 'apiexamples' }) }),
  GetSuggestionbyversionHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  MatchParams: t.Object({
    sellerId: t.String({ default: 'seller123' }),
    sellerSkuId: t.String({ default: '1234' }),
    version: t.String({ default: '09072021142808277' }),
    matchid: t.String(),
  }),
  MatchQuery: t.Object({ accountName: t.String({ default: 'apiexamples' }) }),
  MatchHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
} as const

export type SuggestionsModel = {
  [k in keyof typeof SuggestionsModel]: UnwrapSchema<(typeof SuggestionsModel)[k]>
}
