import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  DifferentialPriceSchema,
  ItemSchema,
  ItemPriceSchema,
} from '../../components/schemas'
import { ItemPricesModel } from './model'

export const itemPrices = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    DifferentialPrice: DifferentialPriceSchema,
    Item: ItemSchema,
    ItemPrice: ItemPriceSchema,
  })
  .get('/item_prices/:item-price-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ItemPricesModel.retrieve_an_item_priceParams,
    headers: ItemPricesModel.retrieve_an_item_priceHeaders,
    response: {
      200: ItemPricesModel.retrieve_an_item_priceResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['item_prices'],
      summary: 'Retrieve an item price',
      description: 'This API retrieves a specific item price using the id.\n',
      operationId: 'retrieve_an_item_price',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/item_prices/:item-price-id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ItemPricesModel.update_an_item_priceParams,
    headers: ItemPricesModel.update_an_item_priceHeaders,
    body: ItemPricesModel.update_an_item_priceBody,
    response: {
      200: ItemPricesModel.update_an_item_priceResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['item_prices'],
      summary: 'Update an item price',
      description:
        'Updates an item price with the changes specified. Unspecified item price attributes are not modified.\n',
      operationId: 'update_an_item_price',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/item_prices/:item-price-id/delete', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ItemPricesModel.delete_an_item_priceParams,
    headers: ItemPricesModel.delete_an_item_priceHeaders,
    response: {
      200: ItemPricesModel.delete_an_item_priceResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['item_prices'],
      summary: 'Delete an item price',
      description:
        'Deletes an item price, marking its `status` as `deleted`. If it is part of a subscription or invoice, the item price `status` is marked `archived` instead. Once deleted, the `id` and `name` of the item price can be reused to create a new item price.\n',
      operationId: 'delete_an_item_price',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/item_prices/:item-price-id/applicable_item_prices', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ItemPricesModel.listApplicableItemPricesForAPlanItemPriceParams,
    query: ItemPricesModel.listApplicableItemPricesForAPlanItemPriceQuery,
    headers: ItemPricesModel.listApplicableItemPricesForAPlanItemPriceHeaders,
    response: {
      200: ItemPricesModel.listApplicableItemPricesForAPlanItemPriceResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['item_prices'],
      summary: 'List applicable item prices for a plan-item price',
      description:
        'Returns the set of all applicable [addon-item](/docs/api/item_prices)\nprices for a specific plan-item price. This set consists of all the addon-item prices that can be applied to a subscription having the plan-item price. When determining this set, Chargebee considers the following:\n\n* the [item_applicability](/docs/api/items/item-object#item_applicability) and [applicable_items](/docs/api/items/item-object#applicable_items) defined for the parent item of the plan-item price\n* the [compatibility](/docs/api/subscriptions) of the addon-item prices to the plan-item price\n\n**Note**\n\nIf an addon-item price has [differential pricing](/docs/api/differential_prices) defined against the parent item of the plan-item price, then the pricing information in the addon-item price object returned, reflects the differential pricing.\n',
      operationId: 'list_applicable_item_prices_for_a_plan-item_price',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/item_prices/:item-price-id/applicable_items', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ItemPricesModel.listApplicableItemsForAPlanItemPriceParams,
    query: ItemPricesModel.listApplicableItemsForAPlanItemPriceQuery,
    headers: ItemPricesModel.listApplicableItemsForAPlanItemPriceHeaders,
    response: {
      200: ItemPricesModel.listApplicableItemsForAPlanItemPriceResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['item_prices'],
      summary: 'List applicable items for a plan-item price',
      description:
        'Returns the set of all applicable [addon-items](/docs/api/items)\nfor a specific [plan-item price](/docs/api/item_prices)\n. This set consists of all addon-items whose item prices can be applied to a subscription having the plan-item price in it. When determining this set, Chargebee considers the [item_applicability](/docs/api/items/item-object#item_applicability)\nand [applicable_items](/docs/api/items/item-object#applicable_items)\ndefined for the parent item of the plan-item price.\n',
      operationId: 'list_applicable_items_for_a_plan-item_price',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/item_prices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ItemPricesModel.list_item_pricesQuery,
    headers: ItemPricesModel.list_item_pricesHeaders,
    response: {
      200: ItemPricesModel.list_item_pricesResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['item_prices'],
      summary: 'List item prices',
      description:
        'Returns a list of item prices satisfying **all** the conditions specified in the filter parameters below. The list is sorted by the date of creation in descending order.  \n\n### Use Cases\n\n##### Filter by custom fields\n\n**Note:** Custom field filters are turned off by default. To turn them on for your site, contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support).\n\nYou can filter the response by [custom fields](/docs/api/advanced-features#filtering-by-custom-field-values) configured on item prices. After they\'re turned on for your site, the filter parameters are visible on this page when you\'re logged in. For the supported operators and limits, see [Filtering by custom field values](/docs/api/advanced-features#filtering-by-custom-field-values).\n\nItem prices inherit the type of their parent item (`plan`, `addon`, or `charge`), and each type can have its own custom fields. As a result, the filter parameter is scoped per item price type rather than shared across item prices.\n\nUse one of the following forms, where `cf_CUSTOM_FIELD_NAME` is the exact, case-sensitive API name of a custom field configured on the corresponding item price type:\n\n```bg-gray-100 text-gray-800 font-medium border border-gray-300 rounded px-1.5 py-0.5 mx-1 text-sm font-mono whitespace-nowrap\nplan_price[cf_CUSTOM_FIELD_NAME][OPERATOR]=VALUE\naddon_price[cf_CUSTOM_FIELD_NAME][OPERATOR]=VALUE\ncharge_price[cf_CUSTOM_FIELD_NAME][OPERATOR]=VALUE\n```\n\nFor example, to filter plan item prices by the custom field `cf_region`, pass it as a query parameter:\n\n```bash\ncurl https://{site}.chargebee.com/api/v2/item_prices \\\n    -G -u {site_api_key}: \\\n    -d plan_price[cf_region][is]="APAC"\n```\n\n',
      operationId: 'list_item_prices',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/item_prices', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ItemPricesModel.create_an_item_priceHeaders,
    body: ItemPricesModel.create_an_item_priceBody,
    response: {
      200: ItemPricesModel.create_an_item_priceResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['item_prices'],
      summary: 'Create an item price',
      description:
        'This API creates an item price (a price point) for an [item](/docs/api/items).\n',
      operationId: 'create_an_item_price',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/item_prices/:item-price-id/differential_prices', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ItemPricesModel.create_a_differential_priceParams,
    headers: ItemPricesModel.create_a_differential_priceHeaders,
    body: ItemPricesModel.create_a_differential_priceBody,
    response: {
      200: ItemPricesModel.create_a_differential_priceResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['item_prices'],
      summary: 'Create a differential price',
      description:
        'Create a differential price for addon item price, addon item price with tiered pricing, or charge item price.\n',
      operationId: 'create_a_differential_price',
      security: [{ BasicAuth: [] }],
    },
  })
