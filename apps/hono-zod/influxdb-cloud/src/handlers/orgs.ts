import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  PostOrganizationRequestSchema,
  PatchOrganizationRequestSchema,
  SecretsSchema,
  SecretKeysSchema,
  AddResourceMemberRequestBodySchema,
} from '../components'

export const orgsHandler = new Hono()
  .get(
    '/orgs',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        descending: z.stringbool().default(false).exactOptional(),
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        userID: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs',
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', PostOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID',
    sValidator('param', z.object({ orgID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:orgID',
    sValidator('param', z.object({ orgID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:orgID',
    sValidator('param', z.object({ orgID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', PatchOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID/secrets',
    sValidator('param', z.object({ orgID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:orgID/secrets',
    sValidator('param', z.object({ orgID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', SecretsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID/members',
    sValidator('param', z.object({ orgID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:orgID/members',
    sValidator('param', z.object({ orgID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:orgID/members/:userID',
    sValidator('param', z.object({ userID: z.string(), orgID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID/owners',
    sValidator('param', z.object({ orgID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:orgID/owners',
    sValidator('param', z.object({ orgID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:orgID/owners/:userID',
    sValidator('param', z.object({ userID: z.string(), orgID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:orgID/secrets/delete',
    sValidator('param', z.object({ orgID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', SecretKeysSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:orgID/secrets/:secretID',
    sValidator('param', z.object({ orgID: z.string(), secretID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/orgs/:orgID/limits', sValidator('param', z.object({ orgID: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/orgs/:orgID/usage',
    sValidator('param', z.object({ orgID: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        stop: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        raw: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
