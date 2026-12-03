import { Elysia } from 'elysia'
import { HubScriptKindSchema } from '../../components/schemas'
import { EmbeddingsModel } from './model'

export const embeddings = new Elysia()
  .model({ HubScriptKind: HubScriptKindSchema })
  .get('/embeddings/query_hub_scripts', ({ query }) => { throw new Error('Not implemented') }, {
    query: EmbeddingsModel.queryHubScriptsQuery,
    response: { 200: EmbeddingsModel.queryHubScriptsResponse200 },
    detail: {
      tags: ['script'],
      summary: 'query hub scripts by similarity',
      operationId: 'queryHubScripts',
    },
  })
