import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateDistributionLinksSchema } from '../components'

export const distributionsHandler = new Hono()
  .get('/distributions', sValidator('query', type({ surveyId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/distributions', sValidator('json', CreateDistributionLinksSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/distributions/:DistributionId/links',
    sValidator('param', type({ DistributionId: 'string' })),
    sValidator('query', type({ surveyId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
