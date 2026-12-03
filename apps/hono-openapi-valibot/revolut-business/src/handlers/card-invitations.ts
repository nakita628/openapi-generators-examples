import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BusinessMerchantCategorySchema,
  CardInvitationStateSchema,
  CardInvitationCreatedResponseSchema,
  CardInvitationUpdatedResponseSchema,
  CardInvitationResponseSchema,
  CardInvitationsResponseSchema,
  ErrorSchema,
  ErrorUnauthorizedSchema,
  ErrorUnprocessableEntitySchema,
  MerchantControlsSchemaSchema,
  MccControlsSchemaSchema,
  SpendingLimitsSchemaSchema,
  SpendingPeriodSchemaSchema,
} from '../components'

export const cardInvitationsHandler = new Hono()
  .get(
    '/card-invitations',
    describeRoute({
      summary: 'Retrieve a list of card invitations',
      operationId: 'getCardInvitations',
      description:
        "Get the list of all card invitations in your organisation.\n\nThe results are paginated and sorted by the `created_at` date in reverse chronological order.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage card invitations](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Card invitations | Read | `card-invitations:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      tags: ['Card invitations'],
      responses: {
        '200': {
          description: 'The list of card invitations for your business',
          content: {
            'application/json': {
              schema: resolver(v.array(CardInvitationsResponseSchema)),
              examples: {
                list_of_card_invitations: { $ref: '#/components/examples/cardInvitationsList' },
              },
            },
          },
        },
        '400': {
          description:
            'Bad request\n\nReturned, for example, when you provide invalid query parameters.',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              examples: {
                invalid_limit_parameter: {
                  summary: 'Invalid limit parameter',
                  value: {
                    code: 2101,
                    message: 'Parameter limit must be a valid integer in range: [1, 100].',
                  },
                },
                invalid_created_before_format: {
                  summary: 'Invalid created_before format',
                  value: {
                    code: 2101,
                    message: 'Parameter created_before must be a valid timestamp',
                  },
                },
                invalid_state_parameter: {
                  summary: 'Invalid state parameter',
                  value: { code: 2101, message: 'Invalid card invitation state: active' },
                },
              },
            },
          },
        },
        '401': {
          description:
            'Unauthorised\n\nReturned, for example, when the credentials you used to make the request are invalid.\nFor more information, see the **Authorization** section.',
          content: {
            'application/json': {
              schema: resolver(ErrorUnauthorizedSchema),
              examples: { unauthorized: { $ref: '#/components/examples/errorUnauthorized' } },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        created_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'the date-time at which the request is made',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        state: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CardInvitationStateSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/card-invitations',
    describeRoute({
      summary: 'Create a card invitation',
      operationId: 'createCardInvitation',
      description:
        "Create an invitation for a virtual [team member card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) for a new, not-yet-onboarded team member.\nWhen the team member completes onboarding before the invitation's expiry date, the invitation will automatically be claimed, and the card will then be issued for the team member immediately.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage card invitations](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Card invitations | Write | `card-invitations:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Card invitations'],
      responses: {
        '200': {
          description: 'Successfully created card invitation',
          content: {
            'application/json': {
              schema: resolver(CardInvitationCreatedResponseSchema),
              examples: {
                card_invitation_response: {
                  $ref: '#/components/examples/cardInvitationCreatedDetails',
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
              schema: resolver(ErrorSchema),
              examples: {
                missing_required_field: {
                  summary: 'Merchant controls are missing merchant IDs',
                  value: { code: 3000, message: 'merchant_ids is empty' },
                },
                expiry_period_too_long: {
                  summary: 'Expiry period is too long (max.90 days)',
                  value: { code: 3000, message: 'expiry_period must be between PT24H and PT2160H' },
                },
                invalid_json: {
                  summary: 'Invalid request body',
                  value: { code: 3000, message: 'Cannot parse request: invalid JSON' },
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
        '401': {
          description:
            'Unauthorised\n\nReturned, for example, when the credentials you used to make the request are invalid.\nFor more information, see the **Authorization** section.',
          content: {
            'application/json': {
              schema: resolver(ErrorUnauthorizedSchema),
              examples: { unauthorized: { $ref: '#/components/examples/errorUnauthorized' } },
            },
          },
        },
        '404': {
          description:
            'Team member not found\n\nReturned when the team member specified as cardholder in `holder_id` does not exist.',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              example: { code: 3042, message: 'Team member not found' },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity\n\nFor example, you try to set more than one periodic limit at a time, create an invitation for a deleted team member, or an unexpected error occurred when the initial request with the same `request_id` was sent.',
          content: {
            'application/json': {
              schema: resolver(ErrorUnprocessableEntitySchema),
              examples: {
                multiple_periodic_limits: {
                  summary: 'Only one periodic spending limit at a time is allowed',
                  value: { code: 33000, message: 'Only one periodic limit can be set on a card' },
                },
                inactive_team_member: {
                  summary: 'Team member not in supported state, e.g. team member was deleted',
                  value: {
                    message: 'Card invitations are only allowed for users in created state',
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
              schema: resolver(ErrorSchema),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        request_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(40)),
          v.description(
            'A unique ID of the request that you provide.\n\nThere is no strict requirement on the format of this ID, but we suggest using v4 UUIDs.\n\n:::warning\nThis ID is used to prevent duplicate card creation requests in case of a lost connection or client error, so make sure you use the same `request_id` for requests related to the same card invitation.\nThe deduplication is limited to 24 hours counting from the first request using a given ID.\n:::\nFor more information, see the guides: [Manage card invitations - Idempotency](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#idempotency).',
          ),
        ),
        expiry_period: v.pipe(
          v.optional(v.pipe(v.string(), v.regex(/^P\d+D$/)), 'P90D'),
          v.description(
            "The period after which the card invitation expires if it hasn't been claimed or cancelled. \nMust be specified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) duration format.\nThe duration is counted from the card invitation creation.\n- **Minimum duration:** 1 day (`P1D`)\n- **Maximum duration:** 90 days (`P90D`)\n- **Default duration:** 90 days (`P90D`)",
          ),
          v.metadata({ examples: ['P3D'] }),
        ),
        holder_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            "The ID of the team member who will be assigned as the holder of the card after the invitation is claimed.\n\n:::tip\nTo retrieve a team member's ID, use the [`GET /team-members` operation](https://developer.revolut.com/docs/api/business#get-team-members).\n:::",
          ),
        ),
        virtual: v.pipe(
          v.literal(true),
          v.description(
            'Specifies the type of the card. \nMust be set to `true`, as with the API, you can create only virtual cards.\n\n:::tip\nTo create physical cards, use the [Revolut Business app](https://business.revolut.com).\n:::',
          ),
        ),
        label: v.pipe(
          v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)), 'Virtual'),
          v.description(
            "The label for the card to be issued, displayed in the UI to help distinguish between cards.\nIf not specified, the default label will be set according to the card's type.\nFor card invitations created via API, it's always `Virtual`.",
          ),
        ),
        spending_limits: v.optional(
          v.pipe(
            SpendingLimitsSchemaSchema,
            v.description(
              'All spending limits set for the card.\n\nYou can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time.\nIf you try to specify 2 periodic limits at a time, it will result in an error.',
            ),
          ),
        ),
        spending_period: v.optional(
          v.pipe(
            SpendingPeriodSchemaSchema,
            v.description(
              "The controls for the card's spending period.\n\nThey let you set the dates when the card becomes available or unavailable for spending, and define what happens after the end date.\n\nIf specified, you must provide at least one of these:\n- `start_date`\n- `end_date` together with `end_date_action`\n\nThe dates provided must be in the future.",
            ),
          ),
        ),
        categories: v.optional(
          v.pipe(
            v.array(BusinessMerchantCategorySchema),
            v.description(
              'The list of merchant categories to be available for card spending.\nIf not specified, all categories will be allowed.',
            ),
          ),
        ),
        merchant_controls: v.optional(
          v.pipe(
            MerchantControlsSchemaSchema,
            v.description(
              'The merchant-level controls for card spending.\nThey let you block or allow the card to only transact with specific merchants.',
            ),
          ),
        ),
        mcc_controls: v.optional(
          v.pipe(
            MccControlsSchemaSchema,
            v.description(
              'Restricts card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs).\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
            ),
          ),
        ),
        countries: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)), v.metadata({ examples: ['GB'] })),
            ),
            v.description(
              'Restricts card use to specified countries, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
            ),
          ),
        ),
        accounts: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/card-invitations/:card_invitation_id',
    describeRoute({
      summary: 'Retrieve card invitation details',
      operationId: 'getCardInvitation',
      description:
        "Get the details of a specific card invitation, based on its ID.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage card invitations](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Card invitations | Read | `card-invitations:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      tags: ['Card invitations'],
      responses: {
        '200': {
          description: 'Information about the card invitation',
          content: {
            'application/json': {
              schema: resolver(CardInvitationResponseSchema),
              examples: {
                invitation_created: { $ref: '#/components/examples/cardInvitationCreatedDetails' },
                invitation_redeemed: {
                  $ref: '#/components/examples/cardInvitationRedeemedDetails',
                },
                invitation_expired: { $ref: '#/components/examples/cardInvitationExpiredDetails' },
                invitation_failed: { $ref: '#/components/examples/cardInvitationFailedDetails' },
                invitation_failed_team_member_deleted: {
                  $ref: '#/components/examples/cardInvitationFailedNoHolderDetails',
                },
              },
            },
          },
        },
        '400': {
          description:
            'Bad request\n\nReturned, for example, when you provide an invalid card invitation ID in the path.',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              examples: { invalid_id: { $ref: '#/components/examples/cardErrorBadId' } },
            },
          },
        },
        '401': {
          description:
            'Unauthorised\n\nReturned, for example, when the credentials you used to make the request are invalid.\nFor more information, see the **Authorization** section.',
          content: {
            'application/json': {
              schema: resolver(ErrorUnauthorizedSchema),
              examples: { unauthorized: { $ref: '#/components/examples/errorUnauthorized' } },
            },
          },
        },
        '404': {
          description: "Card invitation doesn't exist",
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              example: { code: 1214, message: 'Card invitation not found' },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        card_invitation_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/card-invitations/:card_invitation_id',
    describeRoute({
      summary: 'Update card invitation settings',
      operationId: 'updateCardInvitation',
      description:
        "Update settings for a specific card invitation, based on its ID.\nYou can update successfully created invitations that have not been claimed yet (`state=created`).\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage card invitations](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Card invitations | Write | `card-invitations:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Card invitations'],
      responses: {
        '200': {
          description: 'Information about the updated card invitation',
          content: {
            'application/json': {
              schema: resolver(CardInvitationUpdatedResponseSchema),
              examples: {
                update_all_properties: {
                  $ref: '#/components/examples/cardInvitationUpdatedAllProperties',
                },
                erase_spending_period_start_date: {
                  $ref: '#/components/examples/cardInvitationUpdatedEraseSpendingPeriodStartDate',
                },
                erase_all_spending_limits: {
                  $ref: '#/components/examples/cardInvitationUpdatedEraseAllSpendingLimits',
                },
                erase_single_transaction_limit: {
                  $ref: '#/components/examples/cardInvitationUpdatedEraseSingleTransactionLimit',
                },
                allow_specific_merchants: {
                  $ref: '#/components/examples/cardInvitationUpdatedAllowSpecificMerchants',
                },
              },
            },
          },
        },
        '400': {
          description:
            'Bad request\n\nReturned, for example, when there\'s nothing to update or the provided details are unsupported for this operation.\n\nIf the invalid value is an array item, the error might indicate the array index of this faulty item, counting from `0`. \nFor example, if you provide the list of countries, such as `"countries": ["GB", "USA", ...]`, the first item (`GB`) has index `0`, the second item (`USA`) has index `1`, and so on.\nIn the example, `USA` is invalid, because it should be a 2-letter code.\nIn such a case, the error will indicate that `countries[1]` is invalid, thus pointing to the second item in the array, i.e. `USA`.',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              examples: {
                nothing_to_update: {
                  summary: 'Empty request body - nothing to update',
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
                spending_period_end_date_before_start_date: {
                  summary: 'Spending period end date is sooner than start date',
                  value: {
                    code: 3000,
                    message: 'end_date must be at or after 2025-12-28, but is 2024-12-20',
                  },
                },
                past_spending_period_end_date: {
                  summary: 'Spending period start date is in the past',
                  value: {
                    code: 2102,
                    message: 'Spending period start_date must be in the future',
                  },
                },
                multiple_periodic_limits: {
                  summary: 'Multiple periodic spending limits at a time',
                  value: { code: 3000, message: 'Only one periodic limit can be specified' },
                },
                label_too_long: {
                  summary: 'Card label too long',
                  value: {
                    code: 3000,
                    message: 'Card label cannot contain more than 30 characters',
                  },
                },
                invalid_id: { $ref: '#/components/examples/cardErrorBadId' },
                invalid_country_code: { $ref: '#/components/examples/cardErrorBadCountryCode' },
              },
            },
          },
        },
        '401': {
          description:
            'Unauthorised\n\nReturned, for example, when the credentials you used to make the request are invalid.\nFor more information, see the **Authorization** section.',
          content: {
            'application/json': {
              schema: resolver(ErrorUnauthorizedSchema),
              examples: { unauthorized: { $ref: '#/components/examples/errorUnauthorized' } },
            },
          },
        },
        '404': {
          description:
            "Card invitation doesn't exist\n\nThe card invitation for which you wish to update details does not exist.",
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              example: {
                code: 3088,
                message: "Card invitation '3c059a42-24e1-4fd6-bfbe-f3c09234315f not found",
              },
            },
          },
        },
        '422': {
          description:
            "Unprocessable Entity\n\nReturned, for example, when you try to update a card invitation that's not in state `created`.\nSuch an invitation is no longer active and therefore cannot be modified.",
          content: {
            'application/json': {
              schema: resolver(ErrorUnprocessableEntitySchema),
              examples: {
                unsupported_card_invitation_state: {
                  summary: "Card invitation is not in state 'created'",
                  value: { message: 'Unable to update card invitation with state=redeemed' },
                },
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        card_invitation_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        label: v.pipe(
          v.optional(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
            "Default label according to card's type",
          ),
          v.description(
            "The label of the card.\n\nCards without labels are not allowed.\nIf set to `null`, the default label will be set according to the card's type.\n\n:::tip[Default labels]\nFor virtual cards, the default label is `Virtual`.\nFor physical cards, depending on the type, it can be, for example, `Standard` or `Metal`. \n\nAs these values depend on available card types, they are subject to change over time.\n:::",
          ),
        ),
        spending_limits: v.optional(
          v.pipe(
            SpendingLimitsSchemaSchema,
            v.description(
              'All spending limits to be set for the card.\n\nYou can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time.\nIf you try to specify 2 periodic limits at a time, it will result in an error.\n\nUse `null` as the value for a specific limit to erase that limit.\nUse `null` as the value for the `spending_limits` object to erase all limits.',
            ),
          ),
        ),
        spending_period: v.optional(
          v.pipe(
            SpendingPeriodSchemaSchema,
            v.description(
              "The controls for the card's spending period.\n\nThey let you set or modify the dates when the card should become available or unavailable for spending, and define what happens after the end date.\n\nIf specified, you must provide at least one of these:\n- `start_date`\n- `end_date` together with `end_date_action`\n\nThe spending period dates must be in the future.\n\nThe dates are inclusive.\nThis means that:\n- If you set the `start_date` to `2026-03-31`, the card will become active on that day.\n- If you set the `end_date` to `2027-12-31`, the card will be active through that day, and will be locked/terminated starting on 1st Jan 2028.\n\n:::note\nYou can update the spending period settings in a few ways, depending on your use case:\n- To remove the start date, but keep the end date settings, provide the current `spending_period` settings without the `start_date`.\n- To remove the start date when no end date is set, provide the `spending_period.start_date` set to `null`.\n- To remove **all** spending period settings, provide `spending_period` set to `null`.\n\nIf you wish to erase a spending period end date, you can do this in a similar way, applying the steps to `spending_period.end_date` and `spending_period.end_date_action`.\n:::",
            ),
          ),
        ),
        categories: v.optional(
          v.pipe(
            v.array(BusinessMerchantCategorySchema),
            v.description(
              'The list of merchant categories to be available for card spending.\nUse `null` to erase the value and reset to empty (all categories will be allowed).',
            ),
          ),
        ),
        merchant_controls: v.optional(
          v.pipe(
            MerchantControlsSchemaSchema,
            v.description(
              'The merchant-level controls for card spending.\n\nThey let you block or allow the card to only transact with specific merchants.',
            ),
          ),
        ),
        mcc_controls: v.optional(
          v.pipe(
            v.nullable(MccControlsSchemaSchema),
            v.description(
              'The MCC controls for card spending.\nSet to `null` to remove MCC controls.\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
            ),
          ),
        ),
        countries: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)), v.metadata({ examples: ['GB'] })),
            ),
            v.description(
              'The list of countries where the card can be used, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
            ),
          ),
        ),
        accounts: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/card-invitations/:cardInvitationId/cancel',
    describeRoute({
      summary: 'Cancel a card invitation',
      operationId: 'cancelCardInvitation',
      description:
        "Cancel a specific card invitation, based on its ID.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nYou can cancel successfully created invitations that have not been claimed yet (`state=created`).\n\nOnce the card invitation is cancelled, it cannot be claimed or reactivated.\n\nA successful response does not get any content in return.\n\nFor more information, see the guides: [Manage card invitations](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Card invitations | Write | `card-invitations:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Card invitations'],
      responses: {
        '204': { description: 'Card invitation successfully cancelled' },
        '400': {
          description:
            'Bad request\n\nReturned, for example, when the format of the invitation ID you provided is invalid.',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              examples: { invalid_id: { $ref: '#/components/examples/cardErrorBadId' } },
            },
          },
        },
        '401': {
          description:
            'Unauthorised\n\nReturned, for example, when the credentials you used to make the request are invalid.\nFor more information, see the **Authorization** section.',
          content: {
            'application/json': {
              schema: resolver(ErrorUnauthorizedSchema),
              examples: { unauthorized: { $ref: '#/components/examples/errorUnauthorized' } },
            },
          },
        },
        '404': {
          description:
            "Card invitation doesn't exist\n\nThe card invitation you wish to cancel does not exist.",
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              example: {
                code: 3088,
                message: "Card invitation '10a2069f-fc11-4d5f-82b4-29c4ecc3a62e' not found",
              },
            },
          },
        },
        '422': {
          description:
            "Unprocessable entity\n\nReturned, for example, when you try to cancel a card invitation that's not in state `created`.\nSuch an invitation is no longer active and therefore cannot be cancelled.",
          content: {
            'application/json': {
              schema: resolver(ErrorUnprocessableEntitySchema),
              examples: {
                unsupported_card_invitation_state: {
                  summary: "Card invitation is not in state 'created'",
                  value: { message: 'Unable to cancel card invitation with state=redeemed' },
                },
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        card_invitation_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
