import { Elysia } from 'elysia'
import {
  ModifySubaccountRequestSchema,
  NewSubaccountRequestSchema,
  SubaccountCreateResponseSchema,
  SubaccountResponseSchema,
  SubaccountsAllResponseSchema,
  UnprovisionedErrorResponseSchema,
} from '../../components/schemas'
import { SubaccountsModel } from './model'

export const subaccounts = new Elysia()
  .model({
    ModifySubaccountRequest: ModifySubaccountRequestSchema,
    NewSubaccountRequest: NewSubaccountRequestSchema,
    SubaccountCreateResponse: SubaccountCreateResponseSchema,
    SubaccountResponse: SubaccountResponseSchema,
    SubaccountsAllResponse: SubaccountsAllResponseSchema,
    UnprovisionedErrorResponse: UnprovisionedErrorResponseSchema,
  })
  .get('/:api_key/subaccounts', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubaccountsModel.retrieveSubaccountsListParams,
    response: {
      200: 'SubaccountsAllResponse',
      401: SubaccountsModel.retrieveSubaccountsListResponse401,
      403: 'UnprovisionedErrorResponse',
      404: SubaccountsModel.retrieveSubaccountsListResponse404,
    },
    detail: {
      tags: ['Subaccount Management'],
      summary: 'Retrieve list of subaccounts',
      description: 'Get the information of all the subaccounts owned by the primary account.\n',
      operationId: 'retrieveSubaccountsList',
      security: [{ basicAuth: [] }],
    },
  })
  .post('/:api_key/subaccounts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SubaccountsModel.createSubAccountParams,
    body: 'NewSubaccountRequest',
    response: {
      200: 'SubaccountCreateResponse',
      401: SubaccountsModel.createSubAccountResponse401,
      403: 'UnprovisionedErrorResponse',
      404: SubaccountsModel.createSubAccountResponse404,
      422: SubaccountsModel.createSubAccountResponse422,
    },
    detail: {
      tags: ['Subaccount Management'],
      summary: 'Create subaccount',
      description: 'Create a subaccount for a given primary account.\n',
      operationId: 'createSubAccount',
      security: [{ basicAuth: [] }],
    },
  })
  .get('/:api_key/subaccounts/:subaccount_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubaccountsModel.retrieveSubaccountParams,
    response: {
      200: 'SubaccountResponse',
      401: SubaccountsModel.retrieveSubaccountResponse401,
      403: 'UnprovisionedErrorResponse',
      404: SubaccountsModel.retrieveSubaccountResponse404,
    },
    detail: {
      tags: ['Subaccount Management'],
      summary: 'Retrieve a subaccount',
      description: 'Get the information of a subaccount specified with its API key.\n',
      operationId: 'retrieveSubaccount',
      security: [{ basicAuth: [] }],
    },
  })
  .patch('/:api_key/subaccounts/:subaccount_key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SubaccountsModel.modifySubaccountParams,
    body: 'ModifySubaccountRequest',
    response: {
      200: 'SubaccountResponse',
      401: SubaccountsModel.modifySubaccountResponse401,
      403: 'UnprovisionedErrorResponse',
      404: SubaccountsModel.modifySubaccountResponse404,
      422: SubaccountsModel.modifySubaccountResponse422,
    },
    detail: {
      tags: ['Subaccount Management'],
      summary: 'Modify a subaccount',
      description: 'Change one or more properties of a subaccount.\n',
      operationId: 'modifySubaccount',
      security: [{ basicAuth: [] }],
    },
  })
