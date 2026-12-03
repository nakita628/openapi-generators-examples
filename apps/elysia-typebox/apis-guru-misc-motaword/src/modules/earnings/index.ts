import { Elysia } from 'elysia'
import {
  EarningSchema,
  EarningWithTQSSchema,
  EarningsSchema,
  ErrorSchema,
  ProjectTQSSchema,
} from '../../components/schemas'
import { EarningsModel } from './model'

export const earnings = new Elysia()
  .model({
    Earning: EarningSchema,
    EarningWithTQS: EarningWithTQSSchema,
    Earnings: EarningsSchema,
    Error: ErrorSchema,
    ProjectTQS: ProjectTQSSchema,
  })
  .get('/earnings', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Earnings', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'View your vendor earnings',
      description:
        'View your vendor earnings from your translation activites. Includes real-time earnings from ongoing projects, and fixed earnings from completed projects, as well as total earnings and string edits.',
      operationId: 'getEarnings',
    },
  })
  .get('/:userId/earnings', ({ params }) => { throw new Error('Not implemented') }, {
    params: EarningsModel.getUserEarningsParams,
    response: { 200: 'Earnings', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary:
        'Returns your vendor earnings. Includes real-time earnings from ongoing projects, and fixed earnings from completed projects. Also includes total earnings and string edits.',
      operationId: 'getUserEarnings',
      security: [{ mwoAuth: ['privileged'] }],
    },
  })
