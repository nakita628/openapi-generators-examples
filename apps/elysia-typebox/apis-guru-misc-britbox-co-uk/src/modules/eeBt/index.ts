import { Elysia, t } from 'elysia'
import { EeBtEligibilitySchema } from '../../components/schemas'
import { EeBtModel } from './model'

export const eeBt = new Elysia()
  .model({ EeBtEligibility: EeBtEligibilitySchema })
  .get('/ee-bt/eligibility', ({ query }) => { throw new Error('Not implemented') }, {
    query: EeBtModel.checkEeBtEligibilityQuery,
    response: { 200: 'EeBtEligibility', 406: t.Void() },
    detail: {
      tags: ['ee', 'bt'],
      description: 'Check whether or not a user is eligible for switching to Bt or EE offers.',
      operationId: 'checkEeBtEligibility',
      security: [{ accountAuth: ['Catalog'] }],
    },
  })
