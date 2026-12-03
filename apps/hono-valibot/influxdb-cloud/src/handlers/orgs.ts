import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        descending: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        org: v.optional(v.string()),
        orgID: v.optional(v.string()),
        userID: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs',
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', PostOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID',
    sValidator('param', v.object({ orgID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:orgID',
    sValidator('param', v.object({ orgID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:orgID',
    sValidator('param', v.object({ orgID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', PatchOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID/secrets',
    sValidator('param', v.object({ orgID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:orgID/secrets',
    sValidator('param', v.object({ orgID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', SecretsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID/members',
    sValidator('param', v.object({ orgID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:orgID/members',
    sValidator('param', v.object({ orgID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:orgID/members/:userID',
    sValidator('param', v.object({ userID: v.string(), orgID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID/owners',
    sValidator('param', v.object({ orgID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:orgID/owners',
    sValidator('param', v.object({ orgID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:orgID/owners/:userID',
    sValidator('param', v.object({ userID: v.string(), orgID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:orgID/secrets/delete',
    sValidator('param', v.object({ orgID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', SecretKeysSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:orgID/secrets/:secretID',
    sValidator('param', v.object({ orgID: v.string(), secretID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/orgs/:orgID/limits', sValidator('param', v.object({ orgID: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/orgs/:orgID/usage',
    sValidator('param', v.object({ orgID: v.string() })),
    sValidator(
      'query',
      v.object({
        start: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        stop: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
