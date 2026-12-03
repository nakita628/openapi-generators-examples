import { Elysia, t } from 'elysia'
import { ArrModel } from './model'

export const arr = new Elysia().get('/arr', () => { throw new Error('Not implemented') }, {
  response: {
    200: ArrModel.listArrInstancesResponse200,
    401: t.Void(),
    403: ArrModel.listArrInstancesResponse403,
  },
  detail: {
    tags: ['Arr'],
    summary: 'List Arr Instances',
    description:
      'Returns all Arr instances (Radarr/Sonarr) with secrets stripped.\n\n**Use cases:**\n- Dashboard widgets showing connected instances\n- Automation scripts checking instance state\n- Prerequisite checks (e.g. onboarding)\n\n**Behavior:**\n- Returns an empty array if no instances are connected\n- The `api_key`, `basic_auth_username`, and `basic_auth_password` fields are never included\n',
    operationId: 'listArrInstances',
  },
})
