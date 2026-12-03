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
  GrantBlockSchema,
  LedgerAccountBalanceSchema,
  LedgerEntrySchema,
  LedgerOperationSchema,
} from '../../components/schemas'
import { LedgerOperationsModel } from './model'

export const ledgerOperations = new Elysia()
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
    GrantBlock: GrantBlockSchema,
    LedgerAccountBalance: LedgerAccountBalanceSchema,
    LedgerEntry: LedgerEntrySchema,
    LedgerOperation: LedgerOperationSchema,
  })
  .post('/ledger_operations/release_authorization', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: LedgerOperationsModel.release_authorizationHeaders,
    body: LedgerOperationsModel.release_authorizationBody,
    response: {
      200: LedgerOperationsModel.release_authorizationResponse200,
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
      tags: ['ledger_operations'],
      summary: 'Release authorization',
      description:
        'The release_authorization operation releases previously held credits back to the usable balance, effectively canceling an existing authorization (hold).  \n**API Behavior**\n\n* Reverses an earlier `authorize` operation.\n* Moves credits from held (reserved) → usable balance.\n* No consumption occurs as part of this operation.\n* Always releases the entire remaining held amount; partial releases are not supported.\n* Once released, the hold is considered closed.  \n**Requirements**\n\nRequires the `authorization_id` of the original authorize request.  \n**Business Use Cases**\n\nCancellation flows\nWhen an authorized action is no longer needed.\n\nFailure recovery\nDownstream processing fails after authorization.\n\nTimeout handling\nManual alternative to auto-release on hold expiry.  \n**Usage**\n\nEnsures held credits are fully returned to the usable balance, preventing funds from remaining locked.\n\nThe response returns `ledger_operations` (and, for compatibility, a deprecated singular `ledger_operation`), the updated `ledger_account_balance`, the affected `grant_blocks`, and the `ledger_entries` recorded by this operation.\n',
      operationId: 'release_authorization',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/ledger_operations/capture', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: LedgerOperationsModel.captureHeaders,
    body: LedgerOperationsModel.captureBody,
    response: {
      200: LedgerOperationsModel.captureResponse200,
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
      tags: ['ledger_operations'],
      summary: 'Capture',
      description:
        'The capture operation immediately consumes credits for a completed action.  \n**Behavior**\n\n* Credits are directly moved from usable → consumed.\n* No intermediate hold or reservation is created.  \n**Usage**\n\nIdeal for simple, immediate consumption scenarios where there is no need for multi-step confirmation or concurrency control.\n\nThe response returns `ledger_operations` (and, for compatibility, a deprecated singular `ledger_operation`), the updated `ledger_account_balance`, the affected `grant_blocks`, and the `ledger_entries` recorded by this operation.\n',
      operationId: 'capture',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/ledger_operations/allocate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: LedgerOperationsModel.allocateHeaders,
    body: LedgerOperationsModel.allocateBody,
    response: {
      200: LedgerOperationsModel.allocateResponse200,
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
      tags: ['ledger_operations'],
      summary: 'Allocate',
      description:
        "The allocate operation allocates credit grants to a subscription's provisioned balance.  \n**Behavior**\n\n* Allocates the specified `amount` to the subscription's provisioned balance for the given `unit_id`.\n* Creates one [grant block](/docs/api/grant_blocks) to track the credit-grant lifecycle, including balance, holds, expiry, and rollover.\n* Creates a [ledger operation](/docs/api/ledger_operations) of type `allocation` to record the movement of credit grants.  \n**Usage**\n\nUse this operation to allocate ad-hoc credit grants to a subscription --- for example, to reward subscribers with bonus credit grants or compensate for service disruptions.\n\nThe response returns the created `ledger_operations`, the updated `ledger_account_balance`, the created `grant_blocks`, and the `ledger_entries` recorded by this operation.\n",
      operationId: 'allocate',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/ledger_operations/authorize', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: LedgerOperationsModel.authorizeHeaders,
    body: LedgerOperationsModel.authorizeBody,
    response: {
      200: LedgerOperationsModel.authorizeResponse200,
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
      tags: ['ledger_operations'],
      summary: 'Authorize',
      description:
        'Reserves credit grants at the time of request for later finalization via `capture_authorization` or `release_authorization`.\n\nUse this operation when the final amount is unknown while a job is in progress, or when multiple concurrent operations or users draw from the same credit pool. Authorization holds credits during an operation so concurrent requests cannot spend the same held credits. When the job begins, credits move from the usable balance to a held state. When the job completes, `capture_authorization` converts the captured amount from held credits into consumed credits and releases any unused held credits.  \n**API Behavior**\n\n* Moves credits from usable balance → held (reserved) state.\n* No consumption occurs at this stage; only reservation.\n* Final state is determined later:\n  * `capture_authorization`: converts held credits into consumed.\n* `release_authorization`: returns held credits to usable balance.  \n**Reserved Credits Behavior**\n\n* Held credits are not consumable by other operations.\n* Held credits are not counted as used until captured.\n* Unreleased holds are automatically returned to usable balance upon expiry.\n\n**Use Cases**\n\n* Concurrency control\n* Prevents concurrent operations from spending the same held credits.\n* Ensures credits are reserved for a specific flow while other requests see reduced availability.\n* The final captured amount may be unknown while a job is in progress, but the authorize request still requires an `amount` to reserve credits. Authorization holds those credits until the job completes.\n\nTwo-step workflows\nSupports "check now, finalize later" flows. When the job begins, authorization reserves credits. When the job completes, `capture_authorization` uses the original `authorization_id`, converts only the captured amount into consumed credits, and releases any unused held credits.\n\nThe response returns `ledger_operations` (and, for compatibility, a deprecated singular `ledger_operation`), the updated `ledger_account_balance`, the affected `grant_blocks`, and the `ledger_entries` recorded by this operation.\n',
      operationId: 'authorize',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/ledger_operations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: LedgerOperationsModel.list_ledger_operationsQuery,
    headers: LedgerOperationsModel.list_ledger_operationsHeaders,
    response: {
      200: LedgerOperationsModel.list_ledger_operationsResponse200,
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
      tags: ['ledger_operations'],
      summary: 'List ledger operations',
      description:
        'Returns a list of operations meeting all the conditions specified in the filter parameters below.\n',
      operationId: 'list_ledger_operations',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/ledger_operations/capture_authorization', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: LedgerOperationsModel.capture_authorizationHeaders,
    body: LedgerOperationsModel.capture_authorizationBody,
    response: {
      200: LedgerOperationsModel.capture_authorizationResponse200,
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
      tags: ['ledger_operations'],
      summary: 'Capture authorization',
      description:
        'The capture_authorization operation finalizes a previously created hold by converting reserved credits into consumed credits.  \n**API Behavior**\n\n* Completes an earlier authorize operation.\n* Moves credits from held (reserved) → consumed (debited).\n* Any unused portion of the hold is automatically released back to the usable balance.\n* Once fully captured (and remainder released, if any), the hold is considered closed.  \n**Requirement**\n\nRequires the `authorization_id` (i.e., the `ledger_operation_id` of the original authorize operation).  \n**Note**\n\n* In case of a partial capture (where the amount held in the authorize call is greater than the amount in the capture call), the remaining held credits are released via a separate internal release operation.\n* This internal operation is not included in the immediate response, but is visible via the list operations API.\n* The internal release will have a different `ledger_operation_id` (system-generated), but will share the same `authorization_id` as the capture operation for correlation.\n\nThe response returns `ledger_operations` (and, for compatibility, a deprecated singular `ledger_operation`), the updated `ledger_account_balance`, the affected `grant_blocks`, and the `ledger_entries` recorded by this operation.\n',
      operationId: 'capture_authorization',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/ledger_operations/:ledger-operation-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: LedgerOperationsModel.retrieve_ledger_operationParams,
    headers: LedgerOperationsModel.retrieve_ledger_operationHeaders,
    response: {
      200: LedgerOperationsModel.retrieve_ledger_operationResponse200,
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
      tags: ['ledger_operations'],
      summary: 'Retrieve ledger operation',
      description: 'Returns the details of a specific ledger operation by its unique identifier.\n',
      operationId: 'retrieve_ledger_operation',
      security: [{ BasicAuth: [] }],
    },
  })
