import { Elysia, t } from 'elysia'
import {
  DescriptionSchema,
  FieldOperationSchema,
  TransactionCategorizationRuleInfoSchema,
  TransactionCategorizationRuleRequestSchema,
  TransactionCategoryRequestSchema,
  TransactionRequestSchema,
  UpdateCategoryRequestSchema,
  UpdateTransactionSchema,
} from '../../components/schemas'
import { TransactionsModel } from './model'

export const transactions = new Elysia()
  .model({
    Description: DescriptionSchema,
    FieldOperation: FieldOperationSchema,
    TransactionCategorizationRuleInfo: TransactionCategorizationRuleInfoSchema,
    TransactionCategorizationRuleRequest: TransactionCategorizationRuleRequestSchema,
    TransactionCategoryRequest: TransactionCategoryRequestSchema,
    TransactionRequest: TransactionRequestSchema,
    UpdateCategoryRequest: UpdateCategoryRequestSchema,
    UpdateTransaction: UpdateTransactionSchema,
  })
  .get('/transactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: TransactionsModel.getTransactionsQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'Get Transactions',
      description:
        "The Transaction service is used to get a list of transactions for a user.<br>By default, this service returns the last 30 days of transactions from today's date.<br>The keyword parameter performs a contains search on the original, consumer, and simple description attributes, replace the special characters #, &, and + with percent-encoding values %23, %26, and %2B respectively. Eg: for -Debit# , pass the input as -Debit%23.<br>Values for categoryId parameter can be fetched from get transaction category list service.<br> The categoryId is used to filter transactions based on system-defined category as well as user-defined category.<br>User-defined categoryIds should be provided in the filter with the prefix ''U''. E.g. U10002<br>The skip and top parameters are used for pagination. In the skip and top parameters pass the number of records to be skipped and retrieved, respectively. The response header provides the links to retrieve the next and previous set of transactions.<br>Double quotes in the merchant name will be prefixed by backslashes (&#92;) in the response, e.g. Toys \"R\" Us. <br>sourceId is a unique ID that the provider site has assigned to the transaction. The source ID is only available for the pre-populated accounts. Pre-populated accounts are the accounts that the FI customers shares with Yodlee, so that the user does not have to add or aggregate those accounts.<br><br><b>Note</b><li> <a href=\"https://developer.yodlee.com/docs/api/1.1/Transaction_Data_Enrichment\">TDE</a> is made available for bank and card accounts and for the US market only.The address field in the response is available only when the TDE key is turned on.<li>The pagination feature is available by default. If no values are passed in the skip and top parameters, the API will only return the first 500 transactions.<li>This service supports the localization feature and accepts locale as a header parameter.<br>",
      operationId: 'getTransactions',
    },
  })
  .get('/transactions/categories', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'Get Transaction Category List',
      description:
        'The categories service returns the list of available transaction categories.<br>High level category is returned in the response only if it is opted by the customer.<br>When invoked by passing the cobrand session or admin access token, this service returns the supported transaction categories at the cobrand level. <br>When invoked by passing the cobrand session and the user session or user access token, this service returns the transaction categories <br>along with user-defined categories.<br>Double quotes in the user-defined category name will be prefixed by backslashes (&#92;) in the response, <br>e.g. Toys "R" Us.<br/>Source and id are the primary attributes of the category entity.<br><br><b>Note:</b><li>This service supports the localization feature and accepts locale as a header parameter.</li>',
      operationId: 'getTransactionCategories',
    },
  })
  .put('/transactions/categories', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateCategoryRequest',
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'Update Category',
      description:
        'The update transaction categories service is used to update the transaction category name<br>for a high level category, a system-defined category and a user-defined category.<br>The renamed category can be set back to the original name by passing an empty string for categoryName.<br>The categoryName can accept minimum of 1, maximum of 50 alphanumeric or special characters.<br>The HTTP response code is 204 (Success without content).<br>',
      operationId: 'updateTransactionCategory',
    },
  })
  .post('/transactions/categories', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransactionCategoryRequest',
    response: { 201: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'Create Category',
      description:
        'The create transaction categories service is used to create user-defined categories for a system-defined category.<br>The parentCategoryId is the system-defined category id.This can be retrieved using get transaction categories service.<br>The categoryName can accept minimum of 1, maximum of 50 alphanumeric or special characters.<br>The HTTP response code is 201 (Created successfully).<br>',
      operationId: 'createTransactionCategory',
    },
  })
  .get('/transactions/categories/rules', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'Get Transaction Categorization Rules',
      description:
        'The get transaction categorization rule service is used to get all the categorization rules.<br>',
      operationId: 'getTransactionCategorizationRulesDeprecated',
    },
  })
  .post('/transactions/categories/rules', ({ query }) => { throw new Error('Not implemented') }, {
    query: TransactionsModel.createOrRunTransactionCategorizationRulesQuery,
    response: { 201: t.Void(), 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'Create or Run Transaction Categorization Rule',
      description:
        'The Create or Run Transaction Categorization Rule endpoint is used to: <br>Create transaction categorization rules for both system and user-defined categories.<br>Run all the transaction categorization rules to categorize transactions by calling the endpoint with action=run as the query parameter. <br><br>The input body parameters to create transaction categorization rules follow:<br>     categoryId - This field is mandatory and numeric<br>     priority - This field is optional and numeric. Priority decides the order in which the rule gets applied on transactions.<br>     ruleClause - This field is mandatory and should contain at least one rule<br>     field - The value can be description or amount<br><br>       If the field value is description then,<br>         1. operation - value can be stringEquals or stringContains<br>         2. value - value should be min of 3 and max of 50 characters<br><br>       If the field value is amount then, <br>         1. operation - value can be numberEquals, numberLessThan, numberLessThanEquals, numberGreaterThan or numberGreaterThanEquals<br>         2. value - min value 0 and a max value of 99999999999.99 is allowed<br>The HTTP response code is 201 (Created Successfully).',
      operationId: 'createOrRunTransactionCategorizationRules',
    },
  })
  .put('/transactions/categories/rules/:ruleId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.updateTransactionCategorizationRuleParams,
    body: 'TransactionCategorizationRuleRequest',
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'Update Transaction Categorization Rule',
      description:
        'The update transaction categorization rule service is used to update a categorization rule for both system-defined category as well as user-defined category.<br>ruleParam JSON input should be as explained in the create transaction categorization rule service.<br>The HTTP response code is 204 (Success without content).<br>',
      operationId: 'updateTransactionCategorizationRule',
    },
  })
  .post('/transactions/categories/rules/:ruleId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.runTransactionCategorizationRuleParams,
    query: TransactionsModel.runTransactionCategorizationRuleQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'Run Transaction Categorization Rule',
      description:
        'The run transaction categorization rule service is used to run a rule on transactions, to categorize the transactions.<br>The HTTP response code is 204 (Success with no content).<br>',
      operationId: 'runTransactionCategorizationRule',
    },
  })
  .delete('/transactions/categories/rules/:ruleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.deleteTransactionCategorizationRuleParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'Delete Transaction Categorization Rule',
      description:
        'The delete transaction categorization rule service is used to delete the given user-defined transaction categorization rule for both system-defined category as well as user-defined category.<br>This will delete all the corresponding rule clauses associated with the rule.<br>The HTTP response code is 204 (Success without content).<br>',
      operationId: 'deleteTransactionCategorizationRule',
    },
  })
  .get('/transactions/categories/txnRules', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'Get Transaction Categorization Rules',
      description:
        'The get transaction categorization rule service is used to get all the categorization rules.<br>',
      operationId: 'getTransactionCategorizationRules',
    },
  })
  .delete('/transactions/categories/:categoryId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.deleteTransactionCategoryParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'Delete Category',
      description:
        'The delete transaction categories service is used to delete the given user-defined category.<br>The HTTP response code is 204 (Success without content).<br>',
      operationId: 'deleteTransactionCategory',
    },
  })
  .get('/transactions/count', ({ query }) => { throw new Error('Not implemented') }, {
    query: TransactionsModel.getTransactionsCountQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'Get Transactions Count',
      description:
        'The count service provides the total number of transactions for a specific user depending on the input parameters passed.<br>If you are implementing pagination for transactions, call this endpoint before calling GET /transactions to know the number of transactions that are returned for the input parameters passed.<br>The functionality of the input parameters remains the same as that of the GET /transactions endpoint.<br>',
      operationId: 'getTransactionsCount',
    },
  })
  .put('/transactions/:transactionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.updateTransactionParams,
    body: 'TransactionRequest',
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'Update Transaction',
      description:
        'The update transaction service is used to update the category,consumer description, memo for a transaction.<br>The HTTP response code is 204 (Success without content).<br>',
      operationId: 'updateTransaction',
    },
  })
