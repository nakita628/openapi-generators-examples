import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          worker_group: Type.String(),
          tags: Type.Array(Type.String()),
          exp: Type.Integer(),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          token: Type.String({ description: 'The agent token to blacklist' }),
          expires_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Optional expiration date for the blacklist entry',
            }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          token: Type.String({ description: 'The agent token to remove from blacklist' }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      token: Type.String({ description: 'The blacklisted token (without prefix)' }),
                      expires_at: Type.String({
                        format: 'date-time',
                        description: 'When the blacklist entry expires',
                      }),
                      blacklisted_at: Type.String({
                        format: 'date-time',
                        description: 'When the token was blacklisted',
                      }),
                      blacklisted_by: Type.String({
                        description: 'Email of the user who blacklisted the token',
                      }),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_expired: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.String({
                    description: 'Minimum semantic version across all workers (e.g. "1.583.0")',
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
