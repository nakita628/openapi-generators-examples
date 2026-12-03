import { Elysia, t } from 'elysia'
import { ActionModifyprivatednsnameoptionsModel } from './model'

export const actionModifyprivatednsnameoptions = new Elysia()
  .get('/#Action=ModifyPrivateDnsNameOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyprivatednsnameoptionsModel.GET_ModifyPrivateDnsNameOptionsQuery,
    headers: ActionModifyprivatednsnameoptionsModel.GET_ModifyPrivateDnsNameOptionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the options for instance hostnames for the specified instance.',
      operationId: 'GET_ModifyPrivateDnsNameOptions',
    },
  })
  .post('/#Action=ModifyPrivateDnsNameOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyprivatednsnameoptionsModel.POST_ModifyPrivateDnsNameOptionsQuery,
    headers: ActionModifyprivatednsnameoptionsModel.POST_ModifyPrivateDnsNameOptionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the options for instance hostnames for the specified instance.',
      operationId: 'POST_ModifyPrivateDnsNameOptions',
    },
  })
