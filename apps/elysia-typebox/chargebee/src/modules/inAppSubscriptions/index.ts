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
  InAppSubscriptionSchema,
} from '../../components/schemas'
import { InAppSubscriptionsModel } from './model'

export const inAppSubscriptions = new Elysia()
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
    InAppSubscription: InAppSubscriptionSchema,
  })
  .post(
    '/in_app_subscriptions/:in-app-subscription-app-id/retrieve',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: InAppSubscriptionsModel.retrieve_store_subscriptionParams,
      headers: InAppSubscriptionsModel.retrieve_store_subscriptionHeaders,
      body: InAppSubscriptionsModel.retrieve_store_subscriptionBody,
      response: {
        200: InAppSubscriptionsModel.retrieve_store_subscriptionResponse200,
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
        tags: ['in_app_subscriptions'],
        summary: 'Retrieve store subscription',
        description:
          'This API verifies the application id `{in_app_subscription_app_id}` and `receipt` then returns the subscription details associated with the purchase.\n\n#### Path Parameter\n\nin_app_subscription_app_id  \nrequired, string\n\nThe handle is created by Chargebee for your Apple App Store or Google Play Store app. It can be obtained from the Chargebee web app.\nThe following are instructions to obtain the value of the path parameter for the Apple App Store and Google Play Store.\n\n* **Apple App Store** : To obtain the value for `{in_app_subscription_app_id}`, click **View Keys** within the **Sync Overview** page of the web app and use the value of generated **App ID** for this parameter. See detailed steps [here](https://www.chargebee.com/docs/1.0/mobile-app-store-product-iap.html#resource-id).\n* **Google Play Store** : To obtain the value for `{in_app_subscription_app_id}`, click **Set up notifications** within the **Sync Overview** page of the web app and use the value of generated **App ID** for this parameter. See detailed steps [here](https://www.chargebee.com/docs/1.0/mobile-playstore-notifications.html#app-id).\n',
        operationId: 'retrieve_store_subscription',
        security: [{ BasicAuth: [] }],
      },
    },
  )
  .post(
    '/in_app_subscriptions/:in-app-subscription-app-id/import_receipt',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: InAppSubscriptionsModel.import_receiptParams,
      headers: InAppSubscriptionsModel.import_receiptHeaders,
      body: InAppSubscriptionsModel.import_receiptBody,
      response: {
        200: InAppSubscriptionsModel.import_receiptResponse200,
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
        tags: ['in_app_subscriptions'],
        summary: 'Import receipt',
        description:
          "Verifies an Apple App Store or Google Play Store in-app purchase [receipt](https://developer.apple.com/documentation/storekit/original_api_for_in-app_purchase/validating_receipts_with_the_app_store?language=objc#overview) and imports [subscriptions](/docs/api/subscriptions) for all historical purchases made by the customer.  \n**Tip**\nAn `in_app_subscription`\nis created for every unique `original_transaction_id`\n. Apple creates `original_transaction_id`\nfor every create, upgrade, or downgrade of the subscription. A receipt hardly contains more than 100 `original_transaction_id`\ns. If a receipt contains more than 100 `original_transaction_id`\ns, Chargebee creates all subscription records but this endpoint returns the first 100 records in the response.\n\nCSV upload has a file size [limitation](https://www.chargebee.com/docs/mobile-app-store-product-iap.html#upload-in-app-receipts) that increases the processing time and the number of receipts. This API removes such limitations and allows you to import historical in-app subscription receipts.  \n**Note**\n: This API verifies receipt or token through Apple or Google and then processes them via Chargebee. For bulk imports, limit API calls to **6**\nper minute (**10**\nseconds apart) to ensure successful subscription imports.  \nApple App Store  \nThis section provides details of the Import Receipt operation performed for the Apple App Store. This API processes only the historical in-app transaction receipts.  \n**Important**\n\n* [Integrate Chargebee](https://www.chargebee.com/docs/mobile-app-store-connect.html#connnect-with-your-chargebee-site) with your Apple App Store account using your shared secret from Apple.\n* It is strongly recommended to use this endpoint to import historical in-app subscriptions only.\n* You must [import Apple App Store products](https://www.chargebee.com/docs/2.0/mobile-app-store-product-iap.html#import-products) using Chargebee's user interface before importing receipts using this API.\n\nChargebee validates the `receipt` with Apple App Store and does the following once validation succeeds:\n\n#### Subscriptions {#apple-app-store-accordion-content}\n\n[Subscriptions](/docs/api/subscriptions) are imported as follows:\n\n1. A subscription is imported for every unique value of the [original_transaction_id](https://developer.apple.com/documentation/appstorereceipts/original_transaction_id?language=objc) in the Apple receipt. **Note** : This is not done for `original_transaction_id`s for which a subscription already exists in Chargebee.\n2. Each subscription imported has the following attributes set:\n   * `id` set to `original_transaction_id`.\n   * `start_date` set to the earliest [purchase_date_ms](https://developer.apple.com/documentation/appstorereceipts/responsebody/latest_receipt_info?language=objc).\n   * `current_term_start` set to latest [purchase_date_ms](https://developer.apple.com/documentation/appstorereceipts/responsebody/latest_receipt_info?language=objc).\n   * `current_term_end` set to [expires_date_ms](https://developer.apple.com/documentation/appstorereceipts/responsebody/latest_receipt_info?language=objc) of the same `Latest_receipt_info` element with the latest `purchase_date_ms`.\n   * `item_price_id` set to `product_id`.\n   * `status` set to `in_trial` if there is only one element of [Latest_receipt_info](https://developer.apple.com/documentation/appstorereceipts/responsebody/latest_receipt_info?language=objc) with the `original_transaction_id` and the field `is_trial_period` is `true`, then consider the subscription is currently in trial. No invoices are created for this subscription.\n\n#### Invoices for the subscription\n\n[Invoices](/docs/api/invoices) are imported as follows:\n\n1. An invoice is imported to Chargebee for every element of the array [Latest_receipt_info](https://developer.apple.com/documentation/appstorereceipts/responsebody/latest_receipt_info?language=objc) which has [is_trial_period](https://developer.apple.com/documentation/appstorereceipts/is_trial_period?language=objc) as `false`.\n2. Each imported invoice has the `subscription_id` set to `original_transaction_id`.\n\n#### Transactions for the invoices\n\nA [transaction](/docs/api/transactions) is imported for each invoice with the following details:\n\n1. `reference_number` set to the `transaction_id`.\n2. `payment_method` set to `apple_store`.  \nGoogle Play Store  \nThis section provides details of the Import Receipt operation performed for the Google Play Store. This API is used to process only the historical in-app purchase subscriptions.  \n**Important**\n\n* [Integrate Chargebee](https://www.chargebee.com/docs/2.0/mobile-playstore-connect.html) with your Google Play Store account using your [service account credentials JSON](https://www.chargebee.com/docs/2.0/mobile-playstore-connect.html#generate-service-account-credentials-json).\n* It is strongly recommended to use this endpoint to import historical in-app subscriptions only.\n* It is recommended to pass only the latest purchase `token`. If any other purchase `token` is passed instead of the latest one, there is a possibility of returning incorrect transaction details. If an expired purchase `token` is passed, then it returns an error.\n* The Google purchase token is [valid from subscription signup until 60 days](https://developer.android.com/google/play/billing/lifecycle/subscriptions) after subscription expiration. After the `token` expires, an API request to Google Developers API returns an error.\n\nChargebee validates the purchase `token` with Google Play Store and does the following once validation succeeds:\n\n#### Subscriptions {#google-play-store-accordion-content}\n\n* A [subscription](/docs/api/subscriptions) is imported for every unique purchase token if it is not linked to an existing purchase `token`( `linkedPurchaseToken` field in `SubscriptionsV2.get` API Response).\n\n* Each subscription imported has the following attributes set:\n\n  * `id` set to a unique identifier generated by Chargebee and mapped to the `token` and `latestOrderId` of the `SubscriptionPurchaseV2` object from Google response.\n\n  * `start_date` set to the earliest `SubscriptionPurchaseV2.startTime`.\n\n  * `current_term_start` set to latest `SubscriptionPurchaseV2.startTime`.\n\n  * `current_term_end` set to `expiryTime` of the same `SubscriptionPurchaseV2` element with the latest purchase.\n\n  * `item_price_id` set to the concatenation of `product[id]` and `priceCurrencyCode` from Google.\n\n  * `status` set to `in_trial` if the free trial configuration is enabled in Google and the [monetization.subscriptions.basePlans.offers.State](https://developers.google.com/android-publisher/api-ref/rest/v3/monetization.subscriptions.basePlans.offers#State) is `Active` with a [SubscriptionOfferPhase.duration](https://developers.google.com/android-publisher/api-ref/rest/v3/monetization.subscriptions.basePlans.offers#subscriptionofferphase), then consider the subscription is currently in trial. No invoices are created for this subscription.\n\n#### Invoices for the subscription\n\nInvoices are imported as follows:\n\n* An [invoice](/docs/api/invoices) is imported to Chargebee for every new subscription and renewal of an existing subscription using `latestOrderId`.\n\n* Each imported invoice has the `subscription_id` set to a unique identifier generated by Chargebee and mapped to the `token` and `latestOrderId`.\n\n#### Transactions for the invoices\n\nA [transaction](/docs/api/transactions) is imported for each invoice with the following details:\n\n* `transaction.reference_number` is set to the `latestOrderId`.\n\n* `transaction.payment_method` is set to `play_store`.\n\nPath Parameter\n--------------\n\n`{in_app_subscription_app_id}`: The handle created by Chargebee for your Apple App Store or Google Play Store app. It can be obtained from the Chargebee web app.\nThe following are instructions to obtain the value of the path parameter for the Apple App Store and Google Play Store.\n\n* **Apple App Store** : To obtain the value for `{in_app_subscription_app_id}`, click **View Keys** within the **Sync Overview** page of the web app and use the value of generated **App ID** for this parameter. See detailed steps [here](https://www.chargebee.com/docs/1.0/mobile-app-store-product-iap.html#connection-keys_app-id).\n* **Google Play Store** : To obtain the value for `{in_app_subscription_app_id}`, click **Set up notifications** within the **Sync Overview** page of the web app and use the value of generated **App ID** for this parameter. See detailed steps [here](https://www.chargebee.com/docs/1.0/mobile-playstore-notifications.html#app-id).\n",
        operationId: 'import_receipt',
        security: [{ BasicAuth: [] }],
      },
    },
  )
  .post(
    '/in_app_subscriptions/:in-app-subscription-app-id/import_subscription',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: InAppSubscriptionsModel.import_subscription_without_receiptParams,
      headers: InAppSubscriptionsModel.import_subscription_without_receiptHeaders,
      body: InAppSubscriptionsModel.import_subscription_without_receiptBody,
      response: {
        200: InAppSubscriptionsModel.import_subscription_without_receiptResponse200,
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
        tags: ['in_app_subscriptions'],
        summary: 'Import subscription without receipt',
        description:
          "The Import Subscriptions endpoint is a Chargebee API that allows you to import historic In-App Subscriptions without using a valid Apple App Store receipt. This endpoint is useful if you do not have access to the receipt data which is required for the [Import Receipt](/docs/api/in_app_subscriptions/import-receipt) API.\nWith this API, you can import subscriptions and corresponding invoices for historic In-App purchases. The API returns the [in-app-subscriptions object](/docs/api/in_app_subscriptions/in-app-subscription-object) once the historic subscription is successfully imported into Chargebee.  \n**Note**:\n\n* Subscriptions cannot be imported from the Google Play Store without a receipt or token. Therefore; Chargebee does not allow you to use this API for the Google Play Store.\n* Enable V1 notifications in the Apple App Store for subscriptions created without receipts. Chargebee depends on receipt data to update subscription statuses. Apple's V2 notifications do not have receipt information; therefore, Chargebee cannot process V2 notifications for subscriptions imported without receipts. Learn more about [app store notifications](/docs/api/in_app_purchase_events) and [notification URL configuration](https://www.chargebee.com/docs/mobile-app-store-product-iap.html#connection-keys_notification-url).\n\n### Apple App Store\n\nThis section provides details of the Import Subscription operation when performed for the Apple App Store. This API creates a historic subscription if the incoming subscription is unknown. For a known subscription, it creates an invoice for the mentioned period.  \n**Important**\n\n* [Integrate Chargebee](https://www.chargebee.com/docs/mobile-app-store-connect.html#connnect-with-your-chargebee-site) with your Apple App Store account using your shared secret from Apple.\n\n* It is strongly recommended to use this endpoint to create a historic In-App subscription only.\n\n* You must import App Store products using Chargebee's user interface before importing receipts using this API.\n\nChargebee validates the application ID with Apple App Store and does the following once validation succeeds:\n\n#### Subscription\n\n1. Import the subscription from the `latest_receipt_info` array from Apple and a new subscription is imported for the item-price.\n\n   **Note:** The subscription is not imported if it already exists in Chargebee but we will import the associated invoice using the subscription\\[transaction_id\\] in the payload.\n\n2. Each subscription imported has the following attribute set:\n\n   * `id` set to `subscription[id]` . This `subscription[id]` is `original_transaction_id` in the receipts.\n\n   * `start_date` set to `subscription[start_date]`. You need to provide this information from the oldest `Latest_receipt_info.purchase_date_ms`.\n\n   * `term_start` set to `subscription[term_start]`. You need to provide this information from the oldest `Latest_receipt_info.purchase_date_ms)`.\n\n   * `term_end` set to `subscription[term_end]`. You need to provide this information from the oldest `Latest_receipt_info.expires_date_ms`.\n\n   * `item_price_id` set to `subscription[product_id] + subscription[currency_code].` You need to provide this information from the `Latest_receipt_info.product_id`.\n\n   * Chargebee records the subscription in a **Trial** state if the `is_trial_period` is `true`.\n\n   * Chargebee records the subscription in a **Canceled** state if the `term_end` is less than the `System.currentTime()`.\n\n#### Invoice for the subscription\n\n1. The payment is recorded against the subscription invoice.\n\n* Imported invoice has the `subscription_id` set to `original_transaction_id`. **Transactions for the invoice**\n\n1. The associated transaction is updated with the following details:\n\n* The `transaction.reference_number` is set to the `transaction_id` of the payment.\n\n* The `transaction.payment_method` is set to `apple_store`.\n\n#### Path Parameter\n\nin_app_subscription_app_id  \nrequired, string\n\nThe handle created by Chargebee for your App Store app. It can be obtained from within the Chargebee web app. To obtain the value of `in_app_subscription_app_id` for the Apple App Store, click **View Keys** within the **Sync Overview** page of the web app, and use the value of generated **App ID** for this parameter. See detailed steps [here](https://www.chargebee.com/docs/mobile-app-store-product-iap.html#connection-keys_app-id).\n",
        operationId: 'import_subscription_without_receipt',
        security: [{ BasicAuth: [] }],
      },
    },
  )
  .post(
    '/in_app_subscriptions/:in-app-subscription-app-id/process_purchase_command',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: InAppSubscriptionsModel.process_purchase_commandParams,
      headers: InAppSubscriptionsModel.process_purchase_commandHeaders,
      body: InAppSubscriptionsModel.process_purchase_commandBody,
      response: {
        200: InAppSubscriptionsModel.process_purchase_commandResponse200,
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
        tags: ['in_app_subscriptions'],
        summary: 'Process purchase command',
        description:
          "Verifies an in-app purchase made by your customer and creates a subscription in Chargebee.  \n**Note:**\nIf App Store or Play Store products have not been imported to Chargebee and this API is invoked, Chargebee will automatically create plans that correspond to the store product IDs. However, if historical subscriptions are to be imported using the [import receipt](/docs/api/in_app_subscriptions/import-receipt) API, importing products is mandatory. [Learn more](https://www.chargebee.com/docs/billing/2.0/mobile-subscriptions/mobile_subscriptions_manage).  \nApple App Store  \nThis section provides details of the Process Purchase Command operation when performed for the Apple App Store. This API processes only the latest in-app transaction on the receipt. Sync historical subscriptions into Chargebee using [bulk import](https://www.chargebee.com/docs/2.0/mobile-app-store-product-iap.html#import-in-app-purchase-receipts) of In-App Purchase receipts.  \n**Important**\n\n* [Integrate Chargebee](https://www.chargebee.com/docs/mobile-app-store-connect.html#connnect-with-your-chargebee-site) with your Apple App Store account using your shared secret from Apple.\n* It is strongly recommended to use this endpoint to notify Chargebee of **new** purchases only.\n* For updates to existing subscriptions, we recommend that you configure Apple App Store to send server notifications to Chargebee.\n\nChargebee validates the `receipt` with Apple App Store and does the following once validation succeeds:\n\n1. Look for [item_family.id](/docs/api/item_families/item_family-object#id) that matches the value Apple-App-Store, and create such a product family if not found.\n2. Look for [item.id](/docs/api/items/item-object#id) that matches `product[id]` and if not found, create such a plan-item under the item family described in the previous step.\n3. Look for [item_price.id](/docs/api/item_prices/item_price-object#id) that matches the concatenation of `product[id]` and `product[currency_code]`, and if not found, create such an item price under the item described in the previous step.\n4. Create/update a subscription:\n\n* If the receipt is for a new purchase, a new subscription is created for the plan-item price described in the previous step. The subscription has the following details:\n\n* `id` set to [original_transaction_id](https://developer.apple.com/documentation/appstorereceipts/original_transaction_id?language=objc)\n\n* `start_date` set to [responseBody.Latest_receipt_info.purchase_date_ms](https://developer.apple.com/documentation/appstorereceipts/responsebody/latest_receipt_info?language=objc)\n\n* `current_term_end` set to `responseBody.Latest_receipt_info.expires_date_ms`\n\n* Instead, if the receipt belongs to an existing subscription in Chargebee, it is updated to reflect the current state of the subscription at Apple.\n\n1. The payment is recorded against the subscription invoice. The associated transaction is updated with the following details:\n\n* The [transaction.reference_number](/docs/api/transactions/transaction-object#reference_number) is set to the [transaction_id](https://developer.apple.com/documentation/appstorereceipts/transaction_id?language=objc) of the payment.\n* The [transaction.payment_method](/docs/api/transactions/transaction-object#payment_method) is set to `apple_pay`.  \nGoogle Play Store  \nThis section provides details of the Process Purchase Command operation when performed for the Google Play Store. This API processes only the latest in-app transaction using the purchase token.  \n**Important**\n\n* [Integrate Chargebee](https://www.chargebee.com/docs/2.0/mobile-playstore-connect.html#chargebee-configuration) with your Google Play Store account using the service account credentials JSON.\n* It is strongly recommended to use this endpoint to notify Chargebee of **new** purchases only.\n* For updates to existing subscriptions, we recommend that you configure Chargebee to receive Google's server notifications through pub/sub topic. [Learn more](https://developer.android.com/google/play/billing/getting-ready#setup-pubsub).\n\nChargebee validates the purchase **token** with Google Play Store and does the following once validation succeeds:\n\n1. Look for [item_family.id](/docs/api/item_families/item_family-object#id) that matches the value `Google-Play-Store`, and create such a product family if not found.\n2. Look for [item.id](/docs/api/items/item-object#id) that matches `product[id]` and if not found, create such a [plan-item](/docs/api/items/item-object#type) under the item family described in the previous step.\n3. Look for [item_price.id](/docs/api/item_prices/item_price-object#id) that matches the concatenation of `product[id]` and [priceCurrencyCode](https://developers.google.com/android-publisher/api-ref/rest/v3/purchases.subscriptions?hl=en#SubscriptionPurchase.FIELDS.price_currency_code), and if not found, create such an item price under the item described in the previous step.\n4. Create/update a subscription:\n\n* If this token is for a new purchase, a new subscription is created for the plan-item price described in the previous step. The subscription has the following details:\n\n* `id` set to unique identifier generated by Chargebee and mapped to **token** of the [SubscriptionPurchase](https://developers.google.com/android-publisher/api-ref/rest/v3/purchases.subscriptions?hl=en) object from Google response.\n\n* `start_date` set to `SubscriptionPurchase.startTimeMillis`.\n\n* `current_term_end` set to `SubscriptionPurchase.expiryTimeMillis`.\n\n* Instead, if the token belongs to an existing subscription in Chargebee, it is updated to reflect the current state of the subscription at Google.\n\n1. The payment is recorded against the subscription invoice. The associated transaction is updated with the following details:\n\n* The [transaction.reference_number](/docs/api/transactions/transaction-object#reference_number) is set to the [orderId](https://developers.google.com/android-publisher/api-ref/rest/v3/purchases.subscriptions?hl=en#SubscriptionPurchase.FIELDS.order_id) of the payment.\n* The [transaction.payment_method](/docs/api/transactions/transaction-object#payment_method) is set to `play_store`.\n\nPath Parameter\n--------------\n\n`{in_app_subscription_app_id}`: The handle created by Chargebee for your Apple App Store or Google Play Store app. It can be obtained from the Chargebee web app.\n\nThe following are instructions to obtain the value of the path parameter for the Apple App Store and Google Play Store.\n\n* **Apple App Store** : To obtain the value for `{in_app_subscription_app_id}`, click **View Keys** within the **Sync Overview** page of the web app and use the value of generated **App ID** for this parameter. See detailed steps [here](https://www.chargebee.com/docs/1.0/mobile-app-store-product-iap.html#resource-id).\n* **Google Play Store** : To obtain the value for `{in_app_subscription_app_id}`, click **Set up notifications** within the **Sync Overview** page of the web app and use the value of generated **App ID** for this parameter. See detailed steps [here](https://www.chargebee.com/docs/1.0/mobile-playstore-notifications.html#app-id).\n",
        operationId: 'process_purchase_command',
        security: [{ BasicAuth: [] }],
      },
    },
  )
