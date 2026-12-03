import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AnalysisArchiveTransitionRuleSchema, ImageAnalysisReferencesSchema } from '../components'

export const archivesHandler = new Hono()
  .get('/archives', (c) => { throw new Error('Not implemented') })
  .get('/archives/images', (c) => { throw new Error('Not implemented') })
  .post('/archives/images', sValidator('json', ImageAnalysisReferencesSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/archives/images/:imageDigest',
    sValidator('param', v.object({ imageDigest: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/archives/images/:imageDigest',
    sValidator('param', v.object({ imageDigest: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/archives/rules',
    sValidator(
      'query',
      v.partial(
        v.object({
          system_global: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/archives/rules', sValidator('json', AnalysisArchiveTransitionRuleSchema), (c) => { throw new Error('Not implemented') })
  .get('/archives/rules/:ruleId', sValidator('param', v.object({ ruleId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/archives/rules/:ruleId',
    sValidator('param', v.object({ ruleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
