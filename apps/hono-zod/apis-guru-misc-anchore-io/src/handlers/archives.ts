import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AnalysisArchiveTransitionRuleSchema, ImageAnalysisReferencesSchema } from '../components'

export const archivesHandler = new Hono()
  .get('/archives', (c) => { throw new Error('Not implemented') })
  .get('/archives/images', (c) => { throw new Error('Not implemented') })
  .post('/archives/images', sValidator('json', ImageAnalysisReferencesSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/archives/images/:imageDigest',
    sValidator('param', z.object({ imageDigest: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/archives/images/:imageDigest',
    sValidator('param', z.object({ imageDigest: z.string() })),
    sValidator('query', z.object({ force: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/archives/rules',
    sValidator('query', z.object({ system_global: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/archives/rules', sValidator('json', AnalysisArchiveTransitionRuleSchema), (c) => { throw new Error('Not implemented') })
  .get('/archives/rules/:ruleId', sValidator('param', z.object({ ruleId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/archives/rules/:ruleId',
    sValidator('param', z.object({ ruleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
