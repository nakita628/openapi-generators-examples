import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BusinessMerchantCategorySchema,
  CardCreatedResponseSchema,
  CardResponseSchema,
  CardsResponseSchema,
  CardResponseWithTerminatedSchema,
  CardContactsSchema,
  CardReferencesSchema,
  ErrorSchema,
  ErrorWithIdSchema,
  MerchantControlsSchemaSchema,
  MccControlsSchemaSchema,
  SpendingLimitsSchemaSchema,
  SpendingPeriodSchemaSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const cardsHandler = new Hono()
  .get(
    '/cards',
    describeRoute({
      summary: 'Retrieve a list of cards',
      operationId: 'getCards',
      description:
        "Get the list of all cards in your organisation.\n\nThe results are paginated and sorted by the `created_at` date in reverse chronological order.\nTerminated cards are not included in the list.\nTo check the status of a specific terminated card, [retrieve it by its ID](https://developer.revolut.com/docs/api/business#get-card).\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Read | `cards:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      tags: ['Cards'],
      responses: {
        '200': {
          description: 'List of cards of the business',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CardsResponseSchema)),
              examples: { list_of_cards: { $ref: '#/components/examples/cardsListSimple' } },
            },
          },
        },
        '400': {
          description:
            'Bad request\n\nReturned, for example, when you provide invalid query parameters.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
              examples: {
                invalid_limit_parameter: {
                  summary: 'Invalid limit parameter',
                  value: {
                    error_id: '25ee6103-fd85-4c90-a82e-2079fcd6cab8',
                    code: 2101,
                    message: 'Parameter limit must be a valid integer in range: [1, 100].',
                  },
                },
                invalid_created_after: {
                  summary: 'created_after is not earlier than created_before',
                  value: {
                    error_id: '6afc6c35-e4da-a8bd-8b99-855ca47ba11c',
                    code: 2101,
                    message:
                      "Query parameter 'created_after' must be earlier than 'created_before' (which defaults to the current time)",
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          created_after: Type.Optional(Type.String({ format: 'date-time' })),
          created_before: Type.Optional(
            Type.String({
              format: 'date-time',
              default: 'the date-time at which the request is made',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '100',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
          'revolut-api-signature': Type.Optional(
            Type.String({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards',
    describeRoute({
      summary: 'Create a card',
      operationId: 'createCard',
      description:
        "Create a new [team member card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards), [company card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards), or [auto-issued card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards).\n\nWhen using the API, you can create only virtual cards.\nTo create a physical card, use the [Revolut Business app](https://business.revolut.com).\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Cards'],
      responses: {
        '200': {
          description: 'Information about the created card',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CardCreatedResponseSchema)),
              examples: {
                team_member_card: { $ref: '#/components/examples/cardIndividualDetails' },
                company_card: { $ref: '#/components/examples/cardCompanyDetails' },
                autogenerated_card: { $ref: '#/components/examples/cardAutogeneratedDetails' },
                card_with_spending_period_start_date: {
                  $ref: '#/components/examples/cardWithSpendingPeriodStartDateDetails',
                },
              },
            },
          },
        },
        '400': {
          description:
            'Bad Request\n\nReturned, for example, when your request is malformed, missing required fields, or when it contains fields that cannot co-exist or unsupported values.\n\nIf the invalid value is an array item, the error might indicate the array index of this faulty item, counting from `0`. \nFor example, if you provide the list of countries, such as `"countries": ["GB", "USA", ...]`, the first item (`GB`) has index `0`, the second item (`USA`) has index `1`, and so on.\nIn the example, `USA` is invalid, because it should be a 2-letter code.\nIn such a case, the error will indicate that `countries[1]` is invalid, thus pointing to the second item in the array, i.e. `USA`.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                missing_conditional_fields: {
                  summary: 'Contact IDs or product are required when holder ID not provided',
                  value: {
                    code: 3000,
                    message:
                      'Either contact_ids or product must be present when holder_id is empty',
                  },
                },
                contact_ids_and_product_not_allowed_with_holder_id: {
                  summary: 'Contact IDs and product are not allowed when holder ID present',
                  value: {
                    code: 3000,
                    message: 'Both contact_ids and product must be empty when holder_id is present',
                  },
                },
                references_not_allowed_with_holder_id: {
                  summary: 'References are not allowed when holder ID present',
                  value: {
                    code: 3000,
                    message: 'references must be empty when holder_id is present',
                  },
                },
                missing_required_field: {
                  summary: 'Merchant controls are missing merchant IDs',
                  value: { code: 3000, message: 'merchant_ids is empty' },
                },
                invalid_json: {
                  summary: 'Invalid request body',
                  value: { code: 3000, message: 'Cannot parse request: invalid JSON' },
                },
                product_not_found: {
                  summary: 'Card product not found',
                  value: { code: 2101, message: 'Product MJB not found' },
                },
                cannot_add_contact_ids: {
                  summary: 'Contact ID(s) not found',
                  value: { code: 2101, message: 'Unable to attach contactIds' },
                },
                wrong_spending_period_date: {
                  summary: 'Wrong spending period date',
                  value: {
                    code: 2101,
                    message: 'Spending period start_date must be in the future',
                  },
                },
                invalid_account_id: {
                  summary: 'Invalid account ID',
                  value: {
                    code: 2101,
                    message: 'Invalid account ids provided=[0f187658-8c07-491f-9129-ae567b829137]',
                  },
                },
                invalid_country_code: { $ref: '#/components/examples/cardErrorBadCountryCode' },
              },
            },
          },
        },
        '404': {
          description:
            'Team member not found\n\nReturned when the team member specified as cardholder in `holder_id` does not exist.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: { code: 3042, message: 'Team member not found' },
            },
          },
        },
        '422': {
          description:
            'Unprocessable entity\n\nFor example, the team member exceeds the limit for virtual cards per account, or an unexpected error occurred when the initial request with the same `request_id` was sent.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                cards_limit_exceeded: {
                  summary: 'Virtual cards limit per account exceeded',
                  value: {
                    code: 3087,
                    message: 'Active virtual cards limit is exceeded for the employee',
                  },
                },
                unexpected_error: {
                  summary: 'Unexpected error on initial request',
                  value: {
                    code: 33009,
                    message: 'Idempotent replay failed: first execution was not successful',
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Concurrent requests with the same idempotency key',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: {
                code: 3162,
                message:
                  'Parallel requests conflict. Please synchronize your requests. request_id=5baa6989-ae59-4668-bb09-042fca180518',
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
          'revolut-api-signature': Type.Optional(
            Type.String({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          request_id: Type.String({
            maxLength: 40,
            description:
              'A unique ID of the request that you provide.\n\nThere is no strict requirement on the format of this ID, but we suggest using v4 UUIDs.\n\n:::warning\nThis ID is used to prevent duplicate card creation requests in case of a lost connection or client error, so make sure you use the same `request_id` for requests related to the same card.\nThe deduplication is limited to 24 hours counting from the first request using a given ID.\nFor more information, see the guides: [Manage cards - Idempotency](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#idempotency).\n:::',
          }),
          holder_id: Type.Optional(
            Type.String({
              format: 'uuid',
              description:
                "The ID of the team member to assign as the holder of the card.\n\n:::tip\nTo retrieve a team member's ID, use the [`GET /team-members` operation](https://developer.revolut.com/docs/api/business#get-team-members).\n:::\n\nFor virtual cards (`virtual=true`), this field is optional.                    \nIf not provided, the type of the issued card depends on `contact_ids`:\n  - `contact_ids` provided → [company card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)\n  - `contact_ids` not specified → [auto-issued card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)",
            }),
          ),
          contact_ids: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), {
              minItems: 1,
              maxItems: 5,
              description:
                'The list of [contacts](https://help.revolut.com/business/help/cards/more-on-cards/company-cards/) for the card.\nUp to 5 team members sharing the card, much like co-holders.\nCan be [edited](https://developer.revolut.com/docs/api/business#update-card-contacts).\n\nAllowed only for [company cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (`virtual=true`, `holder_id` not specified).',
            }),
          ),
          product: Type.Optional(
            Type.Object(
              {
                code: Type.String({
                  description: 'The code of the card product.',
                  examples: ['MBJ'],
                }),
              },
              {
                description:
                  'The card product offered by the card provider for this card.\nIn other words, the program that the card is issued under.\n\nProvided only for virtual cards with no holder ID (`virtual=true`, and `holder_id` not specified):\n- **Required** for [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (`contact_ids` not specified)\n- Optional for [company cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (`contact_ids` specified)\n\nNot allowed for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (`holder_id` present).\n\n:::note\nThis property is only available to travel intermediaries using our travel solution.\nTo use it, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::',
              },
            ),
          ),
          virtual: Type.Literal(true, {
            description:
              'Specifies the type of the card. \nMust be set to `true`, as with the API, you can create only virtual cards.\n\n:::tip\nTo create a physical card, use the [Revolut Business app](https://business.revolut.com).\n:::',
          }),
          label: Type.Optional(
            Type.String({
              maxLength: 30,
              description:
                'The label for the issued card, displayed in the UI to help distinguish between cards.\nIf not specified, no label will be added.',
            }),
          ),
          references: Type.Optional(CardReferencesSchema),
          spending_limits: Type.Optional(SpendingLimitsSchemaSchema),
          spending_period: Type.Optional(SpendingPeriodSchemaSchema),
          categories: Type.Optional(
            Type.Array(BusinessMerchantCategorySchema, {
              description:
                'The list of merchant categories to be available for card spending.\nIf not specified, all categories will be allowed.',
            }),
          ),
          merchant_controls: Type.Optional(MerchantControlsSchemaSchema),
          mcc_controls: Type.Optional(MccControlsSchemaSchema),
          countries: Type.Optional(
            Type.Array(Type.String({ pattern: '^[A-Z]{2}$', examples: ['GB'] }), {
              description:
                'Restricts card use to specified countries, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
            }),
          ),
          accounts: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), {
              description:
                'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:card_id',
    describeRoute({
      summary: 'Retrieve card details',
      operationId: 'getCard',
      description:
        "Get the details of a specific card, based on its ID.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Read | `cards:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      tags: ['Cards'],
      responses: {
        '200': {
          description: 'Information about the card',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CardResponseWithTerminatedSchema)),
              examples: {
                virtual_card: { $ref: '#/components/examples/cardVirtualDetails' },
                physical_card: { $ref: '#/components/examples/cardPhysicalDetails' },
                card_with_spend_program: {
                  $ref: '#/components/examples/cardWithSpendProgramDetails',
                },
                team_member_card: { $ref: '#/components/examples/cardIndividualDetails' },
                company_card: { $ref: '#/components/examples/cardCompanyDetails' },
                autogenerated_card: { $ref: '#/components/examples/cardAutogeneratedDetails' },
                card_with_spending_period_start_date: {
                  $ref: '#/components/examples/cardWithSpendingPeriodStartDateDetails',
                },
                card_with_spend_limit_usage: {
                  $ref: '#/components/examples/cardWithSpendLimitUsage',
                },
                terminated_card: { $ref: '#/components/examples/cardTerminatedDetails' },
              },
            },
          },
        },
        '400': {
          description:
            'Bad request\n\nReturned, for example, when you provide an invalid card ID in the path.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: { invalid_id: { $ref: '#/components/examples/cardErrorBadId' } },
            },
          },
        },
        '404': {
          description: "Card doesn't exist",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: { code: 1214, message: 'Card not found' },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ card_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
          'revolut-api-signature': Type.Optional(
            Type.String({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:card_id',
    describeRoute({
      summary: 'Terminate a card',
      operationId: 'deleteCard',
      description:
        "Terminate a specific card, based on its ID.\n\nOnce the card is terminated, its state changes to `terminated`.\nTerminated cards are not returned when listing cards, but you can still retrieve a terminated card by its ID using the [`GET /cards/{card_id}` endpoint](https://developer.revolut.com/docs/api/business#get-card).\n\nA successful response does not get any content in return.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Cards'],
      responses: {
        '204': { description: 'Card successfully terminated' },
        '400': {
          description:
            'Bad request\n\nReturned, for example, when you provide an invalid card ID in the path.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: { invalid_id: { $ref: '#/components/examples/cardErrorBadId' } },
            },
          },
        },
        '404': {
          description: "Card doesn't exist",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: { code: 1214, message: 'Card not found' },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ card_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
          'revolut-api-signature': Type.Optional(
            Type.String({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cards/:card_id',
    describeRoute({
      summary: 'Update card settings',
      operationId: 'updateCard',
      description:
        "Update settings for a specific card, based on its ID.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Cards'],
      responses: {
        '200': {
          description:
            "Information about the updated card\n\n:::note\nIf you modify the card's spending period in the request, the card's `state` returned in the response might not yet reflect those changes.\nThis is because these spending period locks are applied to the card asynchronously, which might result in a slight delay in the card's state update.\n\nTo re-check the state, [fetch the card's details](https://developer.revolut.com/docs/api/business#get-card).\n:::",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CardResponseSchema)),
              examples: {
                update_all_properties: {
                  $ref: '#/components/examples/cardUpdatedAllPropertiesDetails',
                },
                erase_spending_period_start_date: {
                  $ref: '#/components/examples/cardUpdatedEraseSpendingPeriodStartDateDetails',
                },
                erase_all_spending_limits: {
                  $ref: '#/components/examples/cardUpdatedEraseAllSpendingLimitsDetails',
                },
                erase_single_transaction_limit: {
                  $ref: '#/components/examples/cardUpdatedEraseSingleTransactionLimitDetails',
                },
                allow_specific_merchants: {
                  $ref: '#/components/examples/cardUpdatedAllowSpecificMerchantsDetails',
                },
              },
            },
          },
        },
        '400': {
          description:
            'Nothing to update or the provided details are unsupported for this operation\n\nIf the invalid value is an array item, the error might indicate the array index of this faulty item, counting from `0`. \nFor example, if you provide the list of countries, such as `"countries": ["GB", "USA", ...]`, the first item (`GB`) has index `0`, the second item (`USA`) has index `1`, and so on.\nIn the example, `USA` is invalid, because it should be a 2-letter code.\nIn such a case, the error will indicate that `countries[1]` is invalid, thus pointing to the second item in the array, i.e. `USA`.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                nothing_to_update: {
                  summary: 'Nothing to update',
                  value: { code: 1112, message: 'Specify at least one parameter for card update' },
                },
                invalid_spending_period_date_settings: {
                  summary: 'Invalid spending period date settings',
                  value: {
                    code: 3000,
                    message: 'At least one of start_date or end_date must be present',
                  },
                },
                invalid_spending_period_end_settings: {
                  summary: 'Invalid spending period end settings',
                  value: {
                    code: 3000,
                    message:
                      'end_date and end_date_action must be either both present or both empty',
                  },
                },
                invalid_id: { $ref: '#/components/examples/cardErrorBadId' },
                invalid_country_code: { $ref: '#/components/examples/cardErrorBadCountryCode' },
              },
            },
          },
        },
        '404': {
          description:
            "Card doesn't exist\n\nThe card for which you wish to update details does not exist.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: { code: 1214, message: 'Card not found' },
            },
          },
        },
        '422': {
          description:
            "Unprocessable entity\n\nFor example, you try to provide a spending period end date that's in the past.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                past_spending_period_end_date: {
                  summary: 'Spending period end date is in the past',
                  value: { code: 33003, message: 'Unable to update the card with state=active' },
                },
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ card_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
          'revolut-api-signature': Type.Optional(
            Type.String({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          label: Type.Optional(
            Type.String({ maxLength: 30, description: 'The label of the card.' }),
          ),
          spending_limits: Type.Optional(SpendingLimitsSchemaSchema),
          spending_period: Type.Optional(SpendingPeriodSchemaSchema),
          categories: Type.Optional(
            Type.Array(BusinessMerchantCategorySchema, {
              description:
                'The list of merchant categories that will be available for card spending.\nUse `null` to erase the value and reset to empty (all categories will be allowed).',
            }),
          ),
          merchant_controls: Type.Optional(MerchantControlsSchemaSchema),
          mcc_controls: Type.Optional(Type.Union([MccControlsSchemaSchema, Type.Null()])),
          countries: Type.Optional(
            Type.Array(Type.String({ pattern: '^[A-Z]{2}$', examples: ['GB'] }), {
              description:
                'The list of countries where the card can be used, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
            }),
          ),
          accounts: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), {
              description:
                'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:card_id/contacts',
    describeRoute({
      summary: 'Update card contacts',
      operationId: 'updateCardContacts',
      description:
        "Update the list of card contacts (`contact_ids`) for a [company card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards).\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nYou can only update cards with existing contacts.\nIf a card does not have any contacts assigned, this operation is not allowed.\n\nOn success, the updated list of contacts is returned.\n\n:::warning\nThis operation **overrides** the existing contacts.\nThis means that it removes the current list completely, and replaces it with the new one provided in this request.\n\nIf you want to add new contacts for the card instead of replacing the existing ones, make sure that you [fetch](https://developer.revolut.com/docs/api/business#get-card) the existing contacts first, and include them in your request.\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Cards'],
      responses: {
        '200': {
          description: 'Updated list of contacts',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CardContactsSchema)),
              examples: { list_of_contacts: { $ref: '#/components/examples/CardContacts' } },
            },
          },
        },
        '400': {
          description:
            "Bad Request\n\nReturned, for example, when the provided list of contacts is empty or too many contacts are provided, or when it's malformed or contains incorrect values.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                wrong_size: {
                  summary: 'Wrong number of contacts',
                  value: { code: 2101, message: 'Card contacts size must be between 1 and 5' },
                },
                incorrect_values: {
                  summary: 'Incorrect value(s)',
                  value: { code: 3000, message: "Value of field '[0]' is not in correct format" },
                },
                invalid_json: {
                  summary: 'Incorrect request format',
                  value: { code: 3000, message: 'Cannot parse request: invalid JSON' },
                },
                invalid_id: { $ref: '#/components/examples/cardErrorBadId' },
              },
            },
          },
        },
        '404': {
          description:
            'Card not found\n\nThe card for which you wish to update contacts does not exist.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: { code: 1214, message: 'Card not found' },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Content\n\nReturned, for example, when you try to update contacts for a card other than a [company card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards).',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: {
                code: 33011,
                message:
                  'Card contacts are not supported for the card=23a8befd-7b7b-4922-a00f-188b0153730b',
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ card_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
          'revolut-api-signature': Type.Optional(
            Type.String({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CardContactsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:card_id/references',
    describeRoute({
      summary: 'Update card references',
      operationId: 'updateCardReferences',
      description:
        "Update the list of [references (`references`)](https://developer.revolut.com/docs/api/business#get-card#response) for a [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards).\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nReferences can be amended up to 10 times.\nReference names must be unique.\n\nReferences are only supported for cards owned by the business (i.e. [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)).\nThey can't be added to [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (i.e. with `holder_id` present). \n\nThe references recorded on a transaction are those assigned to the card at the time the transaction took place.\nIf the references are amended, they will only be applied to future transactions.\nExisting transaction are not affected.\n\nOn success, the updated list of references is returned.\n\n:::warning\nThis operation **overrides** the existing references.\nThis means that it removes the current list completely, and replaces it with the new one provided in this request.\n\nIf you want to add references to the card instead of replacing the existing ones, make sure that you [fetch](https://developer.revolut.com/docs/api/business#get-card) the existing references first, and include them in your request.\n\nTo delete existing references without adding new ones, simply provide an empty list.\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Cards'],
      responses: {
        '200': {
          description:
            'Updated list of references.             \nUp to 5 name-value pairs assigned to the card for tracking.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CardReferencesSchema)),
              examples: { list_of_references: { $ref: '#/components/examples/CardReferences' } },
            },
          },
        },
        '400': {
          description:
            'Bad Request\n\nReturned, for example, when you provide duplicate reference names, too many references, the reference names or values are too long, or your request is malformed.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                duplicate_names: {
                  summary: 'Duplicate names',
                  value: { code: 2101, message: 'Reference names must be unique' },
                },
                too_long_names: {
                  summary: 'Too long reference name(s)',
                  value: { code: 3000, message: 'name cannot be longer than 30' },
                },
                too_long_values: {
                  summary: 'Too long reference value(s)',
                  value: { code: 3000, message: 'value cannot be longer than 50' },
                },
                wrong_size: {
                  summary: 'Too many references',
                  value: { code: 3000, message: 'references size must be not greater than 5' },
                },
                invalid_json: {
                  summary: 'Incorrect request format',
                  value: { code: 3000, message: 'Cannot parse request: invalid JSON' },
                },
                invalid_id: { $ref: '#/components/examples/cardErrorBadId' },
              },
            },
          },
        },
        '404': {
          description:
            'Card not found\n\nThe card for which you wish to update references does not exist.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: { code: 1214, message: 'Card not found' },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Content\n\nReturned, for example, when you try to amend references more than 10 times, or when you try to add them to a card that does not support references, like a card with a `holder_id` present.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                update_limit_exceeded: {
                  summary: 'References can be amended up to 10 times',
                  value: { code: 3549, message: 'Card references update limit exceeded' },
                },
                unsupported_card: {
                  summary: "References can't be assigned to cards with holder_id",
                  value: {
                    code: 33012,
                    message:
                      'Card references are not supported for the card=a5c697d1-84ae-40b2-879a-a17aab3362bb',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ card_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
          'revolut-api-signature': Type.Optional(
            Type.String({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CardReferencesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:card_id/freeze',
    describeRoute({
      summary: 'Freeze a card',
      operationId: 'freezeCard',
      description:
        "Freeze a card to make it temporarily unavailable for spending.\nYou can only freeze a card that is in the state `active`.\n\nA successful freeze changes the card's state to `frozen`, and no content is returned in the response.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Cards'],
      responses: {
        '204': { description: 'Card successfully frozen' },
        '400': {
          description:
            'Bad request\n\nReturned, for example, when you provide an invalid card ID in the path.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: { invalid_id: { $ref: '#/components/examples/cardErrorBadId' } },
            },
          },
        },
        '403': {
          description: "State of the card doesn't allow to freeze it",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: { code: 9002, message: 'Card is locked' },
            },
          },
        },
        '404': {
          description: "Card doesn't exist",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: { code: 1214, message: 'Card not found' },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ card_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
          'revolut-api-signature': Type.Optional(
            Type.String({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:card_id/unfreeze',
    describeRoute({
      summary: 'Unfreeze a card',
      description:
        "Unfreeze a card to re-enable spending for that card.\nYou can only unfreeze a card that is in the state `frozen`.\n\nA successful unfreeze changes the card's state back to `active`, and no content is returned in the response.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'unfreezeCard',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Cards'],
      responses: {
        '204': { description: 'Card successfully unfrozen' },
        '400': {
          description:
            'Bad request\n\nReturned, for example, when you provide an invalid card ID in the path.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: { invalid_id: { $ref: '#/components/examples/cardErrorBadId' } },
            },
          },
        },
        '403': {
          description: "State of the card doesn't allow to unfreeze it",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: { code: 9002, message: 'Card is locked' },
            },
          },
        },
        '404': {
          description: "Card doesn't exist",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: { code: 1214, message: 'Card not found' },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ card_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
          'revolut-api-signature': Type.Optional(
            Type.String({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:card_id/lock',
    describeRoute({
      summary: 'Lock a card',
      operationId: 'lockCard',
      description:
        "Apply an admin lock to a card to make it temporarily unavailable for spending.\n\nA successful lock changes the card's state to `locked`, and no content is returned in the response.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Cards'],
      responses: {
        '204': { description: 'Card successfully locked' },
        '400': {
          description:
            'Bad request\n\nReturned, for example, when you provide an invalid card ID in the path.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: { invalid_id: { $ref: '#/components/examples/cardErrorBadId' } },
            },
          },
        },
        '403': {
          description:
            'Action forbidden\n\nReturned, for example, when the request is valid, but the provided access token does not include the required scope for this action.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: { code: 9002, message: 'This action is forbidden' },
            },
          },
        },
        '404': {
          description: "Card doesn't exist",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: { code: 1214, message: 'Card not found' },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ card_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
          'revolut-api-signature': Type.Optional(
            Type.String({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:card_id/unlock',
    describeRoute({
      summary: 'Unlock a card',
      operationId: 'unlockCard',
      description:
        "Unlock a card locked with an admin lock or spending period settings to make it available for spending again.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\n:::warning\nIf a card has a `spending_period` set and is locked due to being outside of that period, unlocking the card removes this spending period completely, including the end date.\n\nIf you want to unlock such a card but keep its spending period end date:\n1. [Fetch](https://developer.revolut.com/docs/api/business#get-card) the card's details.\n2. Save the `spending_period.end_date` and `spending_period.end_date_action` settings.\n3. [Unlock](https://developer.revolut.com/docs/api/business#unlock-card) the card.\n4. [Update](https://developer.revolut.com/docs/api/business#update-card) the card's `spending_period` by re-adding the saved settings.\n\n:::tip\nIf both start and end dates for the spending period are provided, and the card is locked due to those dates, to unlock such a card, [update](https://developer.revolut.com/docs/api/business#update-card) its `spending_period` settings instead.\n:::\n\nA successful unlock changes the card's state to `active`, and no content is returned in the response.\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Cards'],
      responses: {
        '204': { description: 'Card successfully unlocked' },
        '400': {
          description:
            'Bad request\n\nReturned, for example, when you provide an invalid card ID in the path.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: { invalid_id: { $ref: '#/components/examples/cardErrorBadId' } },
            },
          },
        },
        '403': {
          description:
            'Action forbidden\n\nReturned, for example, when the request is valid, but the provided access token does not include the required scope for this action.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: { code: 9002, message: 'This action is forbidden' },
            },
          },
        },
        '404': {
          description: "Card doesn't exist",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: { code: 1214, message: 'Card not found' },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ card_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
          'revolut-api-signature': Type.Optional(
            Type.String({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:card_id/sensitive-details',
    describeRoute({
      summary: 'Retrieve sensitive card details',
      operationId: 'getSensitiveCardDetails',
      description:
        "Get sensitive details of a specific card, based on its ID.\n\nRequires the `READ_SENSITIVE_CARD_DATA` token scope. For more information, see the **Authorization** section.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Card sensitive details | Read | `card-sensitive-details:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['READ_SENSITIVE_CARD_DATA'] }],
      tags: ['Cards'],
      responses: {
        '200': {
          description: 'Sensitive details of the card',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    pan: Type.String({
                      description: 'The PAN (Primary Account Number) of the card.',
                    }),
                    cvv: Type.String({
                      description: 'The CVV (Card Verification Value) of the card.',
                    }),
                    expiry: Type.String({
                      pattern: '^[0-9]{2}/[0-9]{4}$',
                      description: 'The card expiration date.',
                    }),
                  }),
                ),
              ),
              example: { pan: '4111111111111111', cvv: '123', expiry: '06/2030' },
            },
          },
        },
        '400': {
          description:
            'Bad request\n\nReturned, for example, when you provide an invalid card ID in the path.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: { invalid_id: { $ref: '#/components/examples/cardErrorBadId' } },
            },
          },
        },
        '403': {
          description: 'Action forbidden',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: { code: 9002, message: 'This action is forbidden' },
            },
          },
        },
        '404': {
          description: "Card doesn't exist",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: { code: 1214, message: 'Card not found' },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ card_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
          'revolut-api-signature': Type.Optional(
            Type.String({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
