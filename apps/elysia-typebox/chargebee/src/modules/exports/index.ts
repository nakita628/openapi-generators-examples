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
  ExportSchema,
} from '../../components/schemas'
import { ExportsModel } from './model'

export const exports = new Elysia()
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
    Export: ExportSchema,
  })
  .post('/exports/customers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExportsModel.export_customersHeaders,
    body: ExportsModel.export_customersBody,
    response: {
      200: ExportsModel.export_customersResponse200,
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
      tags: ['exports'],
      summary: 'Export customers',
      description:
        'This API triggers export of customer data. The exported zip file contains CSV files with customer-related data.\n',
      operationId: 'export_customers',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/exports/attached_items', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExportsModel.export_attached_itemsHeaders,
    body: ExportsModel.export_attached_itemsBody,
    response: {
      200: ExportsModel.export_attached_itemsResponse200,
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
      tags: ['exports'],
      summary: 'Export attached items',
      description:
        'This API triggers export of attached item data. The exported zip file contains CSV files with attached item-related data.\n',
      operationId: 'export_attached_items',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/exports/transactions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExportsModel.export_transactionsHeaders,
    body: ExportsModel.export_transactionsBody,
    response: {
      200: ExportsModel.export_transactionsResponse200,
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
      tags: ['exports'],
      summary: 'Export transactions',
      description:
        'This API triggers export of transaction data. The exported zip file contains CSV files with transaction-related data.\n',
      operationId: 'export_transactions',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/exports/ramps', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExportsModel.export_subscription_rampsHeaders,
    body: ExportsModel.export_subscription_rampsBody,
    response: {
      200: ExportsModel.export_subscription_rampsResponse200,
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
      tags: ['exports'],
      summary: 'Export Subscription Ramps',
      description:
        'Starts an export job for [subscription ramps](/docs/api/ramps) data. The exported zip file contains CSV files with ramp-related data.  \n\n### Best practice\n\nFor a full data export, use filters to export in batches, as suggested in the samples below.\n',
      operationId: 'export_subscription_ramps',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/exports/differential_prices', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExportsModel.export_differential_priceHeaders,
    body: ExportsModel.export_differential_priceBody,
    response: {
      200: ExportsModel.export_differential_priceResponse200,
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
      tags: ['exports'],
      summary: 'Export differential price',
      description:
        'This API triggers export of differential price data. The exported zip file contains CSV files with differential price-related data.\n',
      operationId: 'export_differential_price',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/exports/item_families', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExportsModel.export_item_familiesHeaders,
    body: ExportsModel.export_item_familiesBody,
    response: {
      200: ExportsModel.export_item_familiesResponse200,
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
      tags: ['exports'],
      summary: 'Export item families',
      description:
        'This API triggers export of item family data. The exported zip file contains CSV files with item family-related data.\n',
      operationId: 'export_item_families',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/exports/invoices', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExportsModel.export_invoicesHeaders,
    body: ExportsModel.export_invoicesBody,
    response: {
      200: ExportsModel.export_invoicesResponse200,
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
      tags: ['exports'],
      summary: 'Export invoices',
      description:
        'This API triggers export of invoice data. The exported zip file contains CSV files with invoice-related data.\n\n### Invoice Export Best Practice\n\nFor a full export, Chargebee recommends exporting data in batches by using date filters. The table below provides examples of how to set the filters:  \n\n|                 **Scenario**                  |                        **Filter Example**                        |                **Description**                |\n|-----------------------------------------------|------------------------------------------------------------------|-----------------------------------------------|\n| Export invoices updated after January 1, 2024 | *invoice\\[updated_at\\]\\[after\\] = "1704067200"*                  | Export invoices from January 1, 2024 onwards. |\n| Export invoices for 2023                      | *invoice\\[updated_at\\]\\[between\\] = "\\[1672531200,1704067199\\]"* | Export all invoices for the year 2023.        |\n| Export invoices for 2022                      | *invoice\\[updated_at\\]\\[between\\] = "\\[1640995200,1672531199\\]"* | Export all invoices for the year 2022.        |\n\nIf the export still fails, further reduce the date range, for example:  \n\n|            **Scenario**            |                        **Filter Example**                        |                           **Description**                            |\n|------------------------------------|------------------------------------------------------------------|----------------------------------------------------------------------|\n| Export for the second half of 2024 | *invoice\\[updated_at\\]\\[after\\] = "1717200000"*                  | Export invoices are updated after June 1, 2024.                      |\n| Export for the first half of 2024  | *invoice\\[updated_at\\]\\[between\\] = "\\[1704067200,1717199999\\]"* | Export invoices updated between January 1, 2024, and May 31, 2024.   |\n| Export for the second half of 2023 | *invoice\\[updated_at\\]\\[between\\] = "\\[1685577600,1704067199\\]"* | Export invoices updated between June 1, 2023, and December 31, 2023. |\n| Export for the first half of 2023  | *invoice\\[updated_at\\]\\[between\\] = "\\[1672531200,1685577599\\]"* | Export invoices updated between January 1, 2023, and May 31, 2023.   |\n\n**Note**\n\nThe date ranges in the examples above are just suggestions; you can adjust the date window to fit your specific needs. If an export fails due to large data volume, reduce the date window further and retry the export.\n',
      operationId: 'export_invoices',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/exports/:export-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ExportsModel.retrieve_an_exportParams,
    headers: ExportsModel.retrieve_an_exportHeaders,
    response: {
      200: ExportsModel.retrieve_an_exportResponse200,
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
      tags: ['exports'],
      summary: 'Retrieve an export',
      description:
        "This API gets the status of the export job initiated by the Exports API. If the export job is completed, the downloads resource will also be obtained in the API response. The returned URL in the downloads resource is secure and can be downloaded. The URL expires after 4 hours. Please note that this is a public URL, and can be downloaded by anyone with whom it's shared.\n\n**Note:** In case the export is in Failed or In-process state, then the downloads resource will not be available.\n",
      operationId: 'retrieve_an_export',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/exports/price_variants', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExportsModel.export_price_variantsHeaders,
    body: ExportsModel.export_price_variantsBody,
    response: {
      200: ExportsModel.export_price_variantsResponse200,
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
      tags: ['exports'],
      summary: 'Export price variants',
      description:
        'This API triggers export of price variant data. The exported zip file contains CSV files with price variant-related data.\n',
      operationId: 'export_price_variants',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/exports/items', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExportsModel.export_itemsHeaders,
    body: ExportsModel.export_itemsBody,
    response: {
      200: ExportsModel.export_itemsResponse200,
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
      tags: ['exports'],
      summary: 'Export items',
      description:
        'This API triggers export of item data. The exported zip file contains CSV files with item-related data.\n',
      operationId: 'export_items',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/exports/deferred_revenue', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExportsModel.export_deferred_revenue_reportsHeaders,
    body: ExportsModel.export_deferred_revenue_reportsBody,
    response: {
      200: ExportsModel.export_deferred_revenue_reportsResponse200,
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
      tags: ['exports'],
      summary: 'Export deferred revenue reports',
      description:
        '**Important:**\nThis report is deprecated. Therefore, the endpoint is also deprecated.\n\nThis API triggers export for the Deferred Revenue Report.\n\n**Note:**\nThis API call is asynchronous.\nYou need to check if this operation has completed by checking if the export status is **completed**\n. You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. In case you are using any of the client libraries, use the **wait for export completion**\nfunction provided as an instance method in the library.\nYou need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **waitForExportCompletion()** on the returned **Export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **waitForExportCompletion()** on the returned **Export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **WaitForExportCompletion** on the returned **Export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which wait until the export status changes.\n',
      operationId: 'export_deferred_revenue_reports',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/exports/revenue_recognition', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExportsModel.export_revenue_recognition_reportsHeaders,
    body: ExportsModel.export_revenue_recognition_reportsBody,
    response: {
      200: ExportsModel.export_revenue_recognition_reportsResponse200,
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
      tags: ['exports'],
      summary: 'Export revenue recognition reports',
      description:
        '**Important:**\nThis report is deprecated. Therefore, the endpoint is also deprecated.\n\nThis API triggers export for the revenue recognition report.\n\n**Note:**\nThis API call is asynchronous.\nYou need to check if this operation has completed by checking if the export status is **completed**\n. You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. In case you are using any of the client libraries, use the **wait for export completion**\nfunction provided as an instance method in the library.\nYou need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **waitForExportCompletion()** on the returned **Export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **waitForExportCompletion()** on the returned **Export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **WaitForExportCompletion** on the returned **Export** resource which will wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which wait until the export status changes. You need to check if this operation has completed by checking if the export status is **completed** . You can do this by retrieving the export in a loop with a minimum delay of 10 secs between two retrieve requests. Use the method **wait_for_export_completion** on the returned **export** resource which wait until the export status changes.\n',
      operationId: 'export_revenue_recognition_reports',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/exports/credit_notes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExportsModel.export_credit_notesHeaders,
    body: ExportsModel.export_credit_notesBody,
    response: {
      200: ExportsModel.export_credit_notesResponse200,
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
      tags: ['exports'],
      summary: 'Export credit notes',
      description:
        'This API triggers export of credit note data. The exported zip file contains CSV files with credit note-related data.\n',
      operationId: 'export_credit_notes',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/exports/coupons', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExportsModel.export_couponsHeaders,
    body: ExportsModel.export_couponsBody,
    response: {
      200: ExportsModel.export_couponsResponse200,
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
      tags: ['exports'],
      summary: 'Export coupons',
      description:
        'This API triggers export of coupon data. The exported zip file contains CSV files with coupon-related data.\n',
      operationId: 'export_coupons',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/exports/orders', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExportsModel.export_ordersHeaders,
    body: ExportsModel.export_ordersBody,
    response: {
      200: ExportsModel.export_ordersResponse200,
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
      tags: ['exports'],
      summary: 'Export orders',
      description:
        'This API triggers export of order data. The exported zip file contains CSV files with order-related data.\n',
      operationId: 'export_orders',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/exports/item_prices', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExportsModel.export_item_pricesHeaders,
    body: ExportsModel.export_item_pricesBody,
    response: {
      200: ExportsModel.export_item_pricesResponse200,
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
      tags: ['exports'],
      summary: 'Export item prices',
      description:
        'This API triggers export of item price data. The exported zip file contains CSV files with item price-related data.\n',
      operationId: 'export_item_prices',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/exports/subscriptions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExportsModel.export_subscriptionsHeaders,
    body: ExportsModel.export_subscriptionsBody,
    response: {
      200: ExportsModel.export_subscriptionsResponse200,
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
      tags: ['exports'],
      summary: 'Export subscriptions',
      description:
        'This API triggers export of subscription data. The exported zip file contains CSV files with subscription-related data.\n',
      operationId: 'export_subscriptions',
      security: [{ BasicAuth: [] }],
    },
  })
