import { Elysia } from 'elysia'
import {
  OffsetInfoSchema,
  StateElectionOfficeInfoSchema,
  StateElectionOfficeInfoPageSchema,
} from '../../components/schemas'
import { StateElectionOfficeModel } from './model'

export const stateElectionOffice = new Elysia()
  .model({
    OffsetInfo: OffsetInfoSchema,
    StateElectionOfficeInfo: StateElectionOfficeInfoSchema,
    StateElectionOfficeInfoPage: StateElectionOfficeInfoPageSchema,
  })
  .get('/state-election-office', ({ query }) => { throw new Error('Not implemented') }, {
    query: StateElectionOfficeModel.getStateElectionOfficeQuery,
    response: { default: 'StateElectionOfficeInfoPage' },
    detail: {
      tags: ['filer resources'],
      description:
        '\nState laws and procedures govern elections for state or local offices as well as\nhow candidates appear on election ballots.\nContact the appropriate state election office for more information.\n',
      operationId: 'getStateElectionOffice',
    },
  })
