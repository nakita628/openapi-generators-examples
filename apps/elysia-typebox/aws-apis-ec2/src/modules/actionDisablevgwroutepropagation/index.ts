import { Elysia, t } from 'elysia'
import { ActionDisablevgwroutepropagationModel } from './model'

export const actionDisablevgwroutepropagation = new Elysia()
  .get('/#Action=DisableVgwRoutePropagation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisablevgwroutepropagationModel.GET_DisableVgwRoutePropagationQuery,
    headers: ActionDisablevgwroutepropagationModel.GET_DisableVgwRoutePropagationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Disables a virtual private gateway (VGW) from propagating routes to a specified route table of a VPC.',
      operationId: 'GET_DisableVgwRoutePropagation',
    },
  })
  .post('/#Action=DisableVgwRoutePropagation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisablevgwroutepropagationModel.POST_DisableVgwRoutePropagationQuery,
    headers: ActionDisablevgwroutepropagationModel.POST_DisableVgwRoutePropagationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Disables a virtual private gateway (VGW) from propagating routes to a specified route table of a VPC.',
      operationId: 'POST_DisableVgwRoutePropagation',
    },
  })
