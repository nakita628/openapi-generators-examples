import { t, type UnwrapSchema } from 'elysia'
import { AttachedItemSchema, ItemSchema, ItemEntitlementSchema } from '../../components/schemas'

export const ItemsModel = {
  list_itemsQuery: t.Object({
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 100, example: null, default: 10 }),
    ),
    offset: t.Optional(t.String({ maxLength: 1000, example: null })),
    id: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(t.String({ minLength: 1, example: null })),
          is_not: t.Optional(t.String({ minLength: 1, example: null })),
          starts_with: t.Optional(t.String({ minLength: 1, example: null })),
          in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
        },
        { example: 'basic', deprecated: false },
      ),
    ),
    item_family_id: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(t.String({ minLength: 1, example: null })),
          is_not: t.Optional(t.String({ minLength: 1, example: null })),
          starts_with: t.Optional(t.String({ minLength: 1, example: null })),
          in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
        },
        { example: 'acme', deprecated: false },
      ),
    ),
    type: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(
            t.UnionEnum(['plan', 'addon', 'charge'], {
              example: null,
              description:
                '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
              default: undefined,
            }),
          ),
          is_not: t.Optional(
            t.UnionEnum(['plan', 'addon', 'charge'], {
              example: null,
              description:
                '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
              default: undefined,
            }),
          ),
          in: t.Optional(
            t.UnionEnum(['plan', 'addon', 'charge'], {
              example: null,
              description:
                '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
              default: undefined,
            }),
          ),
          not_in: t.Optional(
            t.UnionEnum(['plan', 'addon', 'charge'], {
              example: null,
              description:
                '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
              default: undefined,
            }),
          ),
        },
        { example: 'plan', deprecated: false },
      ),
    ),
    name: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(t.String({ minLength: 1, example: null })),
          is_not: t.Optional(t.String({ minLength: 1, example: null })),
          starts_with: t.Optional(t.String({ minLength: 1, example: null })),
        },
        { example: 'basic', deprecated: false },
      ),
    ),
    item_applicability: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(
            t.UnionEnum(['all', 'restricted'], {
              example: null,
              description:
                '* `all` - all addon-items and charge-items are applicable to this plan-item.\n* `restricted` - only the addon-items or charge-items provided in `applicable_items` can be applied to this plan-item.\n',
              default: undefined,
            }),
          ),
          is_not: t.Optional(
            t.UnionEnum(['all', 'restricted'], {
              example: null,
              description:
                '* `all` - all addon-items and charge-items are applicable to this plan-item.\n* `restricted` - only the addon-items or charge-items provided in `applicable_items` can be applied to this plan-item.\n',
              default: undefined,
            }),
          ),
          in: t.Optional(
            t.UnionEnum(['all', 'restricted'], {
              example: null,
              description:
                '* `all` - all addon-items and charge-items are applicable to this plan-item.\n* `restricted` - only the addon-items or charge-items provided in `applicable_items` can be applied to this plan-item.\n',
              default: undefined,
            }),
          ),
          not_in: t.Optional(
            t.UnionEnum(['all', 'restricted'], {
              example: null,
              description:
                '* `all` - all addon-items and charge-items are applicable to this plan-item.\n* `restricted` - only the addon-items or charge-items provided in `applicable_items` can be applied to this plan-item.\n',
              default: undefined,
            }),
          ),
        },
        { example: 'all', deprecated: false },
      ),
    ),
    status: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(
            t.UnionEnum(['active', 'archived', 'deleted'], {
              example: null,
              description:
                '* `active` - The item can be used to create new item prices.\n* `archived` - The item is no longer active and no new item prices can be created\n* `deleted` - Indicates that the item has been [deleted](./items?prod_cat_ver=2#delete_an_item). The `id` and `name` can be reused. Deleted items can be retrieved using [List items](./items?prod_cat_ver=2#list_items).\n',
              default: undefined,
            }),
          ),
          is_not: t.Optional(
            t.UnionEnum(['active', 'archived', 'deleted'], {
              example: null,
              description:
                '* `active` - The item can be used to create new item prices.\n* `archived` - The item is no longer active and no new item prices can be created\n* `deleted` - Indicates that the item has been [deleted](./items?prod_cat_ver=2#delete_an_item). The `id` and `name` can be reused. Deleted items can be retrieved using [List items](./items?prod_cat_ver=2#list_items).\n',
              default: undefined,
            }),
          ),
          in: t.Optional(
            t.UnionEnum(['active', 'archived', 'deleted'], {
              example: null,
              description:
                '* `active` - The item can be used to create new item prices.\n* `archived` - The item is no longer active and no new item prices can be created\n* `deleted` - Indicates that the item has been [deleted](./items?prod_cat_ver=2#delete_an_item). The `id` and `name` can be reused. Deleted items can be retrieved using [List items](./items?prod_cat_ver=2#list_items).\n',
              default: undefined,
            }),
          ),
          not_in: t.Optional(
            t.UnionEnum(['active', 'archived', 'deleted'], {
              example: null,
              description:
                '* `active` - The item can be used to create new item prices.\n* `archived` - The item is no longer active and no new item prices can be created\n* `deleted` - Indicates that the item has been [deleted](./items?prod_cat_ver=2#delete_an_item). The `id` and `name` can be reused. Deleted items can be retrieved using [List items](./items?prod_cat_ver=2#list_items).\n',
              default: undefined,
            }),
          ),
        },
        { example: 'active', deprecated: false },
      ),
    ),
    is_giftable: t.Optional(
      t.ObjectString(
        { is: t.Optional(t.UnionEnum(['true', 'false'], { example: null, default: undefined })) },
        { example: 'true', deprecated: false },
      ),
    ),
    updated_at: t.Optional(
      t.ObjectString(
        {
          after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          between: t.Optional(t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null })),
        },
        { example: '1243545465', deprecated: false },
      ),
    ),
    enabled_for_checkout: t.Optional(
      t.ObjectString(
        { is: t.Optional(t.UnionEnum(['true', 'false'], { example: null, default: undefined })) },
        { example: null, deprecated: false },
      ),
    ),
    enabled_in_portal: t.Optional(
      t.ObjectString(
        { is: t.Optional(t.UnionEnum(['true', 'false'], { example: null, default: undefined })) },
        { example: null, deprecated: false },
      ),
    ),
    metered: t.Optional(
      t.ObjectString(
        { is: t.Optional(t.UnionEnum(['true', 'false'], { example: null, default: undefined })) },
        { example: 'true', deprecated: false },
      ),
    ),
    usage_calculation: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(
            t.UnionEnum(['sum_of_usages', 'last_usage', 'max_usage'], {
              example: null,
              description:
                '* `sum_of_usages` - the net quantity is the sum of the `quantity` of all usages for the current term.\n* `last_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the most recent `usage_date` is taken as the net quantity consumed.\n* `max_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the maximum value is taken as the net quantity consumed.\n',
              default: undefined,
            }),
          ),
          is_not: t.Optional(
            t.UnionEnum(['sum_of_usages', 'last_usage', 'max_usage'], {
              example: null,
              description:
                '* `sum_of_usages` - the net quantity is the sum of the `quantity` of all usages for the current term.\n* `last_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the most recent `usage_date` is taken as the net quantity consumed.\n* `max_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the maximum value is taken as the net quantity consumed.\n',
              default: undefined,
            }),
          ),
          in: t.Optional(
            t.UnionEnum(['sum_of_usages', 'last_usage', 'max_usage'], {
              example: null,
              description:
                '* `sum_of_usages` - the net quantity is the sum of the `quantity` of all usages for the current term.\n* `last_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the most recent `usage_date` is taken as the net quantity consumed.\n* `max_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the maximum value is taken as the net quantity consumed.\n',
              default: undefined,
            }),
          ),
          not_in: t.Optional(
            t.UnionEnum(['sum_of_usages', 'last_usage', 'max_usage'], {
              example: null,
              description:
                '* `sum_of_usages` - the net quantity is the sum of the `quantity` of all usages for the current term.\n* `last_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the most recent `usage_date` is taken as the net quantity consumed.\n* `max_usage` - from among the usage records for the [item price](/docs/api/subscriptions?prod_cat_ver=2#subscription_subscription_items_item_price_id) with `usage_date` within the relevant billing period, the `quantity` of the usage record with the maximum value is taken as the net quantity consumed.\n',
              default: undefined,
            }),
          ),
        },
        { example: 'SUM_OF_USAGES', deprecated: false },
      ),
    ),
    channel: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(
            t.UnionEnum(['web', 'app_store', 'play_store'], {
              example: null,
              description:
                '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
              default: undefined,
            }),
          ),
          is_not: t.Optional(
            t.UnionEnum(['web', 'app_store', 'play_store'], {
              example: null,
              description:
                '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
              default: undefined,
            }),
          ),
          in: t.Optional(
            t.UnionEnum(['web', 'app_store', 'play_store'], {
              example: null,
              description:
                '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
              default: undefined,
            }),
          ),
          not_in: t.Optional(
            t.UnionEnum(['web', 'app_store', 'play_store'], {
              example: null,
              description:
                '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
              default: undefined,
            }),
          ),
        },
        { example: 'APP STORE', deprecated: false },
      ),
    ),
    business_entity_id: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(t.String({ minLength: 1, example: null })),
          is_present: t.Optional(
            t.UnionEnum(['true', 'false'], { example: null, default: undefined }),
          ),
        },
        { example: 'business_entity_id', deprecated: false },
      ),
    ),
    include_site_level_resources: t.Optional(
      t.ObjectString(
        { is: t.Optional(t.UnionEnum(['true', 'false'], { example: null, default: undefined })) },
        { example: null, deprecated: false },
      ),
    ),
    sort_by: t.Optional(
      t.ObjectString(
        {
          asc: t.Optional(
            t.UnionEnum(['name', 'id', 'updated_at'], { example: null, default: undefined }),
          ),
          desc: t.Optional(
            t.UnionEnum(['name', 'id', 'updated_at'], { example: null, default: undefined }),
          ),
        },
        { example: null },
      ),
    ),
    bundle_configuration: t.Optional(
      t.ObjectString(
        {
          type: t.Optional(
            t.Object(
              {
                is: t.Optional(
                  t.Literal('fixed', {
                    example: null,
                    description:
                      '* `fixed` - Fixed `bundle_configurations.type` appears when you create a bundle plan that cannot be updated during checkout or subscription creation.\n',
                  }),
                ),
                is_not: t.Optional(
                  t.Literal('fixed', {
                    example: null,
                    description:
                      '* `fixed` - Fixed `bundle_configurations.type` appears when you create a bundle plan that cannot be updated during checkout or subscription creation.\n',
                  }),
                ),
                in: t.Optional(
                  t.Literal('fixed', {
                    example: null,
                    description:
                      '* `fixed` - Fixed `bundle_configurations.type` appears when you create a bundle plan that cannot be updated during checkout or subscription creation.\n',
                  }),
                ),
                not_in: t.Optional(
                  t.Literal('fixed', {
                    example: null,
                    description:
                      '* `fixed` - Fixed `bundle_configurations.type` appears when you create a bundle plan that cannot be updated during checkout or subscription creation.\n',
                  }),
                ),
              },
              { example: 'fixed', description: 'Type of the bundle\n', deprecated: false },
            ),
          ),
        },
        { example: null, deprecated: false },
      ),
    ),
  }),
  list_itemsHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  list_itemsResponse200: t.Object(
    {
      list: t.Array(t.Object({ item: ItemSchema }, { example: null }), { example: null }),
      next_offset: t.Optional(
        t.String({
          maxLength: 1000,
          example: null,
          description:
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
        }),
      ),
    },
    { example: null },
  ),
  create_an_itemHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  create_an_itemBody: t.Object(
    {
      id: t.String({
        maxLength: 100,
        example: null,
        description: 'The identifier for the item. Must be unique and is immutable once set.\n',
        deprecated: false,
      }),
      name: t.String({
        maxLength: 100,
        example: null,
        description:
          'A unique display name for the item. Must be unique. This is visible only in Chargebee and not to customers.\n',
        deprecated: false,
      }),
      type: t.UnionEnum(['plan', 'addon', 'charge'], {
        example: null,
        description:
          'The type of the item.\n\n* plan - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* charge -\n  A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](/docs/api/v2/pcv-1/invoices/create-invoice-for-a-one-time-charge)\n  without being applied to a subscription.\n* addon - A recurring component that can be added to a subscription in addition to its plan.\n',
        deprecated: false,
        default: undefined,
      }),
      description: t.Optional(
        t.String({
          maxLength: 2000,
          example: null,
          description:
            'Description of the item. This is visible only in Chargebee and not to customers.\n',
          deprecated: false,
        }),
      ),
      item_family_id: t.String({
        maxLength: 100,
        example: null,
        description:
          'The `id`\nof the [Item family](/docs/api/item_families)\nthat the item belongs to. Is mandatory when [Product Families](https://www.chargebee.com/docs/2.0/product-families.html)\nhave been enabled.\n',
        deprecated: false,
      }),
      is_giftable: t.Optional(
        t.BooleanString({
          example: null,
          description: 'Specifies if gift subscriptions can be created for this item.\n',
          default: false,
          deprecated: false,
        }),
      ),
      is_shippable: t.Optional(
        t.BooleanString({
          example: null,
          description:
            'Indicates that the item is a physical product. If Orders are enabled in Chargebee, subscriptions created for this item will have orders associated with them.\n',
          default: false,
          deprecated: false,
        }),
      ),
      external_name: t.Optional(
        t.String({
          maxLength: 100,
          example: null,
          description: 'A unique display name for the item.\n',
          deprecated: false,
        }),
      ),
      enabled_in_portal: t.Optional(
        t.BooleanString({
          example: null,
          description:
            'Allow customers to change their subscription to this plan via the [Self-Serve Portal](https://www.chargebee.com/docs/2.0/inapp-self-serve-portal.html).\nApplies only for plan-items. This requires the Portal configuration to [allow changing subscriptions](https://www.chargebee.com/docs/2.0/inapp-self-serve-portal.html#allow-change-subscription).\nOnly the in-app version of the Portal is supported for Product Catalog v2.\n',
          default: true,
          deprecated: false,
        }),
      ),
      redirect_url: t.Optional(
        t.String({
          maxLength: 500,
          example: null,
          description:
            'If `enabled_for_checkout`\n, then the URL to be redirected to once the checkout is complete. This attribute is only available for plan-items.\n',
          deprecated: false,
        }),
      ),
      enabled_for_checkout: t.Optional(
        t.BooleanString({
          example: null,
          description:
            'Allow the plan to subscribed to via Checkout. Applies only for plan-items.\n**Note:**\nOnly the in-app layout of Checkout is supported.\n',
          default: true,
          deprecated: false,
        }),
      ),
      item_applicability: t.Optional(
        t.UnionEnum(['all', 'restricted'], {
          example: null,
          description:
            'Indicates which addon-items and charge-items can be applied to the item. Only possible for plan-items. Other details of attaching items such as whether to attach as a mandatory item or to attach on a certain event, can be specified using the [Create](/docs/api/attached_items/create-an-attached-item)\nor [Update an attached item](/docs/api/attached_items/update-an-attached-item)\nAPI.\n\n* all - all addon-items and charge-items are applicable to this plan-item.\n* restricted -\n  only the addon-items or charge-items provided in `applicable_items`\n  can be applied to this plan-item.\n',
          default: 'all',
          deprecated: false,
        }),
      ),
      applicable_items: t.Optional(
        t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
          example: null,
          description:
            'The list of ids of addon-items and charge-items that can be applied to the plan-item. This parameter can be provided only for plan-items and that too when item_applicability is restricted. Other details of attaching items can be specified using the [Create](/docs/api/attached_items/create-an-attached-item)\nor [Update an attached item](/docs/api/attached_items/update-an-attached-item)\nAPI.\n',
          deprecated: false,
        }),
      ),
      unit: t.Optional(
        t.String({
          maxLength: 30,
          example: null,
          description:
            'The unit of measure for a quantity-based item. This is displayed on the Chargebee UI and on customer facing documents/pages. The latter includes [hosted pages](/docs/api/hosted_pages)\n, [invoices](/docs/api/invoices)\nand [quotes](/docs/api/quotes).\nExamples follow:\n\n* "user" for a cloud-collaboration platform.\n* "GB" for a data service.\n* "issue" for a magazine.\n',
          deprecated: false,
        }),
      ),
      gift_claim_redirect_url: t.Optional(
        t.String({
          maxLength: 500,
          example: null,
          description: 'The URL to redirect to once the gift has been claimed by the receiver.\n',
          deprecated: false,
        }),
      ),
      included_in_mrr: t.Optional(
        t.BooleanString({
          example: null,
          description:
            'The item is included in MRR calculations for your site. This attribute is only applicable for items of `type = charge`\nand when the feature is enabled in Chargebee. Note: If the site-level setting is to exclude charge-items from MRR calculations, this value is always returned `false`\n.\n',
          deprecated: false,
        }),
      ),
      metered: t.Optional(
        t.BooleanString({
          example: null,
          description:
            'Specifies whether the item undergoes usage-based or metered billing. [Usage Based Billing](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/understanding-usages) or [Metered Billing](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing) must be enabled on your site to set `metered` to `true`.\n\n**Usage Based Billing**\n\nWhen Usage Based Billing is enabled, `metered` is applicable only for items of `type` `addon`. When `true`, the quantity is calculated from [usage events](/docs/api/usage_events/create-a-usage-event). When `false`, you must provide the quantity when adding an [item price](/docs/api/item_prices) that belongs to this item to a subscription (for example, when [creating](/docs/api/subscriptions/create-subscription-for-items#subscription_items_quantity) or [updating](/docs/api/subscriptions/update-subscription-for-items#subscription_items_quantity) the subscription).\n\n**Metered Billing**\n\nWhen Metered Billing is enabled, `metered` is applicable only for items of `type` `plan` or `addon`. When `true`, the quantity is calculated from [usage records](/docs/api/usages). When `false`, you must provide the quantity when adding an [item price](/docs/api/item_prices) that belongs to this item to a subscription (for example, when [creating](/docs/api/subscriptions/create-subscription-for-items#subscription_items_quantity) or [updating](/docs/api/subscriptions/update-subscription-for-items#subscription_items_quantity) the subscription).\n',
          default: false,
          deprecated: false,
        }),
      ),
      usage_calculation: t.Optional(
        t.UnionEnum(['sum_of_usages', 'last_usage', 'max_usage'], {
          example: null,
          description:
            'How the quantity is calculated from usage data for the item prices belonging to this item. Only applicable when the item is `metered`.\nThis value overrides the one [set at the site level](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing#configuring-metered-billing).\n.\n\n* sum_of_usages -\n  the net quantity is the sum of the `quantity`\n  of all usages for the current term.\n* last_usage -\n  from among the usage records for the [item price](/docs/api/subscriptions/subscription-object#subscription_items_item_price_id)\n  with `usage_date`\n  within the relevant billing period, the `quantity`\n  of the usage record with the most recent `usage_date`\n  is taken as the net quantity consumed.\n* max_usage -\n  from among the usage records for the [item price](/docs/api/subscriptions/subscription-object#subscription_items_item_price_id)\n  with `usage_date`\n  within the relevant billing period, the `quantity`\n  of the usage record with the maximum value is taken as the net quantity consumed.\n',
          deprecated: false,
          default: undefined,
        }),
      ),
      is_percentage_pricing: t.Optional(
        t.BooleanString({
          example: null,
          description: 'Indicates whether the pricing is percentage-based.\n',
          default: false,
          deprecated: false,
        }),
      ),
      metadata: t.Optional(
        t.Object(
          {},
          {
            example: null,
            description:
              "A collection of key-value pairs that provides extra information about the item.  \n**Note:**\nThere's a character limit of 65,535.\n\n[Learn more](/docs/api/advanced-features#metadata).\n",
            deprecated: false,
          },
        ),
      ),
      business_entity_id: t.Optional(
        t.String({
          maxLength: 50,
          example: null,
          description:
            'The unique ID of the [business entity](/docs/api/business_entities)\nfor this `item`.\nThis is applicable only when multiple business entities have been created for the site. When provided, the operation will read or write data associated with the specified business entity. If not provided, the resource will be created at the site level, and the `business_entity_id`\nwill not be included in the API response.  \n**Note**\nAn alternative way of passing this parameter is by means of a [custom HTTP header](/docs/api/advanced-features#mbe-header-main).\n',
          deprecated: false,
        }),
      ),
      bundle_configuration: t.Optional(
        t.Object(
          {
            type: t.Optional(
              t.Literal('fixed', {
                example: null,
                description:
                  'Type of the bundle\n\n* fixed -\n  Fixed `bundle_configuration.type`\n  appears when you create a [bundle plan](https://www.chargebee.com/docs/2.0/product-bundling-overview.html)\n  that cannot be updated during checkout or subscription creation.\n',
                deprecated: false,
              }),
            ),
          },
          {
            example: null,
            description: 'Parameters of `bundle_configuration`\n',
            deprecated: false,
          },
        ),
      ),
      bundle_items_to_add: t.Optional(
        t.Object(
          {
            item_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
                example: null,
                description:
                  '[`item_id`](/docs/api/items/item-object#id)\nthat needs to be added to the bundle.\n**Note:**\nThis parameter is only applicable when the [`item_type`](/docs/api/items/item-object#type)\nis `plan`\n.\n',
              }),
            ),
            item_type: t.Optional(
              t.ArrayQuery(
                t.UnionEnum(['plan', 'addon', 'charge'], {
                  example: null,
                  description:
                    '[`item_type`](/docs/api/items/item-object#type)\nthat can be added to the bundle.\n\n* charge - A non-recurring component that can be added to a bundle plan.\n* addon - A recurring component that can be added to a bundle plan.\n* plan -\n  An essential component of the bundle plan.\n  **Note:**\n  At least one [`plan`](/docs/api/items/item-object#type)\n  item must be associated with the bundle.\n',
                  deprecated: false,
                  default: undefined,
                }),
                { example: null },
              ),
            ),
            quantity: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int32',
                  minimum: 1,
                  maximum: 2147483647,
                  example: null,
                  default: 1,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Quantity of the item(plan, addon, and charge) associated with the bundle.\n',
                },
              ),
            ),
            price_allocation: t.Optional(
              t.ArrayQuery(
                t.Numeric({
                  format: 'decimal',
                  minimum: 0,
                  maximum: 100,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Price allocation of the item(plan, addon, and charge) associated with the bundle.\n',
                },
              ),
            ),
          },
          {
            example: null,
            description: 'Parameters for `bundle_items_to_add`\n',
            deprecated: false,
          },
        ),
      ),
    },
    { example: null },
  ),
  create_an_itemResponse200: t.Object({ item: ItemSchema }, { example: null }),
  delete_an_itemParams: t.Object({ 'item-id': t.String() }),
  delete_an_itemHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  delete_an_itemResponse200: t.Object({ item: ItemSchema }, { example: null }),
  retrieve_an_itemParams: t.Object({ 'item-id': t.String() }),
  retrieve_an_itemHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  retrieve_an_itemResponse200: t.Object({ item: ItemSchema }, { example: null }),
  update_an_itemParams: t.Object({ 'item-id': t.String() }),
  update_an_itemHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  update_an_itemBody: t.Object(
    {
      name: t.Optional(
        t.String({
          maxLength: 100,
          example: null,
          description:
            'The display name for the item. Must be unique. This is visible only in Chargebee and not to customers.\n',
          deprecated: false,
        }),
      ),
      description: t.Optional(
        t.String({
          maxLength: 2000,
          example: null,
          description:
            "Description of the item. This is visible only in Chargebee and not to customers.  \n**Note**:\n\n* The description field supports up to 2000 characters, including HTML tags. The inner text (excluding HTML tags) must not exceed 500 characters. For example: `- testing - desc `. Total with tags: 38 characters, inner text: 'testing desc' (12 characters).\n* If your input includes characters requiring sanitization, such as incomplete HTML tags, the sanitization process may alter the input and increase its length. If the sanitized content exceeds the allowed limit, the request will be rejected.\n",
          deprecated: false,
        }),
      ),
      is_shippable: t.Optional(
        t.BooleanString({
          example: null,
          description:
            'Indicates that the item is a physical product. If Orders are enabled in Chargebee, subscriptions created for this item will have orders associated with them.\n',
          default: false,
          deprecated: false,
        }),
      ),
      external_name: t.Optional(
        t.String({
          maxLength: 100,
          example: null,
          description: 'A unique display name for the item.\n',
          deprecated: false,
        }),
      ),
      item_family_id: t.Optional(
        t.String({
          maxLength: 100,
          example: null,
          description:
            'The `id`\nof the [Item family](/docs/api/item_families)\nthat the item belongs to. Is mandatory when [Product Families](https://www.chargebee.com/docs/2.0/product-families.html)\nhave been enabled.\n',
          deprecated: false,
        }),
      ),
      enabled_in_portal: t.Optional(
        t.BooleanString({
          example: null,
          description:
            'Allow customers to change their subscription to this plan via the [Self-Serve Portal](https://www.chargebee.com/docs/2.0/inapp-self-serve-portal.html).\nApplies only for plan-items. This requires the Portal configuration to [allow changing subscriptions](https://www.chargebee.com/docs/2.0/inapp-self-serve-portal.html#allow-change-subscription)\n.\n',
          default: true,
          deprecated: false,
        }),
      ),
      redirect_url: t.Optional(
        t.String({
          maxLength: 500,
          example: null,
          description:
            'If `enabled_for_checkout`\n, then the URL to be redirected to once the checkout is complete. This parameter is only meant for plan-items.\n',
          deprecated: false,
        }),
      ),
      enabled_for_checkout: t.Optional(
        t.BooleanString({
          example: null,
          description:
            'Allow the plan to subscribed to via Checkout. Applies only for plan-items.\n**Note:**\nOnly the in-app layout of Checkout is supported.\n',
          default: true,
          deprecated: false,
        }),
      ),
      item_applicability: t.Optional(
        t.UnionEnum(['all', 'restricted'], {
          example: null,
          description:
            'Indicates which addon-items and charge-items can be applied to the item. Only possible for plan-items. Other details of attaching items such as whether to attach as a mandatory item or to attach on a certain event, can be specified using the [Create](/docs/api/attached_items/create-an-attached-item)\nor [Update an attached item](/docs/api/attached_items/update-an-attached-item)\nAPI.\n\n* all - all addon-items and charge-items are applicable to this plan-item.\n* restricted -\n  only the addon-items or charge-items provided in `applicable_items`\n  can be applied to this plan-item.\n',
          default: 'all',
          deprecated: false,
        }),
      ),
      applicable_items: t.Optional(
        t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
          example: null,
          description:
            'The list of ids of addon-items and charge-items that can be applied to the plan-item. This parameter can be provided only for plan-items and that too when item_applicability is restricted. Other details of attaching items can be specified using the [Create](/docs/api/attached_items/create-an-attached-item)\nor [Update an attached item](/docs/api/attached_items/update-an-attached-item)\nAPI.\n',
          deprecated: false,
        }),
      ),
      unit: t.Optional(
        t.String({
          maxLength: 30,
          example: null,
          description:
            'The unit of measure for a quantity-based item. This is displayed on the Chargebee UI and on customer facing documents/pages. The latter includes [hosted pages](/docs/api/hosted_pages)\n, [invoices](/docs/api/invoices)\nand [quotes](/docs/api/quotes).\nExamples follow:\n\n* "user" for a cloud-collaboration platform.\n* "GB" for a data service.\n* "issue" for a magazine.\n',
          deprecated: false,
        }),
      ),
      gift_claim_redirect_url: t.Optional(
        t.String({
          maxLength: 500,
          example: null,
          description: 'The URL to redirect to once the gift has been claimed by the receiver.\n',
          deprecated: false,
        }),
      ),
      metadata: t.Optional(
        t.Object(
          {},
          {
            example: null,
            description:
              'A collection of key-value pairs that provides extra information about the item. [Learn more](/docs/api/advanced-features#metadata)\n.\n',
            deprecated: false,
          },
        ),
      ),
      included_in_mrr: t.Optional(
        t.BooleanString({
          example: null,
          description:
            'The item is included in MRR calculations for your site. This attribute is only applicable for items of `type = charge`\nand when the feature is enabled in Chargebee. Note: If the site-level setting is to exclude charge-items from MRR calculations, this value is always returned `false`\n.\n',
          deprecated: false,
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['active', 'archived'], {
          example: null,
          description:
            'The status of the item.\n\n* active - The item can be used to create new item prices.\n* archived - The item is no longer active and no new item prices can be created\n',
          deprecated: false,
          default: undefined,
        }),
      ),
      is_percentage_pricing: t.Optional(
        t.BooleanString({
          example: null,
          description: 'Indicates whether the pricing is percentage-based.\n',
          default: false,
          deprecated: false,
        }),
      ),
      bundle_configuration: t.Optional(
        t.Object(
          {
            type: t.Optional(
              t.Literal('fixed', {
                example: null,
                description:
                  'Type of the bundle\n\n* fixed -\n  Fixed `bundle_configuration.type`\n  should be provided when you create a bundle plan that cannot be updated during checkout or subscription creation.\n',
                deprecated: false,
              }),
            ),
          },
          {
            example: null,
            description: 'Parameters of `bundle_configuration`\n',
            deprecated: false,
          },
        ),
      ),
      bundle_items_to_add: t.Optional(
        t.Object(
          {
            item_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
                example: null,
                description:
                  '[`item_id`](/docs/api/items/item-object#id)\nthat needs to be added to the bundle.\n**Note:**\nThis parameter is only applicable when the [`item_type`](/docs/api/items/item-object#type)\nis `plan`\n.\n',
              }),
            ),
            item_type: t.Optional(
              t.ArrayQuery(
                t.UnionEnum(['plan', 'addon', 'charge'], {
                  example: null,
                  description:
                    '[`item_type`](/docs/api/items/item-object#type)\nthat can be added to the bundle.\n\n* charge - A non-recurring component that can be added to a bundle plan.\n* addon - A recurring component that can be added to a bundle plan.\n* plan -\n  An essential component of the bundle plan.\n  **Note:**\n  At least one plan item must be associated with the bundle.\n',
                  deprecated: false,
                  default: undefined,
                }),
                { example: null },
              ),
            ),
            quantity: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int32',
                  minimum: 1,
                  maximum: 2147483647,
                  example: null,
                  default: 1,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Quantity of the item(plan, addon, and charge) associated with the bundle.\n',
                },
              ),
            ),
            price_allocation: t.Optional(
              t.ArrayQuery(
                t.Numeric({
                  format: 'decimal',
                  minimum: 0,
                  maximum: 100,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Price allocation of the item(plan, addon, and charge) associated with the bundle.\n',
                },
              ),
            ),
          },
          {
            example: null,
            description: 'Parameters for `bundle_items_to_add`\n',
            deprecated: false,
          },
        ),
      ),
      bundle_items_to_update: t.Optional(
        t.Object(
          {
            item_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
                example: null,
                description:
                  '[`item_id`](/docs/api/items/item-object#id)\nthat needs to be updated from the bundle plan. This attribute is only applicable when the [`item_type`](/docs/api/items/item-object#type)\nis `plan`\n.\n',
              }),
            ),
            item_type: t.Optional(
              t.ArrayQuery(
                t.UnionEnum(['plan', 'addon', 'charge'], {
                  example: null,
                  description:
                    '[`item_type`](/docs/api/items/item-object#type)\nthat you want to update from the bundle.\n\n* charge - A non-recurring component that can be added to a bundle plan.\n* addon - A recurring component that can be added to a bundle plan.\n* plan -\n  An essential component of the bundle plan.\n  **Note:**\n  At least one plan item must be associated with the bundle.\n',
                  deprecated: false,
                  default: undefined,
                }),
                { example: null },
              ),
            ),
            quantity: t.Optional(
              t.ArrayQuery(
                t.Integer({
                  format: 'int32',
                  minimum: 1,
                  maximum: 2147483647,
                  example: null,
                  default: 1,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Quantity of the item(plan, addon, and charge) associated with the bundle.\n',
                },
              ),
            ),
            price_allocation: t.Optional(
              t.ArrayQuery(
                t.Numeric({
                  format: 'decimal',
                  minimum: 0,
                  maximum: 100,
                  example: null,
                  deprecated: false,
                }),
                {
                  example: null,
                  description:
                    'Price allocation of the item(plan, addon, and charge) associated with the bundle.\n',
                },
              ),
            ),
          },
          {
            example: null,
            description: 'Parameters for bundle_items_to_update\n',
            deprecated: false,
          },
        ),
      ),
      bundle_items_to_remove: t.Optional(
        t.Object(
          {
            item_id: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 100, example: null, deprecated: false }), {
                example: null,
                description:
                  '[`item_id`](/docs/api/items/item-object#id)\nthat needs to be removed from the bundle plan.\n**Note:**\nThis attribute is only applicable when the [`item_type`](/docs/api/items/item-object#type)\nis `plan`\n.\n',
              }),
            ),
            item_type: t.Optional(
              t.ArrayQuery(
                t.UnionEnum(['plan', 'addon', 'charge'], {
                  example: null,
                  description:
                    '[`item_type`](/docs/api/items/item-object#type)\nthat you want to remove from the bundle.\n\n* charge - A non-recurring component that can be added to a bundle plan.\n* plan -\n  An essential component of the bundle plan.\n  **Note:**\n  At least one plan item must be associated with the bundle.\n* addon - A recurring component that can be added to a bundle plan.\n',
                  deprecated: false,
                  default: undefined,
                }),
                { example: null },
              ),
            ),
          },
          {
            example: null,
            description: 'Parameters for bundle_items_to_remove\n',
            deprecated: false,
          },
        ),
      ),
    },
    { example: null },
  ),
  update_an_itemResponse200: t.Object({ item: ItemSchema }, { example: null }),
  list_attached_itemsParams: t.Object({ 'item-id': t.String() }),
  list_attached_itemsQuery: t.Object({
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 100, example: null, default: 10 }),
    ),
    offset: t.Optional(t.String({ maxLength: 1000, example: null })),
    id: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(t.String({ minLength: 1, example: null })),
          is_not: t.Optional(t.String({ minLength: 1, example: null })),
          starts_with: t.Optional(t.String({ minLength: 1, example: null })),
          in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
        },
        { example: 'bec0c324-adb6-44d3-ad4f-694f449be97c', deprecated: false },
      ),
    ),
    item_id: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(t.String({ minLength: 1, example: null })),
          is_not: t.Optional(t.String({ minLength: 1, example: null })),
          starts_with: t.Optional(t.String({ minLength: 1, example: null })),
          in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
          not_in: t.Optional(t.String({ pattern: '^\\[(.*)(,.*)*\\]$', example: null })),
        },
        { example: 'basic', deprecated: false },
      ),
    ),
    type: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(
            t.UnionEnum(['recommended', 'mandatory', 'optional'], {
              example: null,
              description:
                '* `recommended` - The addon is recommended to go with the plan-item when using [Checkout](https://www.chargebee.com/docs/2.0/configure-inapp.html#fundamental-settings_recommending-addons-in-checkout) or [Portal](https://www.chargebee.com/docs/2.0/inapp-self-serve-portal.html#allow-change-subscription).\n* `mandatory` - The addon is attached automatically to the subscription for the plan-item unless [explicitly removed](./subscriptions?prod_cat_ver=2) via API.\n* `optional` - The addon is neither mandatory, nor recommended. This allows you to attach an addon so you can specify a `quantity` and `billing_cycles` for the addon, for when it is applied to subscriptions with the plan.\n',
              default: undefined,
            }),
          ),
          is_not: t.Optional(
            t.UnionEnum(['recommended', 'mandatory', 'optional'], {
              example: null,
              description:
                '* `recommended` - The addon is recommended to go with the plan-item when using [Checkout](https://www.chargebee.com/docs/2.0/configure-inapp.html#fundamental-settings_recommending-addons-in-checkout) or [Portal](https://www.chargebee.com/docs/2.0/inapp-self-serve-portal.html#allow-change-subscription).\n* `mandatory` - The addon is attached automatically to the subscription for the plan-item unless [explicitly removed](./subscriptions?prod_cat_ver=2) via API.\n* `optional` - The addon is neither mandatory, nor recommended. This allows you to attach an addon so you can specify a `quantity` and `billing_cycles` for the addon, for when it is applied to subscriptions with the plan.\n',
              default: undefined,
            }),
          ),
          in: t.Optional(
            t.UnionEnum(['recommended', 'mandatory', 'optional'], {
              example: null,
              description:
                '* `recommended` - The addon is recommended to go with the plan-item when using [Checkout](https://www.chargebee.com/docs/2.0/configure-inapp.html#fundamental-settings_recommending-addons-in-checkout) or [Portal](https://www.chargebee.com/docs/2.0/inapp-self-serve-portal.html#allow-change-subscription).\n* `mandatory` - The addon is attached automatically to the subscription for the plan-item unless [explicitly removed](./subscriptions?prod_cat_ver=2) via API.\n* `optional` - The addon is neither mandatory, nor recommended. This allows you to attach an addon so you can specify a `quantity` and `billing_cycles` for the addon, for when it is applied to subscriptions with the plan.\n',
              default: undefined,
            }),
          ),
          not_in: t.Optional(
            t.UnionEnum(['recommended', 'mandatory', 'optional'], {
              example: null,
              description:
                '* `recommended` - The addon is recommended to go with the plan-item when using [Checkout](https://www.chargebee.com/docs/2.0/configure-inapp.html#fundamental-settings_recommending-addons-in-checkout) or [Portal](https://www.chargebee.com/docs/2.0/inapp-self-serve-portal.html#allow-change-subscription).\n* `mandatory` - The addon is attached automatically to the subscription for the plan-item unless [explicitly removed](./subscriptions?prod_cat_ver=2) via API.\n* `optional` - The addon is neither mandatory, nor recommended. This allows you to attach an addon so you can specify a `quantity` and `billing_cycles` for the addon, for when it is applied to subscriptions with the plan.\n',
              default: undefined,
            }),
          ),
        },
        { example: 'mandatory', deprecated: false },
      ),
    ),
    item_type: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(
            t.UnionEnum(['plan', 'addon', 'charge'], {
              example: null,
              description:
                '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
              default: undefined,
            }),
          ),
          is_not: t.Optional(
            t.UnionEnum(['plan', 'addon', 'charge'], {
              example: null,
              description:
                '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
              default: undefined,
            }),
          ),
          in: t.Optional(
            t.UnionEnum(['plan', 'addon', 'charge'], {
              example: null,
              description:
                '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
              default: undefined,
            }),
          ),
          not_in: t.Optional(
            t.UnionEnum(['plan', 'addon', 'charge'], {
              example: null,
              description:
                '* `plan` - An essential component of a subscription. Every subscription has exactly one plan. It has a recurring charge and its period defines the billing period of the subscription.\n* `addon` - A recurring component that can be added to a subscription in addition to its plan.\n* `charge` - A non-recurring component that can be added to a subscription in addition to its plan. An charge can also be applied to a customer [directly](./invoices?prod_cat_ver=2#create_invoice_for_a_charge-item) without being applied to a subscription.\n',
              default: undefined,
            }),
          ),
        },
        { example: 'plan', deprecated: false },
      ),
    ),
    charge_on_event: t.Optional(
      t.ObjectString(
        {
          is: t.Optional(
            t.UnionEnum(
              [
                'subscription_creation',
                'subscription_trial_start',
                'plan_activation',
                'subscription_activation',
                'contract_termination',
                'on_demand',
              ],
              {
                example: null,
                description:
                  '* `subscription_creation` - the time of creation of the subscription.\n* `subscription_trial_start` - the time when the trial period of the subscription begins.\n* `plan_activation` - same as subscription activation, but also includes the case when the plan-item of the subscription is changed.\n* `subscription_activation` - the moment a subscription enters an `active` or `non-renewing` state. Also includes reactivations of canceled subscriptions.\n* `contract_termination` - when a contract term is [terminated](./subscriptions?prod_cat_ver=2#cancel_subscription_for_items_contract_term_cancel_option).\n* `on_demand` - Item can be charged on demand\n',
                default: undefined,
              },
            ),
          ),
          is_not: t.Optional(
            t.UnionEnum(
              [
                'subscription_creation',
                'subscription_trial_start',
                'plan_activation',
                'subscription_activation',
                'contract_termination',
                'on_demand',
              ],
              {
                example: null,
                description:
                  '* `subscription_creation` - the time of creation of the subscription.\n* `subscription_trial_start` - the time when the trial period of the subscription begins.\n* `plan_activation` - same as subscription activation, but also includes the case when the plan-item of the subscription is changed.\n* `subscription_activation` - the moment a subscription enters an `active` or `non-renewing` state. Also includes reactivations of canceled subscriptions.\n* `contract_termination` - when a contract term is [terminated](./subscriptions?prod_cat_ver=2#cancel_subscription_for_items_contract_term_cancel_option).\n* `on_demand` - Item can be charged on demand\n',
                default: undefined,
              },
            ),
          ),
          in: t.Optional(
            t.UnionEnum(
              [
                'subscription_creation',
                'subscription_trial_start',
                'plan_activation',
                'subscription_activation',
                'contract_termination',
                'on_demand',
              ],
              {
                example: null,
                description:
                  '* `subscription_creation` - the time of creation of the subscription.\n* `subscription_trial_start` - the time when the trial period of the subscription begins.\n* `plan_activation` - same as subscription activation, but also includes the case when the plan-item of the subscription is changed.\n* `subscription_activation` - the moment a subscription enters an `active` or `non-renewing` state. Also includes reactivations of canceled subscriptions.\n* `contract_termination` - when a contract term is [terminated](./subscriptions?prod_cat_ver=2#cancel_subscription_for_items_contract_term_cancel_option).\n* `on_demand` - Item can be charged on demand\n',
                default: undefined,
              },
            ),
          ),
          not_in: t.Optional(
            t.UnionEnum(
              [
                'subscription_creation',
                'subscription_trial_start',
                'plan_activation',
                'subscription_activation',
                'contract_termination',
                'on_demand',
              ],
              {
                example: null,
                description:
                  '* `subscription_creation` - the time of creation of the subscription.\n* `subscription_trial_start` - the time when the trial period of the subscription begins.\n* `plan_activation` - same as subscription activation, but also includes the case when the plan-item of the subscription is changed.\n* `subscription_activation` - the moment a subscription enters an `active` or `non-renewing` state. Also includes reactivations of canceled subscriptions.\n* `contract_termination` - when a contract term is [terminated](./subscriptions?prod_cat_ver=2#cancel_subscription_for_items_contract_term_cancel_option).\n* `on_demand` - Item can be charged on demand\n',
                default: undefined,
              },
            ),
          ),
        },
        { example: 'subscription_creation', deprecated: false },
      ),
    ),
    updated_at: t.Optional(
      t.ObjectString(
        {
          after: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          before: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          on: t.Optional(t.String({ pattern: '^\\d{10}$', example: null })),
          between: t.Optional(t.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', example: null })),
        },
        { example: '1243545465', deprecated: false },
      ),
    ),
  }),
  list_attached_itemsHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  list_attached_itemsResponse200: t.Object(
    {
      list: t.Array(t.Object({ attached_item: AttachedItemSchema }, { example: null }), {
        example: null,
      }),
      next_offset: t.Optional(
        t.String({
          maxLength: 1000,
          example: null,
          description:
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
        }),
      ),
    },
    { example: null },
  ),
  create_an_attached_itemParams: t.Object({ 'item-id': t.String() }),
  create_an_attached_itemHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  create_an_attached_itemBody: t.Object(
    {
      item_id: t.String({
        maxLength: 100,
        example: null,
        description: 'The id of the addon or charge that is being attached to the plan-item.\n',
        deprecated: false,
      }),
      type: t.Optional(
        t.UnionEnum(['recommended', 'mandatory', 'optional'], {
          example: null,
          description:
            'The type of attachment for the addon. Only applicable for addon-items and is a required parameter as well for addon-items.\n\n* recommended -\n  The addon is recommended to go with the plan-item when using [Checkout](https://www.chargebee.com/docs/2.0/configure-inapp.html#fundamental-settings_recommending-addons-in-checkout)\n  or [Portal](https://www.chargebee.com/docs/2.0/inapp-self-serve-portal.html#allow-change-subscription)\n  .\n* optional -\n  The addon is neither mandatory, nor recommended. This allows you to attach an addon so you can specify a `quantity`\n  and `billing_cycles`\n  for the addon, for when it is applied to subscriptions with the plan.\n* mandatory -\n  The addon is attached automatically to the subscription for the plan-item unless [explicitly removed](/docs/api/subscriptions)\n  via API.\n',
          deprecated: false,
          default: undefined,
        }),
      ),
      billing_cycles: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: 1,
          maximum: 2147483647,
          example: null,
          description:
            'The number of subscription billing cycles for which this item is attached when applied to a subscription. Applicable only for items of type addon. Requires [addon billing cycles](https://www.chargebee.com/docs/2.0/addons-billingcycle.html)\nto be enabled for the site.\n\nThe value set explicitly for `billing_cycles`\nwhile [applying the addon to a subscription](/docs/api/subscriptions/subscription-object#subscription_items)\ntakes precedence over this parameter. This parameter, in turn, has a higher precedence than [the value set for the addon-item price](/docs/api/item_prices)\n.\n',
          deprecated: false,
        }),
      ),
      quantity: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: 1,
          maximum: 2147483647,
          example: null,
          description:
            'The default quantity of the addon to be attached when the quantity is not specified while [creating](/docs/api/subscriptions/create-subscription-for-items)\n/[updating](/docs/api/subscriptions/update-subscription-for-items)\nthe subscription.\n',
          deprecated: false,
        }),
      ),
      quantity_in_decimal: t.Optional(
        t.String({
          maxLength: 33,
          example: null,
          description:
            'The decimal representation of the quantity of the addon. Returned for quantity-based addons when [multi-decimal pricing](/docs/api/getting-started)\nis enabled.\n',
          deprecated: false,
        }),
      ),
      charge_on_event: t.Optional(
        t.UnionEnum(
          [
            'subscription_creation',
            'subscription_trial_start',
            'plan_activation',
            'subscription_activation',
            'contract_termination',
            'on_demand',
          ],
          {
            example: null,
            description:
              'Indicates when the item is charged. This parameter only applies to charge-items.\n\n* contract_termination -\n  when a contract term is [terminated](/docs/api/subscriptions/cancel-subscription-for-items#contract_term_cancel_option)\n  .\n* subscription_creation - the time of creation of the subscription.\n* subscription_trial_start - the time when the trial period of the subscription begins.\n* on_demand - Item can be charged on demand\n* plan_activation - same as subscription activation, but also includes the case when the plan-item of the subscription is changed.\n* subscription_activation -\n  the moment a subscription enters an `active`\n  or `non-renewing`\n  state. Also includes reactivations of canceled subscriptions.\n',
            deprecated: false,
            default: undefined,
          },
        ),
      ),
      charge_once: t.Optional(
        t.BooleanString({
          example: null,
          description:
            'Indicates if the charge-item is to be charged only once or each time the `charge_on_event`\noccurs. This parameter only applies to charge-items.\n',
          deprecated: false,
        }),
      ),
      business_entity_id: t.Optional(
        t.String({
          maxLength: 50,
          example: null,
          description:
            'The unique ID of the [business entity](/docs/api/business_entities) for this `attached_item`. This is applicable only when multiple business entities have been created for the site. When provided, the operation will read or write data associated with the specified business entity. If not provided, the resource will be created at the site level, and the `business_entity_id` will not be included in the API response.\n\n**Note** : An alternative way of passing this parameter is by using a [custom HTTP header](/docs/api/advanced-features) or [query string parameter](/docs/api/advanced-features#mbe-alternative).\n',
          deprecated: false,
        }),
      ),
    },
    { example: null },
  ),
  create_an_attached_itemResponse200: t.Object(
    { attached_item: AttachedItemSchema },
    { example: null },
  ),
  list_item_entitlements_for_an_itemParams: t.Object({ 'item-id': t.String() }),
  list_item_entitlements_for_an_itemQuery: t.Object({
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 100, example: null, default: 10 }),
    ),
    offset: t.Optional(t.String({ maxLength: 1000, example: null })),
  }),
  list_item_entitlements_for_an_itemHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  list_item_entitlements_for_an_itemResponse200: t.Object(
    {
      list: t.Array(t.Object({ item_entitlement: ItemEntitlementSchema }, { example: null }), {
        example: null,
      }),
      next_offset: t.Optional(
        t.String({
          maxLength: 1000,
          example: null,
          description:
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
        }),
      ),
    },
    { example: null },
  ),
  upsert_or_remove_item_entitlements_for_an_itemParams: t.Object({ 'item-id': t.String() }),
  upsert_or_remove_item_entitlements_for_an_itemHeaders: t.Object({
    'chargebee-request-origin-device': t.Optional(
      t.String({
        example: 'Android',
        description: 'The device from which the customer has made the request',
      }),
    ),
    'chargebee-request-origin-user': t.Optional(
      t.String({
        format: 'email',
        example: 'user@example.com',
        description:
          'The email address of your customer/user. Use this when the email address has only ASCII characters.',
      }),
    ),
    'chargebee-request-origin-user-encoded': t.Optional(
      t.String({
        format: 'email',
        example: 'dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t',
        description:
          'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
      }),
    ),
    'chargebee-request-origin-ip': t.Optional(
      t.String({
        pattern:
          '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
        example: '192.168.1.2',
        description: 'The IP address of the customer where the request originated',
      }),
    ),
    'chargebee-event-actions': t.Optional(
      t.Literal('all-disabled', { description: 'skip all actions to be done on the events' }),
    ),
    'chargebee-event-email': t.Optional(
      t.Literal('all-disabled', { description: 'skip only emails' }),
    ),
    'chargebee-event-webhook': t.Optional(
      t.Literal('all-disabled', { description: ' skip only webhooks' }),
    ),
    'chargebee-business-entity-id': t.Optional(
      t.String({
        maxLength: 50,
        description:
          'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
      }),
    ),
  }),
  upsert_or_remove_item_entitlements_for_an_itemBody: t.Object(
    {
      action: t.UnionEnum(['upsert', 'remove'], {
        example: null,
        description:
          "The specific action to be performed for each `item_entitlement`\nspecified.\n\n* remove -\n  Deletes the `item_entitlement`\n  for the `feature_id`\n  and `item_id`\n  combination, if it exists.\n* upsert -\n  If the `item_entitlement`\n  already exists for the `feature_id`\n  and `item_id`\n  combination, the `value`\n  of the `item_entitlement`\n  is updated. If it doesn't exist, a new `item_entitelment`\n  is created.\n",
        deprecated: false,
        default: undefined,
      }),
      item_entitlements: t.Optional(
        t.Object(
          {
            feature_id: t.ArrayQuery(
              t.String({ maxLength: 50, example: null, deprecated: false }),
              {
                example: null,
                description:
                  'The `id`\nof the feature towards which this entitlement has been granted.\n',
              },
            ),
            value: t.Optional(
              t.ArrayQuery(t.String({ maxLength: 50, example: null, deprecated: false }), {
                example: null,
                description:
                  'The level of entitlement that the item has towards the feature. The possible values depend on the value of `feature.type`\n:\n\n* When `feature.type` is `quantity` and:\n\n* If `feature.levels[is_unlimited]` is not `true` for any one of `feature.levels[]`, then the value can be any one of `feature.levels[value][]`.\n\n* If `feature.levels[is_unlimited]` is `true` for one of the `feature.levels[]`, then the value can also be:\n\n  * any one of `feature.levels[value][]`\n  * or it can be `unlimited` (case-insensitive), indicating unlimited entitlement.\n* When `type` is `range` and:\n\n* If `feature.levels[is_unlimited]` is not `true` for any one of `feature.levels[]`, then the value can be any whole number between `levels[value][0]` and `levels[value][1]` (inclusive).\n\n* If `feature.levels[is_unlimited]` is `true` for one of the `feature.levels[]`, then the value can be:\n\n  * any whole number equal to or greater than `levels[value][0]`\n  * or it can be `unlimited` (case-insensitive), indicating unlimited entitlement.\n* When `type` is `custom`, then the value can be any one of `feature.levels[value][]`.\n\n* When `type` is `switch`, then the value is set as `available` or `true`.\n\n',
              }),
            ),
          },
          { example: null, description: 'Parameters for item_entitlements\n', deprecated: false },
        ),
      ),
    },
    { example: null },
  ),
  upsert_or_remove_item_entitlements_for_an_itemResponse200: t.Object(
    {
      list: t.Array(t.Object({ item_entitlement: ItemEntitlementSchema }, { example: null }), {
        example: null,
      }),
    },
    { example: null },
  ),
} as const

export type ItemsModel = { [k in keyof typeof ItemsModel]: UnwrapSchema<(typeof ItemsModel)[k]> }
