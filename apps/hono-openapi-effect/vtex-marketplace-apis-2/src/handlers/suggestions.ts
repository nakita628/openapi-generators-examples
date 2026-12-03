import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  MatchRequestSchema,
  PutselleraccountconfigRequestSchema,
  SaveSuggestionRequestSchema,
  SaveaccountconfigRequestSchema,
  SaveautoapproveforaccountRequestSchema,
  SaveautoapproveforaccountsellerRequestSchema,
} from '../components'

export const suggestionsHandler = new Hono()
  .get(
    '/suggestions',
    describeRoute({
      deprecated: false,
      description:
        "This endpoint retrieves a list of all SKUs sent by the seller for the Marketplace's approval. Marketplace operators should use this endpoint whenever they want to check the full list of received SKUs and their  information. \n\nNote that all the information sent by the seller will be in the [content] object. All remaining information in this endpoint's response is given by the Matcher. \n\nMatcher rates received SKUs by correlating the data sent by sellers, to existing fields in the marketplace. The calculation of these scores determines whether the product has been: \n\n`Approved`: score equal to or greater than 80 points. \n\n`Pending`: from 31 to 79 points.\n\n`Denied`: from 0 to 30 points. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.",
      operationId: 'Getsuggestions',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get all SKU suggestions',
      tags: ['Get Suggestions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
          q: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['new'] })),
          seller: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['accepted'] })),
          hasmapping: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['true'] })),
          matcherid: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('vtex-matcher')),
          ),
          _from: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          _to: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/configuration',
    describeRoute({
      deprecated: false,
      description:
        "This endpoint retrieves the current approval settings of a marketplace's Received SKUs module. Its response includes: \n\n- `Score`: Matcher scores for approving and rejecting SKUs received from sellers. \n\n- `Matchers`: All Matchers configured on the marketplace, and their respective details. \n\n- `SpecificationsMapping`: Mapping of product and SKU specifications, per seller. \n\n- `MatchFlux`: This field determines the type of approval configuration applied to SKUs received from a seller. \n\nThe possible values include: \n\n-`default`, where the Matcher reviews the SKU, and approves it based on its score. \n\n-`manual`, for manual approvals through the Received SKU UI, or Match API. \n\n-`autoApprove`, for every SKU received from a given seller to be approved automatically, regardless of their Matcher Score.",
      operationId: 'Getaccountconfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                MatchFlux: 'Default',
                Matchers: [
                  {
                    Description: null,
                    IsActive: true,
                    MatcherId: 'vtex-matcher',
                    UpdatesNotificationEndpoint: null,
                    'hook-base-address': 'http://portal.vtexinternal.com/api/ssm/hooks',
                  },
                ],
                Rules: { Item: [], Product: [] },
                Score: { Approve: 80, Reject: 30 },
                SpecificationsMapping: [],
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    MatchFlux: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'This field determines the type of approval configuration applied to SKUs received from a seller.',
                      }),
                    ),
                    Matchers: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description:
                          'All Matchers configured on the marketplace, and their respective details.',
                      }),
                    ),
                    Rules: Schema.optionalKey(
                      Schema.Struct({}).annotate({ description: 'Items and products.' }),
                    ),
                    Score: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description:
                          'Matcher scores for approving and rejecting SKUs received from sellers.',
                      }),
                    ),
                    SpecificationsMapping: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description: 'Mapping of product and SKU specifications, per seller.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: "Get Account's Approval Settings",
      tags: ['SKU Approval Settings'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/configuration',
    describeRoute({
      deprecated: false,
      description:
        'Marketplaces use this endpoint to create or update approval settings on their Received SKUs module. \n\nThe request includes all the details necessary to implement the chosen approval settings.',
      operationId: 'Saveaccountconfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    MatchFlux: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "Type of approval configuration that apply to received SKUs sent by sellers. The possible values are: \n\n`default`: the matcher approves the SKU. \n\n`manual`: manual SKU's approvals. \n\n`AutoApprove`: automatic SKU's approvals.",
                      }),
                    ),
                    Matchers: Schema.optionalKey(
                      Schema.Struct({
                        Description: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The note inserted on the request body.',
                          }),
                        ),
                        IsActive: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the matcher is active in the account (`true`), or not (`false`).',
                          }),
                        ),
                        MatcherId: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Identifies the matching entity. It can be either [VTEX's matcher](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring), or an external matcher.",
                          }),
                        ),
                        UpdatesNotificationEndpoint: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "The [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) module calls this endpoint for matcher's suggestions updates.",
                          }),
                        ),
                        'hook-base-address': Schema.optionalKey(
                          Schema.String.annotate({ description: "The given Matcher's URL." }),
                        ),
                      }).annotate({
                        description:
                          '[Matchers](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring) configurations for approving and rejecting [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) sent by sellers.',
                      }),
                    ),
                    Rules: Schema.optionalKey(
                      Schema.Struct({
                        Item: Schema.optionalKey(
                          Schema.Array(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'SKU ID.',
                            }),
                          ).annotate({ description: "SKUs' ID." }),
                        ),
                        Product: Schema.optionalKey(
                          Schema.Array(
                            Schema.String.annotate({ description: 'Product name.' }),
                          ).annotate({ description: "Product's name." }),
                        ),
                      }).annotate({ description: 'Items and products that belong to sellers.' }),
                    ),
                    Score: Schema.optionalKey(
                      Schema.Struct({
                        Approve: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Score to approve SKUs sent by sellers.',
                          }),
                        ),
                        Reject: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Score to reject SKUs sent by sellers.',
                          }),
                        ),
                      }).annotate({
                        description:
                          "[Matcher's rates](https://help.vtex.com/en/tutorial/understanding-vtex-matcher-scoring) to approve or reject [received SKUs](https://help.vtex.com/en/tutorial/cataloging-received-skus--tutorials_396) sent by sellers.",
                        jsonSchemaExamples: [{ Approve: 80, Reject: 30 }],
                      }),
                    ),
                    SpecificationsMapping: Schema.optionalKey(
                      Schema.Struct({
                        Mapping: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'The attributes and values mapped between the marketplace and the seller.',
                          }),
                        ),
                        SellerId: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The Seller ID.' }),
                        ),
                      }).annotate({
                        description:
                          "This attribute maps product and SKU's specifications between the marketplace and the seller.",
                      }),
                    ),
                  }).annotate({
                    jsonSchemaExamples: [
                      {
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
                        SpecificationsMapping: [
                          { Mapping: { Yellow: 'Light yellow' }, SellerId: 'Store1' },
                        ],
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: "Save Account's Approval Settings",
      tags: ['SKU Approval Settings'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SaveaccountconfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/configuration/autoapproval/toggle',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint can be used to check whether the autoapprove setting is active or not, for a specific seller. \n\nIf the response is `true`, the autoapprove setting is active. If the response is `false`, it is inactive.',
      operationId: 'GetautoApprovevaluefromconfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { Enabled: false },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Enabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If the auto-approve setting is active for a given seller (`true`) or not (`false`).',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get autoApprove Status in Account Settings',
      tags: ['SKU Approval Settings'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/configuration/autoapproval/toggle',
    describeRoute({
      deprecated: false,
      description:
        "This endpoint enables the autoapprove rule to a marketplace's whole Received SKUs module. Once enabling the rule, received SKUs will be automatically approved on your store, regardless of the seller. \n\n For the autoapprove rule to work as expected, the approval [Matcher score](https://help.vtex.com/en/tutorial/entendendo-a-pontuacao-do-vtex-matcher--tutorials_424) should be set up as 80 (default value), but you can configure a different number through the field `Score` in [Save Account's Approval Settings](https://developers.vtex.com/vtex-rest-api/reference/saveaccountconfig).",
      operationId: 'Saveautoapproveforaccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { Enabled: false },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Enabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If the auto-approve setting is active (`true`) or not (`false`).',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: "Activate autoApprove in Marketplace's Account",
      tags: ['SKU Approval Settings'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SaveautoapproveforaccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/configuration/autoapproval/toggle/seller/:sellerId',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint enables the auto approve setting to received SKUs from a specific seller. Be aware that once enabling the rule through this request, all received SKUs from that seller will be automatically approved on your store, regardless of the Matcher Score.',
      operationId: 'Saveautoapproveforaccountseller',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Activate autoApprove Setting for a Seller',
      tags: ['SKU Approval Settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SaveautoapproveforaccountsellerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/configuration/seller/:sellerId',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint retrieves the current Received SKUs approval settings applied to a specific seller. Its response includes: \n\n- `sellerId`: A string that identifies the seller in the marketplace. \n\n- `accountId`: Marketplace’s account ID. \n\n- `accountName`: Marketplace’s account name. \n\n- `mapping`: Mapping of SKU and product Specifications. \n\n- `matchFlux`: This field determines the type of approval configuration applied to SKUs received  from a seller. \n\nThe possible values include:  \n\n-`default`, where the Matcher reviews the SKU, and approves it based on its score. \n\n-`manual`, for manual approvals through the Received SKU UI and Match API. \n\n-`autoApprove`, for every SKU received from a given seller to be approved automatically, regardless of the Matcher Score.',
      operationId: 'Getselleraccountconfig',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: "Get Seller's Approval Settings",
      tags: ['SKU Approval Settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/configuration/seller/:sellerId',
    describeRoute({
      deprecated: false,
      description:
        'Marketplaces use this endpoint to create or update approval settings to a specific seller, on the Received SKUs module. \n\nThe request includes all the details necessary to implement the chosen approval settings.',
      operationId: 'Putselleraccountconfig',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: "Save Seller's Approval Settings",
      tags: ['SKU Approval Settings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PutselleraccountconfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/matches/action/:actionName',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint allows the user to bulk approve, deny, or associate received SKUs. In a single request, you can match up to 25 received SKUs from your sellers.\n\nThrough the `actionName` attribute you can select the operation you want to apply to the received SKU. \n\nActions include: \n\n1. `newproduct`: match the SKU as a new product. \n\n2. `skuassociation`: associate the received SKU to an existing SKU. \n\n3. `productassociation`: associate the received SKU to an existing product. \n\n4. `deny`: deny the received SKU.',
      operationId: 'MatchMultiple',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Match Multiple Received SKUs',
      tags: ['Match Received SKUs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actionName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('newprodcut')),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/:sellerId/:sellerSkuId',
    describeRoute({
      deprecated: false,
      description:
        "This endpoint retrieves the data of a specific SKU sent by the seller, to the marketplace. Marketplaces or external matchers can call this endpoint when they want to check the information about a single SKU. \n\nNote that all the information sent by the seller will be in the [content] object. All remaining information in this endpoint's response is given by the Matcher. \n\nMatcher rates received SKUs by correlating the data sent by sellers, to existing fields in the marketplace. The calculation of these scores determines whether the product has been: \n\n`Approved`: score equal to or greater than 80 points. \n\n`Pending`: from 31 to 79 points.\n\n`Denied`: from 0 to 30 points. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.",
      operationId: 'GetSuggestion',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get SKU Suggestion by ID',
      tags: ['Get Suggestions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
          sellerSkuId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/:sellerId/:sellerSkuId',
    describeRoute({
      deprecated: false,
      description:
        "This request is used by the seller when it wants to suggest that one of their SKUs is sold in the marketplace.\n\nBefore using this request, the seller should always use the [Change Notification](https://developers.vtex.com/vtex-rest-api/reference/catalog-api-get-seller-sku-notification) request in order to check if the SKU already exists in the marketplace. If it doesn't, then this is the next call in the SKU integration flow.\n\nIn the Send Suggestion request, the seller must send information about the SKU, such as the product and SKU name, the seller ID, and the image URL. All parameters are explained below. ",
      operationId: 'SaveSuggestion',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Send SKU Suggestion',
      tags: ['Manage Suggestions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
          sellerSkuId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ).annotate({ jsonSchemaExamples: ['application/vnd.vtex.suggestion.v0+json'] }),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SaveSuggestionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suggestions/:sellerId/:sellerSkuId',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint deletes a chosen SKU suggestion. Only one SKU should be deleted per request. This request cannot be undone. A workaround to revert its action, is to send the suggestion again, through the Send Suggestion API.',
      operationId: 'DeleteSuggestion',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Delete SKU Suggestion',
      tags: ['Manage Suggestions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
          sellerSkuId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/:sellerId/:sellerskuid/versions',
    describeRoute({
      deprecated: false,
      description:
        "Whenever an SKU Suggestion is updated or changed, a new version of the original one is created. All versions are logged, so you can search for previous our current states of SKU suggestions. \n\nThis endpoint retrieves the data of *all* previous and latest versions of a specific SKU suggestion, sent by the seller. Whenever an SKU is updated, it is important to map previous versions, to compare and identify changes. \n\nThe response's object [latestversion] provides the information of the most recent version of that SKU suggestion.",
      operationId: 'GetVersions',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get all Versions',
      tags: ['Get Versions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
          sellerskuid: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suggestions/:sellerId/:sellerskuid/versions/:version',
    describeRoute({
      deprecated: false,
      description:
        "Whenever an SKU Suggestion is updated or changed, a new version of the original one is created. All versions are logged, so you can search for previous our current states of SKU suggestions. \n\nThis endpoint retrieves a specific *version* of a chosen SKU sent by the seller. Add the Seller's ID, Seller's SKU ID, and version ID in the path to detail your search.",
      operationId: 'GetSuggestionbyversion',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get Version by ID',
      tags: ['Get Versions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
          sellerskuid: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234'))),
          version: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('09072021142808277')),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/suggestions/:sellerId/:sellerskuid/versions/:version/matches/:matchid',
    describeRoute({
      deprecated: false,
      description:
        "All SKUs sent from a seller to a marketplace must be reviewed and matched. Actions in the matching process are added in the request body through the [matchType] object. Match type actions include: \n\n1. `newproduct`: match the SKU as a new product. \n\n2. `itemMatch`: associate the received SKU to an existing SKU. \n\n3. `productMatch`: associate the received SKU to an existing product. \n\n4. `deny`: deny the received SKU. \n\n5. `pending`: the received SKU requires attention. \n\n6. `incomplete`: the received SKU is lacking information to be matched. \n\n7. `insufficientScore`: the score given by the Matcher to this received SKU doesn't qualify it to be matched. \n\nNote that  if the autoApprove setting is enabled, the SKUs will be approved, regardless of the Score.",
      operationId: 'Match',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Match Received SKUs individually',
      tags: ['Match Received SKUs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sellerId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('seller123'))),
          sellerskuid: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234'))),
          version: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('09072021142808277')),
          ),
          matchid: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
