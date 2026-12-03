import { Elysia, t } from 'elysia'
import { HubScriptKindSchema } from '../../components/schemas'
import { ScriptsModel } from './model'

export const scripts = new Elysia()
  .model({ HubScriptKind: HubScriptKindSchema })
  .get('/scripts/hub/get/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScriptsModel.getHubScriptContentByPathParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['script'],
      summary: 'get hub script content by path',
      operationId: 'getHubScriptContentByPath',
    },
  })
  .get('/scripts/hub/get_full/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScriptsModel.getHubScriptByPathParams,
    response: { 200: ScriptsModel.getHubScriptByPathResponse200 },
    detail: {
      tags: ['script'],
      summary: 'get full hub script by path',
      operationId: 'getHubScriptByPath',
    },
  })
  .get('/scripts/hub/pick/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScriptsModel.pickHubScriptByPathParams,
    response: { 200: ScriptsModel.pickHubScriptByPathResponse200 },
    detail: {
      tags: ['script'],
      summary: 'record hub script pick',
      operationId: 'pickHubScriptByPath',
    },
  })
  .get('/scripts/hub/top', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScriptsModel.getTopHubScriptsQuery,
    response: { 200: ScriptsModel.getTopHubScriptsResponse200 },
    detail: { tags: ['script'], summary: 'get top hub scripts', operationId: 'getTopHubScripts' },
  })
