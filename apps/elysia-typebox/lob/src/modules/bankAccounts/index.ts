import { Elysia, t } from 'elysia'
import {
  BankAccountSchema,
  BankAccountBaseSchema,
  BankAccountVerifySchema,
  BankDeletionSchema,
  BankIdSchema,
  BankIdNoDescriptionSchema,
  CentsSchema,
  CountSchema,
  DateCreatedSchema,
  DateFilterSchema,
  DateModifiedSchema,
  DeletedSchema,
  ErrorSchema,
  FailureStatusCodeSchema,
  ListSchema,
  LobBaseSchema,
  MetadataSchema,
  ObjectSchema,
  ResourceDescriptionSchema,
  SignedLinkSchema,
} from '../../components/schemas'
import { BankAccountsModel } from './model'

export const bankAccounts = new Elysia()
  .model({
    BankAccount: BankAccountSchema,
    BankAccountBase: BankAccountBaseSchema,
    BankAccountVerify: BankAccountVerifySchema,
    BankDeletion: BankDeletionSchema,
    BankId: BankIdSchema,
    BankIdNoDescription: BankIdNoDescriptionSchema,
    Cents: CentsSchema,
    Count: CountSchema,
    DateCreated: DateCreatedSchema,
    DateFilter: DateFilterSchema,
    DateModified: DateModifiedSchema,
    Deleted: DeletedSchema,
    Error: ErrorSchema,
    FailureStatusCode: FailureStatusCodeSchema,
    List: ListSchema,
    LobBase: LobBaseSchema,
    Metadata: MetadataSchema,
    Object: ObjectSchema,
    ResourceDescription: ResourceDescriptionSchema,
    SignedLink: SignedLinkSchema,
  })
  .post('/bank_accounts/:bank_id/verify', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BankAccountsModel.bank_account_verifyParams,
    body: 'BankAccountVerify',
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Bank Accounts'],
      summary: 'Verify',
      description:
        "Verify a bank account in order to create a check.\n\nCheck the `microdeposit_type` field returned by `GET /v1/bank_accounts/:id` to determine which parameter to submit:\n- `amounts` — provide the two microdeposit amounts (in cents) that appeared\n  in the bank account statement.\n\n- `descriptor_code` — provide the 6-character code (beginning with `SM`)\n  from the bank statement descriptor of the single $0.01 microdeposit.\n\n\nSubmitting the wrong parameter type for the account's `microdeposit_type` will return an error.",
      operationId: 'bank_account_verify',
    },
  })
  .get('/bank_accounts/:bank_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BankAccountsModel.bank_account_retrieveParams,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Bank Accounts'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing bank account. You need only supply the unique bank account identifier that was returned upon bank account creation.',
      operationId: 'bank_account_retrieve',
    },
  })
  .delete('/bank_accounts/:bank_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BankAccountsModel.bank_account_deleteParams,
    response: { 200: 'BankDeletion', default: 'Error' },
    detail: {
      tags: ['Bank Accounts'],
      summary: 'Delete',
      description: 'Permanently deletes a bank account. It cannot be undone.',
      operationId: 'bank_account_delete',
    },
  })
  .get('/bank_accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: BankAccountsModel.bank_accounts_listQuery,
    response: { 200: BankAccountsModel.bank_accounts_listResponse200, default: 'Error' },
    detail: {
      tags: ['Bank Accounts'],
      summary: 'List',
      description:
        'Returns a list of your bank accounts. The bank accounts are returned sorted by creation date, with the most recently created bank accounts appearing first.',
      operationId: 'bank_accounts_list',
    },
  })
  .post('/bank_accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BankAccountBase',
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Bank Accounts'],
      summary: 'Create',
      description:
        'Creates a new bank account with the provided properties. Bank accounts created in live mode will need to be verified via micro deposits before being able to send live checks. The deposits will appear in the bank account in 2-3 business days and have the description "VERIFICATION".',
      operationId: 'bank_account_create',
    },
  })
