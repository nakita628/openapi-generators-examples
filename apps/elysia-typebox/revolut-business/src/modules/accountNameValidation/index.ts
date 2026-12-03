import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ValidateAccountNameRequestSchema,
  ValidateAccountNameResponseSchema,
} from '../../components/schemas'
import { AccountNameValidationModel } from './model'

export const accountNameValidation = new Elysia()
  .model({
    Error: ErrorSchema,
    ValidateAccountNameRequest: ValidateAccountNameRequestSchema,
    ValidateAccountNameResponse: ValidateAccountNameResponseSchema,
  })
  .post('/account-name-validation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AccountNameValidationModel.validateAccountNameHeaders,
    body: 'ValidateAccountNameRequest',
    response: {
      200: 'ValidateAccountNameResponse',
      400: AccountNameValidationModel.validateAccountNameResponse400,
      401: AccountNameValidationModel.validateAccountNameResponse401,
      404: 'Error',
      429: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Counterparties'],
      summary: 'Validate an account name (CoP/VoP)',
      description:
        "Validate a counterparty's account name against their account details when [adding a counterparty](https://developer.revolut.com/docs/api/business#add-counterparty) or [making a transfer](https://developer.revolut.com/docs/api/business#create-payment) to a new or existing counterparty.\n\n:::warning\nThe CoP check is **not** a complete fraud-prevention tool, and it does **not** guarantee the person is who they claim to be.\nIt only confirms that the name and account details your provide match the bank's records.\n\nEven if the counterparty's details match, you should still exercise due caution when transferring funds.\n:::\n\n:::note[Availability & Sandbox behaviour]\n- This feature is only available to businesses in the [supported regions](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services).\n  Additionally, to get access to CoP in the UK, eligible businesses must contact [Revolut API Support](mailto:api-requests@revolut.com).\n- In Sandbox, this feature is only available for **testing**.\n  While **incomplete or invalid requests** will return production-like error responses, **complete and valid requests** in Sandbox do **not** undergo real validation and will always return `cannot_be_checked`.\n:::\n\nThe validation relies on different underlying services, depending on the recipient's payment scheme (region and currency).\nThese factors determine which fields you must provide and what response you get.\n- For examples, refer to the request body samples.\n- For more information, see the guides: [Validate an account name (CoP/VoP)](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Write | `counterparties:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'validateAccountName',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
