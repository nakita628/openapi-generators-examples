import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BusinessMerchantCategorySchema,
  CardInvitationStateSchema,
  MerchantControlsSchemaSchema,
  MccControlsSchemaSchema,
  SpendingLimitsSchemaSchema,
  SpendingPeriodSchemaSchema,
} from '../components'

export const cardInvitationsHandler = new Hono()
  .get(
    '/card-invitations',
    sValidator(
      'query',
      z.object({
        created_before: z.iso
          .datetime({ offset: true })
          .default('the date-time at which the request is made')
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CardInvitationStateSchema).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/card-invitations',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        request_id: z
          .string()
          .max(40)
          .meta({
            description:
              'A unique ID of the request that you provide.\n\nThere is no strict requirement on the format of this ID, but we suggest using v4 UUIDs.\n\n:::warning\nThis ID is used to prevent duplicate card creation requests in case of a lost connection or client error, so make sure you use the same `request_id` for requests related to the same card invitation.\nThe deduplication is limited to 24 hours counting from the first request using a given ID.\n:::\nFor more information, see the guides: [Manage card invitations - Idempotency](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#idempotency).',
          }),
        expiry_period: z
          .string()
          .regex(/^P\d+D$/)
          .default('P90D')
          .meta({
            description:
              "The period after which the card invitation expires if it hasn't been claimed or cancelled. \nMust be specified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) duration format.\nThe duration is counted from the card invitation creation.\n- **Minimum duration:** 1 day (`P1D`)\n- **Maximum duration:** 90 days (`P90D`)\n- **Default duration:** 90 days (`P90D`)",
            examples: ['P3D'],
          })
          .exactOptional(),
        holder_id: z
          .uuid()
          .meta({
            description:
              "The ID of the team member who will be assigned as the holder of the card after the invitation is claimed.\n\n:::tip\nTo retrieve a team member's ID, use the [`GET /team-members` operation](https://developer.revolut.com/docs/api/business#get-team-members).\n:::",
          }),
        virtual: z
          .literal(true)
          .meta({
            description:
              'Specifies the type of the card. \nMust be set to `true`, as with the API, you can create only virtual cards.\n\n:::tip\nTo create physical cards, use the [Revolut Business app](https://business.revolut.com).\n:::',
          }),
        label: z
          .string()
          .min(1)
          .max(30)
          .default('Virtual')
          .meta({
            description:
              "The label for the card to be issued, displayed in the UI to help distinguish between cards.\nIf not specified, the default label will be set according to the card's type.\nFor card invitations created via API, it's always `Virtual`.",
          })
          .exactOptional(),
        spending_limits: SpendingLimitsSchemaSchema.meta({
          description:
            'All spending limits set for the card.\n\nYou can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time.\nIf you try to specify 2 periodic limits at a time, it will result in an error.',
        }).exactOptional(),
        spending_period: SpendingPeriodSchemaSchema.meta({
          description:
            "The controls for the card's spending period.\n\nThey let you set the dates when the card becomes available or unavailable for spending, and define what happens after the end date.\n\nIf specified, you must provide at least one of these:\n- `start_date`\n- `end_date` together with `end_date_action`\n\nThe dates provided must be in the future.",
        }).exactOptional(),
        categories: z
          .array(BusinessMerchantCategorySchema)
          .meta({
            description:
              'The list of merchant categories to be available for card spending.\nIf not specified, all categories will be allowed.',
          })
          .exactOptional(),
        merchant_controls: MerchantControlsSchemaSchema.meta({
          description:
            'The merchant-level controls for card spending.\nThey let you block or allow the card to only transact with specific merchants.',
        }).exactOptional(),
        mcc_controls: MccControlsSchemaSchema.meta({
          description:
            'Restricts card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs).\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
        }).exactOptional(),
        countries: z
          .array(
            z
              .string()
              .regex(/^[A-Z]{2}$/)
              .meta({ examples: ['GB'] }),
          )
          .meta({
            description:
              'Restricts card use to specified countries, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
          })
          .exactOptional(),
        accounts: z
          .array(z.uuid())
          .meta({
            description:
              'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/card-invitations/:card_invitation_id',
    sValidator('param', z.object({ card_invitation_id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/card-invitations/:card_invitation_id',
    sValidator('param', z.object({ card_invitation_id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        label: z
          .string()
          .min(1)
          .max(30)
          .default("Default label according to card's type")
          .meta({
            description:
              "The label of the card.\n\nCards without labels are not allowed.\nIf set to `null`, the default label will be set according to the card's type.\n\n:::tip[Default labels]\nFor virtual cards, the default label is `Virtual`.\nFor physical cards, depending on the type, it can be, for example, `Standard` or `Metal`. \n\nAs these values depend on available card types, they are subject to change over time.\n:::",
          })
          .exactOptional(),
        spending_limits: SpendingLimitsSchemaSchema.meta({
          description:
            'All spending limits to be set for the card.\n\nYou can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time.\nIf you try to specify 2 periodic limits at a time, it will result in an error.\n\nUse `null` as the value for a specific limit to erase that limit.\nUse `null` as the value for the `spending_limits` object to erase all limits.',
        }).exactOptional(),
        spending_period: SpendingPeriodSchemaSchema.meta({
          description:
            "The controls for the card's spending period.\n\nThey let you set or modify the dates when the card should become available or unavailable for spending, and define what happens after the end date.\n\nIf specified, you must provide at least one of these:\n- `start_date`\n- `end_date` together with `end_date_action`\n\nThe spending period dates must be in the future.\n\nThe dates are inclusive.\nThis means that:\n- If you set the `start_date` to `2026-03-31`, the card will become active on that day.\n- If you set the `end_date` to `2027-12-31`, the card will be active through that day, and will be locked/terminated starting on 1st Jan 2028.\n\n:::note\nYou can update the spending period settings in a few ways, depending on your use case:\n- To remove the start date, but keep the end date settings, provide the current `spending_period` settings without the `start_date`.\n- To remove the start date when no end date is set, provide the `spending_period.start_date` set to `null`.\n- To remove **all** spending period settings, provide `spending_period` set to `null`.\n\nIf you wish to erase a spending period end date, you can do this in a similar way, applying the steps to `spending_period.end_date` and `spending_period.end_date_action`.\n:::",
        }).exactOptional(),
        categories: z
          .array(BusinessMerchantCategorySchema)
          .meta({
            description:
              'The list of merchant categories to be available for card spending.\nUse `null` to erase the value and reset to empty (all categories will be allowed).',
          })
          .exactOptional(),
        merchant_controls: MerchantControlsSchemaSchema.meta({
          description:
            'The merchant-level controls for card spending.\n\nThey let you block or allow the card to only transact with specific merchants.',
        }).exactOptional(),
        mcc_controls: MccControlsSchemaSchema.nullable()
          .meta({
            description:
              'The MCC controls for card spending.\nSet to `null` to remove MCC controls.\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
          })
          .exactOptional(),
        countries: z
          .array(
            z
              .string()
              .regex(/^[A-Z]{2}$/)
              .meta({ examples: ['GB'] }),
          )
          .meta({
            description:
              'The list of countries where the card can be used, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
          })
          .exactOptional(),
        accounts: z
          .array(z.uuid())
          .meta({
            description:
              'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/card-invitations/:cardInvitationId/cancel',
    sValidator('param', z.object({ card_invitation_id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
