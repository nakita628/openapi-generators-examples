import { Elysia, t } from 'elysia'
import {
  CommonResponseTypeSchema,
  GETPaymentRunCollectionTypeSchema,
  GETPaymentRunDataArrayResponseSchema,
  GETPaymentRunDataElementResponseSchema,
  GETPaymentRunDataTransactionElementResponseSchema,
  GETPaymentRunSummaryResponseSchema,
  GETPaymentRunSummaryTotalValuesSchema,
  GETPaymentRunTypeSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    CommonResponseType: CommonResponseTypeSchema,
    GETPaymentRunCollectionType: GETPaymentRunCollectionTypeSchema,
    GETPaymentRunDataArrayResponse: GETPaymentRunDataArrayResponseSchema,
    GETPaymentRunDataElementResponse: GETPaymentRunDataElementResponseSchema,
    GETPaymentRunDataTransactionElementResponse: GETPaymentRunDataTransactionElementResponseSchema,
    GETPaymentRunSummaryResponse: GETPaymentRunSummaryResponseSchema,
    GETPaymentRunSummaryTotalValues: GETPaymentRunSummaryTotalValuesSchema,
    GETPaymentRunType: GETPaymentRunTypeSchema,
  })
  .get('/v1/accounting-codes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.GET_AllAccountingCodesQuery,
    headers: V1Model.GET_AllAccountingCodesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting Codes'],
      summary: 'List all accounting codes',
      description:
        'This reference describes how to query all accounting codes in your chart of accounts through the REST API.',
      operationId: 'GET_AllAccountingCodes',
    },
  })
  .post('/v1/accounting-codes', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_AccountingCodeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting Codes'],
      summary: 'Create an accounting code',
      description:
        'This reference describes how to create a new accounting code through the REST API. \nThe accounting code will be active as soon as it has been created.\n\n## Prerequisites\n  If you have Zuora Finance enabled on your tenant, you must have the  Configure Accounting Codes permission. \n',
      operationId: 'POST_AccountingCode',
    },
  })
  .get('/v1/accounting-codes/:ac-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_AccountingCodeParams,
    headers: V1Model.GET_AccountingCodeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting Codes'],
      summary: 'Retrieve an accounting code',
      description: 'This reference describes how to query an accounting code through the REST API.',
      operationId: 'GET_AccountingCode',
    },
  })
  .put('/v1/accounting-codes/:ac-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_AccountingCodeParams,
    headers: V1Model.PUT_AccountingCodeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting Codes'],
      summary: 'Update an accounting code',
      description:
        'This reference describes how to update an existing accounting code through the REST API.\n## Prerequisites\n  If you have Zuora Finance enabled on your tenant, you must have the  Manage Accounting Code permission. \n## Limitations\nYou can only update accounting codes that are not already associated with any transactions.\n',
      operationId: 'PUT_AccountingCode',
    },
  })
  .delete('/v1/accounting-codes/:ac-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.DELETE_AccountingCodeParams,
    headers: V1Model.DELETE_AccountingCodeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting Codes'],
      summary: 'Delete an accounting code',
      description:
        'This reference describes how to delete an accounting code through the REST API.\n## Prerequisites\nIf you have Zuora Finance enabled on your tenant, then you must have the Delete Unused Accounting Code permission.\n## Limitations\nYou can only delete accounting codes that have never been associated with any transactions. An accounting code must be deactivated before you can delete it.\n',
      operationId: 'DELETE_AccountingCode',
    },
  })
  .put('/v1/accounting-codes/:ac-id/activate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_ActivateAccountingCodeParams,
    headers: V1Model.PUT_ActivateAccountingCodeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting Codes'],
      summary: 'Activate an accounting code',
      description:
        'This reference describes how to activate an accounting code through the REST API.\n\nPrerequisites\n-------------\nIf you have Zuora Finance enabled on your tenant, you must have the Manage Accounting Code permission. \n',
      operationId: 'PUT_ActivateAccountingCode',
    },
  })
  .put('/v1/accounting-codes/:ac-id/deactivate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_DeactivateAccountingCodeParams,
    headers: V1Model.PUT_DeactivateAccountingCodeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting Codes'],
      summary: 'Deactivate an accounting code',
      description:
        'This reference describes how to deactivate an accounting code through the REST API.\n\n## Prerequisites\nIf you have Zuora Finance enabled on your tenant, you must have the Manage Accounting Code permission.\n## Limitations\nYou can only deactivate accounting codes that are not associated with any transactions. \nYou cannot disable accounting codes of type AccountsReceivable.\n',
      operationId: 'PUT_DeactivateAccountingCode',
    },
  })
  .get('/v1/accounting-periods', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.GET_AllAccountingPeriodsQuery,
    headers: V1Model.GET_AllAccountingPeriodsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting Periods'],
      summary: 'List all accounting periods',
      description: 'Retrieves all accounting periods on your tenant.',
      operationId: 'GET_AllAccountingPeriods',
    },
  })
  .post('/v1/accounting-periods', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_AccountingPeriodHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting Periods'],
      summary: 'Create an accounting period',
      description:
        'Creates an accounting period.\nPrerequisites\n-------------\n* You must have Zuora Finance enabled on your tenant.\n* You must have the Create Accounting Period user permission.\n\nLimitations\n-----------\n* When creating the first accounting period on your tenant, the start date must be equal to or earlier than the date of the earliest transaction on the tenant.\n* Start and end dates of accounting periods must be contiguous. For example, if one accounting period ends on January 31, the next period must start on February 1.\n* If you have the Revenue Recognition Package and have enabled the "Monthly recognition over time" revenue recognition model, the accounting period start date and end date must be on the first day and last day of the month, respectively. Note that the start and end dates do not necessarily have to be in the same month.',
      operationId: 'POST_AccountingPeriod',
    },
  })
  .get('/v1/accounting-periods/:ap-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_AccountingPeriodParams,
    headers: V1Model.GET_AccountingPeriodHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting Periods'],
      summary: 'Retrieve an accounting period',
      description:
        'Retrieves an accounting period.\nPrerequisites\n-------------\n\nYou must have Zuora Finance enabled on your tenant.\n',
      operationId: 'GET_AccountingPeriod',
    },
  })
  .put('/v1/accounting-periods/:ap-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_UpdateAccountingPeriodParams,
    headers: V1Model.PUT_UpdateAccountingPeriodHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting Periods'],
      summary: 'Update an accounting period',
      description:
        '\nUpdates an accounting period.\n\nPrerequisites\n-------------\n\n* You must have Zuora Finance enabled on your tenant.\n\n* You must have the Create Accounting Period user permission. See [Finance Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/f_Finance_Roles).\n\nLimitations\n-----------\n\n* You can update the start date of only the earliest accounting period on your tenant. You cannot update the start date of later periods.\n\n* If you update the earliest accounting period, the start date must be equal to or earlier than the date of the earliest transaction on the tenant.\n\n* Start and end dates of accounting periods must be contiguous. For example, if one accounting period ends on January 31, the next period must start on February 1.\n\n* If you have the Revenue Recognition Package and have enabled the "Monthly recognition over time" revenue recognition model, the accounting period start date and end date must be on the first day and last day of the month, respectively. Note that the start and end dates do not necessarily have to be in the same month.\n\n* You cannot update the start date or end date of an accounting period if:\n  * Any revenue has been distributed into the period.\n  * The period has any active journal entries.\n',
      operationId: 'PUT_UpdateAccountingPeriod',
    },
  })
  .delete('/v1/accounting-periods/:ap-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.DELETE_AccountingPeriodParams,
    headers: V1Model.DELETE_AccountingPeriodHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting Periods'],
      summary: 'Delete an accounting period',
      description:
        'Deletes an accounting period.\n\nPrerequisites\n-------------\n\n * You must have Zuora Finance enabled on your tenant.\n\n * You must have the Delete Accounting Period user permission. See [Finance Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/f_Finance_Roles).\n\n\nLimitations\n-----------\n\nThe accounting period to be deleted:\n\n* Must be the most recent accounting period\n\n* Must be an open accounting period\n\n* Must have no revenue distributed into it\n\n* Must not have any active journal entries\n\n* Must not be the open-ended accounting period\n\n* Must not be in the process of running a trial balance\n',
      operationId: 'DELETE_AccountingPeriod',
    },
  })
  .put('/v1/accounting-periods/:ap-id/close', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_CloseAccountingPeriodParams,
    headers: V1Model.PUT_CloseAccountingPeriodHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting Periods'],
      summary: 'Close an accounting period',
      description:
        'Close an accounting period by accounting period ID.\n\nPrerequisites\n-------------\nYou must have Zuora Finance enabled on your tenant. You must have the Manage Close Process and Run Trial Balance user permissions.\n\nLimitations\n-----------\n* The accounting period cannot already be closed.\n* The accounting period cannot be in the process of running a trial balance.\n* All earlier accounting periods must be closed.\n* There must be no required action items for the accounting period. See Reconcile Transactions Before Closing an Accounting Period for more information.\n\nNotes\n-----\nWhen you close an accounting period in Zuora, a trial balance is automatically run for that period. A successful response means only that the accounting period is now closed, but does not mean that the trial balance has successfully completed.',
      operationId: 'PUT_CloseAccountingPeriod',
    },
  })
  .put('/v1/accounting-periods/:ap-id/pending-close', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_PendingCloseAccountingPeriodParams,
    headers: V1Model.PUT_PendingCloseAccountingPeriodHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting Periods'],
      summary: 'Set an accounting period to pending close',
      description:
        'Sets an accounting period to pending close.\n\n\nPrerequisites\n-------------\n\n* You must have Zuora Finance enabled on your tenant.\n* You must have the Manage Close Process and Run Trial Balance user permissions.\n\n            \nLimitations \n -----------\n \n * The accounting period cannot be closed or pending close.\n \n * The accounting period cannot be in the process of running a trial balance.\n \n * All earlier accounting periods must be closed.\n \n \nNotes\n-----\nWhen you set an accounting period to pending close in Zuora, a trial balance is automatically run for that period. A response of `{ "success": true }`  means only that the accounting period status is now pending close, but does not mean that the trial balance has successfully completed. You can use the Get Accounting Period REST API call to view details about the outcome of the trial balance.\n',
      operationId: 'PUT_PendingCloseAccountingPeriod',
    },
  })
  .put('/v1/accounting-periods/:ap-id/reopen', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_ReopenAccountingPeriodParams,
    headers: V1Model.PUT_ReopenAccountingPeriodHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting Periods'],
      summary: 'Reopen an accounting period',
      description:
        'Re-opens an accounting period.\nPrerequisites\n-------------\n* You must have Zuora Finance enabled on your tenant.\n* You must have the Manage Close Process and Run Trial Balance user permissions.\n\nLimitations\n-----------\n* The accounting period must be closed or pending close.\n* You can only re-open an accounting period that is immediately previous to an open period.',
      operationId: 'PUT_ReopenAccountingPeriod',
    },
  })
  .put('/v1/accounting-periods/:ap-id/run-trial-balance', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_RunTrialBalanceParams,
    headers: V1Model.PUT_RunTrialBalanceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting Periods'],
      summary: 'Run trial balance',
      description:
        'Runs the trial balance for an accounting period. \n\nPrerequisites\n-------------\n\n* You must have Zuora Finance enabled on your tenant.\n\n* You must have the Manage Close Process and Run Trial Balance user permissions. See [Finance Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/f_Finance_Roles).\n\n          \nLimitations \n-----------\n \n * The accounting period must be open.\n \n * The accounting period cannot already be in the process of running a trial balance.\n \nNotes\n-----\nThe trial balance is run asynchronously. A response of `{ "success": true }` means only that the trial balance has started processing, but does not mean that the trial balance has successfully completed. You can use the [Get Accounting Period](https://www.zuora.com/developer/api-reference/#operation/GET_AccountingPeriod) REST API call to view details about the outcome of the trial balance.\n',
      operationId: 'PUT_RunTrialBalance',
    },
  })
  .post('/v1/accounts', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_AccountHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Create an account',
      description:
        "Creates a customer account with a payment method, a bill-to contact, and an optional sold-to contact. Request and response field descriptions and sample code are provided. Use this operation to optionally create a subscription, invoice for that subscription, and collect payment through the default payment method. The transaction is atomic; if any part fails for any reason, the entire transaction is rolled back.\n\nThis operation is CORS Enabled, so you can use client-side Javascript to invoke the call. \n\n## Notes\n1. The account is created in active status.  \n2. If the `autoPay` field is set to `true` in the request, you must provide one of the `paymentMethod`, `creditCard`, or `hpmCreditCardPaymentMethodId` field, but not multiple. The one provided becomes the default payment method for this account. If the credit card information is declined or cannot be verified, no account is created.\n3. Customer accounts created with this call are automatically be set to Auto Pay.\n4. If either the `workEmail` or `personalEmail` field is specified, then the account's email delivery preference is automatically set to `true`. (In that case, emails go to the `workEmail` address, if it exists, or else the `personalEmail`.) If neither field is specified, the email delivery preference is automatically set to `false`.\n\n## Defaults for customerAcceptanceDate and serviceActivationDate\nDefault values for **customerAcceptanceDate** and **serviceActivationDate** are set as follows.\n\n|        | serviceActivationDate(SA) specified          | serviceActivationDate (SA) NOT specified  |\n| ------------- |:-------------:| -----:|\n| customerAcceptanceDate (CA) specified      | SA uses value in the request call; CA uses value in the request call| CA uses value in the request call;SA uses CE as default |\n| customerAcceptanceDate (CA) NOT specified      | SA uses value in the request call; CA uses SA as default |   SA and CA use CE as default |\n",
      operationId: 'POST_Account',
    },
  })
  .post('/v1/accounts/billing-documents/files/deletion-jobs', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_BillingDocumentFilesDeletionJobHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Billing Documents'],
      summary: 'Create a job to hard delete billing document files',
      description:
        'Creates an asynchronous job to permanently delete all billing document PDF files for specific accounts. \n\nAfter the deletion job is completed, all billing document PDF files are permanently deleted. To retrieve the status of a deletion job, call [Retrieve a job of hard deleting billing document files](https://www.zuora.com/developer/api-reference/#operation/GET_BillingDocumentFilesDeletionJob).\n\n**Note**: This operation can be used only if you have the Billing user permission "Hard Delete Billing Document Files" enabled. \n',
      operationId: 'POST_BillingDocumentFilesDeletionJob',
    },
  })
  .get('/v1/accounts/billing-documents/files/deletion-jobs/:jobId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_BillingDocumentFilesDeletionJobParams,
    headers: V1Model.GET_BillingDocumentFilesDeletionJobHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Billing Documents'],
      summary: 'Retrieve a job of hard deleting billing document files',
      description:
        'Retrieves information about an asynchronous job of permanently deleting all billing document PDF files for specific accounts.\n\n**Note**: This operation can be used only if you have the Billing user permission "Hard Delete Billing Document Files" enabled. \n',
      operationId: 'GET_BillingDocumentFilesDeletionJob',
    },
  })
  .get('/v1/accounts/:account-key', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_AccountParams,
    headers: V1Model.GET_AccountHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Retrieve an account',
      description:
        "Retrieves basic information about a customer account.\n\nThis operation is a quick retrieval that doesn't include the account's subscriptions, invoices, payments, or usage details. Use Get account summary to get more detailed information about an account.\n",
      operationId: 'GET_Account',
    },
  })
  .put('/v1/accounts/:account-key', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_AccountParams,
    headers: V1Model.PUT_AccountHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Update an account',
      description:
        'Updates a customer account by specifying the account-key.\n\n## Notes\n1. Only the fields to be changed should be specified.  Any field that is not included in the request body will not be changed.\n2. If an empty field is submitted with this operation, the corresponding field in the account is emptied.\n3. Email addresses: If no email addresses are specified, no change is made to the email addresses on file or to the email delivery preference. If either the **personalEmail** or **workEmail** is specified (or both), the system updates the corresponding email address(es) on file and the email delivery preference is set to `true`. (In that case, emails go to the **workEmail** address, if it exists, or else the **personalEmail**.) On the other hand, if as a result of this call both of the email addresses for the account are empty, the email delivery preference is set to `false`.\n4. The bill-to and sold-to contacts are separate data entities. If you select the **Same as Bill To Contact** check box during account creation, both the Bill To and Sold To contacts are updated upon updating either one because they point to the same contact record. In this case, if you want to update only one of them, you have to first create another contact and update the Bill To or Sold To contact of the customer account to be the newly created one.\n\nFor a use case of this operation, see [Configure payment methods](https://www.zuora.com/developer/api-guides/#Configure-payment-methods).\n',
      operationId: 'PUT_Account',
    },
  })
  .get('/v1/accounts/:account-key/summary', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_AccountSummaryParams,
    headers: V1Model.GET_AccountSummaryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'Retrieve an account summary',
      description:
        'Retrieves detailed information about the specified customer account.\n\nThe response includes the account information and a summary of the account’s subscriptions, invoices, payments, and usages for the last six recently updated subscriptions.\n\n## Notes \nReturns only the six most recent subscriptions based on the subscription updatedDate. Within those subscriptions, there may be many rate plans and many rate plan charges. These items are subject to the maximum limit on the array size. \n',
      operationId: 'GET_AccountSummary',
    },
  })
  .post('/v1/accounts/:id/billing-documents/generate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_GenerateBillingDocumentsParams,
    headers: V1Model.POST_GenerateBillingDocumentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Billing Documents'],
      summary: 'Generate billing documents by account ID',
      description:
        'Generates draft or posted billing documents for a specified account. You can also generate billing documents for specified subscriptions of a specified account. The billing documents contain invoices and credit memos. To generate credit memos, you must have the Invoice Settlement feature enabled.\n\n**Note**: You cannot generate billing documents for cancelled or suspended subscriptions.\n',
      operationId: 'POST_GenerateBillingDocuments',
    },
  })
  .post('/v1/action/amend', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Action_POSTamendQuery,
    headers: V1Model.Action_POSTamendHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Actions'],
      summary: 'Amend',
      description:
        'Modifies a subscription by creating Amendment objects. However, to modify a subscription, Zuora recommends that you use [Update subscription](https://www.zuora.com/developer/api-reference/#operation/PUT_Subscription) instead of this action. \n\nThe Amend action cannot modify the custom fields on the Subscription object. You must use [Update subscription](https://www.zuora.com/developer/api-reference/#operation/PUT_Subscription) or [Update subscription custom fields of a specified subscription version](https://www.zuora.com/developer/api-reference/#operation/PUT_UpdateSubscriptionCustomFieldsOfASpecifiedVersion) to modify the custom fields on the Subscription object.\n\nYou can use this action to create up to 10 Amendment objects. \n\nYou must specify the following fields for each Amendment object:\n\n* `ContractEffectiveDate`\n* `Name`\n* `SubscriptionId`\n* `Type`\n\nAdditionally, the value of `SubscriptionId` must be the same for each Amendment object. You cannot use this operation to update multiple subscriptions.\n\n**Note:** When you call this operation, Zuora modifies the subscription in the order that you specify Amendment objects in the request body.\n\nIf Zuora is unable to create an Amendment object when you call this operation, the entire call fails.\n',
      operationId: 'Action_POSTamend',
    },
  })
  .post('/v1/action/create', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Action_POSTcreateQuery,
    headers: V1Model.Action_POSTcreateHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Actions'],
      summary: 'Create',
      description:
        'Use the create call to create one or more objects of a specific type. You can specify different types in different create calls, but each create call must apply to only one type of object.\n\n## Limitations \n\nThis call has the following limitations:\n\n* A maximum of 50 objects are supported in a single call.\n* The Invoice Settlement feature is not supported. This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement.\n* The default WSDL version for Actions is 79. To create objects according to a different WSDL version, set the `X-Zuora-WSDL-Version` header. To find out in which WSDL version a particular object or field was introduced, see [Zuora SOAP API Version History](https://knowledgecenter.zuora.com/DC_Developers/G_SOAP_API/Zuora_SOAP_API_Version_History).\n\n\n## How to Use this Call\n\nYou can call create on an array of one or more zObjects. It returns an array of SaveResults, indicating the success or failure of creating each object. The following information applies to this call:\n\n* You cannot pass in null zObjects.\n* You can pass in a maximum of 50 zObjects at a time.\n* All objects must be of the same type.\n\nFor a use case of this call, see [Upload usage records](https://www.zuora.com/developer/api-guides/#Upload-usage-records).\n\n### Using Create and Subscribe Calls \nBoth the create and subscribe calls will create a new account. However, there are differences between the calls.\n\nUse the create call to create an account independent of a subscription.\n\nUse the subscribe call to create the account with the subscription and the initial payment information.\n',
      operationId: 'Action_POSTcreate',
    },
  })
  .post('/v1/action/delete', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Action_POSTdeleteQuery,
    headers: V1Model.Action_POSTdeleteHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Actions'],
      summary: 'Delete',
      description:
        'Deletes one or more objects of the same type. You can specify different types in different delete calls, but each delete call must apply only to one type of object.\n\nThe following information applies to this call:\n\n* You will need to first determine the IDs for the objects you wish to delete.\n* You cannot pass in any null IDs.\n* All objects in a specific delete call must be of the same type.\n\n\n### Objects per Call\n50 objects are supported in a single call.\n',
      operationId: 'Action_POSTdelete',
    },
  })
  .post('/v1/action/execute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Action_POSTexecuteQuery,
    headers: V1Model.Action_POSTexecuteHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Actions'],
      summary: 'Execute',
      description:
        'Use the execute call to execute a process to split an invoice into multiple invoices. The original invoice must be in draft status. The resulting invoices are called split invoices.\n\n**Note:** This feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com). \n\nTo split a draft invoice into multiple split invoices:\n\n1. Use the create call to create a separate InvoiceSplitItem object for each split invoice that you want to create from the original draft invoice.\n2. Use the create call to create a single InvoiceSplit object to collect all of the InvoiceSplitItem objects.\n3. Use the execute call to split the draft invoice into multiple split invoices.\n\nYou need to create InvoiceSplitItem objects and an InvoiceSplit object before you can use the execute call. \n\n* Supported objects: InvoiceSplit\n* Asynchronous process: yes\n',
      operationId: 'Action_POSTexecute',
    },
  })
  .post('/v1/action/generate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Action_POSTgenerateQuery,
    headers: V1Model.Action_POSTgenerateHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Actions'],
      summary: 'Generate',
      description:
        'Generates an on-demand invoice for a specific customer. This is similar to creating an ad-hoc bill run for a specific customer account in the Zuora UI.\n\n* Supported objects: Invoice\n* Asynchronous process: yes\n\nThe ID of the generated invoice is returned in the response. If multiple invoices are generated, only the id of the first invoice generated is returned. This occurs when an account has multiple subscriptions with the [invoice subscription separately](https://knowledgecenter.zuora.com/BC_Subscription_Management/Subscriptions/B_Creating_Subscriptions/Invoicing_Subscriptions_Separately) option enabled.\n',
      operationId: 'Action_POSTgenerate',
    },
  })
  .post('/v1/action/query', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Action_POSTqueryQuery,
    headers: V1Model.Action_POSTqueryHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Actions'],
      summary: 'Query',
      description:
        'The query call sends a query expression by specifying the object to query, the fields to retrieve from that object, and any filters to determine whether a given object should be queried.\n\n\nYou can use [Zuora Object Query Language](https://knowledgecenter.zuora.com/DC_Developers/K_Zuora_Object_Query_Language) (ZOQL) to construct those queries, passing them through the `queryString`.\n\n\nOnce the call is made, the API executes the query against the specified object and returns a query response object to your application. Your application can then iterate through rows in the query response to retrieve information.\n\n## Limitations \n\nThis call has the following limitations:\n\n* All ZOQL keywords must be in lower case.\n* The number of records returned is limited to 2000 records\n* The Invoice Settlement feature is not supported. This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement.\n* The default WSDL version for Actions is 79. To query objects or fields according to a different WSDL version, set the `X-Zuora-WSDL-Version` header. To find out in which WSDL version a particular object or field was introduced, see [Zuora SOAP API Version History](https://knowledgecenter.zuora.com/DC_Developers/G_SOAP_API/Zuora_SOAP_API_Version_History).\n',
      operationId: 'Action_POSTquery',
    },
  })
  .post('/v1/action/queryMore', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Action_POSTqueryMoreQuery,
    headers: V1Model.Action_POSTqueryMoreHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Actions'],
      summary: 'QueryMore',
      description:
        'Use queryMore to request additional results from a previous query call. If your initial query call returns more than 2000 results, you can use queryMore to query for the additional results.\n\n\nAny `queryLocator` results greater than 2,000, will only be stored by Zuora for 5 days before it is deleted.\n\n\n This call sends a request for additional results from an initial query call. If the initial query call returns more than 2000 results, you can use the `queryLocator` returned from query to request the next set of results.\n\n\n**Note:** Zuora expires queryMore cursors after 15 minutes of activity.\n\n\nTo use queryMore, you first construct a query call. By default, the query call will return up to 2000 results. If there are more than 2000 results, query will return a boolean `done`, which will be marked as `false`, and a `queryLocator`, which is a marker you will pass to queryMore to get the next set of results.\n',
      operationId: 'Action_POSTqueryMore',
    },
  })
  .post('/v1/action/subscribe', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Action_POSTsubscribeQuery,
    headers: V1Model.Action_POSTsubscribeHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Actions'],
      summary: 'Subscribe',
      description:
        'This call performs many actions.  Use the subscribe call to bundle information required to create at least one new subscription.\n\nThe call takes in an array of SubscribeRequests. Because it takes an array, you can submit a batch of subscription requests at once. You can create up to 50 different subscriptions in a single subscribe call.\n\nThis is a combined call that you can use to perform all of the following tasks in a single call:\n\n* Create accounts\n* Create contacts\n* Create payment methods, including external payment options\n* Create an invoice for the subscription\n* Apply the first payment to a subscription\n\n## Object Limits \n50 objects are supported in a single call.\n\n\n\n## Effective Date\nIf the effective date is in the future, the invoices will not be generated, and there will be no invoice number.\n\n## Subscription Name, Number, and ID \n### Subscription Name and Number \nThe subscription name is a unique identifier for the subscription. If you do not specify a value for the name, Zuora will create one automatically. The automatically generated value is known as the subscription number, such as `A-S00000080`. You cannot change the subscription name or number after creating the subscription. \n\n* **Subscription name**: The name that you set for the subscription.\n* **Subscription number**: The value generated by Zuora automatically if you do not specify a subscription name. \n\nBoth the subscription name and number must be unique. If they are not, an error will occur.\n\n### Subscription ID \nThe subscription ID is a 32-digit ID in the format 4028xxxx. This is also the unique identifier for a subscription. This value is automatically generated by the system and cannot be edited or updated, but it can be queried. One subscription can have only one subscription name or number, but it can have multiple IDs: Each version of a subscription has a different ID.\n\nThe Subscription object contains the fields `OriginalId` and `PreviousSubscriptionId`. `OriginalId` is the ID for the first version of a subscription. `PreviousSubscriptionId` is the ID of the version created immediately prior to the current version.\n\n## Subscription Preview \nYou can preview invoices that would be generated by the subscribe call. \n\nWhen previewing invoices with the subscribe call, the correspondinig Contract Effective, Service Activation, or Customer Acceptance date is required if the subscription contains a charge with its trigger event being set as `ContractEffectiveDate`, `ServiceActivationDate`, or `CustomerAcceptanceDate`.\n\n\n## Invoice Subscriptions Separately\nIf you have enabled the invoice subscriptions separately feature, a subscribe call will generate an invoice for each subscription for every subscription where the field `IsInvoiceSeparate` is set to `true`.\n\nIf the invoice subscriptions separately feature is disabled, a subscribe call will generate a single invoice for all subscriptions.\n\nSee [Invoicing Subscriptions Separately](https://knowledgecenter.zuora.com/BC_Subscription_Management/Subscriptions/B_Creating_Subscriptions/Invoicing_Subscriptions_Separately) for more information.\n\n## Subscriptions and Draft Invoices \nIf a draft invoice that includes charges exists in a customer account, using the subscribe call to create a new subscription and generate an invoice will cause the new subscription to be added to the existing draft invoice. Zuora will then post the invoice. \n\n## When to Use Subscribe and Create Calls \nYou can use either the subscribe call or the create call to create the objects associated with a subscription (accounts, contacts, and so on). There are differences between these calls, however, and some situations are better for one or the other.\n\n### Use the Subscribe Call \nThe subscribe call bundles up all the information you need for a subscription. Use the subscribe call to create new subscriptions when you have all the information you need.\n\nSubscribe calls cannot update BillTo, SoldTo, and Account objects. Payment information objects cannot be updated if there is an existing account ID in the call. These objects are not supported in a subscribe call.\n\n### Use the Create Call \nThe create call is more useful when you want to develop in stages. For example, if you want to first create an account, then a contact, and so on. If you do not have all information available, use the create call. To create a subscription, you must activate the account from Draft status to Active by calling the subscribe call.\n',
      operationId: 'Action_POSTsubscribe',
    },
  })
  .post('/v1/action/update', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Action_POSTupdateQuery,
    headers: V1Model.Action_POSTupdateHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Actions'],
      summary: 'Update',
      description:
        "\nUpdates the information in one or more objects of the same type. You can specify different types of objects in different update calls, but each specific update call must apply to only one type of object.\n\nYou can update an array of one or more zObjects. It returns an array of SaveResults, indicating the success or failure of updating each object. The following information applies to this call:\n\n* You cannot pass in null zObjects.\n* You can pass in a maximum of 50 zObjects at a time.\n* All objects must be of the same type.\n* For each field in each object, you must determine that object's ID. Then populate the fields that you want update with the new information.\n* Zuora ignores unrecognized fields in update calls. For example, if an optional field is spelled incorrectly or a field that does not exist is specified, Zuora ignores the field and continues to process the call. No error message is returned for unrecognized fields.\n\n## Limitations \n\nThis call has the following limitations:\n\n* A maximum of 50 objects are supported in a single call.\n* The Invoice Settlement feature is not supported. This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement.\n* The default WSDL version for Actions is 79. To update objects or fields according to a different WSDL version, set the `X-Zuora-WSDL-Version` header. To find out in which WSDL version a particular object or field was introduced, see [Zuora SOAP API Version History](https://knowledgecenter.zuora.com/DC_Developers/G_SOAP_API/Zuora_SOAP_API_Version_History).\n",
      operationId: 'Action_POSTupdate',
    },
  })
  .get('/v1/amendments/subscriptions/:subscription-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_AmendmentsBySubscriptionIDParams,
    headers: V1Model.GET_AmendmentsBySubscriptionIDHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Amendments'],
      summary: 'List all amendments of a subscription',
      description:
        'Retrieves detailed information about the amendment with the specified subscription.',
      operationId: 'GET_AmendmentsBySubscriptionID',
    },
  })
  .get('/v1/amendments/:amendment-key', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_AmendmentsByKeyParams,
    headers: V1Model.GET_AmendmentsByKeyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Amendments'],
      summary: 'Retrieve an amendment',
      description: 'Retrieves detailed information about the specified subscription amendment.',
      operationId: 'GET_AmendmentsByKey',
    },
  })
  .get('/v1/async-jobs/:jobId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_JobStatusAndResponseParams,
    headers: V1Model.GET_JobStatusAndResponseHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'Retrieve the status and response of a job',
      description:
        '**Note:** This operation is only available if you have the [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) feature enabled. Orders is now generally available as of Zuora Billing Release 284 (August 2020). If you are an existing Zuora Subscribe and Amend customer and want to adopt Orders, see [What is Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization#What_is_Orders_Harmonization.3F) and join the [Orders Harmonization community group](https://community.zuora.com/t5/Orders-Harmonization/gp-p/Orders-Harmonization) for more information. If you want to enable Orders, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\nGet the status and response of an asynchronous job. Currently, an asynchronous job created by "Create an order asynchronously" or "Preview an order asynchronously" is supported.\n',
      operationId: 'GET_JobStatusAndResponse',
    },
  })
  .post('/v1/async/orders', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.POST_CreateOrderAsynchronouslyQuery,
    headers: V1Model.POST_CreateOrderAsynchronouslyHeaders,
    response: { 202: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'Create an order asynchronously',
      description:
        '**Note:** This operation is only available if you have the [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) feature enabled. Orders is now generally available as of Zuora Billing Release 284 (August 2020). If you are an existing Zuora Subscribe and Amend customer and want to adopt Orders, see [What is Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization#What_is_Orders_Harmonization.3F) and join the [Orders Harmonization community group](https://community.zuora.com/t5/Orders-Harmonization/gp-p/Orders-Harmonization) for more information. If you want to enable Orders, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\n\nIn the case where a normal "Create an order" operation call will time out, use this operation instead to create an order asynchronously. A job will be creating the order in the back end; the job ID will be returned for tracking the job status and result. \n\nThe limit of orders allowed on a subscription is 1000.\n\nThe limit of order line items allowed in an order is 100.\n\nZuora has the following limits on the Orders synchronous API to prevent performance degradation: \n* Up to 50 subscriptions are allowed in a single [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n* Up to 50 order actions are allowed in a single [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n* Up to 50 order actions are allowed on a single subscription in a [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n\nIf you have an Order that exceeds any limits of the above, Zuora recommends you use the following asynchronous API operations:\n* [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously)\n* [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously)\n\nZuora has the following limits on the Orders asynchronous API operations to prevent performance degradation:\n* Up to 300 subscriptions are allowed in a single [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n* Up to 300 order actions are allowed in a single [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n* Up to 300 order actions are allowed on a single subscription in a [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n\nIf you have a need for a large order that exceeds any limits of the above, you can request a limit increase for the Orders asynchronous API by submitting a request at [Zuora Global Support](https://support.zuora.com).\n',
      operationId: 'POST_CreateOrderAsynchronously',
    },
  })
  .post('/v1/async/orders/preview', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_PreviewOrderAsynchronouslyHeaders,
    response: { 202: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'Preview an order asynchronously',
      description:
        '**Note:** This operation is only available if you have the [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) feature enabled. Orders is now generally available as of Zuora Billing Release 284 (August 2020). If you are an existing Zuora Subscribe and Amend customer and want to adopt Orders, see [What is Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization#What_is_Orders_Harmonization.3F) and join the [Orders Harmonization community group](https://community.zuora.com/t5/Orders-Harmonization/gp-p/Orders-Harmonization) for more information. If you want to enable Orders, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).       \n\nIn the case where a normal "Preview an order" operation call will time out, use this operation instead to preview an order asynchronously. A job will be previewing the order in the back end; the job ID will be returned for tracking the job status and result.\n\nThe limit of orders allowed on a subscription is 1000.\n\nThe limit of order line items allowed in an order is 100.\n\nZuora has the following limits on the Orders synchronous API to prevent performance degradation: \n* Up to 50 subscriptions are allowed in a single [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n* Up to 50 order actions are allowed in a single [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n* Up to 50 order actions are allowed on a single subscription in a [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n\nIf you have an Order that exceeds any limits of the above, Zuora recommends you use the following asynchronous API operations:\n* [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously)\n* [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously)\n\nZuora has the following limits on the Orders asynchronous API operations to prevent performance degradation:\n* Up to 300 subscriptions are allowed in a single [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n* Up to 300 order actions are allowed in a single [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n* Up to 300 order actions are allowed on a single subscription in a [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n\nIf you have a need for a large order that exceeds any limits of the above, you can request a limit increase for the Orders asynchronous API by submitting a request at [Zuora Global Support](https://support.zuora.com).\n',
      operationId: 'POST_PreviewOrderAsynchronously',
    },
  })
  .post('/v1/attachments', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.POST_AttachmentsQuery,
    headers: V1Model.POST_AttachmentsHeaders,
    body: V1Model.POST_AttachmentsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Attachments'],
      summary: 'Create an attachment',
      description:
        'Use the Add Attachment REST request with a multipart/form-data to attach a document file to an Account, a Subscription, an Invoice, a Credit Memo, or a Debit Memo.\n\n**Note**: The Credit and Debit Memos feature is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n',
      operationId: 'POST_Attachments',
    },
  })
  .get('/v1/attachments/:attachment-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_AttachmentsParams,
    headers: V1Model.GET_AttachmentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Attachments'],
      summary: 'Retrieve an attachment',
      description:
        'Use the View Attachment REST request to retrieve information about an attachment document.\n',
      operationId: 'GET_Attachments',
    },
  })
  .put('/v1/attachments/:attachment-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_AttachmentsParams,
    headers: V1Model.PUT_AttachmentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Attachments'],
      summary: 'Update an attachment',
      description:
        'Use the Edit Attachment REST request to make changes to the descriptive fields of an attachment, such as the description and the file name. You cannot change the actual content of the attached file in Zuora. If you need to change the actual content, you need to delete the attachment and add the updated file as a new attachment.',
      operationId: 'PUT_Attachments',
    },
  })
  .delete('/v1/attachments/:attachment-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.DELETE_AttachmentsParams,
    headers: V1Model.DELETE_AttachmentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Attachments'],
      summary: 'Delete an attachment',
      description:
        'Use the Delete Attachment REST request to delete an attachment from a Zuora object.',
      operationId: 'DELETE_Attachments',
    },
  })
  .get('/v1/attachments/:object-type/:object-key', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_AttachmentsListParams,
    query: V1Model.GET_AttachmentsListQuery,
    headers: V1Model.GET_AttachmentsListHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Attachments'],
      summary: 'List attachments by object type and key',
      description:
        'Use the View Attachment REST request to get a list of attachments on an account, an invoice, a subscription, a credit memo, or a debit memo.\n\n**Note**: The Credit and Debit Memos feature is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n',
      operationId: 'GET_AttachmentsList',
    },
  })
  .post('/v1/bill-runs/:billRunId/emails', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_EmailBillingDocumentsfromBillRunParams,
    headers: V1Model.POST_EmailBillingDocumentsfromBillRunHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Bill Run'],
      summary: 'Email billing documents generated from a bill run',
      description:
        'Manually emails all the billing documents that are generated from a specified bill run to your customers. \n\n\nBill runs can generate invoices and credit memos based on your [invoice and credit memo generation rule](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/Credit_and_Debit_Memos/Rules_for_Generating_Invoices_and_Credit_Memos). Credit memos are only available if you have the Invoice Settlement feature enabled.\n\n\nUsing this API operation, the billing documents are sent to the email addresses specified in the **To Email** field of the email templates. The email template used for each billing document is set in the **Delivery Options** panel of the **Edit notification** dialog from the Zuora UI. See [Edit Email Templates](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/Create_Email_Templates) for more information about how to edit the **To Email** field in the email template.\n\n\n\n\n\n## Notes\n  - Even though no field is required in the Request body, you still need to specify `{}` in the request. Otherwise, an error will be returned.\n\n\n  - You can only email posted billing documents.\n  \n  \n  - You must activate the following notifications before emailing invoices and credit memos:\n    - **Manual Email For Invoice | Manual Email For Invoice** \n    - **Email Credit Memo | Manually email Credit Memo**\n \n  \n  - To include the invoice PDF in the email, select the **Include Invoice PDF** check box in the **Edit notification** dialog from the Zuora UI. To include the credit memo PDF in the email, select the **Include Credit Memo PDF** check box in the **Edit notification** dialog from the Zuora UI. See [Create and Edit Notifications](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/C_Create_Notifications#section_2) for more information.\n\n\n\n  - Zuora sends the email messages based on the email template you set. You can set the email template to use in the **Delivery Options** panel of the **Edit notification** dialog from the Zuora UI. By default, the following templates are used for billing documents:\n    - Invoices: **Invoice Posted Default Email Template**\n    - Credit memos: **Manual Email for Credit Memo Default Template**  \n\n    See [Create and Edit Email Templates](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/Create_Email_Templates) for more information.\n  \n  \n',
      operationId: 'POST_EmailBillingDocumentsfromBillRun',
    },
  })
  .get('/v1/billing-documents', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.GET_BillingDocumentsQuery,
    headers: V1Model.GET_BillingDocumentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Billing Documents'],
      summary: 'List billing documents for an account',
      description:
        'Retrieves the information about all billing documents associated with a specified account. The billing documents contain invoices, credit memos, and debit memos. \n\nTo retrieve information about credit memos and debit memos, you must have the Invoice Settlement feature enabled. \n\nYou can use query parameters to restrict the data returned in the response.\n\nExamples:\n- /billing-documents?accountId=4028905f5e4feb38015e50af9aa002d1&sort=+documentDate\n- /billing-documents?accountId=4028905f5e4feb38015e50af9aa002d1&status=Posted\n',
      operationId: 'GET_BillingDocuments',
    },
  })
  .post('/v1/billing-preview-runs', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_BillingPreviewRunHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Billing Preview Run'],
      summary: 'Create a billing preview run',
      description:
        'Creates a billing preview run for multiple customer accounts.\n\nYou can run up to 20 billing preview runs in batches concurrently. A single batch of customer accounts can only have one billing preview run at a time. So you can have up to 20 batches running at the same time. If you create a billing preview run for all customer batches, you cannot create another billing preview run until this preview run is completed.\n',
      operationId: 'POST_BillingPreviewRun',
    },
  })
  .get('/v1/billing-preview-runs/:billingPreviewRunId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_BillingPreviewRunParams,
    headers: V1Model.GET_BillingPreviewRunHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Billing Preview Run'],
      summary: 'Retrieve a billing preview run',
      description:
        'Retrieves a preview of future invoice items for multiple customer accounts through a billing preview run. If you have the Invoice Settlement feature enabled,  you can also retrieve a preview of future credit memo items. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nA billing preview run asynchronously generates a downloadable CSV file containing a preview of invoice item data and credit memo item data for a batch of customer accounts.\n',
      operationId: 'GET_BillingPreviewRun',
    },
  })
  .post('/v1/bulk', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_MassUpdaterHeaders,
    body: V1Model.POST_MassUpdaterBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Mass Updater'],
      summary: 'Perform a mass action',
      description:
        'Describes how to perform a mass action through the REST API. \n\nUsing this API method, you send a multipart/form-data request containing a `.csv` file with data about the mass action you want to perform. Zuora returns a key and then asynchronously processes the mass action. You can use the key to get details about the result of the mass action.\n\nIf you want to use this operation to perform the Mass Payment Upload (MPU) mass action, see [Mass Payment Upload](https://knowledgecenter.zuora.com/Billing/Finance/Mass_Updater/Mass_Payment_Upload) for more information.\n',
      operationId: 'POST_MassUpdater',
    },
  })
  .get('/v1/bulk/:bulk-key', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_MassUpdaterParams,
    headers: V1Model.GET_MassUpdaterHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Mass Updater'],
      summary: 'List all results of a mass action',
      description:
        'Describes how to get information about the result of a mass action through the REST API. \n',
      operationId: 'GET_MassUpdater',
    },
  })
  .put('/v1/bulk/:bulk-key/stop', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_MassUpdaterParams,
    headers: V1Model.PUT_MassUpdaterHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Mass Updater'],
      summary: 'Stop a mass action',
      description:
        'Describes how to stop a mass action through the REST API. You can stop a mass action when its status is Pending or Processing. After you have stopped a mass action, you can get the mass action result to see details of the mass action.\n\n- If you stop a mass action when its status is Pending, no response file is generated because no records have been processed.\n\n- If you stop a mass action when its status is Processing, a response file is generated. You can check the response file to see which records have been processed and which have not. In the response file, the **Success** column has the value `Y` (successful) or `N` (failed) for processed records, and a blank value for unprocessed records.\n\nRecords that have already been processed when a mass action is stopped are not rolled back.\n',
      operationId: 'PUT_MassUpdater',
    },
  })
  .get('/v1/catalog/product/:product-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_ProductParams,
    headers: V1Model.GET_ProductHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Catalog'],
      summary: 'Retrieve a product',
      description:
        'Retrieves detailed information about a specific product, including information about its product rate plans and charges. \n',
      operationId: 'GET_Product',
    },
  })
  .get('/v1/catalog/products', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.GET_CatalogQuery,
    headers: V1Model.GET_CatalogHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Catalog'],
      summary: 'List all products',
      description:
        'Retrieves the entire product catalog, including all products, features, and their corresponding product rate plans, charges. Products are returned in reverse chronological order on the `UpdatedDate` field. \n\nWith product rate plans and rate plan charges, the REST API has a maximum array size. \n\nFor a use case of this operation, see [Retrieve the product catalog](https://www.zuora.com/developer/api-guides/#Retrieve-the-product-catalog).\n',
      operationId: 'GET_Catalog',
    },
  })
  .post('/v1/catalog/products/:product-id/share', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_CatalogParams,
    headers: V1Model.POST_CatalogHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Catalog'],
      summary: 'Multi-entity: Share a product with an entity',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\nShares a product with a target entity. Zuora synchronizes the shared products to the target entity after sharing. For more information about product sharing, see [Products Sharing Across Entities](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Multi-entity/C_Business_Objects_Sharing_Across_Entities/B_Products_Sharing_Across_Entities).\n\nNote that:\n\n- You must finish all the [prerequisites](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Multi-entity/C_Business_Objects_Sharing_Across_Entities/B_Products_Sharing_Across_Entities/Share_Products) before sharing products with other entities. \n\n- Only source entity administrators have permission to share products with other entities. You must make the call as a source entity administrator.\n\n- Currently, you can only share a product with one entity at a time. An error occurs if you try to share a product to more than one entity.\n',
      operationId: 'POST_Catalog',
    },
  })
  .get(
    '/v1/charge-revenue-summaries/subscription-charges/:charge-key',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GET_CRSByChargeIDParams,
      headers: V1Model.GET_CRSByChargeIDHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Charge Revenue Summaries'],
        summary: 'Retrieve a charge revenue summary by charge ID',
        description:
          'Retrieves the details of a charge revenue summary by specifying the subscription charge ID. This response retrieves all revenue items associated with a charge revenue summary.\n',
        operationId: 'GET_CRSByChargeID',
      },
    },
  )
  .get('/v1/charge-revenue-summaries/:crs-number', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_CRSByCRSNumberParams,
    headers: V1Model.GET_CRSByCRSNumberHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Charge Revenue Summaries'],
      summary: 'List all details of a charge revenue summary',
      description:
        'Retrieves the details of a charge revenue summary by specifying the charge revenue summary number. The response includes all revenue items associated with the charge revenue summary.\n',
      operationId: 'GET_CRSByCRSNumber',
    },
  })
  .post('/v1/connections', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_ConnectionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Connections'],
      summary: 'Establish a connection to Zuora REST API',
      description:
        "Establishes a connection to the Zuora REST API service based on a valid user credentials. \n\n**Note:**This is a legacy REST API. Zuora recommends you to use [OAuth](https://www.zuora.com/developer/api-reference/#section/Authentication/OAuth-v2.0) for authentication instead. \n\nThis call authenticates the user and returns an API session cookie that's used to authorize subsequent calls to the REST API. The credentials must belong to a user account that has permission to access the API service.\n\nAs noted elsewhere, it's strongly recommended that an account used for Zuora API activity is never used to log into the Zuora UI.  Once an account is used to log into the UI, it may be subject to periodic forced password changes, which may eventually lead to authentication failures when using the API.\n",
      operationId: 'POST_Connections',
    },
  })
  .put('/v1/contacts/:contactId/scrub', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_ScrubContactParams,
    headers: V1Model.PUT_ScrubContactHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Contacts'],
      summary: 'Scrub a contact',
      description:
        '\nScrubs the sensitive data of a specific contact. \n\nYou can use this operation to replace all sensitive data in a contact and its related contact snapshot with dummy values that will be stored in Zuora databases. \n\nAfter scrubbing a contact, it is good practice to delete it. Otherwise, it might cause errors in subsequent operations.\n\n**Note**: To use this operation, you must ensure that the "Scrub Sensitive Data of Contact" billing permission is enabled in your user role. Contact your tenant administrator if you want to enable this permission. See [Scrub Contacts](https://knowledgecenter.zuora.com/BC_Subscription_Management/Customer_Accounts/A_How_to_Manage_Customer_Accounts/B_Key_Contacts/Scrub_Contacts) for more information.\n',
      operationId: 'PUT_ScrubContact',
    },
  })
  .get('/v1/creditmemos', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.GET_CreditMemosQuery,
    headers: V1Model.GET_CreditMemosHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credit Memos'],
      summary: 'List credit memos',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about all credit memos. \n\nFor a use case of this operation, see [Get credit memo](https://www.zuora.com/developer/api-guides/#Get-credit-memo).\n\n\n### Filtering\n\nYou can use query parameters to restrict the data returned in the response. Each query parameter corresponds to one field in the response body.\n\nIf the value of a filterable field is string, you can set the corresponding query parameter to `null` when filtering. Then, you can get the response data with this field value being `null`. \n  \nExamples:\n\n- /v1/creditmemos?status=Posted\n\n- /v1/creditmemos?referredInvoiceId=null&status=Draft\n\n- /v1/creditmemos?status=Posted&type=External&sort=+number\n',
      operationId: 'GET_CreditMemos',
    },
  })
  .post('/v1/creditmemos', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_CreditMemoFromPrpcHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credit Memos'],
      summary: 'Create a credit memo from a charge',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nCreates an ad-hoc credit memo from a product rate plan charge. Zuora supports the creation of credit memos from any type of product rate plan charge. The charges can also have any amount and any charge model, except for discout charge models. \n\nWhen credit memos are created from product rate plan charges, the specified amount with decimal places is now validated based on the decimal places supported by each currency.\n\nYou can create a credit memo only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n\nFor a use case of this operation, see [Create credit memo](https://www.zuora.com/developer/api-guides/#Create-credit-memo).\n',
      operationId: 'POST_CreditMemoFromPrpc',
    },
  })
  .get('/v1/creditmemos/:creditMemoId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_CreditMemoParams,
    headers: V1Model.GET_CreditMemoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credit Memos'],
      summary: 'Retrieve a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about a specific credit memo.\n\nFor a use case of this operation, see [Get credit memo](https://www.zuora.com/developer/api-guides/#Get-credit-memo).\n',
      operationId: 'GET_CreditMemo',
    },
  })
  .put('/v1/creditmemos/:creditMemoId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_UpdateCreditMemoParams,
    headers: V1Model.PUT_UpdateCreditMemoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credit Memos'],
      summary: 'Update a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nUpdates the basic and finance information about a credit memo. Currently, Zuora supports updating tax-exclusive memo items, but does not support updating tax-inclusive memo items. \n\nIf the amount of a memo item is updated, the tax will be recalculated in the following conditions:\n  - The memo is created from a product rate plan charge and you use Avalara to calculate the tax.\n  - The memo is created from an invoice and you use Avalara or Zuora Tax to calculate the tax.\n\nYou can update a credit memo only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n',
      operationId: 'PUT_UpdateCreditMemo',
    },
  })
  .delete('/v1/creditmemos/:creditMemoId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.DELETE_CreditMemoParams,
    headers: V1Model.DELETE_CreditMemoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credit Memos'],
      summary: 'Delete a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nDeletes a credit memo. Only credit memos with the Cancelled status can be deleted. \n\nYou can delete a credit memo only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n',
      operationId: 'DELETE_CreditMemo',
    },
  })
  .put('/v1/creditmemos/:creditMemoId/apply', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_ApplyCreditMemoParams,
    headers: V1Model.PUT_ApplyCreditMemoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credit Memos'],
      summary: 'Apply a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nApplies a posted credit memo to one or more invoices and debit memos. \n\nYou can apply a credit memo to an invoice or a debit memo only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n\nWhen you apply a credit memo, the total number of credit memo items and the items that credit memo items to be applied to must be less than or equal to 10,000.\n\nIf the limit is hit, you can follow the following instructions:\n\n- If you want to apply one credit memo to multiple invoices or debit memos, decrease the number of invoices or debit memos in the request.\n- If you want to apply one credit memo to a single invoice or debit memo with a large volume of items, you have to specify invoice items or debit memo items in the request. The maximum number of invoice items or debit memo items that you can specify in the request is 1,000.\n- If a credit memo has a large volume of items, you have to specify credit memo items in the request. The maximum number of credit memo items that you can specify in the request is 1,000.\n        \nIf the Proration application rule is used, when applying credit memos, the following quantity must be less than or equal to 10,000: \n\n(number of invoice items + number of debit memo items) * number of credit memo items\n\nOtherwise, the First In First Out rule will be used instead of the Proration rule.\n',
      operationId: 'PUT_ApplyCreditMemo',
    },
  })
  .put('/v1/creditmemos/:creditMemoId/cancel', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_CancelCreditMemoParams,
    headers: V1Model.PUT_CancelCreditMemoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credit Memos'],
      summary: 'Cancel a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nCancels a credit memo. Only credit memos with the Draft status can be cancelled. \n\nYou can cancel a credit memo only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n',
      operationId: 'PUT_CancelCreditMemo',
    },
  })
  .post('/v1/creditmemos/:creditMemoId/emails', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_EmailCreditMemoParams,
    headers: V1Model.POST_EmailCreditMemoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credit Memos'],
      summary: 'Email a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nSends a posted credit memo to the specified email addresses manually.\n\n\n\n## Notes\n  - You must activate the **Email Credit Memo | Manually email Credit Memo** notification before emailing credit memos. To include the credit memo PDF in the email, select the **Include Credit Memo PDF** check box in the **Edit notification** dialog from the Zuora UI. See [Create and Edit Notifications](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/C_Create_Notifications#section_2) for more information.\n\n\n  - Zuora sends the email messages based on the email template you set. You can set the email template to use in the **Delivery Options** panel of the **Edit notification** dialog from the Zuora UI. By default, the **Manual Email for Credit Memo Default Template** template is used. See [Create and Edit Email Templates](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/Create_Email_Templates) for more information.\n\n\n  - The credit memos are sent only to the work email addresses or personal email addresses of the Bill To contact if the following conditions are all met:\n\n    * The `useEmailTemplateSetting` field is set to `false`.\n    * The email addresses are not specified in the `emailAddresses` field.\n',
      operationId: 'POST_EmailCreditMemo',
    },
  })
  .post('/v1/creditmemos/:creditMemoId/files', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_UploadFileForCreditMemoParams,
    headers: V1Model.POST_UploadFileForCreditMemoHeaders,
    body: V1Model.POST_UploadFileForCreditMemoBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credit Memos'],
      summary: 'Upload a file for a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nUploads an externally generated PDF file for a credit memo that is in Draft or Posted status.\n\nTo use this operation, you must enable the Modify Modify Credit Memo permission. See [Billing Permissions](https://knowledgecenter.zuora.com/Billing/Tenant_Management/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n\nThis operation has the following restrictions:\n- Only the PDF file format is supported.\n- The maximum size of the PDF file to upload is 4 MB.\n- A maximum of 50 PDF files can be uploaded for one credit memo.\n',
      operationId: 'POST_UploadFileForCreditMemo',
    },
  })
  .get('/v1/creditmemos/:creditMemoId/items', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_CreditMemoItemsParams,
    query: V1Model.GET_CreditMemoItemsQuery,
    headers: V1Model.GET_CreditMemoItemsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credit Memos'],
      summary: 'List credit memo items',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about all items of a credit memo. A credit memo item is a single line item in a credit memo. \n\n### Filtering\n\nYou can use query parameters to restrict the data returned in the response. Each query parameter corresponds to one field in the response body.\n\nIf the value of a filterable field is string, you can set the corresponding query parameter to `null` when filtering. Then, you can get the response data with this field value being `null`. \n\nExamples:\n    \n  - /v1/creditmemos/402890245c7ca371015c7cb40ac30015/items?amount=100\n  \n  - /v1/creditmemos/402890245c7ca371015c7cb40ac30015/items?amount=100&sort=createdDate\n    \n',
      operationId: 'GET_CreditMemoItems',
    },
  })
  .get('/v1/creditmemos/:creditMemoId/items/:cmitemid', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_CreditMemoItemParams,
    headers: V1Model.GET_CreditMemoItemHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credit Memos'],
      summary: 'Retrieve a credit memo item',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves the information about a specific item of a credit memo. A credit memo item is a single line item in a credit memo.\n',
      operationId: 'GET_CreditMemoItem',
    },
  })
  .get(
    '/v1/creditmemos/:creditMemoId/items/:cmitemid/taxation-items',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GET_TaxationItemsOfCreditMemoItemParams,
      query: V1Model.GET_TaxationItemsOfCreditMemoItemQuery,
      headers: V1Model.GET_TaxationItemsOfCreditMemoItemHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Credit Memos'],
        summary: 'List all taxation items of a credit memo item',
        description:
          '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves information about the taxation items of a specific credit memo item. \n',
        operationId: 'GET_TaxationItemsOfCreditMemoItem',
      },
    },
  )
  .get('/v1/creditmemos/:creditMemoId/parts', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_CreditMemoPartsParams,
    query: V1Model.GET_CreditMemoPartsQuery,
    headers: V1Model.GET_CreditMemoPartsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credit Memos'],
      summary: 'List all parts of a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about all parts of a credit memo. A credit memo can consist of an unapplied part, and several parts applied to invoices and debit memos. You can use this operation to get all the applied and unapplied portions of a credit memo.\n',
      operationId: 'GET_CreditMemoParts',
    },
  })
  .get('/v1/creditmemos/:creditMemoId/parts/:partid', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_CreditMemoPartParams,
    headers: V1Model.GET_CreditMemoPartHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credit Memos'],
      summary: 'Retrieve a credit memo part',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about a specific credit memo part. A credit memo can consist of an unapplied part, and several parts applied to invoices and debit memos.\n',
      operationId: 'GET_CreditMemoPart',
    },
  })
  .get(
    '/v1/creditmemos/:creditMemoId/parts/:partid/itemparts',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GET_CreditMemoItemPartsParams,
      query: V1Model.GET_CreditMemoItemPartsQuery,
      headers: V1Model.GET_CreditMemoItemPartsHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Credit Memos'],
        summary: 'List all credit memo part items',
        description:
          '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about all items of a credit memo part. A credit memo part item is a single line item in a credit memo part. A credit memo part can consist of several different types of items.\n',
        operationId: 'GET_CreditMemoItemParts',
      },
    },
  )
  .get(
    '/v1/creditmemos/:creditMemoId/parts/:partid/itemparts/:itempartid',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GET_CreditMemoItemPartParams,
      headers: V1Model.GET_CreditMemoItemPartHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Credit Memos'],
        summary: 'Retrieve a credit memo part item',
        description:
          '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves the information about a specific credit memo part item.  A credit memo part item is a single line item in a credit memo part. A credit memo part can consist of several different types of items.\n',
        operationId: 'GET_CreditMemoItemPart',
      },
    },
  )
  .post('/v1/creditmemos/:creditMemoId/pdfs', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_CreditMemoPDFParams,
    headers: V1Model.POST_CreditMemoPDFHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credit Memos'],
      summary: 'Generate a credit memo PDF file',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nCreates a PDF file for a specified credit memo. To access the generated PDF file, you can download it by clicking **View PDF** on the detailed credit memo page through the Zuora UI.\n\nThis REST API operation can be used only if you have the billing document file generation feature and the Billing user permission "Regenerate PDF" enabled.\n',
      operationId: 'POST_CreditMemoPDF',
    },
  })
  .put('/v1/creditmemos/:creditMemoId/post', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_PostCreditMemoParams,
    headers: V1Model.PUT_PostCreditMemoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credit Memos'],
      summary: 'Post a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nPosts a credit memo to activate it. You can post credit memos only if you have the [Billing permissions](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles#Billing_Permissions).\n',
      operationId: 'PUT_PostCreditMemo',
    },
  })
  .post('/v1/creditmemos/:creditMemoId/taxationitems', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_CM_TaxationItemsParams,
    headers: V1Model.POST_CM_TaxationItemsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credit Memos'],
      summary: 'Create taxation items for a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nCreates taxation items for a credit memo.\n',
      operationId: 'POST_CM_TaxationItems',
    },
  })
  .put('/v1/creditmemos/:creditMemoId/unapply', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_UnapplyCreditMemoParams,
    headers: V1Model.PUT_UnapplyCreditMemoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credit Memos'],
      summary: 'Unapply a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nUnapplies an applied credit memo from one or more invoices and debit memos. The full applied amount from invoices and debit memos is transferred into the unapplied amount of the credit memo. \n\nYou can unapply a credit memo from an invoice or a debit memo only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n\nWhen you unapply a credit memo, the total number of credit memo items and the items that credit memo items to be unapplied from must be less than or equal to 10,000.\n\nIf the limit is hit, you can follow the following instructions:\n\n- If you want to unapply one credit memo without specifying invoices or debit memos, you have to specify the invoices or debit memos in the request.\n- If you want to unapply one credit memo from multiple specified invoices or debit memos, decrease the number of invoices or debit memos in the request.\n- If you want to unapply one credit memo from a single invoice or debit memo with a large volume of items, you have to specify invoice items or debit memo items in the request. The maximum number of invoice items or debit memo items that you can specify in the request is 1,000.\n- If a credit memo has a large volume of items, you have to specify credit memo items in the request. The maximum number of credit memo items that you can specify in the request is 1,000.\n\n\nIf the Proration application rule is used, when unapplying credit memos, the following quantity must be less than or equal to 10,000: \n\n(number of invoice items + number of debit memo items) * number of credit memo items\n\nOtherwise, the First In First Out rule will be used instead of the Proration rule.\n',
      operationId: 'PUT_UnapplyCreditMemo',
    },
  })
  .put('/v1/creditmemos/:creditMemoId/unpost', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_UnpostCreditMemoParams,
    headers: V1Model.PUT_UnpostCreditMemoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credit Memos'],
      summary: 'Unpost a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nUnposts a credit memo that is in Posted status. If a credit memo has been applied or refunded, you are not allowed to unpost it. After a credit memo is unposted, its status becomes Draft. \n\nYou can unpost credit memos only if you have the [Billing permissions](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles#Billing_Permissions).\n',
      operationId: 'PUT_UnpostCreditMemo',
    },
  })
  .post('/v1/creditmemos/:creditMemoId/refunds', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_RefundCreditMemoParams,
    headers: V1Model.POST_RefundCreditMemoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Credit Memos'],
      summary: 'Refund a credit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRefunds a full or partial posted credit memo to your customers. Only the amount of unapplied part could be refunded. \n\nYou can refund a credit memo only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n\nWhen you refund a credit memo, the total number of credit memo items to be refunded must be less than or equal to 10,000.\n\nFor a use case of this operation, see [Refund processing](https://www.zuora.com/developer/api-guides/#Refund-processing).\n',
      operationId: 'POST_RefundCreditMemo',
    },
  })
  .get('/v1/custom-exchange-rates/:currency', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_CustomExchangeRatesParams,
    query: V1Model.GET_CustomExchangeRatesQuery,
    headers: V1Model.GET_CustomExchangeRatesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Custom Exchange Rates'],
      summary: 'List custom exchange rates by currency',
      description:
        'This feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\nThis reference describes how to query custom foreign exchange rates from Zuora. You can use this API method to query exchange rates only if you use a custom exchange rate provider and upload rates with the Import Foreign Exchange Rates mass action. \n',
      operationId: 'GET_CustomExchangeRates',
    },
  })
  .get('/v1/debitmemos', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.GET_DebitMemosQuery,
    headers: V1Model.GET_DebitMemosHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Debit Memos'],
      summary: 'List debit memos',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves the information about all debit memos associated with all customer accounts.\n\n### Filtering\n\nYou can use query parameters to restrict the data returned in the response. Each query parameter corresponds to one field in the response body.\n\nIf the value of a filterable field is string, you can set the corresponding query parameter to `null` when filtering. Then, you can get the response data with this field value being `null`. \n\nExamples:\n\n- /v1/debitmemos?status=Posted\n\n- /v1/debitmemos?referredInvoiceId=null&status=Draft\n\n- /v1/debitmemos?status=Posted&type=External&sort=+number\n',
      operationId: 'GET_DebitMemos',
    },
  })
  .put('/v1/debitmemos', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.PUT_BatchUpdateDebitMemosHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Debit Memos'],
      summary: 'Update debit memos',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nUpdates the due date for multiple debit memos in batches with one call. \n',
      operationId: 'PUT_BatchUpdateDebitMemos',
    },
  })
  .post('/v1/debitmemos', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_DebitMemoFromPrpcHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Debit Memos'],
      summary: 'Create a debit memo from a charge',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nCreates an ad-hoc debit memo from a product rate plan charge. Zuora supports the creation of debit memos from any type of product rate plan charge. The charges can also have any amount and any charge model, except for discout charge models.\n\nWhen debit memos are created from product rate plan charges, the specified amount with decimal places is now validated based on the decimal places supported by each currency.\n\nYou can create a debit memo only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n',
      operationId: 'POST_DebitMemoFromPrpc',
    },
  })
  .get('/v1/debitmemos/:debitMemoId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_DebitMemoParams,
    headers: V1Model.GET_DebitMemoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Debit Memos'],
      summary: 'Retrieve a debit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about a specific debit memo.\n',
      operationId: 'GET_DebitMemo',
    },
  })
  .put('/v1/debitmemos/:debitMemoId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_DebitMemoParams,
    headers: V1Model.PUT_DebitMemoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Debit Memos'],
      summary: 'Update a debit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nUpdates the basic and finance information about a debit memo. Currently, Zuora supports updating tax-exclusive memo items, but does not support updating tax-inclusive memo items. \n\nIf the amount of a memo item is updated, the tax will be recalculated in the following conditions:\n  - The memo is created from a product rate plan charge and you use Avalara to calculate the tax.\n  - The memo is created from an invoice and you use Avalara or Zuora Tax to calculate the tax.\n\nYou can update a debit memo only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n',
      operationId: 'PUT_DebitMemo',
    },
  })
  .delete('/v1/debitmemos/:debitMemoId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.DELETE_DebitMemoParams,
    headers: V1Model.DELETE_DebitMemoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Debit Memos'],
      summary: 'Delete a debit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nDeletes a debit memo. Only debit memos with the Cancelled status can be deleted. \n\nYou can delete a debit memo only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n',
      operationId: 'DELETE_DebitMemo',
    },
  })
  .get('/v1/debitmemos/:debitMemoId/application-parts', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_DebitMemoApplicationPartsParams,
    headers: V1Model.GET_DebitMemoApplicationPartsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Debit Memos'],
      summary: 'List all application parts of a debit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves information about the payments or credit memos that are applied to a specified debit memo.\n',
      operationId: 'GET_DebitMemoApplicationParts',
    },
  })
  .put('/v1/debitmemos/:debitMemoId/cancel', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_CancelDebitMemoParams,
    headers: V1Model.PUT_CancelDebitMemoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Debit Memos'],
      summary: 'Cancel a debit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nCancels a debit memo. Only debit memos with the Draft status can be cancelled. \n\nYou can cancel a debit memo only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n',
      operationId: 'PUT_CancelDebitMemo',
    },
  })
  .post('/v1/debitmemos/:debitMemoId/collect', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_DebitMemoCollectParams,
    headers: V1Model.POST_DebitMemoCollectHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Debit Memos'],
      summary: 'Collect a posted debit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nThis API operation provides an easy way to let the client-side to collect an existing posted debit memo.\nIt supports the following steps:\n  1. Apply unapplied credit memos to the posted debit memo by Oldest-First-Largest-First rule if there are more than one unapplied credit memos.\n  2. Apply unapplied payments to the posted debit memo by Oldest-First-Largest-First rule if there are more than one unapplied payments.\n  3. Process payment to the posted debit memo if there is an open-balance on it.\n\n**Reistrictions**\n\nSince this API will do lots of works, and some of them are resource consuming, we need to resitrict the usage of this API by the following conditions:\n  1. If the target debit memo gets more than 10 debit memo items, the request will be rejected.\n  2. If `CreditMemo` is specified in `applicationOrder`, when there are more than 25 credit memos will be used to apply to the debit memo, the request will be rejected.\n  3. If `CreditMemo` is specified in `applicationOrder`, when there are more than 100 credit memo items will be used to apply to the debit memo, the request will be rejected.\n  4. If `UnappliedPayment` is specified in `applicationOrder`, when there are more than 25 payments will be used to apply to the debit memo, the request will be rejected.\n',
      operationId: 'POST_DebitMemoCollect',
    },
  })
  .post('/v1/debitmemos/:debitMemoId/emails', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_EmailDebitMemoParams,
    headers: V1Model.POST_EmailDebitMemoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Debit Memos'],
      summary: 'Email a debit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nSends a posted debit memo to the specified email addresses manually.\n\n\n\n## Notes\n  - You must activate the **Email Debit Memo | Manually email Debit Memo** notification before emailing debit memos. To include the debit memo PDF in the email, select the **Include Debit Memo PDF** check box in the **Edit notification** dialog from the Zuora UI. See [Create and Edit Notifications](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/C_Create_Notifications#section_2) for more information.\n\n\n  - Zuora sends the email messages based on the email template you set. You can set the email template to use in the **Delivery Options** panel of the **Edit notification** dialog from the Zuora UI. By default, the **Manual Email for Debit Memo Default Template** template is used. See [Create and Edit Email Templates](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/Create_Email_Templates) for more information.\n\n\n  - The debit memos are sent only to the work email addresses or personal email addresses of the Bill To contact if the following conditions are all met:\n\n    * The `useEmailTemplateSetting` field is set to `false`.\n    * The email addresses are not specified in the `emailAddresses` field.\n',
      operationId: 'POST_EmailDebitMemo',
    },
  })
  .post('/v1/debitmemos/:debitMemoId/files', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_UploadFileForDebitMemoParams,
    headers: V1Model.POST_UploadFileForDebitMemoHeaders,
    body: V1Model.POST_UploadFileForDebitMemoBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Debit Memos'],
      summary: 'Upload a file for a debit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nUploads an externally generated PDF file for a debit memo that is in Draft or Posted status.\n\nTo use this operation, you must enable the Modify Debit Memo permission. See [Billing Permissions](https://knowledgecenter.zuora.com/Billing/Tenant_Management/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n\nThis operation has the following restrictions:\n- Only the PDF file format is supported.\n- The maximum size of the PDF file to upload is 4 MB.\n- A maximum of 50 PDF files can be uploaded for one debit memo.\n',
      operationId: 'POST_UploadFileForDebitMemo',
    },
  })
  .get('/v1/debitmemos/:debitMemoId/items', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_DebitMemoItemsParams,
    query: V1Model.GET_DebitMemoItemsQuery,
    headers: V1Model.GET_DebitMemoItemsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Debit Memos'],
      summary: 'List debit memo items',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about all items of a debit memo. A debit memo item is a single line item in a debit memo. \n\n### Filtering\n\nYou can use query parameters to restrict the data returned in the response. Each query parameter corresponds to one field in the response body.\n\nIf the value of a filterable field is string, you can set the corresponding query parameter to `null` when filtering. Then, you can get the response data with this field value being `null`. \n\nExamples:\n\n- /v1/debitmemos/402890245c7ca371015c7cb40b28001f/items?amount=100\n\n- /v1/debitmemos/402890245c7ca371015c7cb40b28001f/items?amount=100&sort=createdDate\n',
      operationId: 'GET_DebitMemoItems',
    },
  })
  .get('/v1/debitmemos/:debitMemoId/items/:dmitemid', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_DebitMemoItemParams,
    headers: V1Model.GET_DebitMemoItemHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Debit Memos'],
      summary: 'Retrieve a debit memo item',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves information about a specific item of a debit memo. A debit memo item is a single line item in a debit memo.\n',
      operationId: 'GET_DebitMemoItem',
    },
  })
  .get(
    '/v1/debitmemos/:debitMemoId/items/:dmitemid/taxation-items',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GET_TaxationItemsOfDebitMemoItemParams,
      query: V1Model.GET_TaxationItemsOfDebitMemoItemQuery,
      headers: V1Model.GET_TaxationItemsOfDebitMemoItemHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Debit Memos'],
        summary: 'List all taxation items of a debit memo item',
        description:
          '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves information about the taxation items of a specific debit memo item.\n',
        operationId: 'GET_TaxationItemsOfDebitMemoItem',
      },
    },
  )
  .post('/v1/debitmemos/:debitMemoId/pdfs', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_DebitMemoPDFParams,
    headers: V1Model.POST_DebitMemoPDFHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Debit Memos'],
      summary: 'Generate a debit memo PDF file',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nCreates a PDF file for a specified debit memo. To access the generated PDF file, you can download it by clicking **View PDF** on the detailed debit memo page through the Zuora UI.\n\nThis REST API operation can be used only if you have the billing document file generation feature and the Billing user permission "Regenerate PDF" enabled.\n',
      operationId: 'POST_DebitMemoPDF',
    },
  })
  .put('/v1/debitmemos/:debitMemoId/post', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_PostDebitMemoParams,
    headers: V1Model.PUT_PostDebitMemoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Debit Memos'],
      summary: 'Post a debit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nPosts a debit memo to activate it. You can post debit memos only if you have the [Billing permissions](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles#Billing_Permissions).\n',
      operationId: 'PUT_PostDebitMemo',
    },
  })
  .post('/v1/debitmemos/:debitMemoId/taxationitems', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_DM_TaxationItemsParams,
    headers: V1Model.POST_DM_TaxationItemsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Debit Memos'],
      summary: 'Create taxation items for a debit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nCreates taxation items for a debit memo.\n',
      operationId: 'POST_DM_TaxationItems',
    },
  })
  .put('/v1/debitmemos/:debitMemoId/unpost', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_UnpostDebitMemoParams,
    headers: V1Model.PUT_UnpostDebitMemoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Debit Memos'],
      summary: 'Unpost a debit memo',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nUnposts a debit memo that is in Posted status. If any credit memo or payment has been applied to a debit memo, you are not allowed to unpost the debit memo. After a debit memo is unposted, its status becomes Draft.\n\nYou can unpost debit memos only if you have the [Billing permissions](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles#Billing_Permissions).\n',
      operationId: 'PUT_UnpostDebitMemo',
    },
  })
  .get('/v1/describe/:object', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_DescribeParams,
    headers: V1Model.GET_DescribeHeaders,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Describe'],
      summary: 'Describe an object',
      description:
        'Provides a reference listing of each object that is available in your Zuora tenant.\n\nThe information returned by this call is useful if you are using [CRUD: Create Export](https://www.zuora.com/developer/api-reference/#operation/Object_POSTExport) or the [AQuA API](https://knowledgecenter.zuora.com/DC_Developers/T_Aggregate_Query_API) to create a data source export. See [Export ZOQL](https://knowledgecenter.zuora.com/DC_Developers/M_Export_ZOQL) for more information.\n\n## Response\nThe response contains an XML document that lists the fields of the specified object. Each of the object\'s fields is represented by a `<field>` element in the XML document.\n    \nEach `<field>` element contains the following elements:\n\n| Element      | Description                                                                                                                                                                                                                                                                                  |\n|--------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|\n| `<name>`     | API name of the field.                                                                                                                                                                                                                                                                       |\n| `<label>`    | Name of the field in the Zuora user interface.                                                                                                                                                                                                                                               |\n| `<type>`     | Data type of the field. The possible data types are: `boolean`, `date`, `datetime`, `decimal`, `integer`, `picklist`, `text`, `timestamp`, and `ZOQL`. If the data type is `picklist`, the `<field>` element contains an `<options>` element that lists the possible values of the field.    |\n| `<contexts>` | Specifies the availability of the field. If the `<contexts>` element lists the `export` context, the field is available for use in data source exports.                                                                                                                                                |\n\nThe `<field>` element contains other elements that provide legacy information about the field. This information is not directly related to the REST API.\n\nResponse sample:\n```xml\n<?xml version="1.0" encoding="UTF-8"?>\n<object>\n  <name>ProductRatePlanCharge</name>\n  <label>Product Rate Plan Charge</label>\n  <fields>\n    ...\n    <field>\n      <name>TaxMode</name>\n      <label>Tax Mode</label>\n      <type>picklist</type>\n      <options>\n        <option>TaxExclusive</option>\n        <option>TaxInclusive</option>\n      </options>\n      <contexts>\n        <context>export</context>\n      </contexts>\n      ...\n    </field>\n    ...\n  </fields>\n</object>\n```\n\nIt is strongly recommended that your integration checks `<contexts>` elements in the response. If your integration does not check `<contexts>` elements, your integration may process fields that are not available for use in data source exports. See [Changes to the Describe API](https://knowledgecenter.zuora.com/DC_Developers/M_Export_ZOQL/Changes_to_the_Describe_API) for more information.\n',
      operationId: 'GET_Describe',
    },
  })
  .post('/v1/document-properties', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_DocumentPropertiesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Document Properties'],
      summary: 'Create document properties',
      description:
        '**Note:** This feature is available only if you have the Billing Document Properties Setup feature enabled. The Billing Document Properties Setup feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\nCreates custom document properties for a billing document. For example, a document property can be a custom name used for files generated for billing documents. Billing documents include invoices, credit memos, and debit memos.\n\nIf you want to configure custom file names for billing documents created through API operations, you have to call this operation before posting the billing documents. \n\n**Note:** You can create document properties for credit and debit memos only if you have the Invoice Settlement feature enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n',
      operationId: 'POST_DocumentProperties',
    },
  })
  .put('/v1/document-properties/:documentPropertiesId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_DocumentPropertiesParams,
    headers: V1Model.PUT_DocumentPropertiesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Document Properties'],
      summary: 'Update document properties',
      description:
        '**Note:** This feature is available only if you have the Billing Document Properties Setup feature enabled. The Billing Document Properties Setup feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\nUpdates document properties with a specific ID for a billing document. Billing documents include invoices, credit memos, and debit memos.\n\n**Note:** You can update document properties for credit and debit memos only if you have the Invoice Settlement feature enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n',
      operationId: 'PUT_DocumentProperties',
    },
  })
  .delete('/v1/document-properties/:documentPropertiesId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.DELETE_DocumentPropertiesParams,
    headers: V1Model.DELETE_DocumentPropertiesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Document Properties'],
      summary: 'Delete document properties',
      description:
        '**Note:** This feature is available only if you have the Billing Document Properties Setup feature enabled. The Billing Document Properties Setup feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\nDeletes document properties with a specific ID for a billing document. Billing documents include invoices, credit memos, and debit memos.\n\n**Note:** You can delete document properties for credit and debit memos only if you have the Invoice Settlement feature enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n',
      operationId: 'DELETE_DocumentProperties',
    },
  })
  .get('/v1/document-properties/:documentPropertiesId/:documentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_DocumentProperiesParams,
    headers: V1Model.GET_DocumentProperiesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Document Properties'],
      summary: 'List all properties of a billing document',
      description:
        '**Note:** This feature is available only if you have the Billing Document Properties Setup feature enabled. The Billing Document Properties Setup feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\n Retrieve information about document properties of a billing document. Billing documents include invoices, credit memos, and debit memos.\n \n **Note:** You can retrieve information about document properties of credit and debit memos only if you have the Invoice Settlement feature enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n',
      operationId: 'GET_DocumentProperies',
    },
  })
  .get('/v1/entities', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.GET_EntitiesQuery,
    headers: V1Model.GET_EntitiesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'Multi-entity: List entities',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\n\nRetrieves detailed information of certain entities in a multi-entity hierarchy.\n\n\nYou can retrieve:\n\n - Provisioned entities\n  \n - Unprovisioned entities\n  \n - Both provisioned and unprovisioned entities\n\n## User Access Permission\n\nYou can make the call as any entity user.\n',
      operationId: 'GET_Entities',
    },
  })
  .post('/v1/entities', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_EntitiesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'Multi-entity: Create an entity',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\nCreates an entity in a multi-entity hierarchy.\n\n## User Access Permission\nYou must make the call as a global entity administrator.\n\n## Notes\n* We recommend that you assign only one administrator to manage the entity hierarchy, because an administrator of the global entity by default can only access to the entities that are created by themselves.\n',
      operationId: 'POST_Entities',
    },
  })
  .get('/v1/entities/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_EntityByIdParams,
    headers: V1Model.GET_EntityByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'Multi-entity: Retrieve an entity',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\nRetrieves detailed information about a specified entity.\n\n## User Access Permission\nYou can make the call as any entity user.     \n',
      operationId: 'GET_EntityById',
    },
  })
  .put('/v1/entities/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_EntitiesParams,
    headers: V1Model.PUT_EntitiesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'Multi-entity: Update an entity',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\nEdits the following information about an unprovisioned entity:\n\n - Name\n \n - Display name\n \n - Locale\n \n - Timezone\n\n## User Access Permission\nYou must make the call as a global entity administrator.\n\n## Notes\n* You are not allowed to edit the locale and time zone of the provisioned entities through the REST API.\n* You are not allowed to edit the display name of the global entity.\n',
      operationId: 'PUT_Entities',
    },
  })
  .delete('/v1/entities/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.DELETE_EntitiesParams,
    headers: V1Model.DELETE_EntitiesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'Multi-entity: Delete an entity',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\nRemoves an entity and its sub-entities from a multi-entity hierarchy. You can only remove unprovisioned entities. An error occurred when you remove a provisioned entity.\n\n## User Access Permission\nYou must make the call as a global entity administrator.   \n',
      operationId: 'DELETE_Entities',
    },
  })
  .put('/v1/entities/:id/provision', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_ProvisionEntityParams,
    headers: V1Model.PUT_ProvisionEntityHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'Multi-entity: Provision an entity',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\nProvisions an entity. You can only provision an entity if its parent entity is provisioned.\n\n## User Access Permission\nYou must make the call as a global entity administrator. \n\n## Notes\n* Zuora does not allow you to remove a provisioned entity from the multi-entity hierarchy. So before you provision an entity, make sure that you put the entity in the correct place in the multi-entity hierarchy. \n',
      operationId: 'PUT_ProvisionEntity',
    },
  })
  .get('/v1/entity-connections', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.GET_EntityConnectionsQuery,
    headers: V1Model.GET_EntityConnectionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Entity Connections'],
      summary: 'Multi-entity: List connections',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\nRetrieves information about certain connections for a specified entity. You can specify the entity to retrieve in the `Zuora-Entity-Ids` request header.\n\nYou can retrieve:\n - Inbound connections\n - Outbound connections\n - Both inbound and outbound connections\n\n## User Access Permission\nYou can make the call as any entity user. \n',
      operationId: 'GET_EntityConnections',
    },
  })
  .post('/v1/entity-connections', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_EntityConnectionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Entity Connections'],
      summary: 'Multi-entity: Initiate a connection request',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\nInitiates a connection request from a source entity to a target entity.\n\n## User Access Permission\nYou must make the call as a source entity administrator. Also, this administrator must have permission to access to the target entity.\n',
      operationId: 'POST_EntityConnections',
    },
  })
  .put('/v1/entity-connections/:connection-id/accept', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_EntityConnectionsAcceptParams,
    headers: V1Model.PUT_EntityConnectionsAcceptHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Entity Connections'],
      summary: 'Multi-entity: Accept a connection request',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\nAccepts a connection request.\n\n## User Access Permission\nYou must make the call as an entity administrator to accept a connection request.\n',
      operationId: 'PUT_EntityConnectionsAccept',
    },
  })
  .put('/v1/entity-connections/:connection-id/deny', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_EntityConnectionsDenyParams,
    headers: V1Model.PUT_EntityConnectionsDenyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Entity Connections'],
      summary: 'Multi-entity: Deny a connection request',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\nDenies a connection request.\n\n## User Access Permission\nYou must make the call as an entity administrator to deny a connection request.\n',
      operationId: 'PUT_EntityConnectionsDeny',
    },
  })
  .put('/v1/entity-connections/:connection-id/disconnect', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_EntityConnectionsDisconnectParams,
    headers: V1Model.PUT_EntityConnectionsDisconnectHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Entity Connections'],
      summary: 'Multi-entity: Disconnect a connection',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\nDisconnects an established connection. If you have shared objects from a global entity to a target entity, disconnecting the connection will break the mapping relationship between these entities and cannot be recovered later.\n\n## User Access Permission\nYou must make the call as an administrator of the target entity or source entity.\n',
      operationId: 'PUT_EntityConnectionsDisconnect',
    },
  })
  .get('/v1/files/:file-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_FilesParams,
    headers: V1Model.GET_FilesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Retrieve a file',
      description:
        'Retrieve files such as export results, invoices, and accounting period reports.\n\nThe response content type depends on the type of file that you retrieve.\nFor example, if you retrieve an invoice PDF, the value of the `Content-Type`\nheader in the response is `application/pdf;charset=UTF-8`.\n\nOther content types include:\n\n- `text/csv` for CSV files\n- `application/msword` for Microsoft Word files\n- `application/vnd.ms-excel` and `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`\n  for Microsoft Excel files (*.xls* and *.xlsx* respectively)\n- `application/zip` and `application/x-gzip` for ZIP and Gzip files respectively\n- `text/html` for HTML files\n- `text/plain` for text files\n\nThe response always contains character encoding information in the `Content-Type` header.\nFor example, `Content-Type: application/zip;charset=UTF-8`.\n\n**Note:** The maximum file size is 2,047 MB. If you have a data request that exceeds this limit, Zuora returns the following 403 response: `<security:max-object-size>2047MB</security:max-object-size>`. Submit a request at <a href="http://support.zuora.com/" target="_blank">Zuora Global Support</a> to determine if large file optimization is an option for you.\n',
      operationId: 'GET_Files',
    },
  })
  .post('/v1/gateway-settlement/payments/:payment-id/chargeback', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_ReversePaymentParams,
    headers: V1Model.POST_ReversePaymentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Gateway Reconciliation'],
      summary: 'Reverse a payment',
      description:
        'Sets the Payment status to "Reversed", creates a refund for the amount specified in the request, and returns the Refund object as response.\n',
      operationId: 'POST_ReversePayment',
    },
  })
  .post('/v1/gateway-settlement/payments/:payment-id/reject', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_RejectPaymentParams,
    headers: V1Model.POST_RejectPaymentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Gateway Reconciliation'],
      summary: 'Reject a payment',
      description:
        'Sets the Payment status to "Rejected", creates a refund for the payment amount, and returns the Refund object as response.\n',
      operationId: 'POST_RejectPayment',
    },
  })
  .post('/v1/gateway-settlement/payments/:payment-id/settle', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_SettlePaymentParams,
    headers: V1Model.POST_SettlePaymentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Gateway Reconciliation'],
      summary: 'Settle a payment',
      description:
        'Sets the Payment status to "Settled" and returns the Payment object as response.\n',
      operationId: 'POST_SettlePayment',
    },
  })
  .post('/v1/hmac-signatures', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_HMACSignaturesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['HMAC Signatures'],
      summary: 'Generate an HMAC signature',
      description:
        'This REST API reference describes how to return unique signature and token values that used to process a CORS enabled API call.\n',
      operationId: 'POST_HMACSignatures',
    },
  })
  .get('/v1/hostedpages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Get_HostedPagesQuery,
    headers: V1Model.Get_HostedPagesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Hosted Pages'],
      summary: 'List hosted pages',
      description:
        'Returns the Payment Pages configuration metadata,\nspecifically, page ID, page version, payment method type.\n\nThe following are the version-specific and general REST requests for Payment Pages:\n\n* The request for Payment Pages 1.0 configuration information: `GET <BaseURL>/hostedpages?version=1`\n* The request for Payment Pages 2.0 configuration information: `GET <BaseURL>/hostedpages?version=2`\n* The request for all versions of Payment Pages configuration information: `GET <BaseURL>/hostedpages`\n\n## Notes\nIf you do not have the corresponding tenant setting enabled, e.g., the request `version` parameter set to 2 with the Payment Pages 2.0 setting disabled, you will receive an error.\n',
      operationId: 'Get_HostedPages',
    },
  })
  .put('/v1/invoices', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.PUT_BatchUpdateInvoicesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Update invoices',
      description:
        'Updates multiple invoices in batches with one call. \n\n## Limitations \n\nThis operation has the following limitations:\n\n* You can update a maximum of 50 invoices by one call.\n',
      operationId: 'PUT_BatchUpdateInvoices',
    },
  })
  .post('/v1/invoices', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_StandaloneInvoiceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Create a standalone invoice',
      description:
        '**Note:** This operation is only available if you have Unified Invoicing enabled. The Unified Invoicing feature is in the Early Adopter phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\nCreates a standalone invoice for selling physical goods, services or other items on a non-recurring basis to your subscription customers.\n\nTo use this operation, you must have the Create Standalone Invoice and Modify Invoice user permissions. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n',
      operationId: 'POST_StandaloneInvoice',
    },
  })
  .put('/v1/invoices/:invoiceId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_UpdateInvoiceParams,
    headers: V1Model.PUT_UpdateInvoiceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Update an invoice',
      description: 'Updates a specific invoice. \n',
      operationId: 'PUT_UpdateInvoice',
    },
  })
  .get('/v1/invoices/:invoiceId/application-parts', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_InvoiceApplicationPartsParams,
    headers: V1Model.GET_InvoiceApplicationPartsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'List all application parts of an invoice',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves information about the payments or credit memos that are applied to a specified invoice.\n',
      operationId: 'GET_InvoiceApplicationParts',
    },
  })
  .post('/v1/invoices/:invoiceId/creditmemos', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_CreditMemoFromInvoiceParams,
    headers: V1Model.POST_CreditMemoFromInvoiceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Create a credit memo from an invoice',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nCreates an ad-hoc credit memo from an invoice.\n\nYou can create a credit memo from an invoice only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n\nFor a use case of this operation, see [Create credit memo](https://www.zuora.com/developer/api-guides/#Create-credit-memo).\n',
      operationId: 'POST_CreditMemoFromInvoice',
    },
  })
  .post('/v1/invoices/:invoiceId/debitmemos', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_DebitMemoFromInvoiceParams,
    headers: V1Model.POST_DebitMemoFromInvoiceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Create a debit memo from an invoice',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nCreates an ad-hoc debit memo from an invoice.\n\nYou can create a debit memo from an invoice only if you have the user permission. See [Billing Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n',
      operationId: 'POST_DebitMemoFromInvoice',
    },
  })
  .post('/v1/invoices/:invoiceId/emails', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_EmailInvoiceParams,
    headers: V1Model.POST_EmailInvoiceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Email an invoice',
      description:
        'Sends a posted invoice to the specified email addresses manually.\n\n\n\n## Notes\n  - You must activate the **Manual Email For Invoice | Manual Email For Invoice** notification before emailing invoices. To include the invoice PDF in the email, select the **Include Invoice PDF** check box in the **Edit notification** dialog from the Zuora UI. See [Create and Edit Notifications](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/C_Create_Notifications#section_2) for more information.\n\n\n  - Zuora sends the email messages based on the email template you set. You can set the email template to use in the **Delivery Options** panel of the **Edit notification** dialog from the Zuora UI. By default, the **Invoice Posted Default Email Template** template is used. See [Create and Edit Email Templates](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/Create_Email_Templates) for more information.\n\n\n  - The invoices are sent only to the work email addresses or personal email addresses of the Bill To contact if the following conditions are all met:\n\n    * The `useEmailTemplateSetting` field is set to `false`.\n    * The email addresses are not specified in the `emailAddresses` field.\n',
      operationId: 'POST_EmailInvoice',
    },
  })
  .get('/v1/invoices/:invoiceId/files', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_InvoiceFilesParams,
    query: V1Model.GET_InvoiceFilesQuery,
    headers: V1Model.GET_InvoiceFilesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'List all files of an invoice',
      description:
        'Retrieves the information about all PDF files of a specified invoice. \n\nInvoice PDF files are returned in reverse chronological order by the value of the `versionNumber` field.\n\n**Note**: This API only retrieves the PDF files that have been generated. If the latest PDF file is being generated, it will not be included in the response.\n\nYou can use the [Query](https://www.zuora.com/developer/api-reference/#operation/Action_POSTquery) action to get the latest PDF file, for example: `"select Body from Invoice where Id = \'2c93808457d787030157e0324aea5158\'"`.\n\nSee [Query an Invoice Body](https://knowledgecenter.zuora.com/Central_Platform/API/G_SOAP_API/E1_SOAP_API_Object_Reference/Invoice/Query_an_Invoice_Body_Field) for more information.\n',
      operationId: 'GET_InvoiceFiles',
    },
  })
  .post('/v1/invoices/:invoiceId/files', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_UploadFileForInvoiceParams,
    headers: V1Model.POST_UploadFileForInvoiceHeaders,
    body: V1Model.POST_UploadFileForInvoiceBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Upload a file for an invoice',
      description:
        'Uploads an externally generated invoice PDF file for an invoice that is in Draft or Posted status.\n\nTo use this operation, you must enable the Modify Invoice permission. See [Billing Permissions](https://knowledgecenter.zuora.com/Billing/Tenant_Management/A_Administrator_Settings/User_Roles/d_Billing_Roles) for more information.\n\nThis operation has the following restrictions:\n- Only the PDF file format is supported.\n- The maximum size of the PDF file to upload is 4 MB.\n- A maximum of 50 PDF files can be uploaded for one invoice.\n',
      operationId: 'POST_UploadFileForInvoice',
    },
  })
  .get('/v1/invoices/:invoiceId/items', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_InvoiceItemsParams,
    query: V1Model.GET_InvoiceItemsQuery,
    headers: V1Model.GET_InvoiceItemsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'List all items of an invoice',
      description: 'Retrieves the information about all items of a specified invoice. \n',
      operationId: 'GET_InvoiceItems',
    },
  })
  .get('/v1/invoices/:invoiceId/items/:itemId/taxation-items', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_TaxationItemsOfInvoiceItemParams,
    query: V1Model.GET_TaxationItemsOfInvoiceItemQuery,
    headers: V1Model.GET_TaxationItemsOfInvoiceItemHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'List all taxation items of an invoice item',
      description: 'Retrieves information about the taxation items of a specific invoice item. \n',
      operationId: 'GET_TaxationItemsOfInvoiceItem',
    },
  })
  .put('/v1/invoices/:invoiceId/reverse', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_ReverseInvoiceParams,
    headers: V1Model.PUT_ReverseInvoiceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Reverse an invoice',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nReverses a posted invoice. \n\n**Restrictions**\n\nYou are not allowed to reverse an invoice if any of the following restrictions is met:\n\n* Payments and credit memos are applied to the invoice.\n* The invoice is split.\n* The invoice is not in Posted status.\n* The total amount of the invoice is less than 0 (a negative invoice).\n* Using Tax Connector for Extension Platform to calculate taxes.\n* An invoice contains more than 2,000 items in total, including invoice items, discount items, and taxation items.\n\nSee [Invoice Reversal](https://knowledgecenter.zuora.com/CB_Billing/IA_Invoices/Reverse_Posted_Invoices) for more information.\n',
      operationId: 'PUT_ReverseInvoice',
    },
  })
  .put('/v1/invoices/:invoiceId/write-off', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_WriteOffInvoiceParams,
    headers: V1Model.PUT_WriteOffInvoiceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Write off an invoice',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nWrites off a posted invoice. \n\nBy writing off an invoice, a credit memo is created and applied to the invoice. The generated credit memo items and credit memo taxation items are applied to invoice items and invoice taxation items based on the configured default application rule. If an invoice is written off, the balance of each invoice item and invoice taxation item must be zero.\n\nIf you set the **Create credit memos mirroring invoice items billing rule** to **Yes**, you can write off an invoice even if all its items have zero balance.\n\n**Restrictions**\n\nYou cannot write off an invoice if any of the following restrictions is met:\n\n* The balance of an invoice has been changed before Invoice Settlement is enabled.\n\n  For example, before Invoice Settlement is enabled, any credit balance adjustments, invoice item adjustments, or invoice adjustments have been applied to an invoice.\n\n* An invoice contains more than 2,000 items in total, including invoice items, discount items, and taxation items.\n\nSee [Invoice Write-off](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/IA_Invoices/Invoice_Write-Off) for more information.        \n',
      operationId: 'PUT_WriteOffInvoice',
    },
  })
  .post('/v1/journal-entries', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_SummaryJournalEntryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Summary Journal Entries'],
      summary: 'Create a summary journal entry',
      description:
        'This REST API reference describes how to manually create a summary journal entry. Request and response field descriptions and sample code are provided.\n## Requirements\n1.The sum of debits must equal the sum of credits in the summary journal entry.\n\n2.The following applies only if you use foreign currency conversion:\n  * If you have configured Aggregate transactions with different currencies during a Journal Run to "Yes", the value of the **currency** field must be the same as your tenant\'s home currency. That is, you must create journal entries using your home currency.\n  * All journal entries in an accounting period must either all be aggregated or all be unaggregated. You cannot have a mix of aggregated and unaggregated journal entries in the same accounting period.\n',
      operationId: 'POST_SummaryJournalEntry',
    },
  })
  .get('/v1/journal-entries/journal-runs/:jr-number', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_AllSummaryJournalEntriesParams,
    query: V1Model.GET_AllSummaryJournalEntriesQuery,
    headers: V1Model.GET_AllSummaryJournalEntriesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Summary Journal Entries'],
      summary: 'List all summary journal entries in a journal run',
      description:
        '\nThis REST API reference describes how to retrieve information about all summary journal entries in a journal run.\n',
      operationId: 'GET_AllSummaryJournalEntries',
    },
  })
  .get('/v1/journal-entries/:je-number', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_SummaryJournalEntryParams,
    headers: V1Model.GET_SummaryJournalEntryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Summary Journal Entries'],
      summary: 'Retrieve a summary journal entry',
      description:
        'This REST API reference describes how to get information about a summary journal entry by its journal entry number.\n',
      operationId: 'GET_SummaryJournalEntry',
    },
  })
  .delete('/v1/journal-entries/:je-number', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.DELETE_SummaryJournalEntryParams,
    headers: V1Model.DELETE_SummaryJournalEntryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Summary Journal Entries'],
      summary: 'Delete a summary journal entry',
      description:
        'This reference describes how to delete a summary journal entry using the REST API.\n\nYou must have the "Delete Cancelled Journal Entry" user permission enabled to delete summary journal entries.\n\nA summary journal entry must be canceled before it can be deleted.\n',
      operationId: 'DELETE_SummaryJournalEntry',
    },
  })
  .put('/v1/journal-entries/:je-number/basic-information', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_BasicSummaryJournalEntryParams,
    headers: V1Model.PUT_BasicSummaryJournalEntryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Summary Journal Entries'],
      summary: 'Update a summary journal entry',
      description:
        '\nThis REST API reference describes how to update the basic information of a summary journal entry. Request and response field descriptions and sample code are provided.\n',
      operationId: 'PUT_BasicSummaryJournalEntry',
    },
  })
  .put('/v1/journal-entries/:je-number/cancel', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_SummaryJournalEntryParams,
    headers: V1Model.PUT_SummaryJournalEntryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Summary Journal Entries'],
      summary: 'Cancel a summary journal entry',
      description:
        '\nThis reference describes how to cancel a summary journal entry using the REST API.\n    \nYou must have the "Cancel Journal Entry" user permission enabled to cancel summary journal entries.\n    \nA summary journal entry cannot be canceled if its Transferred to Accounting status is "Yes" or "Processing".\n',
      operationId: 'PUT_SummaryJournalEntry',
    },
  })
  .post('/v1/journal-runs', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_JournalRunHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Journal Runs'],
      summary: 'Create a journal run',
      description:
        'This REST API reference describes how to create a journal run. Request and response field descriptions and sample code are provided.\n',
      operationId: 'POST_JournalRun',
    },
  })
  .get('/v1/journal-runs/:jr-number', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_JournalRunParams,
    headers: V1Model.GET_JournalRunHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Journal Runs'],
      summary: 'Retrieve a journal run',
      description:
        'This REST API reference describes how to get information about a journal run. Request and response field descriptions and sample code are provided.\n',
      operationId: 'GET_JournalRun',
    },
  })
  .delete('/v1/journal-runs/:jr-number', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.DELETE_JournalRunParams,
    headers: V1Model.DELETE_JournalRunHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Journal Runs'],
      summary: 'Delete a journal run',
      description:
        'This reference describes how to delete a journal run using the REST API.\n                      \n You can only delete journal runs that have already been canceled.\n                      \n You must have the "Delete Cancelled Journal Run" Zuora Finance user permission enabled to delete journal runs.\n',
      operationId: 'DELETE_JournalRun',
    },
  })
  .put('/v1/journal-runs/:jr-number/cancel', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_JournalRunParams,
    headers: V1Model.PUT_JournalRunHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Journal Runs'],
      summary: 'Cancel a journal run',
      description:
        'This reference describes how to cancel a journal run using the REST API.\n          \nThe summary journal entries in the journal run are canceled asynchronously. See the "Example" section below for details.\n          \nYou must have the "Cancel Journal Run" Zuora Finance user permission enabled to cancel journal runs.\n\n## Notes\nWhen you cancel a journal run, the summary journal entries associated with that journal run are canceled asynchronously. A response of `{ "success": true }` means only that the specified journal run has a status of "Pending", "Error", or "Completed" and therefore can be canceled, but does not mean that the whole journal run was successfully canceled.\n\nFor example, let\'s say you want to cancel journal run JR-00000075. The journal run status is "Completed" and it contains ten journal entries. One of the journal entries has its Transferred to Accounting status set to "Yes", meaning that the entry cannot be canceled. The workflow might go as follows:\n1. You make an API call to cancel the journal run.\n2. The journal run status is "Completed", so you receive a response of `{ "success": true }`.\n3. Zuora begins asynchronously canceling journal entries associated with the journal run. The journal entry whose Transferred to Accounting status is "Yes" fails to be canceled. The cancelation process continues, and the other journal entries are successfully canceled.\n4. The journal run status remains as "Completed". The status does not change to "Canceled" because the journal run still contains a journey entry that is not canceled.\n',
      operationId: 'PUT_JournalRun',
    },
  })
  .get('/v1/notification-history/callout', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.GET_CalloutHistoryQuery,
    headers: V1Model.GET_CalloutHistoryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'List callout notification histories',
      description: 'Describes how to get a notification history for callouts.\n',
      operationId: 'GET_CalloutHistory',
    },
  })
  .get('/v1/notification-history/email', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.GET_EmailHistoryQuery,
    headers: V1Model.GET_EmailHistoryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'List email notification histories',
      description:
        'Describes how to get a notification history for notification emails.\n\n\n## Notes\nRequest parameters and their values may be appended with a "?" following the HTTPS GET request.  Additional request parameter are separated by "&". \n\nFor example:\n\n`GET https://rest.zuora.com/v1/notification-history/email?startTime=2015-01-12T00:00:00&endTime=2015-01-15T00:00:00&failedOnly=false&eventCategory=1000&pageSize=1`\n',
      operationId: 'GET_EmailHistory',
    },
  })
  .post('/v1/object/account', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Object_POSTAccountQuery,
    headers: V1Model.Object_POSTAccountHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'CRUD: Create an account',
      description:
        'Creates an account without creating any associated objects such as subscriptions.\n',
      operationId: 'Object_POSTAccount',
    },
  })
  .get('/v1/object/account/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETAccountParams,
    query: V1Model.Object_GETAccountQuery,
    headers: V1Model.Object_GETAccountHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'CRUD: Retrieve an account',
      description: 'Retrieves the information about one specific account.\n',
      operationId: 'Object_GETAccount',
    },
  })
  .put('/v1/object/account/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_PUTAccountParams,
    query: V1Model.Object_PUTAccountQuery,
    headers: V1Model.Object_PUTAccountHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'CRUD: Update an account',
      description: 'Updates an account.\n',
      operationId: 'Object_PUTAccount',
    },
  })
  .delete('/v1/object/account/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_DELETEAccountParams,
    headers: V1Model.Object_DELETEAccountHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Accounts'],
      summary: 'CRUD: Delete an account',
      description:
        'Deletes a specific account asynchronously. \n\n**Note:** When [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) is enabled, before deleting a customer account, you must delete all related orders and subscriptions where this account has been referenced as a subscription owner or invoice owner.\n',
      operationId: 'Object_DELETEAccount',
    },
  })
  .get('/v1/object/amendment/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETAmendmentParams,
    query: V1Model.Object_GETAmendmentQuery,
    headers: V1Model.Object_GETAmendmentHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Amendments'],
      summary: 'CRUD: Retrieve an amendment',
      operationId: 'Object_GETAmendment',
    },
  })
  .put('/v1/object/amendment/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_PUTAmendmentParams,
    query: V1Model.Object_PUTAmendmentQuery,
    headers: V1Model.Object_PUTAmendmentHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Amendments'],
      summary: 'CRUD: Update an amendment',
      operationId: 'Object_PUTAmendment',
    },
  })
  .delete('/v1/object/amendment/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_DELETEAmendmentParams,
    headers: V1Model.Object_DELETEAmendmentHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Amendments'],
      summary: 'CRUD: Delete an amendment',
      description:
        '\nInvoiced amendments cannot usually be deleted. One exception to this rule is auto-renew amendments. You can delete the last auto-renew amendment even if an invoice has been generated.\n',
      operationId: 'Object_DELETEAmendment',
    },
  })
  .post('/v1/object/bill-run', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Object_POSTBillRunQuery,
    headers: V1Model.Object_POSTBillRunHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Bill Run'],
      summary: 'CRUD: Create a bill run',
      description:
        'Creates an ad hoc bill run or a single account or multiple customer accounts.\n\nWhen creating a single account ad hoc bill run, your request must include `AccountId` and must not include `Batch` or `BillCycleDay`. \n\nIf more than 500 bill runs created by using this operation are in Pending status, no more bill runs can be created by using this operation.\n',
      operationId: 'Object_POSTBillRun',
    },
  })
  .get('/v1/object/bill-run/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETBillRunParams,
    query: V1Model.Object_GETBillRunQuery,
    headers: V1Model.Object_GETBillRunHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Bill Run'],
      summary: 'CRUD: Retrieve a bill run',
      description:
        'Retrieves information about a bill run. \n\n\nBusiness operations depending on the completion of the bill run will not be available while the bill run query returns `PostInProgress`. Upon completion of the bill run, a query will return `Posted`.\n',
      operationId: 'Object_GETBillRun',
    },
  })
  .put('/v1/object/bill-run/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_PUTBillRunParams,
    query: V1Model.Object_PUTBillRunQuery,
    headers: V1Model.Object_PUTBillRunHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Bill Run'],
      summary: 'CRUD: Post or cancel a bill run',
      description:
        'Posts or cancels a bill run. \n\n\n## Post a Bill Run\n\nPosting a bill run is an asynchronous operation. To post a bill run, the current bill run must have a status of `Completed`.\n\nWhen a bill run is posted, its status is changed to `PostInProgress`. Once all invoices for this bill run are posted then its status is changed to `Posted`.   \n\nWhen you post a bill run and query the status of a bill run, you will get one of the following results `PostInProgress`, `Completed`, or `Posted`. If all invoices in the bill run are posted, then the status of the bill run is `Posted`. If one or more invoices fail to post, the status will change back to `Completed` and you will need to post the bill run again.\n\n## Cancel a Bill Run\n\nCanceling a bill run is an asynchronous operation. When canceling a bill run, the logic is the same as when using the UI to cancel a bill run. You need to provide the `BillRunId`, and set the Status to `Canceled`. \n\nWhen canceling a bill run, consider the following:\n\n* Canceling a bill run with a `Completed` status.\n  * Only the current bill run will be canceled.\n* Canceling a bill run with a `Pending` status.\n  * When canceling an Ad-hoc bill run, only the current bill run will be canceled.\n  * When canceling a scheduled bill, all scheduled bill runs will be canceled.\n\nThe Cancel operation may not be successful. Its success depends on its current business validation. Only a bill run that has no posted invoices can be canceled. If any posted invoices belong to the bill run then an invalid value exception will be thrown with the message, "The Bill Run cannot be Cancelled, There are Posted invoices."\n',
      operationId: 'Object_PUTBillRun',
    },
  })
  .delete('/v1/object/bill-run/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_DELETEBillRunParams,
    headers: V1Model.Object_DELETEBillRunHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Bill Run'],
      summary: 'CRUD: Delete a bill run',
      description:
        'Deletes a bill run. \n\n\nWhen deleting a bill run, the logic is the same as when using the UI to delete a bill run. The only required parameter is `BillRunId`. The Status for the bill run must be `Canceled` in order to delete a bill run.\n',
      operationId: 'Object_DELETEBillRun',
    },
  })
  .get('/v1/object/communication-profile/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETCommunicationProfileParams,
    query: V1Model.Object_GETCommunicationProfileQuery,
    headers: V1Model.Object_GETCommunicationProfileHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Communication Profiles'],
      summary: 'CRUD: Retrieve a communication profile',
      operationId: 'Object_GETCommunicationProfile',
    },
  })
  .post('/v1/object/contact', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Object_POSTContactQuery,
    headers: V1Model.Object_POSTContactHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Contacts'],
      summary: 'CRUD: Create a contact',
      description: 'Creates a contact for a specified account.\n',
      operationId: 'Object_POSTContact',
    },
  })
  .get('/v1/object/contact/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETContactParams,
    query: V1Model.Object_GETContactQuery,
    headers: V1Model.Object_GETContactHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Contacts'],
      summary: 'CRUD: Retrieve a contact',
      description: 'Retrieves detailed information about a specific contact.\n',
      operationId: 'Object_GETContact',
    },
  })
  .put('/v1/object/contact/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_PUTContactParams,
    query: V1Model.Object_PUTContactQuery,
    headers: V1Model.Object_PUTContactHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Contacts'],
      summary: 'CRUD: Update a contact',
      description:
        'Updates a contact for a specified account.\n\nYou can update contacts for cancelled accounts.\n\nFor a use case of this operation, see [Edit the contact information for an account](https://www.zuora.com/developer/api-guides/#Edit-the-contact-information-for-an-account).\n',
      operationId: 'Object_PUTContact',
    },
  })
  .delete('/v1/object/contact/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_DELETEContactParams,
    headers: V1Model.Object_DELETEContactHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Contacts'],
      summary: 'CRUD: Delete a contact',
      description: 'Deletes a contact.\n',
      operationId: 'Object_DELETEContact',
    },
  })
  .post('/v1/object/credit-balance-adjustment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Object_POSTCreditBalanceAdjustmentQuery,
    headers: V1Model.Object_POSTCreditBalanceAdjustmentHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Credit Balance Adjustments'],
      summary: 'CRUD: Create a credit balance adjustment',
      operationId: 'Object_POSTCreditBalanceAdjustment',
    },
  })
  .get('/v1/object/credit-balance-adjustment/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETCreditBalanceAdjustmentParams,
    query: V1Model.Object_GETCreditBalanceAdjustmentQuery,
    headers: V1Model.Object_GETCreditBalanceAdjustmentHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Credit Balance Adjustments'],
      summary: 'CRUD: Retrieve a credit balance adjustment',
      operationId: 'Object_GETCreditBalanceAdjustment',
    },
  })
  .put('/v1/object/credit-balance-adjustment/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_PUTCreditBalanceAdjustmentParams,
    query: V1Model.Object_PUTCreditBalanceAdjustmentQuery,
    headers: V1Model.Object_PUTCreditBalanceAdjustmentHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Credit Balance Adjustments'],
      summary: 'CRUD: Update a credit balance adjustment',
      operationId: 'Object_PUTCreditBalanceAdjustment',
    },
  })
  .post('/v1/object/export', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Object_POSTExportQuery,
    headers: V1Model.Object_POSTExportHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Exports'],
      summary: 'CRUD: Create an export',
      description:
        'Use this operation to create a data source export. After you have created a data source export, use [CRUD: Retrieve an export](https://www.zuora.com/developer/api-reference/#operation/Object_GETExport) to check the status of the data source export and access the exported data.\n\n## Limits\n\nZuora system enforces the following limits on data source exports:\n\n* The maximum processing time per export is 3 hours. If an export is executed for longer than 3 hours, it will be killed automatically.\n* The maximum number of concurrent exports is 50 per tenant. Exports in `Pending` and `Processing` status are counted towards the concurrent export limit. Zuora system will reject the subsequent data source export requests once the concurrent export limit is reached.\n\nWhen you export data from Zuora, each exported file is available for download for 7 days. Data source exports (Export objects) older than 90 days are automatically deleted.\n\n**Note:** This operation supports the [Export ZOQL](https://knowledgecenter.zuora.com/DC_Developers/M_Export_ZOQL) query language. However, this operation does not support some data sources, objects, and fields in Export ZOQL queries. For full compatibility with Export ZOQL, Zuora recommends that you use the [AQuA API](https://knowledgecenter.zuora.com/DC_Developers/T_Aggregate_Query_API) instead of this operation.\n',
      operationId: 'Object_POSTExport',
    },
  })
  .get('/v1/object/export/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETExportParams,
    query: V1Model.Object_GETExportQuery,
    headers: V1Model.Object_GETExportHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Exports'],
      summary: 'CRUD: Retrieve an export',
      description:
        'Use this operation to check the status of a data source export and access the exported data.\n\nWhen you export data from Zuora, each exported file is available for download for 7 days. Data source exports (Export objects) older than 90 days are automatically deleted.\n',
      operationId: 'Object_GETExport',
    },
  })
  .post('/v1/object/feature', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Object_POSTFeatureQuery,
    headers: V1Model.Object_POSTFeatureHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Features'],
      summary: 'CRUD: Create a feature',
      operationId: 'Object_POSTFeature',
    },
  })
  .get('/v1/object/feature/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETFeatureParams,
    query: V1Model.Object_GETFeatureQuery,
    headers: V1Model.Object_GETFeatureHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Features'],
      summary: 'CRUD: Retrieve a feature',
      operationId: 'Object_GETFeature',
    },
  })
  .put('/v1/object/feature/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_PUTFeatureParams,
    query: V1Model.Object_PUTFeatureQuery,
    headers: V1Model.Object_PUTFeatureHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Features'],
      summary: 'CRUD: Update a feature',
      operationId: 'Object_PUTFeature',
    },
  })
  .delete('/v1/object/feature/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_DELETEFeatureParams,
    headers: V1Model.Object_DELETEFeatureHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Features'],
      summary: 'CRUD: Delete a feature',
      operationId: 'Object_DELETEFeature',
    },
  })
  .post('/v1/object/import', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.Object_POSTImportQuery,
    headers: V1Model.Object_POSTImportHeaders,
    body: V1Model.Object_POSTImportBody,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Imports'],
      summary: 'CRUD: Create an import',
      description: 'Creates a data import.\n',
      operationId: 'Object_POSTImport',
    },
  })
  .get('/v1/object/import/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETImportParams,
    query: V1Model.Object_GETImportQuery,
    headers: V1Model.Object_GETImportHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Imports'],
      summary: 'CRUD: Retrieve an import',
      operationId: 'Object_GETImport',
    },
  })
  .post('/v1/object/invoice-adjustment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Object_POSTInvoiceAdjustmentQuery,
    headers: V1Model.Object_POSTInvoiceAdjustmentHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Invoice Adjustments'],
      summary: 'CRUD: Create an invoice adjustment',
      operationId: 'Object_POSTInvoiceAdjustment',
    },
  })
  .get('/v1/object/invoice-adjustment/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETInvoiceAdjustmentParams,
    query: V1Model.Object_GETInvoiceAdjustmentQuery,
    headers: V1Model.Object_GETInvoiceAdjustmentHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoice Adjustments'],
      summary: 'CRUD: Retrieve an invoice adjustment',
      operationId: 'Object_GETInvoiceAdjustment',
    },
  })
  .put('/v1/object/invoice-adjustment/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_PUTInvoiceAdjustmentParams,
    query: V1Model.Object_PUTInvoiceAdjustmentQuery,
    headers: V1Model.Object_PUTInvoiceAdjustmentHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Invoice Adjustments'],
      summary: 'CRUD: Update an invoice adjustment',
      operationId: 'Object_PUTInvoiceAdjustment',
    },
  })
  .delete('/v1/object/invoice-adjustment/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_DELETEInvoiceAdjustmentParams,
    headers: V1Model.Object_DELETEInvoiceAdjustmentHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Invoice Adjustments'],
      summary: 'CRUD: Delete an invoice adjustment',
      operationId: 'Object_DELETEInvoiceAdjustment',
    },
  })
  .get('/v1/object/invoice-item-adjustment/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETInvoiceItemAdjustmentParams,
    query: V1Model.Object_GETInvoiceItemAdjustmentQuery,
    headers: V1Model.Object_GETInvoiceItemAdjustmentHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoice Item Adjustments'],
      summary: 'CRUD: Retrieve an invoice item adjustment',
      operationId: 'Object_GETInvoiceItemAdjustment',
    },
  })
  .delete('/v1/object/invoice-item-adjustment/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_DELETEInvoiceItemAdjustmentParams,
    headers: V1Model.Object_DELETEInvoiceItemAdjustmentHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Invoice Item Adjustments'],
      summary: 'CRUD: Delete an invoice item adjustment',
      operationId: 'Object_DELETEInvoiceItemAdjustment',
    },
  })
  .get('/v1/object/invoice-item/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETInvoiceItemParams,
    query: V1Model.Object_GETInvoiceItemQuery,
    headers: V1Model.Object_GETInvoiceItemHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoice Items'],
      summary: 'CRUD: Retrieve an invoice item',
      operationId: 'Object_GETInvoiceItem',
    },
  })
  .post('/v1/object/invoice-payment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Object_POSTInvoicePaymentQuery,
    headers: V1Model.Object_POSTInvoicePaymentHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Invoice Payments'],
      summary: 'CRUD: Create an invoice payment',
      operationId: 'Object_POSTInvoicePayment',
    },
  })
  .get('/v1/object/invoice-payment/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETInvoicePaymentParams,
    query: V1Model.Object_GETInvoicePaymentQuery,
    headers: V1Model.Object_GETInvoicePaymentHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoice Payments'],
      summary: 'CRUD: Retrieve an invoice payment',
      operationId: 'Object_GETInvoicePayment',
    },
  })
  .put('/v1/object/invoice-payment/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_PUTInvoicePaymentParams,
    query: V1Model.Object_PUTInvoicePaymentQuery,
    headers: V1Model.Object_PUTInvoicePaymentHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Invoice Payments'],
      summary: 'CRUD: Update an invoice payment',
      operationId: 'Object_PUTInvoicePayment',
    },
  })
  .get('/v1/object/invoice-split-item/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETInvoiceSplitItemParams,
    query: V1Model.Object_GETInvoiceSplitItemQuery,
    headers: V1Model.Object_GETInvoiceSplitItemHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoice Split Items'],
      summary: 'CRUD: Retrieve an invoice split item',
      operationId: 'Object_GETInvoiceSplitItem',
    },
  })
  .get('/v1/object/invoice-split/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETInvoiceSplitParams,
    query: V1Model.Object_GETInvoiceSplitQuery,
    headers: V1Model.Object_GETInvoiceSplitHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoice Splits'],
      summary: 'CRUD: Retrieve an invoice split',
      operationId: 'Object_GETInvoiceSplit',
    },
  })
  .get('/v1/object/invoice/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETInvoiceParams,
    query: V1Model.Object_GETInvoiceQuery,
    headers: V1Model.Object_GETInvoiceHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'CRUD: Retrieve an invoice',
      operationId: 'Object_GETInvoice',
    },
  })
  .put('/v1/object/invoice/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_PUTInvoiceParams,
    query: V1Model.Object_PUTInvoiceQuery,
    headers: V1Model.Object_PUTInvoiceHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'CRUD: Update an invoice',
      operationId: 'Object_PUTInvoice',
    },
  })
  .delete('/v1/object/invoice/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_DELETEInvoiceParams,
    headers: V1Model.Object_DELETEInvoiceHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'CRUD: Delete an invoice',
      operationId: 'Object_DELETEInvoice',
    },
  })
  .post('/v1/object/payment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Object_POSTPaymentQuery,
    headers: V1Model.Object_POSTPaymentHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'CRUD: Create a payment',
      description: 'Creates a payment for one or multiple invoices.\n',
      operationId: 'Object_POSTPayment',
    },
  })
  .post('/v1/object/payment-method', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Object_POSTPaymentMethodQuery,
    headers: V1Model.Object_POSTPaymentMethodHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Payment Methods'],
      summary: 'CRUD: Create a payment method',
      operationId: 'Object_POSTPaymentMethod',
    },
  })
  .get('/v1/object/payment-method-snapshot/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETPaymentMethodSnapshotParams,
    query: V1Model.Object_GETPaymentMethodSnapshotQuery,
    headers: V1Model.Object_GETPaymentMethodSnapshotHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Payment Method Snapshots'],
      summary: 'CRUD: Retrieve a payment method snapshot',
      description:
        'This REST API reference describes how to retrieve a Payment Method Snapshot.\n\nA Payment Method Snapshot is a copy of the particular Payment Method used in a transaction. If the Payment Method is deleted, the Payment Method Snapshot continues to retain the data used in each of the past transactions.\n\n## Notes\nThe following Payment Method fields are not available in Payment Method Snapshots:\n\n* `Active`\n* `AchAddress1`\n* `AchAddress2`\n* `CreatedById`\n* `CreatedDate`\n* `UpdatedById`\n* `UpdatedDate`\n\nThe Payment Method Snapshot field `PaymentMethodId` is not available in Payment Methods.\n',
      operationId: 'Object_GETPaymentMethodSnapshot',
    },
  })
  .get('/v1/object/payment-method-transaction-log/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETPaymentMethodTransactionLogParams,
    query: V1Model.Object_GETPaymentMethodTransactionLogQuery,
    headers: V1Model.Object_GETPaymentMethodTransactionLogHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Payment Method Transaction Logs'],
      summary: 'CRUD: Retrieve a payment method transaction log',
      operationId: 'Object_GETPaymentMethodTransactionLog',
    },
  })
  .get('/v1/object/payment-method/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETPaymentMethodParams,
    query: V1Model.Object_GETPaymentMethodQuery,
    headers: V1Model.Object_GETPaymentMethodHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Payment Methods'],
      summary: 'CRUD: Retrieve a payment method',
      operationId: 'Object_GETPaymentMethod',
    },
  })
  .put('/v1/object/payment-method/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_PUTPaymentMethodParams,
    query: V1Model.Object_PUTPaymentMethodQuery,
    headers: V1Model.Object_PUTPaymentMethodHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Payment Methods'],
      summary: 'CRUD: Update a payment method',
      description:
        'For a use case of this operation, see [Configure Payment Methods](https://www.zuora.com/developer/api-guides/#Configure-payment-methods).',
      operationId: 'Object_PUTPaymentMethod',
    },
  })
  .delete('/v1/object/payment-method/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_DELETEPaymentMethodParams,
    headers: V1Model.Object_DELETEPaymentMethodHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Payment Methods'],
      summary: 'CRUD: Delete a payment method',
      operationId: 'Object_DELETEPaymentMethod',
    },
  })
  .get('/v1/object/payment-transaction-log/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETPaymentTransactionLogParams,
    headers: V1Model.Object_GETPaymentTransactionLogHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Payment Transaction Logs'],
      summary: 'CRUD: Retrieve a payment transaction log',
      description: 'Retrieves information about a specific payment transaction log.\n',
      operationId: 'Object_GETPaymentTransactionLog',
    },
  })
  .get('/v1/object/payment/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETPaymentParams,
    headers: V1Model.Object_GETPaymentHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'CRUD: Retrieve a payment',
      description: 'Retrieves the information about one specific payment. \n',
      operationId: 'Object_GETPayment',
    },
  })
  .put('/v1/object/payment/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_PUTPaymentParams,
    query: V1Model.Object_PUTPaymentQuery,
    headers: V1Model.Object_PUTPaymentHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'CRUD: Update a payment',
      description: 'Updates a payment. \n',
      operationId: 'Object_PUTPayment',
    },
  })
  .delete('/v1/object/payment/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_DELETEPaymentParams,
    headers: V1Model.Object_DELETEPaymentHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'CRUD: Delete a payment',
      description: 'Deletes a payment. Only payments with the Cancelled status can be deleted. \n',
      operationId: 'Object_DELETEPayment',
    },
  })
  .post('/v1/object/product', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Object_POSTProductQuery,
    headers: V1Model.Object_POSTProductHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'CRUD: Create a product',
      operationId: 'Object_POSTProduct',
    },
  })
  .get('/v1/object/product-feature/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETProductFeatureParams,
    query: V1Model.Object_GETProductFeatureQuery,
    headers: V1Model.Object_GETProductFeatureHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Product Features'],
      summary: 'CRUD: Retrieve a product feature',
      operationId: 'Object_GETProductFeature',
    },
  })
  .delete('/v1/object/product-feature/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_DELETEProductFeatureParams,
    headers: V1Model.Object_DELETEProductFeatureHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Product Features'],
      summary: 'CRUD: Delete a product feature',
      operationId: 'Object_DELETEProductFeature',
    },
  })
  .post('/v1/object/product-rate-plan', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Object_POSTProductRatePlanQuery,
    headers: V1Model.Object_POSTProductRatePlanHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Product Rate Plans'],
      summary: 'CRUD: Create a product rate plan',
      operationId: 'Object_POSTProductRatePlan',
    },
  })
  .post('/v1/object/product-rate-plan-charge', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Object_POSTProductRatePlanChargeQuery,
    headers: V1Model.Object_POSTProductRatePlanChargeHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Product Rate Plan Charges'],
      summary: 'CRUD: Create a product rate plan charge',
      description:
        'Creates a product rate plan charge for a specified rate plan charge. \n\nProduct rate plan charges can be of three types, one-time fees, recurring fees, and usage fees. \n',
      operationId: 'Object_POSTProductRatePlanCharge',
    },
  })
  .get('/v1/object/product-rate-plan-charge-tier/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETProductRatePlanChargeTierParams,
    query: V1Model.Object_GETProductRatePlanChargeTierQuery,
    headers: V1Model.Object_GETProductRatePlanChargeTierHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Product Rate Plan Charge Tiers'],
      summary: 'CRUD: Retrieve a product rate plan charge tier',
      operationId: 'Object_GETProductRatePlanChargeTier',
    },
  })
  .put('/v1/object/product-rate-plan-charge-tier/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_PUTProductRatePlanChargeTierParams,
    query: V1Model.Object_PUTProductRatePlanChargeTierQuery,
    headers: V1Model.Object_PUTProductRatePlanChargeTierHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Product Rate Plan Charge Tiers'],
      summary: 'CRUD: Update a product rate plan charge tier',
      description:
        'Updates the price of a product rate plan charge tier.\n\nTo make other updates to product rate plan charge tiers, use [CRUD: Update a product rate plan charge](https://www.zuora.com/developer/api-reference/#operation/Object_PUTProductRatePlanCharge) and specify `ProductRatePlanChargeTierData` in the request body.\n',
      operationId: 'Object_PUTProductRatePlanChargeTier',
    },
  })
  .get('/v1/object/product-rate-plan-charge/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETProductRatePlanChargeParams,
    query: V1Model.Object_GETProductRatePlanChargeQuery,
    headers: V1Model.Object_GETProductRatePlanChargeHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Product Rate Plan Charges'],
      summary: 'CRUD: Retrieve a product rate plan charge',
      operationId: 'Object_GETProductRatePlanCharge',
    },
  })
  .put('/v1/object/product-rate-plan-charge/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_PUTProductRatePlanChargeParams,
    query: V1Model.Object_PUTProductRatePlanChargeQuery,
    headers: V1Model.Object_PUTProductRatePlanChargeHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Product Rate Plan Charges'],
      summary: 'CRUD: Update a product rate plan charge',
      description: 'Updates the information about a product rate plan charge.\n',
      operationId: 'Object_PUTProductRatePlanCharge',
    },
  })
  .delete('/v1/object/product-rate-plan-charge/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_DELETEProductRatePlanChargeParams,
    headers: V1Model.Object_DELETEProductRatePlanChargeHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Product Rate Plan Charges'],
      summary: 'CRUD: Delete a product rate plan charge',
      description: 'Deletes a product rate plan charge.\n',
      operationId: 'Object_DELETEProductRatePlanCharge',
    },
  })
  .get('/v1/object/product-rate-plan/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETProductRatePlanParams,
    query: V1Model.Object_GETProductRatePlanQuery,
    headers: V1Model.Object_GETProductRatePlanHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Product Rate Plans'],
      summary: 'CRUD: Retrieve a product rate plan',
      operationId: 'Object_GETProductRatePlan',
    },
  })
  .put('/v1/object/product-rate-plan/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_PUTProductRatePlanParams,
    query: V1Model.Object_PUTProductRatePlanQuery,
    headers: V1Model.Object_PUTProductRatePlanHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Product Rate Plans'],
      summary: 'CRUD: Update a product rate plan',
      operationId: 'Object_PUTProductRatePlan',
    },
  })
  .delete('/v1/object/product-rate-plan/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_DELETEProductRatePlanParams,
    headers: V1Model.Object_DELETEProductRatePlanHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Product Rate Plans'],
      summary: 'CRUD: Delete a product rate plan',
      operationId: 'Object_DELETEProductRatePlan',
    },
  })
  .get('/v1/object/product/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETProductParams,
    query: V1Model.Object_GETProductQuery,
    headers: V1Model.Object_GETProductHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'CRUD: Retrieve a product',
      operationId: 'Object_GETProduct',
    },
  })
  .put('/v1/object/product/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_PUTProductParams,
    query: V1Model.Object_PUTProductQuery,
    headers: V1Model.Object_PUTProductHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'CRUD: Update a product',
      operationId: 'Object_PUTProduct',
    },
  })
  .delete('/v1/object/product/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_DELETEProductParams,
    headers: V1Model.Object_DELETEProductHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'CRUD: Delete a product',
      operationId: 'Object_DELETEProduct',
    },
  })
  .get('/v1/object/rate-plan-charge-tier/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETRatePlanChargeTierParams,
    query: V1Model.Object_GETRatePlanChargeTierQuery,
    headers: V1Model.Object_GETRatePlanChargeTierHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Rate Plan Charge Tiers'],
      summary: 'CRUD: Retrieve a rate plan charge tier',
      operationId: 'Object_GETRatePlanChargeTier',
    },
  })
  .get('/v1/object/rate-plan-charge/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETRatePlanChargeParams,
    query: V1Model.Object_GETRatePlanChargeQuery,
    headers: V1Model.Object_GETRatePlanChargeHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Rate Plan Charges'],
      summary: 'CRUD: Retrieve a rate plan charge',
      operationId: 'Object_GETRatePlanCharge',
    },
  })
  .put('/v1/object/rate-plan-charge/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_PUTRatePlanChargeParams,
    query: V1Model.Object_PUTRatePlanChargeQuery,
    headers: V1Model.Object_PUTRatePlanChargeHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Rate Plan Charges'],
      summary: 'CRUD: Update a rate plan charge',
      operationId: 'Object_PUTRatePlanCharge',
    },
  })
  .get('/v1/object/rate-plan/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETRatePlanParams,
    query: V1Model.Object_GETRatePlanQuery,
    headers: V1Model.Object_GETRatePlanHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Rate Plans'],
      summary: 'CRUD: Retrieve a rate plan',
      operationId: 'Object_GETRatePlan',
    },
  })
  .post('/v1/object/refund', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Object_POSTRefundQuery,
    headers: V1Model.Object_POSTRefundHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Refunds'],
      summary: 'CRUD: Create a refund',
      description:
        'Creates a refund. \n\nIf you have the Invoice Settlement feature enabled, you can use this operation to unapply the payment from an invoice or multiple invoices, and refund the payment. \n\nIf the unapplied payment is left in the following scenarios, you have to reapply the unapplied payment to the original invoices:\n\n- An electronic refund in Processing status is handled to change to Error. An unapplied payment is left. \n- An electronic refund gets to Error, and payment reapplying fails due to the concurrent issue. \n- The refund canceling operation updates the status of a refund from Processed to Canceled. When it is successful, an unapplied payment is left.\n',
      operationId: 'Object_POSTRefund',
    },
  })
  .get('/v1/object/refund-invoice-payment/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETRefundInvoicePaymentParams,
    query: V1Model.Object_GETRefundInvoicePaymentQuery,
    headers: V1Model.Object_GETRefundInvoicePaymentHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Refund Invoice Payments'],
      summary: 'CRUD: Retrieve a refund invoice payment',
      operationId: 'Object_GETRefundInvoicePayment',
    },
  })
  .get('/v1/object/refund-transaction-log/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETRefundTransactionLogParams,
    query: V1Model.Object_GETRefundTransactionLogQuery,
    headers: V1Model.Object_GETRefundTransactionLogHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Refund Transaction Logs'],
      summary: 'CRUD: Retrieve a refund transaction log',
      operationId: 'Object_GETRefundTransactionLog',
    },
  })
  .get('/v1/object/refund/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETRefundParams,
    query: V1Model.Object_GETRefundQuery,
    headers: V1Model.Object_GETRefundHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Refunds'],
      summary: 'CRUD: Retrieve a refund',
      operationId: 'Object_GETRefund',
    },
  })
  .put('/v1/object/refund/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_PUTRefundParams,
    query: V1Model.Object_PUTRefundQuery,
    headers: V1Model.Object_PUTRefundHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Refunds'],
      summary: 'CRUD: Update a refund',
      operationId: 'Object_PUTRefund',
    },
  })
  .delete('/v1/object/refund/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_DELETERefundParams,
    headers: V1Model.Object_DELETERefundHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Refunds'],
      summary: 'CRUD: Delete a refund',
      operationId: 'Object_DELETERefund',
    },
  })
  .get('/v1/object/subscription-product-feature/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETSubscriptionProductFeatureParams,
    query: V1Model.Object_GETSubscriptionProductFeatureQuery,
    headers: V1Model.Object_GETSubscriptionProductFeatureHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Subscription Product Features'],
      summary: 'CRUD: Retrieve a subscription product feature',
      operationId: 'Object_GETSubscriptionProductFeature',
    },
  })
  .get('/v1/object/subscription/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETSubscriptionParams,
    query: V1Model.Object_GETSubscriptionQuery,
    headers: V1Model.Object_GETSubscriptionHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'CRUD: Retrieve a subscription',
      operationId: 'Object_GETSubscription',
    },
  })
  .put('/v1/object/subscription/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_PUTSubscriptionParams,
    query: V1Model.Object_PUTSubscriptionQuery,
    headers: V1Model.Object_PUTSubscriptionHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'CRUD: Update a subscription',
      operationId: 'Object_PUTSubscription',
    },
  })
  .delete('/v1/object/subscription/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_DELETESubscriptionParams,
    headers: V1Model.Object_DELETESubscriptionHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'CRUD: Delete a subscription',
      operationId: 'Object_DELETESubscription',
    },
  })
  .post('/v1/object/taxation-item', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Object_POSTTaxationItemQuery,
    headers: V1Model.Object_POSTTaxationItemHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Taxation Items'],
      summary: 'CRUD: Create a taxation item',
      operationId: 'Object_POSTTaxationItem',
    },
  })
  .get('/v1/object/taxation-item/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETTaxationItemParams,
    query: V1Model.Object_GETTaxationItemQuery,
    headers: V1Model.Object_GETTaxationItemHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Taxation Items'],
      summary: 'CRUD: Retrieve a taxation item',
      operationId: 'Object_GETTaxationItem',
    },
  })
  .put('/v1/object/taxation-item/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_PUTTaxationItemParams,
    query: V1Model.Object_PUTTaxationItemQuery,
    headers: V1Model.Object_PUTTaxationItemHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Taxation Items'],
      summary: 'CRUD: Update a taxation item',
      operationId: 'Object_PUTTaxationItem',
    },
  })
  .delete('/v1/object/taxation-item/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_DELETETaxationItemParams,
    headers: V1Model.Object_DELETETaxationItemHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Taxation Items'],
      summary: 'CRUD: Delete a taxation item',
      operationId: 'Object_DELETETaxationItem',
    },
  })
  .post('/v1/object/unit-of-measure', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Object_POSTUnitOfMeasureQuery,
    headers: V1Model.Object_POSTUnitOfMeasureHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Unit Of Measure'],
      summary: 'CRUD: Create a unit of measure',
      operationId: 'Object_POSTUnitOfMeasure',
    },
  })
  .get('/v1/object/unit-of-measure/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETUnitOfMeasureParams,
    query: V1Model.Object_GETUnitOfMeasureQuery,
    headers: V1Model.Object_GETUnitOfMeasureHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Unit Of Measure'],
      summary: 'CRUD: Retrieve a unit of measure',
      operationId: 'Object_GETUnitOfMeasure',
    },
  })
  .put('/v1/object/unit-of-measure/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_PUTUnitOfMeasureParams,
    query: V1Model.Object_PUTUnitOfMeasureQuery,
    headers: V1Model.Object_PUTUnitOfMeasureHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Unit Of Measure'],
      summary: 'CRUD: Update a unit of measure',
      operationId: 'Object_PUTUnitOfMeasure',
    },
  })
  .delete('/v1/object/unit-of-measure/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_DELETEUnitOfMeasureParams,
    headers: V1Model.Object_DELETEUnitOfMeasureHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Unit Of Measure'],
      summary: 'CRUD: Delete a unit of measure',
      operationId: 'Object_DELETEUnitOfMeasure',
    },
  })
  .post('/v1/object/usage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.Object_POSTUsageQuery,
    headers: V1Model.Object_POSTUsageHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Usage'],
      summary: 'CRUD: Create a usage record',
      operationId: 'Object_POSTUsage',
    },
  })
  .get('/v1/object/usage/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_GETUsageParams,
    query: V1Model.Object_GETUsageQuery,
    headers: V1Model.Object_GETUsageHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Usage'],
      summary: 'CRUD: Retrieve a usage record',
      operationId: 'Object_GETUsage',
    },
  })
  .put('/v1/object/usage/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_PUTUsageParams,
    query: V1Model.Object_PUTUsageQuery,
    headers: V1Model.Object_PUTUsageHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Usage'],
      summary: 'CRUD: Update a usage record',
      operationId: 'Object_PUTUsage',
    },
  })
  .delete('/v1/object/usage/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.Object_DELETEUsageParams,
    headers: V1Model.Object_DELETEUsageHeaders,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Usage'],
      summary: 'CRUD: Delete a usage record',
      operationId: 'Object_DELETEUsage',
    },
  })
  .post('/v1/operations/billing-preview', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_BillingPreviewHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Operations'],
      summary: 'Generate a billing preview',
      description:
        "**Note:** The Billing Preview feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\n\nGenerates a preview of future invoice items for one customer account. Use the BillingPreview call to calculate how much a single customer will be invoiced from the most recent invoice to a specific end of term date in the future.\n\nAdditionally, you can use the BillingPreview service to access real-time data on an individual customer's usage consumption. \n\nThe BillingPreview call does not calculate taxes for charges in the subscription.\n\nIf you have the Invoice Settlement feature enabled, you can also generate a preview of future credit memo items for one customer account. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n",
      operationId: 'POST_BillingPreview',
    },
  })
  .post('/v1/operations/invoice-collect', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_TransactionInvoicePaymentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Operations'],
      summary: 'Invoice and collect',
      description:
        "Generates and posts invoices and credit memos and collects payments for posted invoices. Credit memos are only available if you have the Invoice Settlement feature enabled and negative charges exist. Credit memos will not be applied to invoices. If draft invoices and credit memos exist when you run this operation, this operation will post the invoices and credit memos. Note that draft credit memos created from an invoice or a product rate plan charge will not be posted.\n\nYou can use this operation to generate invoices and collect payments on the posted invoices,\n or else simply collect payment on a specified existing\ninvoice. The customer's default payment method is used, and the full\namount due is collected. The operation depends on the parameters you\nspecify.\n\n- To generate one or more new invoices for that customer and collect\npayment on the generated and other unpaid invoice(s), leave the **invoiceId** field empty. \n\n- To collect payment on an existing invoice, specify the invoice ID. \n\n\nThe operation is atomic; if any part is unsuccessful, the entire\noperation is rolled back.\n\nWhen an error occurs, gateway reason codes and error messages are returned the error response of this operation. The following items are some gateway response code examples.\n\n- Orbital: `05 Do Not Honor`; `14 Invalid Credit Card Number`\n- Vantiv: `301 Invalid Account Number`; `304 Lost/Stolen Card`  \n- CyberSource2: `202 Expired card`; `231 Invalid account number`\n\nFor more reason code information, see the corresponding payment gateway documentation. \n\n\n## Notes\n\nTimeouts may occur when using this method on an account that\nhas an extremely high number of subscriptions.\n",
      operationId: 'POST_TransactionInvoicePayment',
    },
  })
  .post('/v1/order-line-items/bulk', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.Post_OrderLineItemsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Line Items'],
      summary: 'Update order line items',
      description:
        '**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\n**Note:** You also need to enable the [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) feature to access the Order Line Items feature. Orders is now generally available as of Zuora Billing Release 284 (August 2020). If you are an existing Zuora Subscribe and Amend customer and want to adopt Orders, see [What is Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization#What_is_Orders_Harmonization.3F) and join the [Orders Harmonization community group](https://community.zuora.com/t5/Orders-Harmonization/gp-p/Orders-Harmonization) for more information. If you want to enable Orders, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\nBulk-updates multiple order line items. You can also choose to generate an invoice for these updated order line items.\n\nThe maximum number of order line items allowable to update in a call is 100.          \n',
      operationId: 'Post_OrderLineItems',
    },
  })
  .get('/v1/order-line-items/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_OrderLineItemParams,
    headers: V1Model.GET_OrderLineItemHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Line Items'],
      summary: 'Retrieve an order line item',
      description:
        '**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\n**Note:** You also need to enable the [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) feature to access the Order Line Items feature. Orders is now generally available as of Zuora Billing Release 284 (August 2020). If you are an existing Zuora Subscribe and Amend customer and want to adopt Orders, see [What is Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization#What_is_Orders_Harmonization.3F) and join the [Orders Harmonization community group](https://community.zuora.com/t5/Orders-Harmonization/gp-p/Orders-Harmonization) for more information. If you want to enable Orders, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\nRetrieves the detailed information about a specified order line item.\n',
      operationId: 'GET_OrderLineItem',
    },
  })
  .put('/v1/order-line-items/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_OrderLineItemParams,
    headers: V1Model.PUT_OrderLineItemHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Line Items'],
      summary: 'Update an order line item',
      description:
        '**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\n**Note:** You also need to enable the [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) feature to access the Order Line Items feature. Orders is now generally available as of Zuora Billing Release 284 (August 2020). If you are an existing Zuora Subscribe and Amend customer and want to adopt Orders, see [What is Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization#What_is_Orders_Harmonization.3F) and join the [Orders Harmonization community group](https://community.zuora.com/t5/Orders-Harmonization/gp-p/Orders-Harmonization) for more information. If you want to enable Orders, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\nUpdates a specified order line item.\n',
      operationId: 'PUT_OrderLineItem',
    },
  })
  .get('/v1/orders', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.GET_AllOrdersQuery,
    headers: V1Model.GET_AllOrdersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'List orders',
      description:
        '**Note:** This feature is only available if you have the [Order Metrics](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Order_Metrics) feature enabled. As of Zuora Billing Release 284, Orders is generally available and the Order Metrics feature is no longer available as a standalone feature. If you are an existing Subscribe and Amend customer and want Order Metrics only, you must turn on [Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization). You can still keep the existing Subscribe and Amend API integrations to create and manage subscriptions.\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\n\nRetrieves information about all orders in your tenant. By default, it returns the first page of the orders. \n',
      operationId: 'GET_AllOrders',
    },
  })
  .post('/v1/orders', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.POST_OrderQuery,
    headers: V1Model.POST_OrderHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'Create an order',
      description:
        '**Note:** This operation is only available if you have the [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) feature enabled. Orders is now generally available as of Zuora Billing Release 284 (August 2020). If you are an existing Zuora Subscribe and Amend customer and want to adopt Orders, see [What is Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization#What_is_Orders_Harmonization.3F) and join the [Orders Harmonization community group](https://community.zuora.com/t5/Orders-Harmonization/gp-p/Orders-Harmonization) for more information. If you want to enable Orders, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\nYou can use this operation to create subscriptions and make changes to subscriptions by creating orders. You can also use this operation to create order line items by creating orders. The following tutorials demonstrate how to use this operation:\n\n * [Create a Subscription](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AC_Orders_Tutorials/A_Create_a_Subscription)\n * [Add a Product to a Subscription](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AC_Orders_Tutorials/A_Add_a_Product_to_a_Subscription)\n * [Create a Ramp Deal](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/B_Create_a_Ramp_Deal)\n * [Add a Product Mid-Interval Update on a Ramp Deal](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/E_Update_a_Product_in_a_Ramp_Deal)\n * [Add a Product in a Ramp Deal](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/C_Add_a_Product_in_a_Ramp_Deal)\n * [Change the Terms and Conditions of a Ramp Deal](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/D_Change_the_Terms_and_Conditions_of_a_Ramp_Deal_and_Update_the_Ramp)\n * [Change the Owner of a Subscription](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AC_Orders_Tutorials/C_Change_the_Owner_of_a_Subscription)\n * [Change the Terms and Conditions of a Subscription](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AC_Orders_Tutorials/C_Change_the_Terms_and_Conditions_of_a_Subscription)\n * [Renew a Subscription](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AC_Orders_Tutorials/C_Renew_a_Subscription)\n * [Renew a Subscription and Upgrade a Product](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AC_Orders_Tutorials/C_Renew_a_Subscription_and_Upgrade_a_Product)\n * [Replace a Product in a Subscription](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AC_Orders_Tutorials/C_Replace_a_Product_in_a_Subscription)\n * [Update a Product in a Subscription](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AC_Orders_Tutorials/C_Update_a_Product_in_a_Subscription)\n * [Cancel a Subscription](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AC_Orders_Tutorials/D_Cancel_a_Subscription)\n * [Remove a Product from a Subscription](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AC_Orders_Tutorials/D_Remove_a_Product_from_a_Subscription)\n * [Create an order line item](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/Create_an_order_line_item)\n * [Create an order line item with a new subscription](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/Create_an_order_line_item_with_a_new_subscription)\n\nYou can also see the [API Guides](https://www.zuora.com/developer/api-guides/) for more use cases of the "Create an order" operation.\n\nCreating a draft order is currently not supported. See [Known Limitations in Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/C_Known_Limitations_in_Orders) for additional limitations.\n\nThe limit of orders allowed on a subscription is 1000.\n\nThe limit of order line items allowed in an order is 100.\n\nZuora has the following limits on the Orders synchronous API to prevent performance degradation: \n* Up to 50 subscriptions are allowed in a single [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n* Up to 50 order actions are allowed in a single [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n* Up to 50 order actions are allowed on a single subscription in a [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n\nIf you have an Order that exceeds any limits of the above, Zuora recommends you use the following asynchronous API operations:\n* [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously)\n* [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously)\n\nZuora has the following limits on the Orders asynchronous API operations to prevent performance degradation:\n* Up to 300 subscriptions are allowed in a single [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n* Up to 300 order actions are allowed in a single [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n* Up to 300 order actions are allowed on a single subscription in a [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n\nIf you have a need for a large order that exceeds any limits of the above, you can request a limit increase for the Orders asynchronous API by submitting a request at [Zuora Global Support](https://support.zuora.com).        \n\n**Note:** When you are to suspend a subcription (via the `suspend` order action), if in the same "Create an order" call you are to perform other subsequent order actions on the supscription to suspend, you must first resume the subscription (via a `resume` order action). \n\n**Note:** When using this operation to create an account, create a subscription, run billing, and collect payment in a single call, if any error occurs during the call, such as a payment processing failure and a tax engine failure, then all the other steps will be rolled back. This means that the invoice will not be generated, the subscription will not be created, and the account will not be created.\n',
      operationId: 'POST_Order',
    },
  })
  .get('/v1/orders/invoiceOwner/:accountNumber', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_OrdersByInvoiceOwnerParams,
    query: V1Model.GET_OrdersByInvoiceOwnerQuery,
    headers: V1Model.GET_OrdersByInvoiceOwnerHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'List orders of an invoice owner',
      description:
        '**Note:** This feature is only available if you have the [Order Metrics](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Order_Metrics) feature enabled. As of Zuora Billing Release 284, Orders is generally available and the Order Metrics feature is no longer available as a standalone feature. If you are an existing Subscribe and Amend customer and want Order Metrics only, you must turn on [Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization). You can still keep the existing Subscribe and Amend API integrations to create and manage subscriptions.\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\nRetrieves the detailed information about all orders for a specified invoice owner.\n',
      operationId: 'GET_OrdersByInvoiceOwner',
    },
  })
  .post('/v1/orders/preview', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_PreviewOrderHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'Preview an order',
      description:
        '**Note:** This operation is only available if you have the [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) feature enabled. Orders is now generally available as of Zuora Billing Release 284 (August 2020). If you are an existing Zuora Subscribe and Amend customer and want to adopt Orders, see [What is Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization#What_is_Orders_Harmonization.3F) and join the [Orders Harmonization community group](https://community.zuora.com/t5/Orders-Harmonization/gp-p/Orders-Harmonization) for more information. If you want to enable Orders, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).        \n\nRetrieves the preview of the charge metrics and invoice items of a specified order. Preview for subscriptions and order line items are both supported. This operation is only an order preview and no order is created.  \n\nSee [Preview a Subscription Creation Order](https://www.zuora.com/developer/api-guides/#Create-a-subscription-for-a-new-customer) for a use case of the "Preview an order" operation.\n\nThe limit of orders allowed on a subscription is 1000.\n\nThe limit of order line items allowed in an order is 100.\n\nZuora has the following limits on the Orders synchronous API to prevent performance degradation: \n* Up to 50 subscriptions are allowed in a single [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n* Up to 50 order actions are allowed in a single [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n* Up to 50 order actions are allowed on a single subscription in a [Create an order](https://www.zuora.com/developer/api-reference/#operation/POST_Order) or [Preview an order](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrder) operation call.\n\nIf you have an Order that exceeds any limits of the above, Zuora recommends you use the following asynchronous API operations:\n* [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously)\n* [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously)\n\nZuora has the following limits on the Orders asynchronous API operations to prevent performance degradation:\n* Up to 300 subscriptions are allowed in a single [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n* Up to 300 order actions are allowed in a single [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n* Up to 300 order actions are allowed on a single subscription in a [Create an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_CreateOrderAsynchronously) or [Preview an order asynchronously](https://www.zuora.com/developer/api-reference/#operation/POST_PreviewOrderAsynchronously) operation call.\n\nIf you have a need for a large order that exceeds any limits of the above, you can request a limit increase for the Orders asynchronous API by submitting a request at [Zuora Global Support](https://support.zuora.com).\n',
      operationId: 'POST_PreviewOrder',
    },
  })
  .get('/v1/orders/subscription/:subscriptionNumber', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_OrdersBySubscriptionNumberParams,
    query: V1Model.GET_OrdersBySubscriptionNumberQuery,
    headers: V1Model.GET_OrdersBySubscriptionNumberHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'List orders by subscription number',
      description:
        '**Note:** This feature is only available if you have the [Order Metrics](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Order_Metrics) feature enabled. As of Zuora Billing Release 284, Orders is generally available and the Order Metrics feature is no longer available as a standalone feature. If you are an existing Subscribe and Amend customer and want Order Metrics only, you must turn on [Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization). You can still keep the existing Subscribe and Amend API integrations to create and manage subscriptions.\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\nRetrieves the detailed information about all orders for a specified subscription. Any orders containing the changes on the specified subscription are returned.\n',
      operationId: 'GET_OrdersBySubscriptionNumber',
    },
  })
  .get('/v1/orders/subscriptionOwner/:accountNumber', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_OrdersBySubscriptionOwnerParams,
    query: V1Model.GET_OrdersBySubscriptionOwnerQuery,
    headers: V1Model.GET_OrdersBySubscriptionOwnerHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'List orders of a subscription owner',
      description:
        '**Note:** This feature is only available if you have the [Order Metrics](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Order_Metrics) feature enabled. As of Zuora Billing Release 284, Orders is generally available and the Order Metrics feature is no longer available as a standalone feature. If you are an existing Subscribe and Amend customer and want Order Metrics only, you must turn on [Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization). You can still keep the existing Subscribe and Amend API integrations to create and manage subscriptions.\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\nRetrieves the detailed information about all orders for a specified subscription owner. Any orders containing the changes on the subscriptions owned by this account are returned.\n',
      operationId: 'GET_OrdersBySubscriptionOwner',
    },
  })
  .get('/v1/orders/term/:subscriptionNumber', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_SubscriptionTermInfoParams,
    query: V1Model.GET_SubscriptionTermInfoQuery,
    headers: V1Model.GET_SubscriptionTermInfoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'List subscription terms',
      description:
        '**Note:** This feature is only available if you have the [Order Metrics](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Order_Metrics) feature enabled. As of Zuora Billing Release 284, Orders is generally available and the Order Metrics feature is no longer available as a standalone feature. If you are an existing Subscribe and Amend customer and want Order Metrics only, you must turn on [Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization). You can still keep the existing Subscribe and Amend API integrations to create and manage subscriptions.\n\nRetrieves the terms of the specified subscription.\n',
      operationId: 'GET_SubscriptionTermInfo',
    },
  })
  .get('/v1/orders/:orderNumber', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_OrderParams,
    headers: V1Model.GET_OrderHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'Retrieve an order',
      description:
        '**Note:** This feature is only available if you have the [Order Metrics](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Order_Metrics) feature enabled. As of Zuora Billing Release 284, Orders is generally available and the Order Metrics feature is no longer available as a standalone feature. If you are an existing Subscribe and Amend customer and want Order Metrics only, you must turn on [Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization). You can still keep the existing Subscribe and Amend API integrations to create and manage subscriptions.\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n        \nRetrieves the detailed information about a specified order.\n',
      operationId: 'GET_Order',
    },
  })
  .delete('/v1/orders/:orderNumber', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.DELETE_OrderParams,
    headers: V1Model.DELETE_OrderHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'Delete an order',
      description:
        '**Note:** This operation is only available if you have the [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) feature enabled. Orders is now generally available as of Zuora Billing Release 284 (August 2020). If you are an existing Zuora Subscribe and Amend customer and want to adopt Orders, see [What is Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization#What_is_Orders_Harmonization.3F) and join the [Orders Harmonization community group](https://community.zuora.com/t5/Orders-Harmonization/gp-p/Orders-Harmonization) for more information. If you want to enable Orders, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/).\n       \nDeletes a specified order. \n\n* All the subscriptions changed by this order are deleted. After the deletion, the subscriptions are rolled back to the previous version. \n\n* All the order line items created in this order are deleted.\n\nYou are not allowed to delete an order if the charges that are affected by this order are invoiced.\n',
      operationId: 'DELETE_Order',
    },
  })
  .put('/v1/orders/:orderNumber/customFields', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_UpdateOrderCustomFieldsParams,
    headers: V1Model.PUT_UpdateOrderCustomFieldsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'Update order custom fields',
      description:
        '**Note:** This feature is only available if you have the [Order Metrics](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Order_Metrics) feature enabled. As of Zuora Billing Release 284, Orders is generally available and the Order Metrics feature is no longer available as a standalone feature. If you are an existing Subscribe and Amend customer and want Order Metrics only, you must turn on [Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization). You can still keep the existing Subscribe and Amend API integrations to create and manage subscriptions.\n\n**Note:** To update the custom fields of an order line item, you must use the "Update an order line item" or "Update order line items" operation.\n\nUpdates the custom fields of a specified order.\n',
      operationId: 'PUT_UpdateOrderCustomFields',
    },
  })
  .get(
    '/v1/orders/:orderNumber/evergreenMetrics/:subscriptionNumber',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GET_OrderMetricsforEvergreenSubscriptionParams,
      query: V1Model.GET_OrderMetricsforEvergreenSubscriptionQuery,
      headers: V1Model.GET_OrderMetricsforEvergreenSubscriptionHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Orders'],
        summary: 'List order metrics for an evergreen subscription',
        description:
          '**Note:** This feature is only available if you have the [Order Metrics](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Order_Metrics) feature enabled. As of Zuora Billing Release 284, Orders is generally available and the Order Metrics feature is no longer available as a standalone feature. If you are an existing Subscribe and Amend customer and want Order Metrics only, you must turn on [Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization). You can still keep the existing Subscribe and Amend API integrations to create and manage subscriptions.\n\n**Note:** As of Zuora Billing Release 306, Zuora has upgraded the methodologies for calculating metrics in [Orders](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders). The new methodologies are reflected in the following Order Delta Metrics objects. \n* [Order Delta Mrr](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Delta_Metrics/Order_Delta_Mrr)\n* [Order Delta Tcv](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Delta_Metrics/Order_Delta_Tcv)\n* [Order Delta Tcb](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Delta_Metrics/Order_Delta_Tcb)\n\nIt is recommended that all customers use the new [Order Delta Metrics](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Delta_Metrics/AA_Overview_of_Order_Delta_Metrics). If you are an existing [Order Metrics](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/AA_Overview_of_Orders/Key_Metrics_for_Orders) customer and want to migrate to Order Delta Metrics, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\nWhereas new customers, and existing customers not currently on [Order Metrics](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/AA_Overview_of_Orders/Key_Metrics_for_Orders), will no longer have access to Order Metrics, existing customers currently using Order Metrics will continue to be supported.\n\n**Note:** As of Zuora Billing Release 306, any new customers who onboard on [Orders](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/AA_Overview_of_Orders) or [Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization) will no longer get this operation.\n\n\nRetrieves the metrics of an evergreen subscription in a specified order.\n',
        operationId: 'GET_OrderMetricsforEvergreenSubscription',
      },
    },
  )
  .get('/v1/orders/:orderNumber/ramp-metrics', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_RampMetricsByOrderNumberParams,
    headers: V1Model.GET_RampMetricsByOrderNumberHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Ramps'],
      summary: 'List ramp metrics by order number',
      description:
        '**Note**: This operation is only available if you have the Ramps feature enabled. The [Orders](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/AA_Overview_of_Orders) feature must be enabled before you can access the [Ramps](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/A_Overview_of_Ramps_and_Ramp_Metrics) feature. The Ramps feature is available for customers with Enterprise and Nine editions by default. If you are a Growth customer, see [Zuora Editions](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/C_Zuora_Editions) for pricing information coming October 2020.\n\nRetrieves key ramp metrics about a specified order, including the following metrics:\n\n* TCB, TCV in the Ramp level\n* TCB, TCV in the Interval level\n* TCB, TCV, Quantity, and MRR in Interval Metrics\n* Delta TCB, Delta TCV, Delta Quantity, and Delta MRR in Interval Delta Metrics\n\nSee [Key metrics for Ramps](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/F_Key_metrics_for_Ramps) for more information.\n',
      operationId: 'GET_RampMetricsByOrderNumber',
    },
  })
  .put('/v1/orders/:orderNumber/triggerDates', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_OrderTriggerDatesParams,
    headers: V1Model.PUT_OrderTriggerDatesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'Update order action trigger dates',
      description:
        '**Note:** This operation is only available if you have the [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) feature enabled. Orders is now generally available as of Zuora Billing Release 284 (August 2020). If you are an existing Zuora Subscribe and Amend customer and want to adopt Orders, see [What is Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization#What_is_Orders_Harmonization.3F) and join the [Orders Harmonization community group](https://community.zuora.com/t5/Orders-Harmonization/gp-p/Orders-Harmonization) for more information. If you want to enable Orders, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\nUpdates the triggering dates for either of the following order actions:\n * CreateSubscription\n * AddProduct\n * UpdateProduct\n * RemoveProduct\n * RenewSubscription\n * TermsAndConditions\n',
      operationId: 'PUT_OrderTriggerDates',
    },
  })
  .post('/v1/payment-methods', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_PaymentMethodsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Methods'],
      summary: 'Create a payment method',
      description:
        'You can use this operation to create either a payment method associated with a specific customer account, or an orphan payment method that is not associated with any customer account. The orphan payment method must be associated with a customer account within 10 days. Otherwise, it will be deleted.\n\nThis operation supports the payment methods listed below.\n\n### PayPal Express Checkout\nThe following request body fields are specific to this payment method:\n* `BAID` (required)\n* `email` (required)\n\n### PayPal Native Express Checkout\nThe following request body fields are specific to this payment method:\n* `BAID` (required)\n* `email` (optional)\n\n### PayPal Adaptive\nThe following request body fields are specific to this payment method:\n* `preapprovalKey` (required)\n* `email` (required)\n\n### Credit Card\nThe following request body fields are specific to this payment method:\n* `cardHolderInfo` (`cardHolderName` required)\n* `cardNumber` (required)\n* `cardType` (required)\n* `expirationMonth` (required)\n* `expirationYear` (required)\n* `mitConsentAgreementRef`\n* `mitConsentAgreementSrc`\n* `mitNetworkTransactionId`\n* `mitProfileAction`\n* `mitProfileType`\n* `mitProfileAgreedOn`\n* `securityCode`\n* `checkDuplicated`\n\n\n\n### ACH\nThe following request body fields are applicable to this payment method:\n* `bankABACode` (required)\n* `bankAccountName` (required)\n* `bankAccountNumber` (required)\n* `bankAccountType` (required)\n* `bankName` (required)\n* `addressLine1`\n* `addressLine2`\n* `phone`\n* `email`\n* `city`\n* `country`\n* `state`\n* `zipCode`\n\n### SEPA\nThe following request body fields are applicable to this payment method:\n* `IBAN` (required)\n* `accountHolderInfo` (required)\n* `businessIdentificationCode`\n\n\n### Betalingsservice (Direct Debit DK)\nThe following request body fields are applicable to this payment method:\n* `accountNumber` (required)\n* `identityNumber` (required)\n* `bankCode` (required)\n* `accountHolderInfo` (required)\n\n\n### Autogiro (Direct Debit SE)\nThe following request body fields are applicable to this payment method:        \n* `accountNumber` (required)\n* `identityNumber` (required)\n* `branchCode` (required)\n* `accountHolderInfo` (required) \n\n\n### Bacs (Direct Debit UK)\nThe following request body fields are applicable to this payment method:        \n* `accountNumber` (required)\n* `bankCode` (required)\n* `accountHolderInfo` (required)\n\n\n### Becs (Direct Entry AU)\nThe following request body fields are applicable to this payment method:        \n* `accountNumber` (required)\n* `branchCode` (required)\n* `accountHolderInfo` (required)\n\n\n### Becsnz (Direct Debit NZ)\nThe following request body fields are applicable to this payment method:        \n* `accountNumber` (required)\n* `bankCode` (required)\n* `branchCode` (required)\n* `accountHolderInfo` (required)\n\n\n### PAD (Pre-Authorized Debit)\nThe following request body fields are applicable to this payment method:        \n* `accountNumber` (required)\n* `bankCode` (required)\n* `branchCode` (required)\n* `accountHolderInfo` (required)\n\n\n### Custom payment methods\nNote: This feature is in the Early Adopter phase. If you want to use this feature, submit a request at [Zuora Global Support](http://support.zuora.com/) to enable the Universal Payment Connector and Open Payment Method services that support this feature.\n\nWith the support of Universal Payment Connector (UPC) and Open Payment Method (OPM) services, you can create custom payment methods by using the fields defined in a definition file for this type of custom payment method. See [Set up custom payment gateways and payment methods](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/MB_Set_up_custom_payment_gateways_and_payment_methods) for details.\n',
      operationId: 'POST_PaymentMethods',
    },
  })
  .post('/v1/payment-methods/credit-cards', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_PaymentMethodsCreditCardHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Methods'],
      summary: 'Create a credit card payment method',
      description:
        'You can create a credit card payment method for a customer account or an orphan credit card payment method that is not associated with any customer account. The orphan payment method must be associated with a customer account within 10 days. Otherwise, it will be deleted.\n\nThis API call is CORS Enabled. Use client-side JavaScript to invoke the call. \n\n**Note**: If you use this operation to create credit card payment methods instead of using the [iFrame of Hosted Payment Pages](https://knowledgecenter.zuora.com/CB_Billing/LA_Hosted_Payment_Pages/C_Hosted_Payment_Pages/B_Implementing_Hosted_Payment_Pages_on_Your_Website/C_Embed_and_Submit_the_iFrame), you are subject to PCI-compliance audit requirements.\n',
      operationId: 'POST_PaymentMethodsCreditCard',
    },
  })
  .get(
    '/v1/payment-methods/credit-cards/accounts/:account-key',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GET_PaymentMethodsCreditCardParams,
      query: V1Model.GET_PaymentMethodsCreditCardQuery,
      headers: V1Model.GET_PaymentMethodsCreditCardHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Payment Methods'],
        summary: 'List all credit card payment methods of an account',
        description:
          'This REST API reference describes how to retrieve all credit card\ninformation for the specified customer account. \n\n## Notes\nThe response includes details of credit or debit cards for the specified customer account. Card numbers are masked, e.g., "************1234". Cards are returned in reverse chronological order of last update.\n\nThough you can also send requests for bank transfer, ACH, or other supported payment methods, the response will not include effective details of these payment methods.\n',
        operationId: 'GET_PaymentMethodsCreditCard',
      },
    },
  )
  .put('/v1/payment-methods/credit-cards/:payment-method-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_PaymentMethodsCreditCardParams,
    headers: V1Model.PUT_PaymentMethodsCreditCardHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Methods'],
      summary: 'Update a credit card payment method',
      description: 'Updates an existing credit card payment method.\n',
      operationId: 'PUT_PaymentMethodsCreditCard',
    },
  })
  .post('/v1/payment-methods/decryption', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_PaymentMethodsDecryptionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Methods'],
      summary: 'Create an Apple Pay payment method',
      description:
        'The decryption API endpoint can conditionally perform 3 tasks in one atomic call:\n  * Decrypt Apple Pay Payment token\n  * Create Credit Card Payment Method in Zuora with decrypted Apple Pay information\n  * Process Payment on a specified Invoice (optional)\n',
      operationId: 'POST_PaymentMethodsDecryption',
    },
  })
  .get('/v1/payment-methods/:payment-method-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_PaymentMethodParams,
    headers: V1Model.GET_PaymentMethodHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Methods'],
      summary: 'Retrieve a payment method',
      description:
        'This operation allows you to get the detailed information about a payment method.\n',
      operationId: 'GET_PaymentMethod',
    },
  })
  .put('/v1/payment-methods/:payment-method-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_PaymentMethodParams,
    headers: V1Model.PUT_PaymentMethodHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Methods'],
      summary: 'Update a payment method',
      description:
        'This operation allows you to update an existing payment method. \n\nThe following request body fields can be updated regardless of payment method types:\n* `authGateway`\n* `gatewayOptions`\n* `accountHolderInfo`\n* Custom fields\n\nThe following request body fields can be updated only for the Credit Card payment method:\n* `expirationMonth` \n* `expirationYear`\n* `securityCode`\n',
      operationId: 'PUT_PaymentMethod',
    },
  })
  .delete('/v1/payment-methods/:payment-method-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.DELETE_PaymentMethodsParams,
    headers: V1Model.DELETE_PaymentMethodsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Methods'],
      summary: 'Delete a payment method',
      description:
        "Deletes a credit card payment method.\n\nIf the specified payment method is the account's default payment\nmethod, the request will fail.  In that case, you must first designate a\ndifferent payment method for that customer to be the default.\n\nFor a use case of this operation, see [Configure Payment Methods](https://www.zuora.com/developer/api-guides/#Configure-payment-methods).\n",
      operationId: 'DELETE_PaymentMethods',
    },
  })
  .post('/v1/payment-methods/:payment-method-id/authorize', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_CreateAuthorizationParams,
    headers: V1Model.POST_CreateAuthorizationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Methods'],
      summary: 'Create authorization',
      description:
        '**Note:** If you want to enable this feature, submit a request at [Zuora Global Support](http://support.zuora.com/).\n\nEnables you to authorize the availability of funds for a transaction but delay the capture of funds until a later time. Subsequently, use [CRUD: Create a payment](https://www.zuora.com/developer/api-reference/#operation/Object_POSTPayment) or [Create a payment](https://www.zuora.com/developer/api-reference/#operation/POST_CreatePayment) to capture the authorized funds, or use [Cancel authorization](https://www.zuora.com/developer/api-reference/#operation/POST_CancelAuthorization) to cancel the authorization. \n\nThe payment gateways that support this operation include:\n\n* Adyen integration v2.0 - This gateway does not support [Cancel authorization](https://www.zuora.com/developer/api-reference/#operation/POST_CancelAuthorization).\n* CyberSource 1.28\n* CyberSource 1.97\n* CyberSource 2.0 - This gateway does not support [Cancel authorization](https://www.zuora.com/developer/api-reference/#operation/POST_CancelAuthorization).\n* Chase Paymentech Orbital\n* Ingenico ePayments\n* Verifi - This gateway does not support [Cancel authorization](https://www.zuora.com/developer/api-reference/#operation/POST_CancelAuthorization).\n\nNote that CyberSource 2.0 supports the Delayed Capture feature for both Credit Cards and Credit Card Reference payment methods.\n\nIf you have the Invoice Settlement feature enabled, use the [Create payment](https://www.zuora.com/developer/api-reference/#operation/POST_CreatePayment) operation to capture the funds instead of the [CRUD: Create payment](https://www.zuora.com/developer/api-reference/#operation/Object_POSTPayment) operation.\n      \n',
      operationId: 'POST_CreateAuthorization',
    },
  })
  .get('/v1/payment-methods/:payment-method-id/profiles', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_StoredCredentialProfilesParams,
    query: V1Model.GET_StoredCredentialProfilesQuery,
    headers: V1Model.GET_StoredCredentialProfilesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Methods'],
      summary: 'List stored credential profiles of a payment method',
      description:
        'Retrieves the stored credential profiles within a payment method.\n\n**Note:** This feature is in the **Early Adopters** phase. We are actively soliciting feedback from a small set of early adopters before releasing as generally available.\n',
      operationId: 'GET_StoredCredentialProfiles',
    },
  })
  .post('/v1/payment-methods/:payment-method-id/profiles', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_CreateStoredCredentialProfileParams,
    headers: V1Model.POST_CreateStoredCredentialProfileHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Methods'],
      summary: 'Create a stored credential profile',
      description:
        'Creates a stored credential profile within a payment method.\n\nThe stored credential profile represents a consent agreement that you have established with a customer. When you use the payment method in a transaction, Zuora may include information from the stored credential profile to inform the payment processor that the transaction is related to your pre-existing consent agreement with the customer.\n\n**Note:** This feature is in the **Early Adopters** phase. We are actively soliciting feedback from a small set of early adopters before releasing as generally available.\n',
      operationId: 'POST_CreateStoredCredentialProfile',
    },
  })
  .post(
    '/v1/payment-methods/:payment-method-id/profiles/:profile-number/cancel',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.POST_CancelStoredCredentialProfileParams,
      headers: V1Model.POST_CancelStoredCredentialProfileHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Payment Methods'],
        summary: 'Cancel a stored credential profile',
        description:
          'Cancels a stored credential profile within a payment method.\n\nCancelling the stored credential profile indicates that the stored credentials are no longer valid, per a customer request. You cannot reactivate the stored credential profile after you have cancelled it.\n\n**Note:** This feature is in the **Early Adopters** phase. We are actively soliciting feedback from a small set of early adopters before releasing as generally available.\n',
        operationId: 'POST_CancelStoredCredentialProfile',
      },
    },
  )
  .post(
    '/v1/payment-methods/:payment-method-id/profiles/:profile-number/expire',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.POST_ExpireStoredCredentialProfileParams,
      headers: V1Model.POST_ExpireStoredCredentialProfileHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Payment Methods'],
        summary: 'Expire a stored credential profile',
        description:
          'Expires a stored credential profile within a payment method.\n\nExpiring the stored credential profile indicates that the stored credentials are no longer valid, per an expiration policy in the stored credential transaction framework. You cannot reactivate the stored credential profile after you have expired it.\n\n**Note:** This feature is in the **Early Adopters** phase. We are actively soliciting feedback from a small set of early adopters before releasing as generally available.\n',
        operationId: 'POST_ExpireStoredCredentialProfile',
      },
    },
  )
  .put('/v1/payment-methods/:payment-method-id/scrub', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_ScrubPaymentMethodsParams,
    headers: V1Model.PUT_ScrubPaymentMethodsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Methods'],
      summary: 'Scrub a payment method',
      description:
        '\nThis operation enables you to replace all sensitive data in a payment method, related payment method snapshot table, and four related log tables with dummy values that will be stored in Zuora databases. \n\nThis operation will scrub the sensitive data and soft-delete the specified payment method at the same time. \n\nIf you want to delete or anonymize personal data in Zuora, you must scrub the payment method before anonymizing the associated account and contact. See [Delete or anonymize personal data](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Responding_to_individual_requests_for_access%2C_correction%2C_and_deletion_of_data_under_applicable_privacy_laws#Edit_and_correct_personal_data) for more information.\n\n**Note:** In order to use this operation, you must ensure that the **Scrub Sensitive Data of Specific Payment Method payments** permission is enabled in your user role. Contact your tenant administrator if you want to enable this permission. See [Scrub Payment Methods](https://knowledgecenter.zuora.com/CB_Billing/L_Payment_Methods/Scrub_Payment_Methods) for more information.\n',
      operationId: 'PUT_ScrubPaymentMethods',
    },
  })
  .put('/v1/payment-methods/:payment-method-id/verify', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_VerifyPaymentMethodsParams,
    headers: V1Model.PUT_VerifyPaymentMethodsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Methods'],
      summary: 'Verify a payment method',
      description:
        'Sends an authorization request to the corresponding payment gateway to verify the payment method, even though no changes are made for the payment method. Supported payment methods are Credit Cards and Paypal.\n\nZuora now supports performing a standalone zero dollar verification or one dollar authorization for credit cards. It also supports a billing agreement status check on PayPal payment methods.\n\nIf a payment method is created by Hosted Payment Pages and is not assigned to any billing account, the payment method cannot be verified through this operation.\n',
      operationId: 'PUT_VerifyPaymentMethods',
    },
  })
  .post('/v1/payment-methods/:payment-method-id/voidAuthorize', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_CancelAuthorizationParams,
    headers: V1Model.POST_CancelAuthorizationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Methods'],
      summary: 'Cancel authorization',
      description:
        '**Note:** If you wish to enable this feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\nAllows you to cancel an authorization. The payment gateways that support this operation include Verifi, CyberSource 1.28, CyberSource 1.97, Chase Paymentech Orbital, and Ingenico ePayments.\n',
      operationId: 'POST_CancelAuthorization',
    },
  })
  .get('/v1/payment-runs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.GET_PaymentRunsQuery,
    headers: V1Model.GET_PaymentRunsHeaders,
    response: { 200: 'GETPaymentRunCollectionType' },
    detail: {
      tags: ['Payment Runs'],
      summary: 'List payment runs',
      description:
        'Retrieves the information about all payment runs. You can define filterable fields to restrict the data returned in the response.\n\n### Filtering\n\nYou can use query parameters to restrict the data returned in the response. Each query parameter corresponds to one field in the response body.\n\nIf the value of a filterable field is string, you can set the corresponding query parameter to `null` when filtering. Then, you can get the response data with this field value being `null`. \n\nExamples:\n\n- /v1/payment-runs?status=Processed\n\n- /v1/payment-runs?targetDate=2017-10-10&status=Pending\n\n- /v1/payment-runs?status=Completed&sort=+updatedDate\n',
      operationId: 'GET_PaymentRuns',
    },
  })
  .post('/v1/payment-runs', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_PaymentRunHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Runs'],
      summary: 'Create a payment run',
      description:
        'Creates a payment run. You can create a payment run to be executed immediately after it is created, or a scheduled payment run to be executed in future.\n\nTo filter the payments to be collected for a payment run, you can use either of the following methods but not both:\n\n  - Use the `accountId`, `batch`, `billCycleDay`, `currency`, `paymentGatewayId`, and `billingRunId` fields to define the billing documents to be collected.\n  - Use the `data` field to specify the records of accounts and billing documents to be collected, in a more flexible manner.\n\nIf no filter criteria are specified in the request body, the payment run collects payments for all accounts.\n',
      operationId: 'POST_PaymentRun',
    },
  })
  .get('/v1/payment-runs/:paymentRunId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_PaymentRunParams,
    headers: V1Model.GET_PaymentRunHeaders,
    response: { 200: 'GETPaymentRunType' },
    detail: {
      tags: ['Payment Runs'],
      summary: 'Retrieve a payment run',
      description: 'Retrives the information about a specific payment run.\n',
      operationId: 'GET_PaymentRun',
    },
  })
  .put('/v1/payment-runs/:paymentRunId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_PaymentRunParams,
    headers: V1Model.PUT_PaymentRunHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Runs'],
      summary: 'Update a payment run',
      description:
        'Updates the information about an unexecuted payment run. Only pending payment runs can be updated.\n\nIf none of the **accountId**, **batch**, **billCycleDay**, **currency**, **paymentGatewayId**, and **billingRunId** fields is specified in the request body, the corresponding payment run collects payments for all accounts.\n',
      operationId: 'PUT_PaymentRun',
    },
  })
  .delete('/v1/payment-runs/:paymentRunId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.DELETE_PaymentRunParams,
    headers: V1Model.DELETE_PaymentRunHeaders,
    response: { 200: 'CommonResponseType' },
    detail: {
      tags: ['Payment Runs'],
      summary: 'Delete a payment run',
      description:
        'Deletes a payment run. Only payment runs with the Canceled or Error status can be deleted.\n',
      operationId: 'DELETE_PaymentRun',
    },
  })
  .get('/v1/payment-runs/:paymentRunId/data', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_PaymentRunDataParams,
    headers: V1Model.GET_PaymentRunDataHeaders,
    response: { 200: 'GETPaymentRunDataArrayResponse' },
    detail: {
      tags: ['Payment Runs'],
      summary: 'Retrieve payment run data',
      description:
        'Retrieves payment run data and the processing result with details, if the `data` field was specified in the Create payment run operation.\n   \n',
      operationId: 'GET_PaymentRunData',
    },
  })
  .get('/v1/payment-runs/:paymentRunId/summary', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_PaymentRunSummaryParams,
    headers: V1Model.GET_PaymentRunSummaryHeaders,
    response: { 200: 'GETPaymentRunSummaryResponse' },
    detail: {
      tags: ['Payment Runs'],
      summary: 'Retrieve a payment run summary',
      description: 'Retrives the summary of a payment run.\n',
      operationId: 'GET_PaymentRunSummary',
    },
  })
  .get('/v1/paymentgateways', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.GET_PaymentgatewaysHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Gateways'],
      summary: 'List all payment gateways',
      description: 'Retrieves the basic information about all the payment gateways.\n',
      operationId: 'GET_Paymentgateways',
    },
  })
  .get('/v1/payments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.GET_RetrieveAllPaymentsQuery,
    headers: V1Model.GET_RetrieveAllPaymentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'List payments',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about all payments from all your customer accounts.\n\n### Filtering\n\nYou can use query parameters to restrict the data returned in the response. Each query parameter corresponds to one field in the response body.\n\nIf the value of a filterable field is string, you can set the corresponding query parameter to `null` when filtering. Then, you can get the response data with this field value being `null`.\n\nExamples:\n\n- /v1/payments?status=Processed\n\n- /v1/payments?currency=USD&status=Processed\n\n- /v1/payments?status=Processed&type=External&sort=+number\n',
      operationId: 'GET_RetrieveAllPayments',
    },
  })
  .post('/v1/payments', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_CreatePaymentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Create a payment',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nCreates a payment in the following scenarios:\n\n- A full or partial payment on an invoice or a debit memo\n- A full or partial payment on several invoices and debit memos\n- An unapplied payment in the following situations:\n  - You do not know which customer account the payment belongs to.\n  - You know which customer account the payment belongs to, but you do not know which invoice the payment is applied to.\n  - You receive a payment from your customer that exceeds the balance on the invoice.\n  - You receive a payment from your customer before the invoice has been created.\n  - You intend to create a payment without any invoices or debit memos.\n- A standalone payment. If you only need to create and process an electronic payment in Zuora through a Zuora gateway integration but settle the payment outside of Zuora, you can create a standalone payment. For a standalone payment, you can specify a currency different from the payment currency in the customer account settings. \n\n  The support for standalone payments is in the Early Adopter phase. If you want to use this feature, submit a request at [Zuora Global Support](http://support.zuora.com/) to enable it.\n\nIf you do not know to which customer account the payment belongs, you can create a payment without specifying a customer account.\n\nWhen you create a payment, the total number of invoice items and debit memo items that the payment will apply to should be less than or equal to 10,000.\n\nFor more information, see [Create Payments](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/A_Unapplied_Payments/Management_of_Unapplied_Payments/AA_Create_Payments) and [Create Payments Without Specifying Customer Accounts](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/A_Unapplied_Payments/Management_of_Unapplied_Payments/AA_Create_Payments_Without_Specifying_Customer_Accounts).\n    \n',
      operationId: 'POST_CreatePayment',
    },
  })
  .get('/v1/payments/:paymentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_PaymentParams,
    headers: V1Model.GET_PaymentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Retrieve a payment',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about one specific payment.\n',
      operationId: 'GET_Payment',
    },
  })
  .put('/v1/payments/:paymentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_UpdatePaymentParams,
    headers: V1Model.PUT_UpdatePaymentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Update a payment',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nUpdates a payment.\n',
      operationId: 'PUT_UpdatePayment',
    },
  })
  .delete('/v1/payments/:paymentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.DELETE_PaymentParams,
    headers: V1Model.DELETE_PaymentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Delete a payment',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nDeletes a payment. Only payments with the Cancelled status can be deleted. \n\nIf you have the Invoice Settlement feature enabled, overpayments applied to credit balance cannot be deleted.\n',
      operationId: 'DELETE_Payment',
    },
  })
  .put('/v1/payments/:paymentId/apply', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_ApplyPaymentParams,
    headers: V1Model.PUT_ApplyPaymentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Apply a payment',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nApplies an unapplied payment to invoices and debit memos.\n\nWhen you apply a payment, the total number of invoice items and debit memo items that the payment will apply to must be less than or equal to 10,000.\n        \nIf the limit is hit, you can follow the instructions:\n- If you want to apply one payment to multiple invoices or debit memos, decrease the number of invoices or debit memos in the request.\n- If you want to apply one payment to a single invoice or debit memo with a large volume of items, you have to specify invoice items in the request. The maximum number of invoice items that you can specify in the request is 1,000.\n\nFor more information, see [Apply Unapplied Payments to Invoices and Debit Memos](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/A_Unapplied_Payments/Management_of_Unapplied_Payments/Apply_Unapplied_Payments_to_Invoices_and_Debit_Memos).\n',
      operationId: 'PUT_ApplyPayment',
    },
  })
  .put('/v1/payments/:paymentId/cancel', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_CancelPaymentParams,
    headers: V1Model.PUT_CancelPaymentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Cancel a payment',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nCancels a payment. \n\nIf you have the Invoice Settlement feature enabled, overpayments applied to credit balance cannot be cancelled.\n',
      operationId: 'PUT_CancelPayment',
    },
  })
  .get('/v1/payments/:paymentId/parts', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_PaymentPartsParams,
    query: V1Model.GET_PaymentPartsQuery,
    headers: V1Model.GET_PaymentPartsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'List all parts of a payment',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about all parts of a payment. A payment can consist of an unapplied part, and several parts applied to invoices and debit memos. You can use this operation to get all the applied and unapplied portions of a payment.\n',
      operationId: 'GET_PaymentParts',
    },
  })
  .get('/v1/payments/:paymentId/parts/:partid', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_PaymentPartParams,
    headers: V1Model.GET_PaymentPartHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Retrieve a payment part',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about a specific payment part. A payment can consist of an unapplied part, and several parts applied to invoices and debit memos.\n',
      operationId: 'GET_PaymentPart',
    },
  })
  .get('/v1/payments/:paymentId/parts/:partid/itemparts', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_PaymentItemPartsParams,
    query: V1Model.GET_PaymentItemPartsQuery,
    headers: V1Model.GET_PaymentItemPartsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'List all payment part items',
      description:
        '**Note:** This operation is only available if you have the [Invoice Item Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/C_Invoice_Item_Settlement) feature enabled. Invoice Item Settlement must be used together with other Invoice Settlement features (Unapplied Payments, and Credit and Debit memos).  If you wish to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about all items of a payment part. A payment part item is a single line item in a payment part. A payment part can consist of several different types of items.\n',
      operationId: 'GET_PaymentItemParts',
    },
  })
  .get('/v1/payments/:paymentId/parts/:partid/itemparts/:itempartid', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_PaymentItemPartParams,
    headers: V1Model.GET_PaymentItemPartHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Retrieve a payment part item',
      description:
        '**Note:** This operation is only available if you have the [Invoice Item Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/C_Invoice_Item_Settlement) feature enabled. Invoice Item Settlement must be used together with other Invoice Settlement features (Unapplied Payments, and Credit and Debit memos).  If you wish to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves the information about a specific payment part item. A payment part item is a single line item in a payment part. A payment part can consist of several different types of items.\n',
      operationId: 'GET_PaymentItemPart',
    },
  })
  .post('/v1/payments/:paymentId/refunds', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_RefundPaymentParams,
    headers: V1Model.POST_RefundPaymentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Refund a payment',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRefunds a full or partial unapplied payment to your customers. To refund applied payments, you must unapply the applied payments from the invoices or debit memos, and then refund the unapplied payments to customers.\n\nFor more information, see [Refund Payments](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/A_Unapplied_Payments/Management_of_Unapplied_Payments/Z_Refund_Payments).\n\nFor a use case of this operation, see [Refund processing](https://www.zuora.com/developer/api-guides/#Refund-processing).\n',
      operationId: 'POST_RefundPayment',
    },
  })
  .put('/v1/payments/:paymentId/transfer', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_TransferPaymentParams,
    headers: V1Model.PUT_TransferPaymentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Transfer a payment',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nTransfers an unapplied payment.\n\nFor more information, see [Transfer Unapplied Payments](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/A_Unapplied_Payments/Management_of_Unapplied_Payments/Transfer_Unapplied_Payments).\n',
      operationId: 'PUT_TransferPayment',
    },
  })
  .put('/v1/payments/:paymentId/unapply', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_UnapplyPaymentParams,
    headers: V1Model.PUT_UnapplyPaymentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payments'],
      summary: 'Unapply a payment',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nUnapplies an applied payment from invoices and debit memos.\n\nWhen you unapply a payment, the total number of invoice items and debit memo items that the payment will unapply from must be less than or equal to 10,000.\n\nIf the limit is hit, you can follow the instructions:\n- If you want to unapply one payment without specifying invoices or debit memos, you have to specify the invoices or debit memos in the request.\n- If you want to unapply one payment from multiple specified invoices or debit memos, decrease the number of invoices or debit memos in the request.\n- If you want to unapply one payment from a single invoice or debit memo with a large volume of items, you have to specify invoice items in the request. The maximum number of invoice items that you can specify in the request is 1,000.\n\nFor more information, see [Unapply Payments from Invoices and Debit Memos](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/A_Unapplied_Payments/Management_of_Unapplied_Payments/Unapply_Payments_from_Invoices_and_Debit_Memos).\n',
      operationId: 'PUT_UnapplyPayment',
    },
  })
  .post('/v1/quotes/document', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_QuotesDocumentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Quotes Document'],
      summary: 'Generate a quote document',
      description:
        'The `document` call generates a quote document and returns the generated document URL. You can directly access the generated quote file through the returned URL.\n\nThe `document` call should be only used from Zuora Quotes. \n\n## File Size Limitation \nThe maximum export file size is 2047MB. If you have large data requests that go over this limit, you will get the following 403 HTTP response code from Zuora:\n`security:max-object-size>2047MB</security:max-object-size>`\n\nSubmit a request at [Zuora Global Support](http://support.zuora.com/) if you require additional assistance.\n\nWe can work with you to determine if large file optimization is an option for you.\n',
      operationId: 'POST_QuotesDocument',
    },
  })
  .get('/v1/ramps/:rampNumber', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_RampByRampNumberParams,
    headers: V1Model.GET_RampByRampNumberHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Ramps'],
      summary: 'Retrieve a ramp',
      description:
        '**Note**: This operation is only available if you have the Ramps feature enabled. The [Orders](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/AA_Overview_of_Orders) feature must be enabled before you can access the [Ramps](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/A_Overview_of_Ramps_and_Ramp_Metrics) feature. The Ramps feature is available for customers with Enterprise and Nine editions by default. If you are a Growth customer, see [Zuora Editions](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/C_Zuora_Editions) for pricing information coming October 2020.\n\nRetrieves the latest definition of a specified ramp.\n',
      operationId: 'GET_RampByRampNumber',
    },
  })
  .get('/v1/ramps/:rampNumber/ramp-metrics', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_RampMetricsByRampNumberParams,
    headers: V1Model.GET_RampMetricsByRampNumberHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Ramps'],
      summary: 'List all ramp metrics of a ramp',
      description:
        '**Note**: This operation is only available if you have the Ramps feature enabled. The [Orders](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/AA_Overview_of_Orders) feature must be enabled before you can access the [Ramps](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/A_Overview_of_Ramps_and_Ramp_Metrics) feature. The Ramps feature is available for customers with Enterprise and Nine editions by default. If you are a Growth customer, see [Zuora Editions](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/C_Zuora_Editions) for pricing information coming October 2020.\n\nRetrieves key metrics about a specified ramp, including the following metrics:\n\n* TCB, TCV in the Ramp level\n* TCB, TCV in the Interval level\n* TCB, TCV, Quantity, and MRR in Interval Metrics\n* Delta TCB, Delta TCV, Delta Quantity, and Delta MRR in Interval Delta Metrics\n\nSee [Key metrics for Ramps](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/F_Key_metrics_for_Ramps) for more information.\n',
      operationId: 'GET_RampMetricsByRampNumber',
    },
  })
  .get('/v1/rateplan/:product_id/productRatePlan', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_ProductRatePlansParams,
    query: V1Model.GET_ProductRatePlansQuery,
    headers: V1Model.GET_ProductRatePlansHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Product Rate Plans'],
      summary: 'List all product rate plans of a product',
      description:
        'Retrieves information about all product rate plans of a specific product.\n\nFor a use case of this operation, see [Retrieve the product catalog](https://www.zuora.com/developer/api-guides/#Retrieve-the-product-catalog).\n',
      operationId: 'GET_ProductRatePlans',
    },
  })
  .get('/v1/refunds', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.GET_RefundsQuery,
    headers: V1Model.GET_RefundsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Refunds'],
      summary: 'List refunds',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about all refunds. Two types of refunds are available, electronic refunds and external refunds.\n\n### Filtering\n\nYou can use query parameters to restrict the data returned in the response. Each query parameter corresponds to one field in the response body.\n\nIf the value of a filterable field is string, you can set the corresponding query parameter to `null` when filtering. Then, you can get the response data with this field value being `null`.\n\nExamples:\n\n- /v1/refunds?status=Processed\n\n- /v1/refunds?amount=4&status=Processed\n\n- /v1/refunds?status=Processed&type=External&sort=+number\n',
      operationId: 'GET_Refunds',
    },
  })
  .post('/v1/refunds/:refund-id/reconcile', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_ReconcileRefundParams,
    headers: V1Model.POST_ReconcileRefundHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment Gateway Reconciliation'],
      summary: 'Reconcile a refund',
      description:
        'Reconciles a refund when receiving the gateway reconciliation request or event.\n',
      operationId: 'POST_ReconcileRefund',
    },
  })
  .get('/v1/refunds/:refundId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_RefundParams,
    headers: V1Model.GET_RefundHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Refunds'],
      summary: 'Retrieve a refund',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about a specific refund.\n',
      operationId: 'GET_Refund',
    },
  })
  .put('/v1/refunds/:refundId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_UpdateRefundParams,
    headers: V1Model.PUT_UpdateRefundHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Refunds'],
      summary: 'Update a refund',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nUpdates the basic and finance information about a refund.\n',
      operationId: 'PUT_UpdateRefund',
    },
  })
  .delete('/v1/refunds/:refundId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.DELETE_RefundParams,
    headers: V1Model.DELETE_RefundHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Refunds'],
      summary: 'Delete a refund',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nDeletes a refund. You can delete a refund with the Canceled or Error status. \n\nIf you have the Invoice Settlement feature enabled, refunds applied to credit balance cannot be deleted.\n',
      operationId: 'DELETE_Refund',
    },
  })
  .put('/v1/refunds/:refundId/cancel', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_CancelRefundParams,
    headers: V1Model.PUT_CancelRefundHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Refunds'],
      summary: 'Cancel a refund',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nCancels a refund.\n\nIf you have the Invoice Settlement feature enabled, refunds applied to credit balance cannot be cancelled.\n',
      operationId: 'PUT_CancelRefund',
    },
  })
  .get('/v1/refunds/:refundId/parts', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_RefundPartsParams,
    headers: V1Model.GET_RefundPartsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Refunds'],
      summary: 'List all parts of a refund',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about all parts of a refund.\n',
      operationId: 'GET_RefundParts',
    },
  })
  .get('/v1/refunds/:refundId/parts/:refundpartid', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_RefundPartParams,
    headers: V1Model.GET_RefundPartHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Refunds'],
      summary: 'Retrieve a refund part',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the information about a specific refund part.\n',
      operationId: 'GET_RefundPart',
    },
  })
  .get('/v1/refunds/:refundId/parts/:refundpartid/itemparts', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_RefundItemPartsParams,
    query: V1Model.GET_RefundItemPartsQuery,
    headers: V1Model.GET_RefundItemPartsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Refunds'],
      summary: 'List all refund part items',
      description:
        '**Note:** This operation is only available if you have the [Invoice Item Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/C_Invoice_Item_Settlement) feature enabled. Invoice Item Settlement must be used together with other Invoice Settlement features (Unapplied Payments, and Credit and Debit memos).  If you wish to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves the information about all items of a refund part. A refund part item is a single line item in a refund part. A refund part can consist of several different types of items.\n',
      operationId: 'GET_RefundItemParts',
    },
  })
  .get(
    '/v1/refunds/:refundId/parts/:refundpartid/itemparts/:itempartid',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GET_RefundItemPartParams,
      headers: V1Model.GET_RefundItemPartHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Refunds'],
        summary: 'Retrieve a refund part item',
        description:
          '**Note:** This operation is only available if you have the [Invoice Item Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/C_Invoice_Item_Settlement) feature enabled. Invoice Item Settlement must be used together with other Invoice Settlement features (Unapplied Payments, and Credit and Debit memos).  If you wish to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.  \n\nRetrieves the information about a specific refund part item. A refund part item is a single line item in a refund part. A refund part can consist of several different types of items.\n',
        operationId: 'GET_RefundItemPart',
      },
    },
  )
  .get('/v1/revenue-events/revenue-schedules/:rs-number', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_RevenueEventForRevenueScheduleParams,
    query: V1Model.GET_RevenueEventForRevenueScheduleQuery,
    headers: V1Model.GET_RevenueEventForRevenueScheduleHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Revenue Events'],
      summary: 'List all revenue events of a revenue schedule',
      description:
        '\nThis REST API reference describes how to get all revenue events in a revenue schedule by specifying the revenue schedule number. Request and response field descriptions and sample code are provided.\n',
      operationId: 'GET_RevenueEventForRevenueSchedule',
    },
  })
  .get('/v1/revenue-events/:event-number', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_RevenueEventDetailsParams,
    headers: V1Model.GET_RevenueEventDetailsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Revenue Events'],
      summary: 'Retrieve a revenue event',
      description:
        'This REST API reference describes how to get revenue event details by specifying the revenue event number. Request and response field descriptions and sample code are provided.\n',
      operationId: 'GET_RevenueEventDetails',
    },
  })
  .get(
    '/v1/revenue-items/charge-revenue-summaries/:crs-number',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GET_RevenueItemsByChargeRevenueSummaryNumberParams,
      query: V1Model.GET_RevenueItemsByChargeRevenueSummaryNumberQuery,
      headers: V1Model.GET_RevenueItemsByChargeRevenueSummaryNumberHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Revenue Items'],
        summary: 'List revenue items by charge revenue summary number',
        description:
          'This REST API reference describes how to get the details for each revenue item in a charge revenue summary by specifying the charge revenue summary number. Request and response field descriptions and sample code are provided.\n',
        operationId: 'GET_RevenueItemsByChargeRevenueSummaryNumber',
      },
    },
  )
  .get('/v1/revenue-items/revenue-events/:event-number', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_RevenueItemsByChargeRevenueEventNumberParams,
    query: V1Model.GET_RevenueItemsByChargeRevenueEventNumberQuery,
    headers: V1Model.GET_RevenueItemsByChargeRevenueEventNumberHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Revenue Items'],
      summary: 'List revenue items by revenue event number',
      description:
        'This REST API reference describes how to get the details of each revenue item in a revenue event by specifying the revenue event number. Request and response field descriptions and sample code are provided.\n',
      operationId: 'GET_RevenueItemsByChargeRevenueEventNumber',
    },
  })
  .put('/v1/revenue-items/revenue-events/:event-number', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_CustomFieldsonRevenueItemsByRevenueEventParams,
    headers: V1Model.PUT_CustomFieldsonRevenueItemsByRevenueEventHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Revenue Items'],
      summary: 'Update custom fields on revenue items by revenue event number',
      description:
        'This REST API reference describes how to update custom fields on revenue items by specifying the revenue event number. Request and response field descriptions and sample code are provided.\n',
      operationId: 'PUT_CustomFieldsonRevenueItemsByRevenueEvent',
    },
  })
  .get('/v1/revenue-items/revenue-schedules/:rs-number', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_RevenueItemsByRevenueScheduleParams,
    query: V1Model.GET_RevenueItemsByRevenueScheduleQuery,
    headers: V1Model.GET_RevenueItemsByRevenueScheduleHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Revenue Items'],
      summary: 'List all revenue items of a revenue schedule',
      description:
        'This REST API reference describes how to get the details for each revenue items in a revenue schedule by specifying the revenue schedule number. Request and response field descriptions and sample code are provided.\n',
      operationId: 'GET_RevenueItemsByRevenueSchedule',
    },
  })
  .put('/v1/revenue-items/revenue-schedules/:rs-number', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_CustomFieldsonRevenueItemsByRevenueScheduleParams,
    headers: V1Model.PUT_CustomFieldsonRevenueItemsByRevenueScheduleHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Revenue Items'],
      summary: 'Update custom fields on revenue items by revenue schedule number',
      description:
        'This REST API reference describes how to update custom fields on revenue Items by specifying the revenue schedule number. Request and response field descriptions and sample code are provided.\n',
      operationId: 'PUT_CustomFieldsonRevenueItemsByRevenueSchedule',
    },
  })
  .get('/v1/revenue-recognition-rules/product-charges/:charge-key', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_RevenueRecRulebyProductRatePlanChargeParams,
    headers: V1Model.GET_RevenueRecRulebyProductRatePlanChargeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Revenue Rules'],
      summary: 'Retrieve a revenue recognition rule by product rate plan charge ID',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n\nRetrieves the revenue recognition rule associated with a production rate plan charge by specifying the charge ID.\n',
      operationId: 'GET_RevenueRecRulebyProductRatePlanCharge',
    },
  })
  .get(
    '/v1/revenue-recognition-rules/subscription-charges/:charge-key',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GET_RevenueRecRulesParams,
      headers: V1Model.GET_RevenueRecRulesHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Revenue Rules'],
        summary: 'Retrieve a revenue recognition rule by subscription charge ID',
        description:
          'Retrieves the revenue recognition rule associated with a subscription charge by specifying the charge ID. Request and response field descriptions and sample code are provided.\n',
        operationId: 'GET_RevenueRecRules',
      },
    },
  )
  .get('/v1/revenue-schedules/credit-memo-items/:cmi-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_RSbyCreditMemoItemParams,
    headers: V1Model.GET_RSbyCreditMemoItemHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Revenue Schedules'],
      summary: 'Retrieve a revenue schedule by credit memo item ID\n',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves the details about a revenue schedule by specifying a valid credit memo item ID.\n',
      operationId: 'GET_RSbyCreditMemoItem',
    },
  })
  .post('/v1/revenue-schedules/credit-memo-items/:cmi-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_RSforCreditMemoItem_ManualDistributionParams,
    headers: V1Model.POST_RSforCreditMemoItem_ManualDistributionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Revenue Schedules'],
      summary: 'Create a revenue schedule for a credit memo item (manual distribution)\n',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nCreates a revenue schedule for a credit memo item, and manually distribute the revenue.\n',
      operationId: 'POST_RSforCreditMemoItem_ManualDistribution',
    },
  })
  .post(
    '/v1/revenue-schedules/credit-memo-items/:cmi-id/distribute-revenue-with-date-range',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.POST_RSforCreditMemoItem_DistributeByDateRangeParams,
      headers: V1Model.POST_RSforCreditMemoItem_DistributeByDateRangeHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Revenue Schedules'],
        summary: 'Create a revenue schedule for a credit memo item (distribute by date range)\n',
        description:
          '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nCreates a revenue schedule for a credit memo item, and automatically distribute the revenue by specifying the recognition start and end dates.\n',
        operationId: 'POST_RSforCreditMemoItem_DistributeByDateRange',
      },
    },
  )
  .get('/v1/revenue-schedules/debit-memo-items/:dmi-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_RSbyDebitMemoItemParams,
    headers: V1Model.GET_RSbyDebitMemoItemHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Revenue Schedules'],
      summary: 'Retrieve a revenue schedule by debit memo item ID\n',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves the details about a revenue schedule by specifying a valid debit memo item ID.\n',
      operationId: 'GET_RSbyDebitMemoItem',
    },
  })
  .post('/v1/revenue-schedules/debit-memo-items/:dmi-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_RSforDebitMemoItem_ManualDistributionParams,
    headers: V1Model.POST_RSforDebitMemoItem_ManualDistributionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Revenue Schedules'],
      summary: 'Create a revenue schedule for a debit memo item (distribute by date range)\n',
      description:
        '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nCreates a revenue schedule for a debit memo item, and manually distribute the revenue.\n',
      operationId: 'POST_RSforDebitMemoItem_ManualDistribution',
    },
  })
  .post(
    '/v1/revenue-schedules/debit-memo-items/:dmi-id/distribute-revenue-with-date-range',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.POST_RSforDebitMemoItem_DistributeByDateRangeParams,
      headers: V1Model.POST_RSforDebitMemoItem_DistributeByDateRangeHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Revenue Schedules'],
        summary: 'Create a revenue schedule for a debit memo item (distribute by date range)\n',
        description:
          '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nCreates a revenue schedule for a debit memo item, and automatically distribute the revenue by specifying the recognition start and end dates.\n',
        operationId: 'POST_RSforDebitMemoItem_DistributeByDateRange',
      },
    },
  )
  .get(
    '/v1/revenue-schedules/invoice-item-adjustments/:invoice-item-adj-key',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GET_RSbyInvoiceItemAdjustmentParams,
      headers: V1Model.GET_RSbyInvoiceItemAdjustmentHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Revenue Schedules'],
        summary: 'Retrieve a revenue schedule by invoice item adjustment key',
        description:
          'Retrieves the details of a revenue schedule by specifying a valid invoice item adjustment identifier. Request and response field descriptions and sample code are provided.\n',
        operationId: 'GET_RSbyInvoiceItemAdjustment',
      },
    },
  )
  .post(
    '/v1/revenue-schedules/invoice-item-adjustments/:invoice-item-adj-key',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.POST_RSforInvoiceItemAdjustment_ManualDistributionParams,
      headers: V1Model.POST_RSforInvoiceItemAdjustment_ManualDistributionHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Revenue Schedules'],
        summary: 'Create a revenue schedule for an invoice item adjustment (manual distribution)',
        description:
          'Creates a revenue schedule for an Invoice Item Adjustment and manually distribute the revenue.\n',
        operationId: 'POST_RSforInvoiceItemAdjustment_ManualDistribution',
      },
    },
  )
  .post(
    '/v1/revenue-schedules/invoice-item-adjustments/:invoice-item-adj-key/distribute-revenue-with-date-range',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.POST_RSforInvoiceItemAdjustment_DistributeByDateRangeParams,
      headers: V1Model.POST_RSforInvoiceItemAdjustment_DistributeByDateRangeHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Revenue Schedules'],
        summary:
          'Create a revenue schedule for an invoice item adjustment (distribute by date range)',
        description:
          'Creates a revenue schedule for an Invoice Item Adjustment and distribute the revenue by specifying the recognition start and end dates.\n',
        operationId: 'POST_RSforInvoiceItemAdjustment_DistributeByDateRange',
      },
    },
  )
  .get('/v1/revenue-schedules/invoice-items/:invoice-item-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_RSbyInvoiceItemParams,
    headers: V1Model.GET_RSbyInvoiceItemHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Revenue Schedules'],
      summary: 'Retrieve a revenue schedule by invoice item ID',
      description:
        'Retrieves the details of a revenue schedule by specifying the invoice item ID.\n',
      operationId: 'GET_RSbyInvoiceItem',
    },
  })
  .post('/v1/revenue-schedules/invoice-items/:invoice-item-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_RSforInvoiceItem_ManualDistributionParams,
    headers: V1Model.POST_RSforInvoiceItem_ManualDistributionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Revenue Schedules'],
      summary: 'Create a revenue schedule for an invoice item (manual distribution)',
      description:
        'Creates a revenue schedule for an Invoice Item and manually distribute the revenue.\n',
      operationId: 'POST_RSforInvoiceItem_ManualDistribution',
    },
  })
  .post(
    '/v1/revenue-schedules/invoice-items/:invoice-item-id/distribute-revenue-with-date-range',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.POST_RSforInvoiceItem_DistributeByDateRangeParams,
      headers: V1Model.POST_RSforInvoiceItem_DistributeByDateRangeHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Revenue Schedules'],
        summary: 'Create a revenue schedule for an invoice item (distribute by date range)',
        description:
          'Creates a revenue schedule for an Invoice Item and distribute the revenue by specifying the recognition start and end dates.\n',
        operationId: 'POST_RSforInvoiceItem_DistributeByDateRange',
      },
    },
  )
  .get(
    '/v1/revenue-schedules/product-charges/:charge-key/:account-key',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GET_RSbyProductChargeAndBillingAccountParams,
      query: V1Model.GET_RSbyProductChargeAndBillingAccountQuery,
      headers: V1Model.GET_RSbyProductChargeAndBillingAccountHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Revenue Schedules'],
        summary: 'List revenue schedules of a product charge by charge ID and account key\n',
        description:
          '**Note:** This operation is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nRetrieves the details about all revenue schedules of a product rate plan charge by specifying the charge ID and billing account ID.\n',
        operationId: 'GET_RSbyProductChargeAndBillingAccount',
      },
    },
  )
  .get(
    '/v1/revenue-schedules/subscription-charges/:charge-key',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GET_RSforSubscChargeParams,
      query: V1Model.GET_RSforSubscChargeQuery,
      headers: V1Model.GET_RSforSubscChargeHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Revenue Schedules'],
        summary: 'List revenue schedules by subscription charge key',
        description:
          'Retrieves the revenue schedule details by specifying subscription charge ID. Request and response field descriptions and sample code are provided\n',
        operationId: 'GET_RSforSubscCharge',
      },
    },
  )
  .post('/v1/revenue-schedules/subscription-charges/:charge-key', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.POST_RSforSubscChargeParams,
    headers: V1Model.POST_RSforSubscChargeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Revenue Schedules'],
      summary: 'Create a revenue schedule by subscription charge key',
      description:
        'Creates a revenue schedule by specifying the subscription charge. This method is for custom unlimited revenue recognition only.\n\n**Note**: You can create a maximum of 3,000 revenue schedules for a subscription charge.\n',
      operationId: 'POST_RSforSubscCharge',
    },
  })
  .get('/v1/revenue-schedules/:rs-number', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_RSParams,
    headers: V1Model.GET_RSHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Revenue Schedules'],
      summary: 'List all details of a revenue schedule',
      description:
        'Retrieves the details of a revenue schedule by specifying the revenue schedule number. Request and response field descriptions and sample code are provided.\n',
      operationId: 'GET_RS',
    },
  })
  .delete('/v1/revenue-schedules/:rs-number', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.DELETE_RSParams,
    headers: V1Model.DELETE_RSHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Revenue Schedules'],
      summary: 'Delete a revenue schedule',
      description:
        'Deletes a revenue schedule by specifying its revenue schedule number\n## Prerequisites\nYou must have the Delete Custom Revenue Schedule permissions in Zuora Finance.\n\nThe revenue schedule must not be associated with any invoice item, invoice item adjustment, or credit/debit memo item in Zuora Billing.\n',
      operationId: 'DELETE_RS',
    },
  })
  .put('/v1/revenue-schedules/:rs-number/basic-information', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_RSBasicInfoParams,
    headers: V1Model.PUT_RSBasicInfoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Revenue Schedules'],
      summary: 'Update a revenue schedule',
      description:
        'Retrieves basic information of a revenue schedule by specifying the revenue schedule number. Request and response field descriptions and sample code are provided.\n',
      operationId: 'PUT_RSBasicInfo',
    },
  })
  .put(
    '/v1/revenue-schedules/:rs-number/distribute-revenue-across-accounting-periods',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.PUT_RevenueAcrossAPParams,
      headers: V1Model.PUT_RevenueAcrossAPHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Revenue Schedules'],
        summary: 'Distribute revenue across accounting periods',
        description:
          'Distributes revenue by specifying the revenue schedule number. Request and response field descriptions and sample code are provided.\n',
        operationId: 'PUT_RevenueAcrossAP',
      },
    },
  )
  .put(
    '/v1/revenue-schedules/:rs-number/distribute-revenue-on-specific-date',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.PUT_RevenueSpecificDateParams,
      headers: V1Model.PUT_RevenueSpecificDateHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Revenue Schedules'],
        summary: 'Distribute revenue on a specific date',
        description:
          'Distributes revenue on a specific recognition date. Request and response field descriptions and sample code are provided.\n',
        operationId: 'PUT_RevenueSpecificDate',
      },
    },
  )
  .put(
    '/v1/revenue-schedules/:rs-number/distribute-revenue-with-date-range',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.PUT_RevenueByRecognitionStartandEndDatesParams,
      headers: V1Model.PUT_RevenueByRecognitionStartandEndDatesHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Revenue Schedules'],
        summary: 'Distribute revenue in a recognition period',
        description:
          'Distributes revenue by specifying the recognition start and end dates. Request and response field descriptions and sample code are provided.\n',
        operationId: 'PUT_RevenueByRecognitionStartandEndDates',
      },
    },
  )
  .put('/v1/revpro-accounting-codes', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.PUT_RevProAccountingCodesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Zuora Revenue Integration'],
      summary: 'Update a Zuora Revenue accounting code',
      description:
        'Update the Zuora Revenue accounting code that corresponds to a specific Product Rate Plan Charge Id in Zuora Billing.',
      operationId: 'PUT_RevProAccountingCodes',
    },
  })
  .post('/v1/rsa-signatures', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_RSASignaturesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['RSA Signatures'],
      summary: 'Generate an RSA signature',
      description:
        'The REST API used in Payment Pages 2.0 are CORS (Cross-Origin Resource Sharing) enabled and therefore requires a digital signature. The POST rsa_signatures call generates and returns the required digital signature and token for a Payment Pages 2.0 form. You need to pass the generated signature to your client for it to access Payment Pages 2.0. \n    \nThis REST service should be used only when you implement Payment Pages 2.0. \n\n**Note:** To avoid potential credit card fraud attacks, you should secure your Payment Pages from being accessed by fraudulent users before you issue client-side digital signatures and tokens. See [Manage Token Issuance](https://knowledgecenter.zuora.com/CB_Billing/LA_Hosted_Payment_Pages/B_Payment_Pages_2.0/F_Generate_the_Digital_Signature_for_Payment_Pages_2.0#Manage_Token_Issuance) for more information.\n',
      operationId: 'POST_RSASignatures',
    },
  })
  .post('/v1/rsa-signatures/decrypt', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_DecryptRSASignaturesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['RSA Signatures'],
      summary: 'Decrypt an RSA signature',
      description:
        'The REST API used in Payment Pages 2.0 are CORS (Cross-Origin Resource Sharing) enabled and therefore requires a digital signature. You use rsa_signatures to generate the required digital signature and token for a Payment Pages 2.0 form, and then you use the decrypt REST service to decrypt the signature to validate the signature and key.\n\nThis REST service should be used only when you implement Payment Pages 2.0. \n',
      operationId: 'POST_DecryptRSASignatures',
    },
  })
  .get('/v1/sequence-sets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.GET_SequenceSetsQuery,
    headers: V1Model.GET_SequenceSetsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Sequence Sets'],
      summary: 'List sequence sets',
      description:
        'Retrieves information about all sequence sets configured for billing documents, payments, and refunds. Billing documents include invoices, credit memos, and debit memos.\n\nYou can use query parameters to restrict the data returned in the response.\n\n**Note**: The Credit and Debit Memos feature is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n',
      operationId: 'GET_SequenceSets',
    },
  })
  .post('/v1/sequence-sets', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_SequenceSetsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Sequence Sets'],
      summary: 'Create sequence sets',
      description:
        'Creates sequence sets, allowing distinct numbering sequences for billing documents, payments, and refunds. Billing documents include invoices, credit memos, and debit memos.\n\nYou can create a maximum of 100 sequence sets in one single request. A sequence set comprises a set of custom prefixes and starting numbers that are used for billing documents to generate, and payments and refunds to create.\n\nSee [Prefix and Numbering Configuration for Billing Documents](https://knowledgecenter.zuora.com/CB_Billing/Billing_Settings/Prefix_and_Numbering_Configuration_for_Billing_Documents) for more information about limitations.\n\n**Note**: The Credit and Debit Memos feature is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n',
      operationId: 'POST_SequenceSets',
    },
  })
  .get('/v1/sequence-sets/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_SequenceSetParams,
    headers: V1Model.GET_SequenceSetHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Sequence Sets'],
      summary: 'Retrieve a sequence set',
      description:
        'Retrieves information about a specific sequence set configured for billing documents, payments, and refunds. Billing documents include invoices, credit memos, and debit memos\n\n**Note**: The Credit and Debit Memos feature is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n',
      operationId: 'GET_SequenceSet',
    },
  })
  .put('/v1/sequence-sets/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_SequenceSetParams,
    headers: V1Model.PUT_SequenceSetHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Sequence Sets'],
      summary: 'Update a sequence set',
      description:
        'Updates a specific sequence set configured for billing documents, payments, and refunds. Billing documents include invoices, credit memos, and debit memos.\n\n**Note**: The Credit and Debit Memos feature is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n',
      operationId: 'PUT_SequenceSet',
    },
  })
  .delete('/v1/sequence-sets/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.DELETE_SequenceSetParams,
    headers: V1Model.DELETE_SequenceSetHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Sequence Sets'],
      summary: 'Delete a sequence set',
      description:
        'Deletes a specific sequence set configured for billing documents, payments, and refunds. Billing documents include invoices, credit memos, and debit memos.\n\n**Note**: The Credit and Debit Memos feature is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n',
      operationId: 'DELETE_SequenceSet',
    },
  })
  .get('/v1/settings/finance/revenue-automation-start-date', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.GET_RevenueAutomationStartDateHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Revenue Rules'],
      summary: 'Retrieve a revenue automation start date',
      description:
        'Describes how to get the revenue automation start date. Request and response field descriptions and sample code are provided.\n',
      operationId: 'GET_RevenueAutomationStartDate',
    },
  })
  .post('/v1/subscriptions', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_SubscriptionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Create a subscription',
      description:
        'This REST API reference describes how to create a new subscription for an existing customer account.\n\n## Notes\n\nIf you have the Invoice Settlement feature enabled, it is best practice to set the `zuora-version` parameter to `211.0` or later. Otherwise, an error occurs.\n\nIf `invoiceCollect` is `true`, the call will not return `success` = `true` unless the subscription, invoice, and payment are all successful.\n\nDefault values for **customerAcceptanceDate** and **serviceActivationDate** are set as follows. This API operation does not support creating a pending subscription.\n\n|        | serviceActivationDate(SA) specified          | serviceActivationDate (SA) NOT specified  |\n| ------------- |:-------------:| -----:|\n| customerAcceptanceDate (CA) specified| SA uses value in the request call; CA uses value in the request call| CA uses value in the request call;SA uses CE as default |\n| customerAcceptanceDate (CA) NOT specified      | SA uses value in the request call; CA uses SA as default |   SA and CA use CE as default |\n',
      operationId: 'POST_Subscription',
    },
  })
  .get('/v1/subscriptions/accounts/:account-key', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_SubscriptionsByAccountParams,
    query: V1Model.GET_SubscriptionsByAccountQuery,
    headers: V1Model.GET_SubscriptionsByAccountHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'List subscriptions by account key',
      description:
        'Retrieves all subscriptions associated with the specified account. Zuora only returns the latest version of the subscriptions.\n\nSubscription data is returned in reverse chronological order based on `updatedDate`.\n',
      operationId: 'GET_SubscriptionsByAccount',
    },
  })
  .post('/v1/subscriptions/preview', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_PreviewSubscriptionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Preview a subscription',
      description:
        'The REST API reference describes how to create a new subscription in preview mode. This call does not require a valid customer account. It can be used to show potential new customers a preview of a subscription with complete details and charges before creating an account, or to let existing customers preview a subscription with all charges before committing.\n\n## Notes\n- The response of the Preview Subscription call is based on the REST API minor version you set in the request header. The response structure might be different if you use different minor version numbers. \n\n- If you have the Invoice Settlement feature enabled, we recommend that you set the `zuora-version` parameter to `207.0` or later. Otherwise, an error is returned.\n\n\n- Default values for **customerAcceptanceDate** and **serviceActivationDate** are set as follows.\n\n|        | serviceActivationDate (SA) specified          | serviceActivationDate (SA) NOT specified  |\n| ------------- |:-------------:| -----:|\n| customerAcceptanceDate (CA) specified      | SA uses value in the request call; CA uses value in the request call| CA uses value in the request call;SA uses CE as default |\n| customerAcceptanceDate (CA) NOT specified      | SA uses value in the request call; CA uses SA as default |   SA and CA use CE as default |\n',
      operationId: 'POST_PreviewSubscription',
    },
  })
  .get('/v1/subscriptions/:subscription-key', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_SubscriptionsByKeyParams,
    query: V1Model.GET_SubscriptionsByKeyQuery,
    headers: V1Model.GET_SubscriptionsByKeyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Retrieve a subscription by key',
      description:
        'This REST API reference describes how to retrieve detailed information about a specified subscription in the latest version.\n',
      operationId: 'GET_SubscriptionsByKey',
    },
  })
  .put('/v1/subscriptions/:subscription-key', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_SubscriptionParams,
    headers: V1Model.PUT_SubscriptionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Update a subscription',
      description:
        'Use this call to make the following kinds of changes to a subscription:\n  * Add a note\n  * Change the renewal term or auto-renewal flag\n  * Change the term length or change between evergreen and termed\n  * Add a new product rate plan\n  * Remove an existing subscription rate plan\n  * Change the quantity or price of an existing subscription rate plan\n\n## Notes\n* The Update Subscription call creates a new subscription, which has the old subscription number but a new subscription ID.  The old subscription is canceled but remains in the system.\n* In one request, this call can make:\n  * Up to 9 combined add, update, and remove changes\n  * No more than 1 change to terms & conditions\n* Updates are performed in the following sequence:\n  1. First change the notes on the existing subscription, if requested.\n  2. Then change the terms and conditions, if requested.\n  3. Then perform the remaining amendments based upon the effective dates specified. If multiple amendments have the same contract-effective dates, then execute adds before updates, and updates before removes.\n* The update operation is atomic. If any of the updates fails, the entire operation is rolled back.\n* The response of the Update Subscription call is based on the REST API minor version you set in the request header. The response structure might be different if you use different minor version numbers. \n* If you have the Invoice Settlement feature enabled, it is best practice to set the `zuora-version` parameter to `211.0` or later. Otherwise, an error occurs.\n\n## Override a Tiered Price\nThere are two ways you override a tiered price:\n\n* Override a specific tier number\nFor example: `tiers[{tier:1,price:8},{tier:2,price:6}]`\n\n* Override the entire tier structure\nFor example:  `tiers[{tier:1,price:8,startingUnit:1,endingUnit:100,priceFormat:"FlatFee"},\n{tier:2,price:6,startingUnit:101,priceFormat:"FlatFee"}]`\n\nIf you just override a specific tier, do not include the `startingUnit` field in the request.\n',
      operationId: 'PUT_Subscription',
    },
  })
  .put('/v1/subscriptions/:subscription-key/cancel', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_CancelSubscriptionParams,
    headers: V1Model.PUT_CancelSubscriptionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Cancel a subscription',
      description:
        'This REST API reference describes how to cancel an active subscription.\n\n**Note**: If you have the Invoice Settlement feature enabled, it is best practice to set the `zuora-version` parameter to `211.0` or later. Otherwise, an error occurs.\n',
      operationId: 'PUT_CancelSubscription',
    },
  })
  .put('/v1/subscriptions/:subscription-key/renew', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_RenewSubscriptionParams,
    headers: V1Model.PUT_RenewSubscriptionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Renew a subscription',
      description:
        'Renews a termed subscription using existing renewal terms.\n\n**Note**: If you have the Invoice Settlement feature enabled, it is best practice to set the `zuora-version` parameter to `211.0` or later. Otherwise, an error occurs.\n',
      operationId: 'PUT_RenewSubscription',
    },
  })
  .put('/v1/subscriptions/:subscription-key/resume', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_ResumeSubscriptionParams,
    headers: V1Model.PUT_ResumeSubscriptionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Resume a subscription',
      description:
        'This REST API reference describes how to resume a suspended subscription.  \n\n**Note**: If you have the Invoice Settlement feature enabled, it is best practice to set the `zuora-version` parameter to `211.0` or later. Otherwise, an error occurs.\n',
      operationId: 'PUT_ResumeSubscription',
    },
  })
  .put('/v1/subscriptions/:subscription-key/suspend', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_SuspendSubscriptionParams,
    headers: V1Model.PUT_SuspendSubscriptionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Suspend a subscription',
      description:
        'This REST API reference describes how to suspend an active subscription. \n\n**Note**: If you have the Invoice Settlement feature enabled, it is best practice to set the `zuora-version` parameter to `211.0` or later. Otherwise, an error occurs.\n',
      operationId: 'PUT_SuspendSubscription',
    },
  })
  .get(
    '/v1/subscriptions/:subscription-key/versions/:version',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GET_SubscriptionsByKeyAndVersionParams,
      query: V1Model.GET_SubscriptionsByKeyAndVersionQuery,
      headers: V1Model.GET_SubscriptionsByKeyAndVersionHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Subscriptions'],
        summary: 'Retrieve a subscription by key and version',
        description:
          'This REST API reference describes how to retrieve detailed information about a specified subscription in a specified version. When you create a subscription amendment, you create a new version of the subscription. You can use this method to retrieve information about a subscription in any version.\n',
        operationId: 'GET_SubscriptionsByKeyAndVersion',
      },
    },
  )
  .get('/v1/subscriptions/:subscriptionKey/ramp-metrics', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_RampMetricsBySubscriptionKeyParams,
    headers: V1Model.GET_RampMetricsBySubscriptionKeyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Ramps'],
      summary: 'List ramp metrics by subscription key',
      description:
        '**Note**: This operation is only available if you have the Ramps feature enabled. The [Orders](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/AA_Overview_of_Orders) feature must be enabled before you can access the [Ramps](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/A_Overview_of_Ramps_and_Ramp_Metrics) feature. The Ramps feature is available for customers with Enterprise and Nine editions by default. If you are a Growth customer, see [Zuora Editions](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/C_Zuora_Editions) for pricing information coming October 2020.\n\nRetrieves key ramp metrics about a specified subscription, including the following metrics:\n\n* TCB, TCV in the Ramp level\n* TCB, TCV in the Interval level\n* TCB, TCV, Quantity, and MRR in Interval Metrics\n* Delta TCB, Delta TCV, Delta Quantity, and Delta MRR in Interval Delta Metrics\n\nSee [Key metrics for Ramps](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/F_Key_metrics_for_Ramps) for more information.\n',
      operationId: 'GET_RampMetricsBySubscriptionKey',
    },
  })
  .get('/v1/subscriptions/:subscriptionKey/ramps', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_RampsBySubscriptionKeyParams,
    headers: V1Model.GET_RampsBySubscriptionKeyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Ramps'],
      summary: 'Retrieve a ramp by subscription key',
      description:
        '**Note**: This operation is only available if you have the Ramps feature enabled. The [Orders](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/AA_Overview_of_Orders) feature must be enabled before you can access the [Ramps](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Ramps_and_Ramp_Metrics/A_Overview_of_Ramps_and_Ramp_Metrics) feature. The Ramps feature is available for customers with Enterprise and Nine editions by default. If you are a Growth customer, see [Zuora Editions](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/C_Zuora_Editions) for pricing information coming October 2020.\n\n Retrieves the definition of the ramp associated with a specified subscription.\n',
      operationId: 'GET_RampsBySubscriptionKey',
    },
  })
  .put('/v1/subscriptions/:subscriptionNumber/customFields', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_UpdateSubscriptionCustomFieldsParams,
    headers: V1Model.PUT_UpdateSubscriptionCustomFieldsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'Update subscription custom fields',
      description:
        '**Note:** This operation is only available if you have the [Orders](https://knowledgecenter.zuora.com/BC_Subscription_Management/Orders/AA_Overview_of_Orders#Orders) feature enabled. Orders is now generally available as of Zuora Billing Release 284 (August 2020). If you are an existing Zuora Subscribe and Amend customer and want to adopt Orders, see [What is Orders Harmonization](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Orders_Harmonization/Orders_Harmonization#What_is_Orders_Harmonization.3F) and join the [Orders Harmonization community group](https://community.zuora.com/t5/Orders-Harmonization/gp-p/Orders-Harmonization) for more information. If you want to enable Orders, submit a request at [Zuora Global Support](https://support.zuora.com/).\n\nUpdates the custom fields of a specified subscription.\n',
      operationId: 'PUT_UpdateSubscriptionCustomFields',
    },
  })
  .put(
    '/v1/subscriptions/:subscriptionNumber/versions/:version/customFields',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.PUT_UpdateSubscriptionCustomFieldsOfASpecifiedVersionParams,
      headers: V1Model.PUT_UpdateSubscriptionCustomFieldsOfASpecifiedVersionHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Subscriptions'],
        summary: 'Update subscription custom fields of a subscription version',
        description: 'Updates the custom fields of a specified subscription version.\n',
        operationId: 'PUT_UpdateSubscriptionCustomFieldsOfASpecifiedVersion',
      },
    },
  )
  .get('/v1/taxationitems/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_TaxationItemParams,
    headers: V1Model.GET_TaxationItemHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Taxation Items'],
      summary: 'Retrieve a taxation item\n',
      description: 'Retrieves the information about a specific taxation item by ID.\n',
      operationId: 'GET_TaxationItem',
    },
  })
  .put('/v1/taxationitems/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_TaxationItemParams,
    headers: V1Model.PUT_TaxationItemHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Taxation Items'],
      summary: 'Update a taxation item',
      description: 'Updates a specific taxation item by ID.\n',
      operationId: 'PUT_TaxationItem',
    },
  })
  .delete('/v1/taxationitems/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.DELETE_TaxationItemParams,
    headers: V1Model.DELETE_TaxationItemHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Taxation Items'],
      summary: 'Delete a taxation item',
      description: 'Deletes a specific taxation item by ID.\n',
      operationId: 'DELETE_TaxationItem',
    },
  })
  .get('/v1/transactions/invoices/accounts/:account-key', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_TransactionInvoiceParams,
    query: V1Model.GET_TransactionInvoiceQuery,
    headers: V1Model.GET_TransactionInvoiceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'List all invoices for an account',
      description:
        'Retrieves invoices for a specified account. \nInvoices are returned in reverse chronological order by **updatedDate**.\n\nFor a use case of this operation, see [View invoices](https://www.zuora.com/developer/api-guides/#View-invoices).\n',
      operationId: 'GET_TransactionInvoice',
    },
  })
  .get('/v1/transactions/payments/accounts/:account-key', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_TransactionPaymentParams,
    query: V1Model.GET_TransactionPaymentQuery,
    headers: V1Model.GET_TransactionPaymentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'List all payments for an account',
      description:
        'Retrieves payments for a specified account. Payments are returned in\nreverse chronological order by **updatedDate**.\n',
      operationId: 'GET_TransactionPayment',
    },
  })
  .post('/v1/usage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.POST_UsageHeaders,
    body: V1Model.POST_UsageBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Usage'],
      summary: 'Upload a usage file',
      description:
        "This REST API reference describes how to post or import usage data for one or more accounts in the CSV format. There are no path or query parameters. The data is uploaded using the HTTP multipart/form-data POST method and applied to the user's tenant. \n\nFor a use case of this operation, see [Upload usage records](https://www.zuora.com/developer/api-guides/#Upload-usage-records).\n\n## How this REST API Call Works\nThe content of the uploaded usage file must follow the format used by the UI import tool. It must be a comma-separated (CSV) file with a corresponding .csv extension. The length of the file name must not exceed 50 characters. The file size must not exceed 4MB. See [Downloading the Usage Template](https://knowledgecenter.zuora.com/CB_Billing/J_Billing_Operations/Usage/C_Import_Usage_Data#Downloading_the_Usage_Template) to learn about how to download the usage file template.\n\nAt the completion of the upload, before the file contents are actually being processed, the API returns a response containing the byte count of the received file and a URL for checking the status of the import process.  Of the five possible results displayed at that URL (Pending, Processing, Completed, Canceled, and Failed) only a Completed status indicates that the import was successful.  The operation is atomic; if any record fails, the file is rejected. In that case, the entire import is rolled back and all stored data is returned to its original state.\n\nTo view the actual import status, enter the resulting status URL from the checkImportStatus response using a tool such as POSTMAN. This additional step provides more information about why the import has failed.\n\nTo manage the information after a successful upload, use the web-based UI.\n\n## Usage File Format\nThe usage file uses the following headings: \n\n| Heading         | Description   | Required |\n|-----------------|--------|----------|\n| ACCOUNT_ID      | Enter the account number, e.g., the default account number, such as A00000001, or your custom account number. Although this field is labeled as Account_Id, it is not the actual Account ID nor Account Name.  | Yes      |\n| UOM             | Enter the unit of measure. This must match the UOM for the usage. | Yes      |\n| QTY             | Enter the quantity.  | Yes      |\n| STARTDATE       | Enter the start date of the usage. This date determines the invoice item service period the associated usage is billed to. Date format is based on locale of the current user. Default date format: `MM/DD/YYYY`. | Yes |\n| ENDDATE         | Enter the end date of the usage. This is not used in calculations for usage billing and is optional. Date format is based on locale of the current user. Default date format: `MM/DD/YYYY`. <p>**Note:** The value of this column is optional, but the column header is required.</p> | No |\n| SUBSCRIPTION_ID | Enter the subscription number or subscription name. If you created the subscription in the Zuora application, Zuora created a number automatically in a format similar to A-S00000001. If you do not provide a value for this field, the associated usage will be added to all subscriptions for the specified Account that use this Unit Of Measure. If your Accounts can have multiple subscriptions and you do not want double or triple counting of usage, you must specify the Subscription or Charge ID in each usage record.  <p>**Note:** The value of this column is optional, but the column header is required.</p>  | No   |\n| CHARGE_ID       | Enter the charge number (not the charge name). You can see the charge ID, e.g., C-00000001, when you add your rate plan to your subscription and view your individual charges. If your Accounts can have multiple subscriptions and you do not want double or triple counting of usage, you must specify the specific Subscription or Charge ID in each usage record. This field is related to the Charge Number on the subscription rate plan.  <p>**Note:** The value of this column is optional, but the column header is required.</p>  | No      |\n| DESCRIPTION     | Enter a description for the charge. | No       |\n",
      operationId: 'POST_Usage',
    },
  })
  .get('/v1/usage/accounts/:account-key', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_UsageParams,
    query: V1Model.GET_UsageQuery,
    headers: V1Model.GET_UsageHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Usage'],
      summary: 'Retrieve a usage record',
      description:
        'This REST API reference describes how to retrieve usage details for an account. Usage data is returned in reverse chronological order.\n',
      operationId: 'GET_Usage',
    },
  })
  .put('/v1/users/:username/accept-access', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_AcceptUserAccessParams,
    headers: V1Model.PUT_AcceptUserAccessHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Multi-entity: Accept user access',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\nAccepts user access to an entity.\n\n## User Access Permission\nYou must make the calls as an administrator of the entity that you want to accept the user access to. \n',
      operationId: 'PUT_AcceptUserAccess',
    },
  })
  .get('/v1/users/:username/accessible-entities', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.GET_EntitiesUserAccessibleParams,
    headers: V1Model.GET_EntitiesUserAccessibleHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Multi-entity: List all entities that a user can access',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\nRetrieves detailed information about all the entities that a user has permission to access.\n\n## User Access Permission\nYou can make the call as any entity user.\n',
      operationId: 'GET_EntitiesUserAccessible',
    },
  })
  .put('/v1/users/:username/deny-access', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_DenyUserAccessParams,
    headers: V1Model.PUT_DenyUserAccessHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Multi-entity: Deny user access',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\nDenies a user access to an entity. \n\n## User Access Permission\nYou must make the calls as an administrator of the entity that you want to deny the user access to.\n',
      operationId: 'PUT_DenyUserAccess',
    },
  })
  .put('/v1/users/:username/request-access', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.PUT_SendUserAccessRequestsParams,
    headers: V1Model.PUT_SendUserAccessRequestsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Multi-entity: Send user access requests',
      description:
        '**Note:** The Multi-entity feature is in **Limited Availability**. If you wish to have access to the feature, submit a request at [Zuora Global Support](http://support.zuora.com/). \n\nSends access requests to the entities that a user wants to access.\n\n## User Access Permission\nYou must make the call as an administrator of the entity, in which the request user is created. Also, this administrator must have the permission to access the entities that the request user wants to access.\n',
      operationId: 'PUT_SendUserAccessRequests',
    },
  })
