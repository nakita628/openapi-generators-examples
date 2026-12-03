import { Elysia, t } from 'elysia'
import { V1Model } from './model'

export const v1 = new Elysia()
  .get('/v1/accounts', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getAccountsResponse200, 401: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'List all fire.com Accounts',
      description:
        'Returns all your fire.com Accounts. Ordered by Alias ascending. Can be paginated.',
      operationId: 'getAccounts',
    },
  })
  .post('/v1/accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.addAccountBody,
    response: { 201: V1Model.addAccountResponse201 },
    detail: {
      tags: ['Accounts'],
      summary: 'Add a new account',
      description:
        'Creates a new fire.com account.\n\n**Please note there is a charge associated with creating a new account.**\n',
      operationId: 'addAccount',
    },
  })
  .get('/v1/accounts/:ican', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAccountByIdParams,
    response: { 200: V1Model.getAccountByIdResponse200, 401: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Retrieve the details of a fire.com Account',
      description: 'You can retrieve the details of a fire.com Account by its `ican`.',
      operationId: 'getAccountById',
    },
  })
  .get('/v1/accounts/:ican/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTransactionsByIdv1Params,
    query: V1Model.getTransactionsByIdv1Query,
    response: { 200: V1Model.getTransactionsByIdv1Response200 },
    detail: {
      tags: ['Transactions'],
      summary: 'List transactions for an account (v1)',
      description:
        'Retrieve a list of transactions against an account. Recommended to use the v3 endpoint instead.',
      operationId: 'getTransactionsByIdv1',
    },
  })
  .get('/v1/accounts/:ican/transactions/filter', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTransactionsFilteredByIdParams,
    query: V1Model.getTransactionsFilteredByIdQuery,
    response: { 200: V1Model.getTransactionsFilteredByIdResponse200 },
    detail: {
      tags: ['Transactions'],
      summary: 'Filtered list of transactions for an account (v1)',
      description:
        'Retrieve a filtered list of transactions against an account. Recommended to use the v3 endpoint instead.\n* `dateRangeFrom` - A millisecond epoch time specifying the date range start date.\n* `dateRangeTo` - A millisecond epoch time specifying the date range end date.\n* `searchKeyword` - Search term to filter by from the reference field (`myRef`).\n* `transactionTypes` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.\n* `offset` - The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.\n',
      operationId: 'getTransactionsFilteredById',
    },
  })
  .post('/v1/apps', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createApiApplicationBody,
    response: { 200: V1Model.createApiApplicationResponse200 },
    detail: {
      tags: ['API'],
      summary: 'Create a new API Application',
      description: 'Create a new API Application with specified permissions',
      operationId: 'createApiApplication',
    },
  })
  .post('/v1/apps/accesstokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.authenticateBody,
    response: { 200: V1Model.authenticateResponse200 },
    detail: {
      tags: ['Authentication'],
      summary: 'Authenticate with the API.',
      description:
        'Access to the API is by Bearer Tokens. The process is somewhat similar to OAuth2.0, but with some changes to improve security.\n\n  1. You must first log into the firework online application and create a new Application in the Profile > API page. (You will need your PIN digits and 2-Factor Authentication device).\n  \n  2. Give your application a Name and select the scope/permissions you need the application to have (more on Scopes below).\n  \n  3. You will be provided with three pieces of information - the App Refresh Token, Client ID and Client Key. You need to take note of the Client Key when it is displayed - it will not be shown again.\n  \n  \n  You now use these pieces of data to retrieve a short-term Access Token which you can use to access the API. The Access Token expires within a relatively short time, so even if it is compromised, the attacker will not have long to use it. The Client Key is the most important piece of information to keep secret. This should only ever be stored on a backend server, and never in a front end client or mobile app.\n\n\n  **If you ever accidentally reveal the Client Key (or accidentally commit it to Github for instance) it is vital that you log into firework online and delete/recreate the App Tokens as soon as possible. Anyone who has these three pieces of data can access the API to view your data and set up payments from your account (depending on the scope of the tokens).**\n  \n  \n  Once you have the access token, pass it as a header for every call, like so:\n\n  `Authorization: Bearer $ACCESS_TOKEN`\n\n  Whenever it expires, create a new nonce and get a new access token again.\n',
      operationId: 'authenticate',
    },
  })
  .get('/v1/aspsps', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getListOfAspspsQuery,
    response: { 200: V1Model.getListOfAspspsResponse200 },
    detail: {
      tags: ['Open Banking'],
      summary: 'Get list of ASPSPs / Banks',
      description:
        'Returns all ASPSPs (Account Servicing Payment Service Provider) / banks. The list can be filtered by currency. You will need to enable the `PERM_BUSINESS_GET_ASPSPS` permission to use this endpoint.\n***This endpoint is only required if you intend to host the “Select ASPSP / bank” page yourself.***\n',
      operationId: 'getListOfAspsps',
    },
  })
  .get('/v1/batches', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getBatchesQuery,
    response: { 200: V1Model.getBatchesResponse200 },
    detail: {
      tags: ['Payment Batches'],
      summary: 'List batches',
      description: 'Returns the list of batch with the specified types and statuses.\n',
      operationId: 'getBatches',
    },
  })
  .post('/v1/batches', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createBatchPaymentBody,
    response: { 200: V1Model.createBatchPaymentResponse200 },
    detail: {
      tags: ['Payment Batches'],
      summary: 'Create a new batch of payments',
      description:
        'The fire.com API allows businesses to automate payments between their accounts or to third parties across the UK and Europe.\n\nFor added security, the API can only set up the payments in batches. These batches must be approved by an authorised user via the firework mobile app.\n\n\nThe process is as follows:\n\n**1.**Create a new batch\n\n**2.**Add payments to the batch\n\n**3.**Submit the batch for approval\n\nOnce the batch is submitted, the authorised users will receive notifications to their firework mobile apps. They can review the contents of the batch and then approve or reject it. If approved, the batch is then processed. You can avail of enhanced security by using Dual Authorisation to verify payments if you wish. Dual Authorisation can be enabled by you when setting up your API application in firework online.\n\n**Batch Life Cycle Events**\n\nA batch webhook can be specified to receive details of all the payments as they are processed. This webhook receives notifications for every event in the batch lifecycle.\n\nThe following events are triggered during a batch:\n\n**batch.opened:** Contains the details of the batch opened. Checks that the callback URL exists - unless a HTTP 200 response is returned, the callback URL will not be configured.\n\n**batch.item-added:** Details of the item added to the batch\n\n**batch.item-removed:** Details of the item removed from the batch\n\n**batch.cancelled:** Notifies that the batch was cancelled.\n\n**batch.submitted:** Notifes that the batch was submitted\n\n**batch.approved:** Notifies that the batch was approved.\n\n**batch.rejected:** Notifies that the batch was rejected.\n\n**batch.failed:** Notifies that the batch failed - includes the details of the failure (insufficient funds etc)\n\n**batch.completed:** Notifies that the batch completed successfully. Includes a summary.\n\nPush notifications are sent to the firework mobile app for many of these events too - these can be configured from within the app.\n\nThis is the first step in creating a batch payment.\n',
      operationId: 'createBatchPayment',
    },
  })
  .get('/v1/batches/:batchUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDetailsSingleBatchParams,
    response: { 200: V1Model.getDetailsSingleBatchResponse200 },
    detail: {
      tags: ['Payment Batches'],
      summary: 'Get details of a single Batch',
      description: 'Returns the details of the batch specified in the API endpoint - {batchUuid}.',
      operationId: 'getDetailsSingleBatch',
    },
  })
  .put('/v1/batches/:batchUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.submitBatchParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Payment Batches'],
      summary: 'Submit a batch for approval',
      description:
        'Submits the Batch (for approval in the case of a **BANK_TRANSFER**). If this is an **INTERNAL_TRANSFER** batch, the transfers are immediately queued for processing. If this is a **BANK_TRANSFER** batch, this will trigger requests for approval to the firework mobile apps of authorised users. Once those users approve the batch, it is queued for processing.\n\nYou can only submit a batch while it is in the OPEN state.\n',
      operationId: 'submitBatch',
    },
  })
  .delete('/v1/batches/:batchUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.cancelBatchPaymentParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Batches'],
      summary: 'Cancel a batch',
      description:
        'Cancels the Batch. You can only cancel a batch before it is submitted for approval (while it is in the OPEN state).',
      operationId: 'cancelBatchPayment',
    },
  })
  .get('/v1/batches/:batchUuid/approvals', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getListofApproversForBatchParams,
    response: { 200: V1Model.getListofApproversForBatchResponse200 },
    detail: {
      tags: ['Payment Batches'],
      summary: 'List Approvers for a Batch',
      description: 'Returns a list of approvers for this batch.',
      operationId: 'getListofApproversForBatch',
    },
  })
  .get('/v1/batches/:batchUuid/banktransfers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getItemsBatchBankTransferParams,
    query: V1Model.getItemsBatchBankTransferQuery,
    response: { 200: V1Model.getItemsBatchBankTransferResponse200 },
    detail: {
      tags: ['Payment Batches'],
      summary: 'List items in a Batch',
      description: 'Returns a paginated list of items in the specified batch.',
      operationId: 'getItemsBatchBankTransfer',
    },
  })
  .post('/v1/batches/:batchUuid/banktransfers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.addBankTransferBatchPaymentParams,
    body: V1Model.addBankTransferBatchPaymentBody,
    response: { 200: V1Model.addBankTransferBatchPaymentResponse200 },
    detail: {
      tags: ['Payment Batches'],
      summary: 'Add a bank transfer payment to the batch.',
      description:
        'There are two ways to process bank transfers - by Payee ID (**Mode 1**) or by Payee Account Details (**Mode 2**).\n\n**Mode 1:** Use the payee IDs of existing approved payees set up against your account. These batches can be approved in the normal manner.\n\n**Mode 2:** Use the account details of the payee. In the event that these details correspond to an existing approved payee, the batch can be approved as normal. If the account details are new, a batch of New Payees will automatically be created. This batch will need to be approved before the Payment batch can be approved. These payees will then exist as approved payees for future batches.\n',
      operationId: 'addBankTransferBatchPayment',
    },
  })
  .delete('/v1/batches/:batchUuid/banktransfers/:itemUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteBankTransferBatchPaymentParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Batches'],
      summary: 'Remove a Payment from the Batch (Bank Transfers)',
      description:
        'Removes a Payment from the Batch (Bank Transfers). You can only remove payments before the batch is submitted for approval (while it is in the OPEN state).',
      operationId: 'deleteBankTransferBatchPayment',
    },
  })
  .get('/v1/batches/:batchUuid/internaltransfers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getItemsBatchInternalTrasnferParams,
    query: V1Model.getItemsBatchInternalTrasnferQuery,
    response: { 200: V1Model.getItemsBatchInternalTrasnferResponse200 },
    detail: {
      tags: ['Payment Batches'],
      summary: 'List items in a Batch',
      description: 'Returns a paginated list of items in the specified batch.',
      operationId: 'getItemsBatchInternalTrasnfer',
    },
  })
  .post('/v1/batches/:batchUuid/internaltransfers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.addInternalTransferBatchPaymentParams,
    body: V1Model.addInternalTransferBatchPaymentBody,
    response: { 200: V1Model.addInternalTransferBatchPaymentResponse200 },
    detail: {
      tags: ['Payment Batches'],
      summary: 'Add an internal transfer payment to the batch',
      description:
        'Simply specify the source account, destination account, amount and a reference.',
      operationId: 'addInternalTransferBatchPayment',
    },
  })
  .delete('/v1/batches/:batchUuid/internaltransfers/:itemUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteInternalTransferBatchPaymentParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Batches'],
      summary: 'Remove a Payment from the Batch (Internal Transfer)',
      description:
        'Removes a Payment from the Batch (Internal Transfer). You can only remove payments before the batch is submitted for approval (while it is in the OPEN state).',
      operationId: 'deleteInternalTransferBatchPayment',
    },
  })
  .get('/v1/cards', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getListofCardsResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Cards'],
      summary: 'View List of Cards.',
      description: 'Returns a list of cards related to your fire.com account.',
      operationId: 'getListofCards',
    },
  })
  .post('/v1/cards', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createNewCardBody,
    response: { 200: V1Model.createNewCardResponse200 },
    detail: {
      tags: ['Cards'],
      summary: 'Create a new debit card.',
      description:
        'You can create multiple debit cards which can be linked to your fire.com accounts.',
      operationId: 'createNewCard',
    },
  })
  .post('/v1/cards/:cardId/block', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.blockCardParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Cards'],
      summary: 'Block a card',
      description:
        'Updates status of an existing card to block which prevents any transactions being carried out with that card.',
      operationId: 'blockCard',
    },
  })
  .get('/v1/cards/:cardId/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getListofCardTransactionsParams,
    query: V1Model.getListofCardTransactionsQuery,
    response: { 200: V1Model.getListofCardTransactionsResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Cards'],
      summary: 'List Card Transactions.',
      description: 'Returns a list of cards transactions related to your fire.com card.',
      operationId: 'getListofCardTransactions',
    },
  })
  .post('/v1/cards/:cardId/unblock', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.unblockCardParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Cards'],
      summary: 'Unblock a card',
      description:
        'Updates status of an existing card to unblock which means that transactions can be carried out with that card.',
      operationId: 'unblockCard',
    },
  })
  .get('/v1/directdebits', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getDirectDebitsForMandateUuidQuery,
    response: { 200: V1Model.getDirectDebitsForMandateUuidResponse200 },
    detail: {
      tags: ['Direct Debits'],
      summary: 'Get all DD payments associated with a direct debit mandate',
      description:
        'Retrieve all direct debit payments associated with a direct debit mandate.\nThe permision needed to access this endpoint is PERM_BUSINESS_GET_DIRECT_DEBITS\n',
      operationId: 'getDirectDebitsForMandateUuid',
    },
  })
  .get('/v1/directdebits/:directDebitUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDirectDebitByUuidParams,
    response: { 200: V1Model.getDirectDebitByUuidResponse200 },
    detail: {
      tags: ['Direct Debits'],
      summary: 'Get the details of a direct debit',
      description:
        'Retrieve all details of a single direct debit collection/payment, whether successful or not.\nThe permision needed to access this endpoint is **PERM_BUSINESS_GET_DIRECT_DEBIT**\n',
      operationId: 'getDirectDebitByUuid',
    },
  })
  .post('/v1/directdebits/:directDebitUuid/reject', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.rejectDirectDebitParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Direct Debits'],
      summary: 'Reject a direct debit payment',
      description:
        'This endpoint allows you to reject a direct debit payment where the status is still set to RECEIVED.\nPermission name PERM_BUSINESS_POST_DIRECT_DEBIT_REJECT\n',
      operationId: 'rejectDirectDebit',
    },
  })
  .get('/v1/mandates', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getDirectDebitMandatesResponse200 },
    detail: {
      tags: ['Direct Debits'],
      summary: 'List all direct debit mandates',
      description: 'The permision needed to access this endpoint is PERM_BUSINESS_GET_MANDATES\n',
      operationId: 'getDirectDebitMandates',
    },
  })
  .get('/v1/mandates/:mandateUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getMandateParams,
    response: { 200: V1Model.getMandateResponse200 },
    detail: {
      tags: ['Direct Debits'],
      summary: 'Get direct debit mandate details',
      description:
        'Retrieve all details for a direct debit mandate.\nThe permision needed to access this endpoint is PERM_BUSINESS_GET_MANDATE\n',
      operationId: 'getMandate',
    },
  })
  .post('/v1/mandates/:mandateUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateMandateAliasParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Direct Debits'],
      summary: 'Update a direct debit mandate alias',
      description:
        'Update Direct Debit Mandate Alias\nThe permision needed to access this endpoint is PERM_BUSINESS_PUT_MANDATE\n',
      operationId: 'updateMandateAlias',
    },
  })
  .post('/v1/mandates/:mandateUuid/activate', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.activateMandateParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Direct Debits'],
      summary: 'Activate a direct debit mandate',
      description:
        'This endpoint can only be used to activate a direct debit mandate when it is in the status REJECT_REQUESTED (even if the account has direct debits disabled). This action will also enable the account for direct debits if it was previously set to be disabled.\nThe permision needed to access this endpoint is PERM_BUSINESS_POST_MANDATE_ACTIVATE\n',
      operationId: 'activateMandate',
    },
  })
  .post('/v1/mandates/:mandateUuid/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.cancelMandateByUuidParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Direct Debits'],
      summary: 'Cancel a direct debit mandate',
      description:
        'This endpoint allows you to cancel a direct debit mandate.\nThe permision needed to access this endpoint is PERM_BUSINESS_POST_MANDATE_CANCEL\n',
      operationId: 'cancelMandateByUuid',
    },
  })
  .get('/v1/payees', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getPayeesResponse200 },
    detail: {
      tags: ['Payee Bank Accounts'],
      summary: 'List all Payee Bank Accounts',
      description:
        'Returns all your payee bank accounts. \n\nOrdered by payee name ascending. \n\nCan be paginated.\n',
      operationId: 'getPayees',
    },
  })
  .post('/v1/paymentrequests', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.newPaymentRequestBody,
    response: { 200: V1Model.newPaymentRequestResponse200 },
    detail: {
      tags: ['Open Banking'],
      summary: 'Create a Fire Open Payment request',
      description:
        'Fire Open Payments is a feature of the fire.com business account that leverages Open Banking to allow your customers to pay you via bank transfer and to reconcile those payments as they are received into your fire.com GBP or EUR account.\n\nTo set up each Fire Open Payment you first need to create a payment request. This contains the details of the payment such as the amount, destination account, description as well as various other specific fields that you want to associate with the payment. The payment request is represented as a URL with a unique code which can then be incorporated into an eCommerce shopping cart as an alternative form of payment. For example, you can put “Pay by Bank” on your website along with “Pay by Card” and “Pay by PayPal”. It can also be distributed by a variety of means such as by email, SMS, WhatsApp, encoded as a QR code, NFC tag, etc.\n\nConsumers confirm the payment details such as the amount are correct, select their bank and authorise the payment. Payments can be made from all major UK banks.\n\nThe funds are settled into your fire.com account, fully reconciled, with your specified fields provided.\n\nThere are two implementation options you can use to display payment pages with Fire Open Payments.\n1. **Hosted Payment Pages:** fire.com hosts the payment pages - this option allows you to re-direct your customer to the hosted fire.com payment pages displaying the payment details confirmation, bank selection, consent and response pages.\n2. **Integrated Payment Pages:** You host the payments page yourself - this option allows you to have control of the UI and UX for displaying the payment details confirmation, bank selection and response pages. Once the response is received, fire.com can re-direct the payer back to your website.\n\n## Hosted Payment Pages Option\n![Image](https://fire.com/docs/images/fop-hosted-flow.png)\n\nThe payer is brought through 5 stages to complete the payment:\n1. **View Payment Details page:** The payer must first be clear on the amount of the payment, who they are paying and the reason for the payment.\n2. **Select Bank / Account Provider page:** The payer then selects their bank. Again this step is offered as part of the fire.com payment UI.\n3. **Consent page:**  The payer must provide consent to the PISP (fire.com) prior to authorising the payment. This is a regulatory requirement, this page must be hosted by fire.com.\n4. **Authenticate and Authorise Payment:** The payer will be redirected to their bank’s online site or mobile banking app. After authenticating, the details of the payment will be displayed, and the payer will authorise the payment.\n5. **Response page:** It is a regulatory requirement that the PISP (fire.com) display the results of the payment and provide the same information that would be provided if the payer had made the payment via their banking application. fire.com must display this page, before optionally redirecting the payer back to your website.\n\nTo implement the hosted Fire Open Payments option you need to do the following:\n1. You can create a new Fire Open Payment request either within Firework Online or via the API.\n2. Create your new API application with the appropriate permissions required in Firework Online, as outlined in the “Authentication” steps. The permissions needed are:\n    - “Create a Payment Request”\n    - “Get Payment Details”\n\n3. Use the Refresh Token, Client ID and Client Key to create an access token as outlined in the “Authentication” steps.\n4. On your website, create a “Pay by Bank” button alongside your other available payment methods, such as Cards and PayPal.\n5. After the user clicks on “Pay by Bank”, you need to create a new Fire Open Payment request as outlined in the “Create a Fire Open Payment” steps. The Create a Fire Open Payment request endpoint returns a unique code for the payment request.\n6. Create a URL using the code returned in this format: `https://payments.fire.com/{code}` and redirect your customer to this page.\n7. fire.com will host all the pages that the customer needs to review and authorise the payment. fire.com will will return the paymentUUID of the successful or failed transaction to the returnUrl that you supplied when creating the Fire Open Payment request. fire.com can also optionally send a “webhook” to your website notifying you of the transaction’s outcome.\n8. Once fire.com responds with the paymentUUID and/or the webhook to your website, you need to call the “Get Payment Details” endpoint to get the details of the transaction. This will let you know whether the transaction was successful or not. You can set up the “Payment Request Payment Authorised” webhook to notify you once the payment is authorised or cancelled.\n9. The funds will be received into your GBP or EUR account. Funding will typically be within 6 business hours.\n\nOnce the code is returned the payment can be viewed and paid by going to the following URL: `https://payments.fire.com/{code}`\n\nThis request creates a new Fire Open Payment Payment. A code is returned that can be shared to your customers as a URL by any channel you wish.\nYou will need to enable the `PERM_BUSINESS_POST_PAYMENT_REQUEST` permission to use this endpoint.\n',
      operationId: 'newPaymentRequest',
    },
  })
  .get('/v1/payments/:paymentUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPaymentDetailsParams,
    response: { 200: V1Model.getPaymentDetailsResponse200 },
    detail: {
      tags: ['Open Banking'],
      summary: 'Get Payment Details',
      description:
        'Returns the details of a specific payment.\n\nAs the customer goes through the process of making the payment the status of the payment will change.\n\n* `AWAITING_AUTHORISATION` -This is the initial status of all your payments.\n* `AUTHORISED` - This is the status that your payment is set to after the customer has authorised the payment with their ASPSP / bank.\n* `AWAITING_MULTI_AUTHORISATION` - Some business accounts such as charities require dual authorisation.\n* `NOT_AUTHORISED` - Either your customer clicked on cancel or the payment was rejected by their ASPSP / bank.\n* `PENDING` - This is the status that your payment is set to after the customer has authorised the payment with their ASPSP / bank but the bank may want to carry out another check before funding the transaction.\n* `PAID` - Funds were received into your fire.com GBP or EUR account from your customer’s ASPSP / bank.\n\n\nYou will need to enable the `PERM_BUSINESS_GET_PAYMENT` permission to use this endpoint.\n',
      operationId: 'getPaymentDetails',
    },
  })
  .get('/v1/user/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getUserParams,
    response: { 200: V1Model.getUserResponse200 },
    detail: {
      tags: ['Users'],
      summary: 'Returns details of a specific fire.com user.',
      description: 'You can retrieve the details of a specific fire.com user',
      operationId: 'getUser',
    },
  })
  .get('/v1/users', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getUsersResponse200 },
    detail: {
      tags: ['Users'],
      summary: 'Returns list of all users on your fire.com account',
      description: 'You can retrieve the details of all fire.com users on your acount.',
      operationId: 'getUsers',
    },
  })
