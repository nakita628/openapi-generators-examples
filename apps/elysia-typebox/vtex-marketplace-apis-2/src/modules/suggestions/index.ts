import { Elysia, t } from 'elysia'
import {
  ImageSchema,
  ImagesSchema,
  MatchMultipleSchema,
  MatchRequestSchema,
  MatcherSchema,
  ProductSchema,
  ProductSpecificationSchema,
  PutselleraccountconfigRequestSchema,
  SaveSuggestionRequestSchema,
  SaveaccountconfigRequestSchema,
  SaveautoapproveforaccountRequestSchema,
  SaveautoapproveforaccountsellerRequestSchema,
  ScoreSchema,
  SkuSchema,
  SkuSpecificationSchema,
  SpecificationsSchema,
} from '../../components/schemas'
import { SuggestionsModel } from './model'

export const suggestions = new Elysia()
  .model({
    Image: ImageSchema,
    Images: ImagesSchema,
    MatchMultiple: MatchMultipleSchema,
    MatchRequest: MatchRequestSchema,
    Matcher: MatcherSchema,
    Product: ProductSchema,
    ProductSpecification: ProductSpecificationSchema,
    PutselleraccountconfigRequest: PutselleraccountconfigRequestSchema,
    SaveSuggestionRequest: SaveSuggestionRequestSchema,
    SaveaccountconfigRequest: SaveaccountconfigRequestSchema,
    SaveautoapproveforaccountRequest: SaveautoapproveforaccountRequestSchema,
    SaveautoapproveforaccountsellerRequest: SaveautoapproveforaccountsellerRequestSchema,
    Score: ScoreSchema,
    Sku: SkuSchema,
    SkuSpecification: SkuSpecificationSchema,
    Specifications: SpecificationsSchema,
  })
  .get('/suggestions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SuggestionsModel.GetsuggestionsQuery,
    headers: SuggestionsModel.GetsuggestionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Get Suggestions'],
      summary: 'Get all SKU suggestions',
      description:
        "This endpoint retrieves a list of all SKUs sent by the seller for the Marketplace's approval. Marketplace operators should use this endpoint whenever they want to check the full list of received SKUs and their  information. \n\nNote that all the information sent by the seller will be in the [content] object. All remaining information in this endpoint's response is given by the Matcher. \n\nMatcher rates received SKUs by correlating the data sent by sellers, to existing fields in the marketplace. The calculation of these scores determines whether the product has been: \n\n`Approved`: score equal to or greater than 80 points. \n\n`Pending`: from 31 to 79 points.\n\n`Denied`: from 0 to 30 points. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.",
      operationId: 'Getsuggestions',
    },
  })
  .get('/suggestions/configuration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SuggestionsModel.GetaccountconfigQuery,
    headers: SuggestionsModel.GetaccountconfigHeaders,
    response: { 200: SuggestionsModel.GetaccountconfigResponse200 },
    detail: {
      tags: ['SKU Approval Settings'],
      summary: "Get Account's Approval Settings",
      description:
        "This endpoint retrieves the current approval settings of a marketplace's Received SKUs module. Its response includes: \n\n- `Score`: Matcher scores for approving and rejecting SKUs received from sellers. \n\n- `Matchers`: All Matchers configured on the marketplace, and their respective details. \n\n- `SpecificationsMapping`: Mapping of product and SKU specifications, per seller. \n\n- `MatchFlux`: This field determines the type of approval configuration applied to SKUs received from a seller. \n\nThe possible values include: \n\n-`default`, where the Matcher reviews the SKU, and approves it based on its score. \n\n-`manual`, for manual approvals through the Received SKU UI, or Match API. \n\n-`autoApprove`, for every SKU received from a given seller to be approved automatically, regardless of their Matcher Score.",
      operationId: 'Getaccountconfig',
    },
  })
  .put('/suggestions/configuration', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: SuggestionsModel.SaveaccountconfigQuery,
    headers: SuggestionsModel.SaveaccountconfigHeaders,
    body: 'SaveaccountconfigRequest',
    response: { 200: SuggestionsModel.SaveaccountconfigResponse200 },
    detail: {
      tags: ['SKU Approval Settings'],
      summary: "Save Account's Approval Settings",
      description:
        'Marketplaces use this endpoint to create or update approval settings on their Received SKUs module. \n\nThe request includes all the details necessary to implement the chosen approval settings.',
      operationId: 'Saveaccountconfig',
    },
  })
  .get('/suggestions/configuration/autoapproval/toggle', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SuggestionsModel.GetautoApprovevaluefromconfigQuery,
    headers: SuggestionsModel.GetautoApprovevaluefromconfigHeaders,
    response: { 200: SuggestionsModel.GetautoApprovevaluefromconfigResponse200 },
    detail: {
      tags: ['SKU Approval Settings'],
      summary: 'Get autoApprove Status in Account Settings',
      description:
        'This endpoint can be used to check whether the autoapprove setting is active or not, for a specific seller. \n\nIf the response is `true`, the autoapprove setting is active. If the response is `false`, it is inactive.',
      operationId: 'GetautoApprovevaluefromconfig',
    },
  })
  .put('/suggestions/configuration/autoapproval/toggle', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: SuggestionsModel.SaveautoapproveforaccountQuery,
    headers: SuggestionsModel.SaveautoapproveforaccountHeaders,
    body: 'SaveautoapproveforaccountRequest',
    response: { 200: SuggestionsModel.SaveautoapproveforaccountResponse200 },
    detail: {
      tags: ['SKU Approval Settings'],
      summary: "Activate autoApprove in Marketplace's Account",
      description:
        "This endpoint enables the autoapprove rule to a marketplace's whole Received SKUs module. Once enabling the rule, received SKUs will be automatically approved on your store, regardless of the seller. \n\n For the autoapprove rule to work as expected, the approval [Matcher score](https://help.vtex.com/en/tutorial/entendendo-a-pontuacao-do-vtex-matcher--tutorials_424) should be set up as 80 (default value), but you can configure a different number through the field `Score` in [Save Account's Approval Settings](https://developers.vtex.com/vtex-rest-api/reference/saveaccountconfig).",
      operationId: 'Saveautoapproveforaccount',
    },
  })
  .put(
    '/suggestions/configuration/autoapproval/toggle/seller/:sellerId',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: SuggestionsModel.SaveautoapproveforaccountsellerParams,
      query: SuggestionsModel.SaveautoapproveforaccountsellerQuery,
      headers: SuggestionsModel.SaveautoapproveforaccountsellerHeaders,
      body: 'SaveautoapproveforaccountsellerRequest',
      response: { 200: t.Void() },
      detail: {
        tags: ['SKU Approval Settings'],
        summary: 'Activate autoApprove Setting for a Seller',
        description:
          'This endpoint enables the auto approve setting to received SKUs from a specific seller. Be aware that once enabling the rule through this request, all received SKUs from that seller will be automatically approved on your store, regardless of the Matcher Score.',
        operationId: 'Saveautoapproveforaccountseller',
      },
    },
  )
  .get('/suggestions/configuration/seller/:sellerId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SuggestionsModel.GetselleraccountconfigParams,
    query: SuggestionsModel.GetselleraccountconfigQuery,
    headers: SuggestionsModel.GetselleraccountconfigHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['SKU Approval Settings'],
      summary: "Get Seller's Approval Settings",
      description:
        'This endpoint retrieves the current Received SKUs approval settings applied to a specific seller. Its response includes: \n\n- `sellerId`: A string that identifies the seller in the marketplace. \n\n- `accountId`: Marketplace’s account ID. \n\n- `accountName`: Marketplace’s account name. \n\n- `mapping`: Mapping of SKU and product Specifications. \n\n- `matchFlux`: This field determines the type of approval configuration applied to SKUs received  from a seller. \n\nThe possible values include:  \n\n-`default`, where the Matcher reviews the SKU, and approves it based on its score. \n\n-`manual`, for manual approvals through the Received SKU UI and Match API. \n\n-`autoApprove`, for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
      operationId: 'Getselleraccountconfig',
    },
  })
  .put('/suggestions/configuration/seller/:sellerId', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: SuggestionsModel.PutselleraccountconfigParams,
    query: SuggestionsModel.PutselleraccountconfigQuery,
    headers: SuggestionsModel.PutselleraccountconfigHeaders,
    body: 'PutselleraccountconfigRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['SKU Approval Settings'],
      summary: "Save Seller's Approval Settings",
      description:
        'Marketplaces use this endpoint to create or update approval settings to a specific seller, on the Received SKUs module. \n\nThe request includes all the details necessary to implement the chosen approval settings.',
      operationId: 'Putselleraccountconfig',
    },
  })
  .put('/suggestions/matches/action/:actionName', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: SuggestionsModel.MatchMultipleParams,
    query: SuggestionsModel.MatchMultipleQuery,
    headers: SuggestionsModel.MatchMultipleHeaders,
    body: SuggestionsModel.MatchMultipleBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Match Received SKUs'],
      summary: 'Match Multiple Received SKUs',
      description:
        'This endpoint allows the user to bulk approve, deny, or associate received SKUs. In a single request, you can match up to 25 received SKUs from your sellers.\n\nThrough the `actionName` attribute you can select the operation you want to apply to the received SKU. \n\nActions include: \n\n1. `newproduct`: match the SKU as a new product. \n\n2. `skuassociation`: associate the received SKU to an existing SKU. \n\n3. `productassociation`: associate the received SKU to an existing product. \n\n4. `deny`: deny the received SKU.',
      operationId: 'MatchMultiple',
    },
  })
  .get('/suggestions/:sellerId/:sellerSkuId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SuggestionsModel.GetSuggestionParams,
    query: SuggestionsModel.GetSuggestionQuery,
    headers: SuggestionsModel.GetSuggestionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Get Suggestions'],
      summary: 'Get SKU Suggestion by ID',
      description:
        "This endpoint retrieves the data of a specific SKU sent by the seller, to the marketplace. Marketplaces or external matchers can call this endpoint when they want to check the information about a single SKU. \n\nNote that all the information sent by the seller will be in the [content] object. All remaining information in this endpoint's response is given by the Matcher. \n\nMatcher rates received SKUs by correlating the data sent by sellers, to existing fields in the marketplace. The calculation of these scores determines whether the product has been: \n\n`Approved`: score equal to or greater than 80 points. \n\n`Pending`: from 31 to 79 points.\n\n`Denied`: from 0 to 30 points. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.",
      operationId: 'GetSuggestion',
    },
  })
  .put('/suggestions/:sellerId/:sellerSkuId', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: SuggestionsModel.SaveSuggestionParams,
    query: SuggestionsModel.SaveSuggestionQuery,
    headers: SuggestionsModel.SaveSuggestionHeaders,
    body: 'SaveSuggestionRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Manage Suggestions'],
      summary: 'Send SKU Suggestion',
      description:
        "This request is used by the seller when it wants to suggest that one of their SKUs is sold in the marketplace.\n\nBefore using this request, the seller should always use the [Change Notification](https://developers.vtex.com/vtex-rest-api/reference/catalog-api-get-seller-sku-notification) request in order to check if the SKU already exists in the marketplace. If it doesn't, then this is the next call in the SKU integration flow.\n\nIn the Send Suggestion request, the seller must send information about the SKU, such as the product and SKU name, the seller ID, and the image URL. All parameters are explained below. ",
      operationId: 'SaveSuggestion',
    },
  })
  .delete('/suggestions/:sellerId/:sellerSkuId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SuggestionsModel.DeleteSuggestionParams,
    query: SuggestionsModel.DeleteSuggestionQuery,
    headers: SuggestionsModel.DeleteSuggestionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Manage Suggestions'],
      summary: 'Delete SKU Suggestion',
      description:
        'This endpoint deletes a chosen SKU suggestion. Only one SKU should be deleted per request. This request cannot be undone. A workaround to revert its action, is to send the suggestion again, through the Send Suggestion API.',
      operationId: 'DeleteSuggestion',
    },
  })
  .get('/suggestions/:sellerId/:sellerSkuId/versions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SuggestionsModel.GetVersionsParams,
    query: SuggestionsModel.GetVersionsQuery,
    headers: SuggestionsModel.GetVersionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Get Versions'],
      summary: 'Get all Versions',
      description:
        "Whenever an SKU Suggestion is updated or changed, a new version of the original one is created. All versions are logged, so you can search for previous our current states of SKU suggestions. \n\nThis endpoint retrieves the data of *all* previous and latest versions of a specific SKU suggestion, sent by the seller. Whenever an SKU is updated, it is important to map previous versions, to compare and identify changes. \n\nThe response's object [latestversion] provides the information of the most recent version of that SKU suggestion.",
      operationId: 'GetVersions',
    },
  })
  .get(
    '/suggestions/:sellerId/:sellerSkuId/versions/:version',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: SuggestionsModel.GetSuggestionbyversionParams,
      query: SuggestionsModel.GetSuggestionbyversionQuery,
      headers: SuggestionsModel.GetSuggestionbyversionHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Get Versions'],
        summary: 'Get Version by ID',
        description:
          "Whenever an SKU Suggestion is updated or changed, a new version of the original one is created. All versions are logged, so you can search for previous our current states of SKU suggestions. \n\nThis endpoint retrieves a specific *version* of a chosen SKU sent by the seller. Add the Seller's ID, Seller's SKU ID, and version ID in the path to detail your search.",
        operationId: 'GetSuggestionbyversion',
      },
    },
  )
  .put(
    '/suggestions/:sellerId/:sellerSkuId/versions/:version/matches/:matchid',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: SuggestionsModel.MatchParams,
      query: SuggestionsModel.MatchQuery,
      headers: SuggestionsModel.MatchHeaders,
      body: 'MatchRequest',
      response: { 200: t.Void() },
      detail: {
        tags: ['Match Received SKUs'],
        summary: 'Match Received SKUs individually',
        description:
          "All SKUs sent from a seller to a marketplace must be reviewed and matched. Actions in the matching process are added in the request body through the [matchType] object. Match type actions include: \n\n1. `newproduct`: match the SKU as a new product. \n\n2. `itemMatch`: associate the received SKU to an existing SKU. \n\n3. `productMatch`: associate the received SKU to an existing product. \n\n4. `deny`: deny the received SKU. \n\n5. `pending`: the received SKU requires attention. \n\n6. `incomplete`: the received SKU is lacking information to be matched. \n\n7. `insufficientScore`: the score given by the Matcher to this received SKU doesn't qualify it to be matched. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.",
        operationId: 'Match',
      },
    },
  )
