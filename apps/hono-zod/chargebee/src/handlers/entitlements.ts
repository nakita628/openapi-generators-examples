import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const entitlementsHandler = new Hono()
  .get(
    '/entitlements',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        feature_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['user-licenses'], deprecated: false })
          .exactOptional(),
        entity_type: z
          .object({
            is: z
              .enum(['plan', 'addon', 'charge', 'plan_price', 'addon_price'])
              .meta({
                description:
                  '* `plan` - Plan\n* `addon` - Addon\n* `charge` - Charge\n* `plan_price` - Plan Price\n* `addon_price` - Addon Price',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum(['plan', 'addon', 'charge', 'plan_price', 'addon_price'])
              .meta({
                description:
                  '* `plan` - Plan\n* `addon` - Addon\n* `charge` - Charge\n* `plan_price` - Plan Price\n* `addon_price` - Addon Price',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['plan_price'], deprecated: false })
          .exactOptional(),
        entity_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['usd-professional-monthly'], deprecated: false })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'chargebee-request-origin-device': z
          .string()
          .meta({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          })
          .exactOptional(),
        'chargebee-request-origin-user': z
          .email()
          .meta({
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          })
          .exactOptional(),
        'chargebee-request-origin-user-encoded': z
          .email()
          .meta({
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          })
          .exactOptional(),
        'chargebee-request-origin-ip': z
          .string()
          .regex(
            /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
          )
          .meta({
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          })
          .exactOptional(),
        'chargebee-business-entity-id': z
          .string()
          .max(50)
          .meta({
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entitlements',
    sValidator(
      'header',
      z.object({
        'chargebee-request-origin-device': z
          .string()
          .meta({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          })
          .exactOptional(),
        'chargebee-request-origin-user': z
          .email()
          .meta({
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          })
          .exactOptional(),
        'chargebee-request-origin-user-encoded': z
          .email()
          .meta({
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          })
          .exactOptional(),
        'chargebee-request-origin-ip': z
          .string()
          .regex(
            /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
          )
          .meta({
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          })
          .exactOptional(),
        'chargebee-event-actions': z
          .literal('all-disabled')
          .meta({ description: 'skip all actions to be done on the events' })
          .exactOptional(),
        'chargebee-event-email': z
          .literal('all-disabled')
          .meta({ description: 'skip only emails' })
          .exactOptional(),
        'chargebee-event-webhook': z
          .literal('all-disabled')
          .meta({ description: ' skip only webhooks' })
          .exactOptional(),
        'chargebee-business-entity-id': z
          .string()
          .max(50)
          .meta({
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z
        .object({
          action: z
            .enum(['upsert', 'remove'])
            .meta({
              description:
                "The specific action to be performed for each `entitlement`\nspecified.\n\n* upsert -\n  If the `entitlement`\n  already exists for the `feature_id`\n  and `entity_id`\n  combination, the `value`\n  of the `entitlement`\n  is updated. If it doesn't exist, a new `entitlement`\n  is created.\n* remove -\n  Deletes the `entitlement`\n  for the `feature_id`\n  and `entity_id`\n  combination, if it exists.\n",
              examples: [null],
              deprecated: false,
            }),
          change_reason: z
            .string()
            .max(100)
            .meta({
              description: 'Comments or reason for this entitlement change.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          entitlements: z
            .object({
              entity_id: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .string()
                      .max(100)
                      .meta({ examples: [null], deprecated: false }),
                  ),
                )
                .meta({
                  description:
                    'The unique identifier of the entity being granted entitlement to a specific `feature`.  \n**Note**\nIn the case of an `upsert` `action`, if the `entitlement` resource does not already exist, Chargebee does not validate this ID to confirm its correspondence to an existing entity. The `entitlement` is created regardless.\n',
                  examples: [null],
                }),
              feature_id: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .string()
                      .max(50)
                      .meta({ examples: [null], deprecated: false }),
                  ),
                )
                .meta({
                  description:
                    'The unique identifier of the `feature` to which the entity gains entitlement.\n',
                  examples: [null],
                }),
              entity_type: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .enum(['plan', 'addon', 'charge', 'plan_price', 'addon_price'])
                      .meta({
                        description:
                          'The type of the entity that holds this entitlement.\n\n* plan - Indicates that the entity is an `item` with [type](/docs/api/items/item-object#type) set to `plan`.\n* addon_price - Indicates that the entity is an `item_price` associated with an `item` with [type](/docs/api/items/item-object#type) set to `addon`.\n* charge -\n  Indicates that the entity is an `item`\n  with [type](/docs/api/items/item-object#type)\n  set to `charge`\n  .\n* addon - Indicates that the entity is an `item` with [type](/docs/api/items/item-object#type) set to `addon`.\n* plan_price - Indicates that the entity is an `item_price` associated with an `item` of [type](/docs/api/items/item-object#type) `plan`.\n',
                        examples: [null],
                        deprecated: false,
                      }),
                  ),
                )
                .meta({ examples: [null] })
                .exactOptional(),
              value: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .string()
                      .max(50)
                      .meta({ examples: [null], deprecated: false }),
                  ),
                )
                .meta({
                  description:
                    'The level of entitlement that the entity has towards the feature. The possible values depend on the value of `feature.type`\n:\n\n* When `feature.type` is `quantity` and:\n\n* If `feature.levels[is_unlimited]` is not `true` for any one of `feature.levels[]`, then the value can be any one of `feature.levels[value][]`.\n\n* If `feature.levels[is_unlimited]` is `true` for one of the `feature.levels[]`, then the value can be:\n\n  * any one of `feature.levels[value][]`\n  * or it can be `unlimited` (case-insensitive), indicating unlimited entitlement.\n* When `type` is `range` and:\n\n* If `feature.levels[is_unlimited]` is not `true` for any one of `feature.levels[]`, then the value can be any whole number between `levels[value][0]` and `levels[value][1]` (inclusive).\n\n* If `feature.levels[is_unlimited]` is `true` for one of the `feature.levels[]`, then the value can be:\n\n  * any whole number equal to or greater than `levels[value][0]`\n  * or it can be `unlimited` (case-insensitive), indicating unlimited entitlement.\n* When `type` is `custom`, then the value can be any one of `feature.levels[value][]`.\n\n* When `type` is `switch`, then the value is set as `available` or `true`.\n\n',
                  examples: [null],
                })
                .exactOptional(),
              apply_grandfathering: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .stringbool()
                      .default(false)
                      .meta({ examples: [null], deprecated: false }),
                  ),
                )
                .meta({
                  description:
                    '**Early Access**\n\n[Grandfathering support](/docs/api/entitlements) for entitlements is in early access. Write to [eap@chargebee.com](mailto:eap@chargebee.com) to get this enabled.\n\nDetermines whether to [grandfather in](/docs/api/entitlements) existing subscriptions affected by this entitlement.\n\n* `true`: Existing subscriptions that contain this entity as one of the [subscription items](/docs/api/subscriptions/subscription-object#subscription_items), are not mapped to this value of the entitlement; their currently mapped value for this entitlement are retained. New subscriptions created in the future that contain this entity, or existing subscriptions updated in the future to include this entity, are mapped to this value of the entitlement.\n* `false`: All subscriptions that contain this entity are mapped to this version of the entitlement.\n',
                  examples: [null],
                })
                .exactOptional(),
            })
            .meta({
              description: 'Parameters for entitlements\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
