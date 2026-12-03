import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const entitlementsHandler = new Hono()
  .get(
    '/entitlements',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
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
        offset: Type.Optional(Type.String({ maxLength: 1000, examples: [null] })),
        feature_id: Type.Optional(
          Type.Object(
            {
              is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
              in: Type.Optional(Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] })),
            },
            { examples: ['user-licenses'], deprecated: false },
          ),
        ),
        entity_type: Type.Optional(
          Type.Object(
            {
              is: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('plan'),
                    Type.Literal('addon'),
                    Type.Literal('charge'),
                    Type.Literal('plan_price'),
                    Type.Literal('addon_price'),
                  ],
                  {
                    description:
                      '* `plan` - Plan\n* `addon` - Addon\n* `charge` - Charge\n* `plan_price` - Plan Price\n* `addon_price` - Addon Price',
                    examples: [null],
                  },
                ),
              ),
              in: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('plan'),
                    Type.Literal('addon'),
                    Type.Literal('charge'),
                    Type.Literal('plan_price'),
                    Type.Literal('addon_price'),
                  ],
                  {
                    description:
                      '* `plan` - Plan\n* `addon` - Addon\n* `charge` - Charge\n* `plan_price` - Plan Price\n* `addon_price` - Addon Price',
                    examples: [null],
                  },
                ),
              ),
            },
            { examples: ['plan_price'], deprecated: false },
          ),
        ),
        entity_id: Type.Optional(
          Type.Object(
            {
              is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
              in: Type.Optional(Type.String({ pattern: '^\\[(.*)(,.*)*\\]$', examples: [null] })),
            },
            { examples: ['usd-professional-monthly'], deprecated: false },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entitlements',
    tbValidator(
      'header',
      Type.Object({
        'chargebee-request-origin-device': Type.Optional(
          Type.String({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          }),
        ),
        'chargebee-request-origin-user': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          }),
        ),
        'chargebee-request-origin-user-encoded': Type.Optional(
          Type.String({
            format: 'email',
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          }),
        ),
        'chargebee-request-origin-ip': Type.Optional(
          Type.String({
            pattern:
              '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          }),
        ),
        'chargebee-event-actions': Type.Optional(
          Type.Literal('all-disabled', {
            description: 'skip all actions to be done on the events',
          }),
        ),
        'chargebee-event-email': Type.Optional(
          Type.Literal('all-disabled', { description: 'skip only emails' }),
        ),
        'chargebee-event-webhook': Type.Optional(
          Type.Literal('all-disabled', { description: ' skip only webhooks' }),
        ),
        'chargebee-business-entity-id': Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          action: Type.Union([Type.Literal('upsert'), Type.Literal('remove')], {
            description:
              "The specific action to be performed for each `entitlement`\nspecified.\n\n* upsert -\n  If the `entitlement`\n  already exists for the `feature_id`\n  and `entity_id`\n  combination, the `value`\n  of the `entitlement`\n  is updated. If it doesn't exist, a new `entitlement`\n  is created.\n* remove -\n  Deletes the `entitlement`\n  for the `feature_id`\n  and `entity_id`\n  combination, if it exists.\n",
            examples: [null],
            deprecated: false,
          }),
          change_reason: Type.Optional(
            Type.String({
              maxLength: 100,
              description: 'Comments or reason for this entitlement change.\n',
              examples: [null],
              deprecated: false,
            }),
          ),
          entitlements: Type.Optional(
            Type.Object(
              {
                entity_id: Type.Array(
                  Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                  {
                    description:
                      'The unique identifier of the entity being granted entitlement to a specific `feature`.  \n**Note**\nIn the case of an `upsert` `action`, if the `entitlement` resource does not already exist, Chargebee does not validate this ID to confirm its correspondence to an existing entity. The `entitlement` is created regardless.\n',
                    examples: [null],
                  },
                ),
                feature_id: Type.Array(
                  Type.String({ maxLength: 50, examples: [null], deprecated: false }),
                  {
                    description:
                      'The unique identifier of the `feature` to which the entity gains entitlement.\n',
                    examples: [null],
                  },
                ),
                entity_type: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Type.Literal('plan'),
                        Type.Literal('addon'),
                        Type.Literal('charge'),
                        Type.Literal('plan_price'),
                        Type.Literal('addon_price'),
                      ],
                      {
                        description:
                          'The type of the entity that holds this entitlement.\n\n* plan - Indicates that the entity is an `item` with [type](/docs/api/items/item-object#type) set to `plan`.\n* addon_price - Indicates that the entity is an `item_price` associated with an `item` with [type](/docs/api/items/item-object#type) set to `addon`.\n* charge -\n  Indicates that the entity is an `item`\n  with [type](/docs/api/items/item-object#type)\n  set to `charge`\n  .\n* addon - Indicates that the entity is an `item` with [type](/docs/api/items/item-object#type) set to `addon`.\n* plan_price - Indicates that the entity is an `item_price` associated with an `item` of [type](/docs/api/items/item-object#type) `plan`.\n',
                        examples: [null],
                        deprecated: false,
                      },
                    ),
                    { examples: [null] },
                  ),
                ),
                value: Type.Optional(
                  Type.Array(Type.String({ maxLength: 50, examples: [null], deprecated: false }), {
                    description:
                      'The level of entitlement that the entity has towards the feature. The possible values depend on the value of `feature.type`\n:\n\n* When `feature.type` is `quantity` and:\n\n* If `feature.levels[is_unlimited]` is not `true` for any one of `feature.levels[]`, then the value can be any one of `feature.levels[value][]`.\n\n* If `feature.levels[is_unlimited]` is `true` for one of the `feature.levels[]`, then the value can be:\n\n  * any one of `feature.levels[value][]`\n  * or it can be `unlimited` (case-insensitive), indicating unlimited entitlement.\n* When `type` is `range` and:\n\n* If `feature.levels[is_unlimited]` is not `true` for any one of `feature.levels[]`, then the value can be any whole number between `levels[value][0]` and `levels[value][1]` (inclusive).\n\n* If `feature.levels[is_unlimited]` is `true` for one of the `feature.levels[]`, then the value can be:\n\n  * any whole number equal to or greater than `levels[value][0]`\n  * or it can be `unlimited` (case-insensitive), indicating unlimited entitlement.\n* When `type` is `custom`, then the value can be any one of `feature.levels[value][]`.\n\n* When `type` is `switch`, then the value is set as `available` or `true`.\n\n',
                    examples: [null],
                  }),
                ),
                apply_grandfathering: Type.Optional(
                  Type.Array(
                    Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          default: 'false',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    {
                      description:
                        '**Early Access**\n\n[Grandfathering support](/docs/api/entitlements) for entitlements is in early access. Write to [eap@chargebee.com](mailto:eap@chargebee.com) to get this enabled.\n\nDetermines whether to [grandfather in](/docs/api/entitlements) existing subscriptions affected by this entitlement.\n\n* `true`: Existing subscriptions that contain this entity as one of the [subscription items](/docs/api/subscriptions/subscription-object#subscription_items), are not mapped to this value of the entitlement; their currently mapped value for this entitlement are retained. New subscriptions created in the future that contain this entity, or existing subscriptions updated in the future to include this entity, are mapped to this value of the entitlement.\n* `false`: All subscriptions that contain this entity are mapped to this version of the entitlement.\n',
                      examples: [null],
                    },
                  ),
                ),
              },
              { description: 'Parameters for entitlements\n', examples: [null], deprecated: false },
            ),
          ),
        },
        { examples: [null] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
