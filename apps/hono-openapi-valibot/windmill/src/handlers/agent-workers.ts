import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const agentWorkersHandler = new Hono()
  .post(
    '/agent_workers/create_agent_token',
    describeRoute({
      summary: 'create agent token',
      operationId: 'createAgentToken',
      tags: ['agent_workers'],
      responses: {
        '200': {
          description: 'agent token created',
          content: { 'application/json': { schema: resolver(v.string()) } },
        },
      },
    }),
    validator(
      'json',
      v.object({
        worker_group: v.string(),
        tags: v.array(v.string()),
        exp: v.pipe(v.number(), v.integer()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_workers/blacklist_token',
    describeRoute({
      summary: 'blacklist agent token (requires super admin)',
      operationId: 'blacklistAgentToken',
      tags: ['agent_workers'],
      responses: { '200': { description: 'token blacklisted successfully' } },
    }),
    validator(
      'json',
      v.object({
        token: v.pipe(v.string(), v.description('The agent token to blacklist')),
        expires_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Optional expiration date for the blacklist entry'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_workers/remove_blacklist_token',
    describeRoute({
      summary: 'remove agent token from blacklist (requires super admin)',
      operationId: 'removeBlacklistAgentToken',
      tags: ['agent_workers'],
      responses: { '200': { description: 'token removed from blacklist successfully' } },
    }),
    validator(
      'json',
      v.object({
        token: v.pipe(v.string(), v.description('The agent token to remove from blacklist')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent_workers/list_blacklisted_tokens',
    describeRoute({
      summary: 'list blacklisted agent tokens (requires super admin)',
      operationId: 'listBlacklistedAgentTokens',
      tags: ['agent_workers'],
      responses: {
        '200': {
          description: 'list of blacklisted tokens',
          content: {
            'application/json': {
              schema: resolver(
                v.array(
                  v.object({
                    token: v.pipe(
                      v.string(),
                      v.description('The blacklisted token (without prefix)'),
                    ),
                    expires_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('When the blacklist entry expires'),
                    ),
                    blacklisted_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('When the token was blacklisted'),
                    ),
                    blacklisted_by: v.pipe(
                      v.string(),
                      v.description('Email of the user who blacklisted the token'),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        include_expired: v.optional(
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
  .get(
    '/agent_workers/get_min_version',
    describeRoute({
      summary: 'get minimum worker version across all workers',
      operationId: 'getMinVersion',
      tags: ['agent_workers'],
      responses: {
        '200': {
          description: 'minimum worker version',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.string(),
                  v.description('Minimum semantic version across all workers (e.g. "1.583.0")'),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
