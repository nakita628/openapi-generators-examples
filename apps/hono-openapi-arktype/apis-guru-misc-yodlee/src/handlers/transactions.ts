import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TransactionCategorizationRuleSchema,
  TransactionCategorizationRuleRequestSchema,
  TransactionCategorizationRuleResponseSchema,
  TransactionCategoryRequestSchema,
  TransactionCategoryResponseSchema,
  TransactionCountResponseSchema,
  TransactionRequestSchema,
  TransactionResponseSchema,
  UpdateCategoryRequestSchema,
  YodleeErrorSchema,
} from '../components'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    describeRoute({
      deprecated: false,
      description:
        "The Transaction service is used to get a list of transactions for a user.<br>By default, this service returns the last 30 days of transactions from today's date.<br>The keyword parameter performs a contains search on the original, consumer, and simple description attributes, replace the special characters #, &, and + with percent-encoding values %23, %26, and %2B respectively. Eg: for -Debit# , pass the input as -Debit%23.<br>Values for categoryId parameter can be fetched from get transaction category list service.<br> The categoryId is used to filter transactions based on system-defined category as well as user-defined category.<br>User-defined categoryIds should be provided in the filter with the prefix ''U''. E.g. U10002<br>The skip and top parameters are used for pagination. In the skip and top parameters pass the number of records to be skipped and retrieved, respectively. The response header provides the links to retrieve the next and previous set of transactions.<br>Double quotes in the merchant name will be prefixed by backslashes (&#92;) in the response, e.g. Toys \"R\" Us. <br>sourceId is a unique ID that the provider site has assigned to the transaction. The source ID is only available for the pre-populated accounts. Pre-populated accounts are the accounts that the FI customers shares with Yodlee, so that the user does not have to add or aggregate those accounts.<br><br><b>Note</b><li> <a href=\"https://developer.yodlee.com/docs/api/1.1/Transaction_Data_Enrichment\">TDE</a> is made available for bank and card accounts and for the US market only.The address field in the response is available only when the TDE key is turned on.<li>The pagination feature is available by default. If no values are passed in the skip and top parameters, the API will only return the first 500 transactions.<li>This service supports the localization feature and accepts locale as a header parameter.<br>",
      operationId: 'getTransactions',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': { schema: resolver(TransactionResponseSchema) },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json;charset=UTF-8': { schema: resolver(YodleeErrorSchema) } },
          description:
            'Y800 : Invalid value for baseType<br>Y800 : Invalid value for fromDate<br>Y800 : Invalid value for category<br>Y800 : Invalid value for toDate<br>Y800 : Invalid value for container<br>Y809 : Invalid date range<br>Y804 : Permitted values of top between 1 - 500<br>Y805 : Multiple containers not supported<br>Y800 : Invalid value for transaction type<br>Y824 : The maximum number of accountIds permitted is 100<br>Y824 : The maximum number of categoryIds permitted is 100<br>Y824 : The maximum number of highLevelCategoryIds permitted is 100<br>Y848 : detailCategoryId cannot be provided as input, as the detailedCategory feature is not enabled<br>Y823 : detailCategoryId is not for applicable containers other than bank and card<br>Y824 : The maximum number of detailCategoryIds permitted is 100<br>Y800 : Invalid value for detailCategoryId',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Get Transactions',
      tags: ['Transactions'],
    }),
    validator(
      'query',
      type({
        'accountId?': 'string',
        'baseType?': 'string',
        'categoryId?': 'string',
        'categoryType?': 'string',
        'container?': 'string',
        'detailCategoryId?': 'string',
        'fromDate?': 'string',
        'highLevelCategoryId?': 'string',
        'keyword?': 'string',
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'toDate?': 'string',
        'top?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/categories',
    describeRoute({
      deprecated: false,
      description:
        'The categories service returns the list of available transaction categories.<br>High level category is returned in the response only if it is opted by the customer.<br>When invoked by passing the cobrand session or admin access token, this service returns the supported transaction categories at the cobrand level. <br>When invoked by passing the cobrand session and the user session or user access token, this service returns the transaction categories <br>along with user-defined categories.<br>Double quotes in the user-defined category name will be prefixed by backslashes (&#92;) in the response, <br>e.g. Toys "R" Us.<br/>Source and id are the primary attributes of the category entity.<br><br><b>Note:</b><li>This service supports the localization feature and accepts locale as a header parameter.</li>',
      operationId: 'getTransactionCategories',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(TransactionCategoryResponseSchema),
            },
          },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Get Transaction Category List',
      tags: ['Transactions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transactions/categories',
    describeRoute({
      deprecated: false,
      description:
        'The update transaction categories service is used to update the transaction category name<br>for a high level category, a system-defined category and a user-defined category.<br>The renamed category can be set back to the original name by passing an empty string for categoryName.<br>The categoryName can accept minimum of 1, maximum of 50 alphanumeric or special characters.<br>The HTTP response code is 204 (Success without content).<br>',
      operationId: 'updateTransactionCategory',
      responses: {
        '204': { content: {}, description: 'Updated Successfully' },
        '400': {
          content: { 'application/json;charset=UTF-8': { schema: resolver(YodleeErrorSchema) } },
          description:
            'Y800 : Invalid value for categoryParam<br>Y800 : Invalid value for source<br>Y801 : Invalid length for categoryName. Min 1 and max 50 is required<br>Y803 : id required<br>Y811 : categoryName value already exists',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Update Category',
      tags: ['Transactions'],
    }),
    validator('json', UpdateCategoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/categories',
    describeRoute({
      deprecated: false,
      description:
        'The create transaction categories service is used to create user-defined categories for a system-defined category.<br>The parentCategoryId is the system-defined category id.This can be retrieved using get transaction categories service.<br>The categoryName can accept minimum of 1, maximum of 50 alphanumeric or special characters.<br>The HTTP response code is 201 (Created successfully).<br>',
      operationId: 'createTransactionCategory',
      responses: {
        '201': { content: {}, description: 'Created Successfully' },
        '400': {
          content: { 'application/json;charset=UTF-8': { schema: resolver(YodleeErrorSchema) } },
          description:
            'Y800 : Invalid value for categoryParam<br>Y800 : Invalid value for source<br>Y801 : Invalid length for categoryName. Min 1 and max 50 is required<br>Y803 : parentCategoryId required<br>Y811 : categoryName value already exists',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Create Category',
      tags: ['Transactions'],
    }),
    validator('json', TransactionCategoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/categories/rules',
    describeRoute({
      deprecated: true,
      description:
        'The get transaction categorization rule service is used to get all the categorization rules.<br>',
      operationId: 'getTransactionCategorizationRulesDeprecated',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(type(TransactionCategorizationRuleSchema).array()),
            },
          },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Get Transaction Categorization Rules',
      tags: ['Transactions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/categories/rules',
    describeRoute({
      deprecated: false,
      description:
        'The Create or Run Transaction Categorization Rule endpoint is used to: <br>Create transaction categorization rules for both system and user-defined categories.<br>Run all the transaction categorization rules to categorize transactions by calling the endpoint with action=run as the query parameter. <br><br>The input body parameters to create transaction categorization rules follow:<br>     categoryId - This field is mandatory and numeric<br>     priority - This field is optional and numeric. Priority decides the order in which the rule gets applied on transactions.<br>     ruleClause - This field is mandatory and should contain at least one rule<br>     field - The value can be description or amount<br><br>       If the field value is description then,<br>         1. operation - value can be stringEquals or stringContains<br>         2. value - value should be min of 3 and max of 50 characters<br><br>       If the field value is amount then, <br>         1. operation - value can be numberEquals, numberLessThan, numberLessThanEquals, numberGreaterThan or numberGreaterThanEquals<br>         2. value - min value 0 and a max value of 99999999999.99 is allowed<br>The HTTP response code is 201 (Created Successfully).',
      operationId: 'createOrRunTransactionCategorizationRules',
      responses: {
        '201': { content: {}, description: 'Created Successfully' },
        '204': { content: {}, description: 'No Content' },
        '400': {
          content: { 'application/json;charset=UTF-8': { schema: resolver(YodleeErrorSchema) } },
          description:
            'Y806 : Invalid input<br>Y400 : Rule already exists. Rule should be unique in terms of combination of description and amount',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Create or Run Transaction Categorization Rule',
      tags: ['Transactions'],
    }),
    validator('query', type({ 'action?': 'string', 'ruleParam?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transactions/categories/rules/:ruleId',
    describeRoute({
      deprecated: false,
      description:
        'The update transaction categorization rule service is used to update a categorization rule for both system-defined category as well as user-defined category.<br>ruleParam JSON input should be as explained in the create transaction categorization rule service.<br>The HTTP response code is 204 (Success without content).<br>',
      operationId: 'updateTransactionCategorizationRule',
      responses: {
        '204': { content: {}, description: 'Updated Successfully' },
        '400': {
          content: { 'application/json;charset=UTF-8': { schema: resolver(YodleeErrorSchema) } },
          description: 'Y800 : Invalid value for ruleId<br>Y806 : Invalid input',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Update Transaction Categorization Rule',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      type({
        ruleId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', TransactionCategorizationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/categories/rules/:ruleId',
    describeRoute({
      deprecated: false,
      description:
        'The run transaction categorization rule service is used to run a rule on transactions, to categorize the transactions.<br>The HTTP response code is 204 (Success with no content).<br>',
      operationId: 'runTransactionCategorizationRule',
      responses: {
        '204': { content: {}, description: 'Run Successfully' },
        '400': {
          content: { 'application/json;charset=UTF-8': { schema: resolver(YodleeErrorSchema) } },
          description:
            'Y800 : Invalid value for ruleId<br>Y400 : Categorization already in progress',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Run Transaction Categorization Rule',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      type({
        ruleId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('query', type({ action: "'run'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/categories/rules/:ruleId',
    describeRoute({
      deprecated: false,
      description:
        'The delete transaction categorization rule service is used to delete the given user-defined transaction categorization rule for both system-defined category as well as user-defined category.<br>This will delete all the corresponding rule clauses associated with the rule.<br>The HTTP response code is 204 (Success without content).<br>',
      operationId: 'deleteTransactionCategorizationRule',
      responses: {
        '204': { content: {}, description: 'Deleted Successfully' },
        '400': {
          content: { 'application/json;charset=UTF-8': { schema: resolver(YodleeErrorSchema) } },
          description: 'Y800 : Invalid value for ruleId',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Delete Transaction Categorization Rule',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      type({
        ruleId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/categories/txnRules',
    describeRoute({
      deprecated: false,
      description:
        'The get transaction categorization rule service is used to get all the categorization rules.<br>',
      operationId: 'getTransactionCategorizationRules',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(TransactionCategorizationRuleResponseSchema),
            },
          },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Get Transaction Categorization Rules',
      tags: ['Transactions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/categories/:categoryId',
    describeRoute({
      deprecated: false,
      description:
        'The delete transaction categories service is used to delete the given user-defined category.<br>The HTTP response code is 204 (Success without content).<br>',
      operationId: 'deleteTransactionCategory',
      responses: {
        '204': { content: {}, description: 'Deleted Successfully' },
        '400': {
          content: { 'application/json;charset=UTF-8': { schema: resolver(YodleeErrorSchema) } },
          description: 'Y800 : Invalid value for categoryId',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Delete Category',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      type({
        categoryId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/count',
    describeRoute({
      deprecated: false,
      description:
        'The count service provides the total number of transactions for a specific user depending on the input parameters passed.<br>If you are implementing pagination for transactions, call this endpoint before calling GET /transactions to know the number of transactions that are returned for the input parameters passed.<br>The functionality of the input parameters remains the same as that of the GET /transactions endpoint.<br>',
      operationId: 'getTransactionsCount',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': { schema: resolver(TransactionCountResponseSchema) },
          },
          description: 'OK',
        },
        '400': {
          content: { 'application/json;charset=UTF-8': { schema: resolver(YodleeErrorSchema) } },
          description:
            'Y800 : Invalid value for detailCategoryId<br>Y848 : detailCategoryId cannot be provided as input, as the detailedCategory feature is not enabled<br>Y823 : detailCategoryId is not applicable for containers other than bank and card<br>Y824 : The maximum number of detailCategoryIds permitted is 100<br>',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Get Transactions Count',
      tags: ['Transactions'],
    }),
    validator(
      'query',
      type({
        'accountId?': 'string',
        'baseType?': 'string',
        'categoryId?': 'string',
        'categoryType?': 'string',
        'container?': 'string',
        'detailCategoryId?': 'string',
        'fromDate?': 'string',
        'highLevelCategoryId?': 'string',
        'keyword?': 'string',
        'toDate?': 'string',
        'type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transactions/:transactionId',
    describeRoute({
      deprecated: false,
      description:
        'The update transaction service is used to update the category,consumer description, memo for a transaction.<br>The HTTP response code is 204 (Success without content).<br>',
      operationId: 'updateTransaction',
      responses: {
        '204': { content: {}, description: 'Updated Successfully' },
        '400': {
          content: { 'application/json;charset=UTF-8': { schema: resolver(YodleeErrorSchema) } },
          description:
            'Y812 : Required field -container missing in the transactionParam parameter input<br>Y800 : Invalid value for transactionId<br>Y800 : Invalid value for categoryId<br>Y868 : No action is allowed, as the data is being migrated to the Open Banking provider<br>',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Update Transaction',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      type({
        transactionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', TransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
