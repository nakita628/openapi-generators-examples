import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  ErrorSchema,
  InstitutionSchema,
  ScenarioSchema,
  TransactionAccountSchema,
} from '../../components/schemas'
import { InstitutionsModel } from './model'

export const institutions = new Elysia()
  .model({
    Account: AccountSchema,
    Error: ErrorSchema,
    Institution: InstitutionSchema,
    Scenario: ScenarioSchema,
    TransactionAccount: TransactionAccountSchema,
  })
  .get('/institutions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstitutionsModel.getInstitutionsByIdParams,
    response: { 200: 'Institution', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Institutions'],
      summary: 'Get institution',
      description: 'Gets an institution by its ID.',
      operationId: 'getInstitutionsById',
    },
  })
  .put('/institutions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InstitutionsModel.putInstitutionsByIdParams,
    body: InstitutionsModel.putInstitutionsByIdBody,
    response: { 200: 'Institution', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Institutions'],
      summary: 'Update institution',
      description: 'Updates the title and currency code for an institution.',
      operationId: 'putInstitutionsById',
    },
  })
  .delete('/institutions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InstitutionsModel.deleteInstitutionsByIdParams,
    query: InstitutionsModel.deleteInstitutionsByIdQuery,
    response: { 204: t.Void(), 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Institutions'],
      summary: 'Delete institution',
      description:
        'Deletes an institution and all data within. Alternatively, another institution can be provided to merge the data into to avoid losing it.',
      operationId: 'deleteInstitutionsById',
    },
  })
  .get('/institutions/:id/accounts', ({ params }) => { throw new Error('Not implemented') }, {
    params: InstitutionsModel.getInstitutionsByIdAccountsParams,
    response: {
      200: InstitutionsModel.getInstitutionsByIdAccountsResponse200,
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Accounts'],
      summary: 'List accounts in institution',
      description: 'Lists accounts belonging to an institution by its ID.',
      operationId: 'getInstitutionsByIdAccounts',
    },
  })
