import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AddResourceMemberRequestBodySchema,
  LabelMappingSchema,
  ScraperTargetRequestSchema,
} from '../components'

export const scrapersHandler = new Hono()
  .get(
    '/scrapers',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        id: Type.Optional(Type.Array(Type.String())),
        orgID: Type.Optional(Type.String()),
        org: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrapers',
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', ScraperTargetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrapers/:scraperTargetID',
    tbValidator('param', Type.Object({ scraperTargetID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scrapers/:scraperTargetID',
    tbValidator('param', Type.Object({ scraperTargetID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/scrapers/:scraperTargetID',
    tbValidator('param', Type.Object({ scraperTargetID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', ScraperTargetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrapers/:scraperTargetID/labels',
    tbValidator('param', Type.Object({ scraperTargetID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrapers/:scraperTargetID/labels',
    tbValidator('param', Type.Object({ scraperTargetID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scrapers/:scraperTargetID/labels/:labelID',
    tbValidator('param', Type.Object({ scraperTargetID: Type.String(), labelID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrapers/:scraperTargetID/members',
    tbValidator('param', Type.Object({ scraperTargetID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrapers/:scraperTargetID/members',
    tbValidator('param', Type.Object({ scraperTargetID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scrapers/:scraperTargetID/members/:userID',
    tbValidator('param', Type.Object({ userID: Type.String(), scraperTargetID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrapers/:scraperTargetID/owners',
    tbValidator('param', Type.Object({ scraperTargetID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrapers/:scraperTargetID/owners',
    tbValidator('param', Type.Object({ scraperTargetID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scrapers/:scraperTargetID/owners/:userID',
    tbValidator('param', Type.Object({ userID: Type.String(), scraperTargetID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
