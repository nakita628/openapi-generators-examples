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
  CustomerSchema,
  VirtualBankAccountSchema,
} from '../../components/schemas'
import { VirtualBankAccountsModel } from './model'

export const virtualBankAccounts = new Elysia()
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
    Customer: CustomerSchema,
    VirtualBankAccount: VirtualBankAccountSchema,
  })
  .post(
    '/virtual_bank_accounts/:virtual-bank-account-id/delete_local',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: VirtualBankAccountsModel.local_delete_a_virtual_bank_accountParams,
      headers: VirtualBankAccountsModel.local_delete_a_virtual_bank_accountHeaders,
      response: {
        200: VirtualBankAccountsModel.local_delete_a_virtual_bank_accountResponse200,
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
        tags: ['virtual_bank_accounts'],
        summary: 'Local delete a virtual bank account',
        description:
          'Deletes virtual bank accounts from Chargebee. Payment method in the payment gateway, and Auto Collection settings in Chargebee are not affected.\n',
        operationId: 'local_delete_a_virtual_bank_account',
        security: [{ BasicAuth: [] }],
      },
    },
  )
  .post('/virtual_bank_accounts/:virtual-bank-account-id/delete', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VirtualBankAccountsModel.delete_a_virtual_bank_accountParams,
    headers: VirtualBankAccountsModel.delete_a_virtual_bank_accountHeaders,
    response: {
      200: VirtualBankAccountsModel.delete_a_virtual_bank_accountResponse200,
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
      tags: ['virtual_bank_accounts'],
      summary: 'Delete a virtual bank account',
      description:
        'Deletes a virtual bank account. If there is no virtual bank account present in the gateway for the customer, this API will return successfully without throwing an error.\n',
      operationId: 'delete_a_virtual_bank_account',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/virtual_bank_accounts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: VirtualBankAccountsModel.list_virtual_bank_accountsQuery,
    headers: VirtualBankAccountsModel.list_virtual_bank_accountsHeaders,
    response: {
      200: VirtualBankAccountsModel.list_virtual_bank_accountsResponse200,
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
      tags: ['virtual_bank_accounts'],
      summary: 'List virtual bank accounts',
      description: 'Lists all the virtual bank accounts.\n',
      operationId: 'list_virtual_bank_accounts',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/virtual_bank_accounts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: VirtualBankAccountsModel.create_a_virtual_bank_accountHeaders,
    body: VirtualBankAccountsModel.create_a_virtual_bank_accountBody,
    response: {
      200: VirtualBankAccountsModel.create_a_virtual_bank_accountResponse200,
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
      tags: ['virtual_bank_accounts'],
      summary: 'Create a virtual bank account',
      description:
        "Creates a virtual bank account for a customer. Email address is mandatory for virtual bank account creation. All notifications related to this virtual bank account will be sent to the email address you specify.  \nCustomer's email and virtual bank accounts will always be in sync.\n",
      operationId: 'create_a_virtual_bank_account',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/virtual_bank_accounts/:virtual-bank-account-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VirtualBankAccountsModel.retrieve_a_virtual_bank_accountParams,
    headers: VirtualBankAccountsModel.retrieve_a_virtual_bank_accountHeaders,
    response: {
      200: VirtualBankAccountsModel.retrieve_a_virtual_bank_accountResponse200,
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
      tags: ['virtual_bank_accounts'],
      summary: 'Retrieve a virtual bank account',
      description: 'Retrieves the virtual bank account identified by the unique identifier.\n',
      operationId: 'retrieve_a_virtual_bank_account',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/virtual_bank_accounts/create_using_permanent_token', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: VirtualBankAccountsModel.create_a_virtual_bank_account_using_permanent_tokenHeaders,
    body: VirtualBankAccountsModel.create_a_virtual_bank_account_using_permanent_tokenBody,
    response: {
      200: VirtualBankAccountsModel.create_a_virtual_bank_account_using_permanent_tokenResponse200,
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
      tags: ['virtual_bank_accounts'],
      summary: 'Create a virtual bank account using permanent token',
      description:
        'Creates a virtual bank account (VBA) for a [customer](/docs/api/customers) using a [permanent token](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/stripe-automated-bank-transfer#supported-token-formats) obtained from a payment gateway.\n\nUse this operation when you have already created a payment source at the gateway and obtained a permanent token (reference ID) for it.  \n\n### Prerequisites \\& Constraints\n\n* The customer must not already have an active VBA for the same [`scheme`](/docs/api/virtual_bank_accounts#scheme). For example, if the customer already has a VBA with `scheme` set to `us_automated_bank_transfer`, you cannot create another VBA with the same scheme.  \n\n### Impacts\n\n**Virtual bank account**  \n* A new virtual bank account resource is created and associated with the customer. The virtual bank account includes details such as bank account number, routing number (or IBAN), bank name, and other payment instructions retrieved from the gateway using the provided reference ID.\n* The [email address](/docs/api/virtual_bank_accounts#email) for the VBA is set at the gateway from the [`customer.email`](/docs/api/customers#email) attribute. Later, if the email address is updated for the customer, the email address for the VBA is also updated.  \n\n### Implementation Notes\n\n* Check if the customer already has a virtual bank account for the same scheme by calling the [List virtual bank accounts API](/docs/api/virtual_bank_accounts/list-virtual-bank-accounts) with the [customer ID](/docs/api/customers/list-customers#list_customers_id) filter. If a virtual bank account exists for the same scheme, the API returns a `payment_method_already_exists` error.\n\n* Validate that the required currency for the scheme is enabled. Use the [List currencies API](/docs/api/currencies/list-currencies) to check if the currency is enabled.\n\n',
      operationId: 'create_a_virtual_bank_account_using_permanent_token',
      security: [{ BasicAuth: [] }],
    },
  })
