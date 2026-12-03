import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LicenseRequestSchema, PatchedLicenseRequestSchema } from '../components'

export const enterpriseHandler = new Hono()
  .get(
    '/enterprise/license/',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/enterprise/license/', sValidator('json', LicenseRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/enterprise/license/:license_uuid/',
    sValidator('param', z.object({ license_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprise/license/:license_uuid/',
    sValidator('param', z.object({ license_uuid: z.uuid() })),
    sValidator('json', LicenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enterprise/license/:license_uuid/',
    sValidator('param', z.object({ license_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/enterprise/license/:license_uuid/',
    sValidator('param', z.object({ license_uuid: z.uuid() })),
    sValidator('json', PatchedLicenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprise/license/:license_uuid/used_by/',
    sValidator('param', z.object({ license_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/enterprise/license/install_id/', (c) => { throw new Error('Not implemented') })
  .get(
    '/enterprise/license/summary/',
    sValidator('query', z.object({ cached: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprise/license/user_counts/',
    sValidator(
      'query',
      z.object({
        count_steps: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().min(1)).max(20),
          )
          .exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
