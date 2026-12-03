import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateDistributionLinksSchema } from '../components'

export const distributionsHandler = new Hono()
  .get('/distributions', sValidator('query', v.object({ surveyId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/distributions', sValidator('json', CreateDistributionLinksSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/distributions/:DistributionId/links',
    sValidator('param', v.object({ DistributionId: v.string() })),
    sValidator('query', v.object({ surveyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
