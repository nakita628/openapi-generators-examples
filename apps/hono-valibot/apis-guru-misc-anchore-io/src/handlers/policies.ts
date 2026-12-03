import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PolicyBundleSchema, PolicyBundleRecordSchema } from '../components'

export const policiesHandler = new Hono()
  .get(
    '/policies',
    sValidator(
      'query',
      v.partial(
        v.object({
          detail: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies',
    sValidator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    sValidator('json', PolicyBundleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/:policyId',
    sValidator('param', v.object({ policyId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          detail: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/:policyId',
    sValidator('param', v.object({ policyId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    sValidator('json', PolicyBundleRecordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/:policyId',
    sValidator('param', v.object({ policyId: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
