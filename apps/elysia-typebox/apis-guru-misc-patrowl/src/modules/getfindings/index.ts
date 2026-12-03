import { Elysia } from 'elysia'
import { FindingsSchema } from '../../components/schemas'
import { GetfindingsModel } from './model'

export const getfindings = new Elysia()
  .model({ Findings: FindingsSchema })
  .get('/getfindings/:scanId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GetfindingsModel.GetFindingPageParams,
    response: { 200: 'Findings' },
    detail: {
      tags: ['patrowl-engine'],
      summary: 'Get findings on finished scans',
      description: 'Get findings on finished scans.',
      operationId: 'GetFindingPage',
    },
  })
