import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UrlMappingSchema, UrlMappingCreateRequestBodySchema } from '../components'

export const cmsHandler = new Hono()
  .get(
    '/cms/url-redirects/2026-09',
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/url-redirects/2026-09',
    sValidator('json', UrlMappingCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/cms/url-redirects/2026-09/url-mappings', (c) => { throw new Error('Not implemented') })
  .post('/cms/url-redirects/2026-09/url-mappings', (c) => { throw new Error('Not implemented') })
  .get(
    '/cms/url-redirects/2026-09/url-mappings/:id',
    sValidator(
      'param',
      z.object({
        id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cms/url-redirects/2026-09/url-mappings/:id',
    sValidator(
      'param',
      z.object({
        id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/url-redirects/2026-09/:urlRedirectId',
    sValidator('param', z.object({ urlRedirectId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cms/url-redirects/2026-09/:urlRedirectId',
    sValidator('param', z.object({ urlRedirectId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cms/url-redirects/2026-09/:urlRedirectId',
    sValidator('param', z.object({ urlRedirectId: z.string().meta({ examples: [null] }) })),
    sValidator('json', UrlMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
