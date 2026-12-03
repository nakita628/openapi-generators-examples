import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AddResourceMemberRequestBodySchema,
  LabelMappingSchema,
  ScraperTargetRequestSchema,
} from '../components'

export const scrapersHandler = new Hono()
  .get(
    '/scrapers',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        orgID: z.string().exactOptional(),
        org: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrapers',
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', ScraperTargetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrapers/:scraperTargetID',
    sValidator('param', z.object({ scraperTargetID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scrapers/:scraperTargetID',
    sValidator('param', z.object({ scraperTargetID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/scrapers/:scraperTargetID',
    sValidator('param', z.object({ scraperTargetID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', ScraperTargetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrapers/:scraperTargetID/labels',
    sValidator('param', z.object({ scraperTargetID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrapers/:scraperTargetID/labels',
    sValidator('param', z.object({ scraperTargetID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scrapers/:scraperTargetID/labels/:labelID',
    sValidator('param', z.object({ scraperTargetID: z.string(), labelID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrapers/:scraperTargetID/members',
    sValidator('param', z.object({ scraperTargetID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrapers/:scraperTargetID/members',
    sValidator('param', z.object({ scraperTargetID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scrapers/:scraperTargetID/members/:userID',
    sValidator('param', z.object({ userID: z.string(), scraperTargetID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrapers/:scraperTargetID/owners',
    sValidator('param', z.object({ scraperTargetID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrapers/:scraperTargetID/owners',
    sValidator('param', z.object({ scraperTargetID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scrapers/:scraperTargetID/owners/:userID',
    sValidator('param', z.object({ userID: z.string(), scraperTargetID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
