import { Elysia, t } from 'elysia'
import {
  AccountCurrencySchema,
  BankCountryCodeSchema,
  BeneficiaryAddressSchema,
  CounterpartySchema,
  CounterpartyAccountSchema,
  CounterpartyAddressSchema,
  CounterpartyCardSchema,
  CounterpartyErrorSchema,
  CounterpartyErrorParamsSchema,
  CountryCodeSchema,
  CountryCodeCardSchema,
  CreateCounterpartyRequestSchema,
  CurrencySchema,
  ErrorSchema,
  IndividualNameSchema,
  ProfileTypeSchema,
} from '../../components/schemas'
import { CounterpartyModel } from './model'

export const counterparty = new Elysia()
  .model({
    AccountCurrency: AccountCurrencySchema,
    BankCountryCode: BankCountryCodeSchema,
    BeneficiaryAddress: BeneficiaryAddressSchema,
    Counterparty: CounterpartySchema,
    CounterpartyAccount: CounterpartyAccountSchema,
    CounterpartyAddress: CounterpartyAddressSchema,
    CounterpartyCard: CounterpartyCardSchema,
    CounterpartyError: CounterpartyErrorSchema,
    CounterpartyErrorParams: CounterpartyErrorParamsSchema,
    CountryCode: CountryCodeSchema,
    CountryCodeCard: CountryCodeCardSchema,
    CreateCounterpartyRequest: CreateCounterpartyRequestSchema,
    Currency: CurrencySchema,
    Error: ErrorSchema,
    IndividualName: IndividualNameSchema,
    ProfileType: ProfileTypeSchema,
  })
  .post('/counterparty', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CounterpartyModel.addCounterpartyHeaders,
    body: 'CreateCounterpartyRequest',
    response: {
      200: 'Counterparty',
      400: 'Error',
      404: 'Error',
      422: 'CounterpartyError',
      default: 'Error',
    },
    detail: {
      tags: ['Counterparties'],
      summary: 'Create a counterparty',
      description:
        "Create a new counterparty to transact with.\n\n### Revtags in Sandbox\n\nIn the Sandbox environment, you cannot add real people and businesses as Revolut counterparties.\nTo help you simulate adding counterparties using Revtag, we created some test accounts of profile type `personal` that you can use.\n\n<details id='test-accounts-for-sandbox'>\n  <summary> \n  <b>Test accounts for Sandbox</b>\n  </summary>\n\n  To add a counterparty via Revtag, use one of these pairs for the `name` and `revtag` fields respectively:\n  - `Test User 1` & `john1pvki`\n  - `Test User 2` & `john2pvki`\n  -    ...\n  - `Test User 9` & `john9pvki`\n\n</details>\n\n### Address field recommendations\n\nSome payment rails may have stricter requirements regarding the `address` field – for example, by also requiring the `region` field.  \nThis is why we recommend that you use **all** available address fields (including `street_line1`, `region` and `city`) when creating a counterparty.\n\nThis significantly reduces the risk of any disruption to payments made via the API.\n\n### Multiple counterparties with the same details\n\nYou cannot create multiple counterparties with the same Revtag.\nThis restriction does not apply to other details. \nFor example:\n- **Revtag**: If you've already added `johnsmith` as a Revolut counterparty, you can't add another counterparty with the `johnsmith` Revtag.\n  If you try to do so, you'll get an error.\n- **Other details**: If you've added John Smith as an individual UK counterparty using GBP with `sort_code=54-01-05` and `account_no=12345678`, you can still use the same details to create another counterparty.\n\n### Counterparty name\n\nWhen creating a counterparty, ensure that you use the correct field to define the counterparty's name.\n\n<table>\n  <thead>\n    <tr>\n      <th rowSpan=\"2\"> Counterparty type</th>\n      <th colSpan=\"2\">Name field to use when added with:</th>\n    </tr>\n    <tr>\n      <th>Revtag</th>\n      <th>Other details</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th>Individual</th>\n      <td><code>name</code> (string)</td>\n      <td><code>individual_name</code> (<b>object</b> with string subfields for first and last name)</td>\n    </tr>\n    <tr>\n      <th>Company</th>\n      <td><code>name</code> (string)</td>\n      <td><code>company_name</code> (string)</td>\n    </tr>\n  </tbody>\n</table>\n\n---\n\nFor more information, see the guides: [Create a counterparty](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/create-a-counterparty).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Write | `counterparties:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'addCounterparty',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'WRITE'] }],
    },
  })
  .get('/counterparty/:counterparty_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CounterpartyModel.getCounterpartyParams,
    headers: CounterpartyModel.getCounterpartyHeaders,
    response: { 200: 'Counterparty', default: 'Error' },
    detail: {
      tags: ['Counterparties'],
      summary: 'Retrieve a counterparty',
      description:
        'Get the information about a specific counterparty by ID.\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Read | `counterparties:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getCounterparty',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .delete('/counterparty/:counterparty_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CounterpartyModel.deleteCounterpartyParams,
    headers: CounterpartyModel.deleteCounterpartyHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Counterparties'],
      summary: 'Delete a counterparty',
      description:
        'Delete a counterparty with the given ID. When a counterparty is deleted, you cannot make any payments to the counterparty.\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Write | `counterparties:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'deleteCounterparty',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'WRITE'] }],
    },
  })
