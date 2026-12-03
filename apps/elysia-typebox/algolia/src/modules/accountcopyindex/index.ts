import { Elysia } from 'elysia'
import { ErrorBaseSchema } from '../../components/schemas'
import { AccountcopyindexModel } from './model'

export const accountcopyindex = new Elysia()
  .model({ ErrorBase: ErrorBaseSchema })
  .get('/accountCopyIndex', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountcopyindexModel.accountCopyIndexQuery,
    response: { 400: 'ErrorBase', 403: 'ErrorBase', 404: 'ErrorBase' },
    detail: {
      tags: ['search'],
      summary:
        'Copies the given `sourceIndexName` records, rules and synonyms to an other Algolia application for the given `destinationIndexName`',
      description:
        'Copies the given `sourceIndexName` records, rules and synonyms to an other Algolia application for the given `destinationIndexName`.\n',
      operationId: 'accountCopyIndex',
    },
  })
