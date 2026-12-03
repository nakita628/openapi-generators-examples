import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateDistributionLinksSchema } from '../components'

export const distributionsHandler = new Hono()
  .get('/distributions', sValidator('query', z.object({ surveyId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/distributions', sValidator('json', CreateDistributionLinksSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/distributions/:DistributionId/links',
    sValidator('param', z.object({ DistributionId: z.string() })),
    sValidator('query', z.object({ surveyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
