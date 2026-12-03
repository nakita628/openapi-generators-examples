import { Elysia, t } from 'elysia'
import { ErrorSchema, HookSchema, HookTypeSchema } from '../../components/schemas'
import { HooksModel } from './model'

export const hooks = new Elysia()
  .model({ Error: ErrorSchema, Hook: HookSchema, HookType: HookTypeSchema })
  .get('/hooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: HooksModel.listHooksBySiteIdQuery,
    response: { 200: HooksModel.listHooksBySiteIdResponse200, default: 'Error' },
    detail: {
      tags: ['hook'],
      summary: "List a site's outgoing hooks",
      description:
        'Returns the outgoing hooks for a site. Pass `form_id` or `event` to filter the results.',
      operationId: 'listHooksBySiteId',
    },
  })
  .post('/hooks', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: HooksModel.createHookBySiteIdQuery,
    body: 'Hook',
    response: { 201: 'Hook', default: 'Error' },
    detail: {
      tags: ['hook'],
      summary: 'Create an outgoing hook',
      operationId: 'createHookBySiteId',
    },
  })
  .get('/hooks/:hook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: HooksModel.getHookParams,
    response: { 200: 'Hook', default: 'Error' },
    detail: { tags: ['hook'], summary: 'Get an outgoing hook', operationId: 'getHook' },
  })
  .put('/hooks/:hook_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: HooksModel.updateHookParams,
    body: 'Hook',
    response: { 200: 'Hook', default: 'Error' },
    detail: { tags: ['hook'], summary: 'Update an outgoing hook', operationId: 'updateHook' },
  })
  .delete('/hooks/:hook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: HooksModel.deleteHookParams,
    response: { 204: t.Void() },
    detail: { tags: ['hook'], summary: 'Delete an outgoing hook', operationId: 'deleteHook' },
  })
  .post('/hooks/:hook_id/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: HooksModel.enableHookParams,
    response: { 200: 'Hook', default: 'Error' },
    detail: {
      tags: ['hook'],
      summary: 'Re-enable an outgoing hook',
      description: 'Re-enables an outgoing hook that was disabled after repeated delivery errors.',
      operationId: 'enableHook',
    },
  })
  .get('/hooks/types', ({ query }) => { throw new Error('Not implemented') }, {
    query: HooksModel.listHookTypesQuery,
    response: { 200: HooksModel.listHookTypesResponse200, default: 'Error' },
    detail: {
      tags: ['hookType'],
      summary: 'List outgoing hook types',
      description:
        'Returns the available outgoing hook types. When `site_id` is given, returns only the types available to that site.',
      operationId: 'listHookTypes',
    },
  })
