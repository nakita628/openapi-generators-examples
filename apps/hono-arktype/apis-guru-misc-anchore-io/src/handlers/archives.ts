import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AnalysisArchiveTransitionRuleSchema, ImageAnalysisReferencesSchema } from '../components'

export const archivesHandler = new Hono()
  .get('/archives', (c) => { throw new Error('Not implemented') })
  .get('/archives/images', (c) => { throw new Error('Not implemented') })
  .post('/archives/images', sValidator('json', ImageAnalysisReferencesSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/archives/images/:imageDigest',
    sValidator('param', type({ imageDigest: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/archives/images/:imageDigest',
    sValidator('param', type({ imageDigest: 'string' })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/archives/rules',
    sValidator(
      'query',
      type({
        'system_global?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/archives/rules', sValidator('json', AnalysisArchiveTransitionRuleSchema), (c) => { throw new Error('Not implemented') })
  .get('/archives/rules/:ruleId', sValidator('param', type({ ruleId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/archives/rules/:ruleId', sValidator('param', type({ ruleId: 'string' })), (c) => { throw new Error('Not implemented') })
