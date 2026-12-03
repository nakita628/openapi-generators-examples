import { Elysia, t } from 'elysia'
import { ActionEnablevgwroutepropagationModel } from './model'

export const actionEnablevgwroutepropagation = new Elysia()
  .get('/#Action=EnableVgwRoutePropagation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnablevgwroutepropagationModel.GET_EnableVgwRoutePropagationQuery,
    headers: ActionEnablevgwroutepropagationModel.GET_EnableVgwRoutePropagationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Enables a virtual private gateway (VGW) to propagate routes to the specified route table of a VPC.',
      operationId: 'GET_EnableVgwRoutePropagation',
    },
  })
  .post('/#Action=EnableVgwRoutePropagation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnablevgwroutepropagationModel.POST_EnableVgwRoutePropagationQuery,
    headers: ActionEnablevgwroutepropagationModel.POST_EnableVgwRoutePropagationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Enables a virtual private gateway (VGW) to propagate routes to the specified route table of a VPC.',
      operationId: 'POST_EnableVgwRoutePropagation',
    },
  })
