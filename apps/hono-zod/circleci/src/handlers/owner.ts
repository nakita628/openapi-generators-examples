import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BundlePayloadSchema, DecisionSettingsSchema } from '../components'

export const ownerHandler = new Hono()
  .get(
    '/owner/:ownerID/context/:context/decision',
    sValidator('param', z.object({ ownerID: z.string(), context: z.string() })),
    sValidator(
      'query',
      z.object({
        status: z.string().exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        branch: z.string().exactOptional(),
        project_id: z.string().exactOptional(),
        build_number: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/owner/:ownerID/context/:context/decision',
    sValidator('param', z.object({ ownerID: z.string(), context: z.string() })),
    sValidator('json', z.object({ input: z.string(), metadata: z.object({}).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owner/:ownerID/context/:context/decision/settings',
    sValidator('param', z.object({ ownerID: z.string(), context: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/owner/:ownerID/context/:context/decision/settings',
    sValidator('param', z.object({ ownerID: z.string(), context: z.string() })),
    sValidator('json', DecisionSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owner/:ownerID/context/:context/decision/:decisionID',
    sValidator(
      'param',
      z.object({ ownerID: z.string(), context: z.string(), decisionID: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owner/:ownerID/context/:context/decision/:decisionID/policy-bundle',
    sValidator(
      'param',
      z.object({ ownerID: z.string(), context: z.string(), decisionID: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owner/:ownerID/context/:context/policy-bundle',
    sValidator('param', z.object({ ownerID: z.string(), context: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/owner/:ownerID/context/:context/policy-bundle',
    sValidator('param', z.object({ ownerID: z.string(), context: z.string() })),
    sValidator('query', z.object({ dry: z.stringbool().exactOptional() })),
    sValidator('json', BundlePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/owner/:ownerID/context/:context/policy-bundle/:policyName',
    sValidator(
      'param',
      z.object({ ownerID: z.string(), context: z.string(), policyName: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
