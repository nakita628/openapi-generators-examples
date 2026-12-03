import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              schema: resolver(toStandardSchemaV1(Type.Array(CardInvitationsResponseSchema))),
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
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorUnauthorizedSchema)),
              examples: { unauthorized: { $ref: '#/components/examples/errorUnauthorized' } },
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
          state: Type.Optional(Type.Array(CardInvitationStateSchema, { uniqueItems: true })),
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
              schema: resolver(toStandardSchemaV1(CardInvitationCreatedResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorUnauthorizedSchema)),
              examples: { unauthorized: { $ref: '#/components/examples/errorUnauthorized' } },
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
            'Unprocessable Entity\n\nFor example, you try to set more than one periodic limit at a time, create an invitation for a deleted team member, or an unexpected error occurred when the initial request with the same `request_id` was sent.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorUnprocessableEntitySchema)),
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
              'A unique ID of the request that you provide.\n\nThere is no strict requirement on the format of this ID, but we suggest using v4 UUIDs.\n\n:::warning\nThis ID is used to prevent duplicate card creation requests in case of a lost connection or client error, so make sure you use the same `request_id` for requests related to the same card invitation.\nThe deduplication is limited to 24 hours counting from the first request using a given ID.\n:::\nFor more information, see the guides: [Manage card invitations - Idempotency](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#idempotency).',
          }),
          expiry_period: Type.Optional(
            Type.String({
              pattern: '^P\\d+D$',
              description:
                "The period after which the card invitation expires if it hasn't been claimed or cancelled. \nMust be specified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) duration format.\nThe duration is counted from the card invitation creation.\n- **Minimum duration:** 1 day (`P1D`)\n- **Maximum duration:** 90 days (`P90D`)\n- **Default duration:** 90 days (`P90D`)",
              examples: ['P3D'],
              default: 'P90D',
            }),
          ),
          holder_id: Type.String({
            format: 'uuid',
            description:
              "The ID of the team member who will be assigned as the holder of the card after the invitation is claimed.\n\n:::tip\nTo retrieve a team member's ID, use the [`GET /team-members` operation](https://developer.revolut.com/docs/api/business#get-team-members).\n:::",
          }),
          virtual: Type.Literal(true, {
            description:
              'Specifies the type of the card. \nMust be set to `true`, as with the API, you can create only virtual cards.\n\n:::tip\nTo create physical cards, use the [Revolut Business app](https://business.revolut.com).\n:::',
          }),
          label: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 30,
              description:
                "The label for the card to be issued, displayed in the UI to help distinguish between cards.\nIf not specified, the default label will be set according to the card's type.\nFor card invitations created via API, it's always `Virtual`.",
              default: 'Virtual',
            }),
          ),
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
              schema: resolver(toStandardSchemaV1(CardInvitationResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: { invalid_id: { $ref: '#/components/examples/cardErrorBadId' } },
            },
          },
        },
        '401': {
          description:
            'Unauthorised\n\nReturned, for example, when the credentials you used to make the request are invalid.\nFor more information, see the **Authorization** section.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorUnauthorizedSchema)),
              examples: { unauthorized: { $ref: '#/components/examples/errorUnauthorized' } },
            },
          },
        },
        '404': {
          description: "Card invitation doesn't exist",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: { code: 1214, message: 'Card invitation not found' },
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
      toStandardSchemaV1(Type.Object({ card_invitation_id: Type.String({ format: 'uuid' }) })),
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
              schema: resolver(toStandardSchemaV1(CardInvitationUpdatedResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorUnauthorizedSchema)),
              examples: { unauthorized: { $ref: '#/components/examples/errorUnauthorized' } },
            },
          },
        },
        '404': {
          description:
            "Card invitation doesn't exist\n\nThe card invitation for which you wish to update details does not exist.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorUnprocessableEntitySchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ card_invitation_id: Type.String({ format: 'uuid' }) })),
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
            Type.String({
              minLength: 1,
              maxLength: 30,
              description:
                "The label of the card.\n\nCards without labels are not allowed.\nIf set to `null`, the default label will be set according to the card's type.\n\n:::tip[Default labels]\nFor virtual cards, the default label is `Virtual`.\nFor physical cards, depending on the type, it can be, for example, `Standard` or `Metal`. \n\nAs these values depend on available card types, they are subject to change over time.\n:::",
              default: "Default label according to card's type",
            }),
          ),
          spending_limits: Type.Optional(SpendingLimitsSchemaSchema),
          spending_period: Type.Optional(SpendingPeriodSchemaSchema),
          categories: Type.Optional(
            Type.Array(BusinessMerchantCategorySchema, {
              description:
                'The list of merchant categories to be available for card spending.\nUse `null` to erase the value and reset to empty (all categories will be allowed).',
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
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: { invalid_id: { $ref: '#/components/examples/cardErrorBadId' } },
            },
          },
        },
        '401': {
          description:
            'Unauthorised\n\nReturned, for example, when the credentials you used to make the request are invalid.\nFor more information, see the **Authorization** section.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorUnauthorizedSchema)),
              examples: { unauthorized: { $ref: '#/components/examples/errorUnauthorized' } },
            },
          },
        },
        '404': {
          description:
            "Card invitation doesn't exist\n\nThe card invitation you wish to cancel does not exist.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorUnprocessableEntitySchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ card_invitation_id: Type.String({ format: 'uuid' }) })),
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
