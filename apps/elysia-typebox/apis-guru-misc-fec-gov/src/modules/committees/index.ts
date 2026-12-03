import { Elysia } from 'elysia'
import { CommitteeSchema, CommitteePageSchema, OffsetInfoSchema } from '../../components/schemas'
import { CommitteesModel } from './model'

export const committees = new Elysia()
  .model({
    Committee: CommitteeSchema,
    CommitteePage: CommitteePageSchema,
    OffsetInfo: OffsetInfoSchema,
  })
  .get('/committees', ({ query }) => { throw new Error('Not implemented') }, {
    query: CommitteesModel.getCommitteesQuery,
    response: { default: 'CommitteePage' },
    detail: {
      tags: ['committee'],
      description:
        '\nFetch basic information about committees and filers. Use parameters to filter for\nparticular characteristics.\n\n',
      operationId: 'getCommittees',
    },
  })
