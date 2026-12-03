import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
          content: { 'application/json': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator(
      'json',
      z.object({ worker_group: z.string(), tags: z.array(z.string()), exp: z.int() }),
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
      z.object({
        token: z.string().meta({ description: 'The agent token to blacklist' }),
        expires_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Optional expiration date for the blacklist entry' })
          .exactOptional(),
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
      z.object({
        token: z.string().meta({ description: 'The agent token to remove from blacklist' }),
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
                z.array(
                  z.object({
                    token: z
                      .string()
                      .meta({ description: 'The blacklisted token (without prefix)' }),
                    expires_at: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'When the blacklist entry expires' }),
                    blacklisted_at: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'When the token was blacklisted' }),
                    blacklisted_by: z
                      .string()
                      .meta({ description: 'Email of the user who blacklisted the token' }),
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
      z.object({ include_expired: z.stringbool().default(false).exactOptional() }),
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
                z
                  .string()
                  .meta({
                    description: 'Minimum semantic version across all workers (e.g. "1.583.0")',
                  }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
