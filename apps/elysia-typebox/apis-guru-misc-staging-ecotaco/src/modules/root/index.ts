import { Elysia, t } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia()
  .get('/', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['EcoTa.co API Root'],
      summary: 'Retrieve the version API',
      operationId: 'Retrieve the version API',
    },
  })
  .get('/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: RootModel.RetrieveTheEntryPointOnVersionParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['EcoTa.co API Root'],
      summary: 'Retrieve the Entry Point on Version',
      operationId: 'Retrieve the Entry Point on Version',
    },
  })
