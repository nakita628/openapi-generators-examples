import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateDistributionLinksSchema } from '../components'

export const distributionsHandler = new Hono()
  .get('/distributions', tbValidator('query', Type.Object({ surveyId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post('/distributions', tbValidator('json', CreateDistributionLinksSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/distributions/:DistributionId/links',
    tbValidator('param', Type.Object({ DistributionId: Type.String() })),
    tbValidator('query', Type.Object({ surveyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
