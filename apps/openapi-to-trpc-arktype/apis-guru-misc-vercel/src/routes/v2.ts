import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AuthUserLimitedSchema,
  AuthUserSchema,
  PaginationSchema,
  TeamLimitedSchema,
  TeamSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  deleteV2AliasesAliasId: t.procedure
    .input(
      type({
        aliasId: type('string').describe('The ID or alias that will be removed'),
        'teamId?': 'string',
      }),
    )
    .output(type({ status: "'SUCCESS'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DeploymentsIdOrUrlEvents: t.procedure
    .input(
      type({
        idOrUrl: type('string').describe('The unique identifier or hostname of the deployment.'),
        'direction?': type("'backward' | 'forward'").describe(
          'Order of the returned events based on the timestamp.',
        ),
        'follow?': type('0 | 1').describe(
          'When enabled, this endpoint will return live events as they happen.',
        ),
        'limit?': type('number').describe(
          'Maximum number of events to return. Provide `-1` to return all available logs.',
        ),
        'name?': type('string').describe('Deployment build ID.'),
        'since?': type('number').describe('Timestamp for when build logs should be pulled from.'),
        'until?': type('number').describe(
          'Timestamp for when the build logs should be pulled up until.',
        ),
        'statusCode?': type('number | string').describe(
          'HTTP status code range to filter events by.',
        ),
        'delimiter?': '0 | 1',
        'builds?': '0 | 1',
        'teamId?': 'string',
      }),
    )
    .output(
      type(
        type(
          type(
            type(
              type(
                type(
                  type({
                    created: 'number',
                    payload: type({
                      date: 'number',
                      deploymentId: 'string',
                      id: 'string',
                      serial: 'string',
                      'text?': 'string',
                    }),
                    type: "'command'",
                  }),
                ).or(
                  type({
                    created: 'number',
                    payload: type({
                      date: 'number',
                      deploymentId: 'string',
                      id: 'string',
                      info: type({
                        'entrypoint?': 'string',
                        name: 'string',
                        'path?': 'string',
                        'step?': 'string',
                        type: 'string',
                      }),
                      serial: 'string',
                    }),
                    type: "'deployment-state'",
                  }),
                ),
              ).or(
                type({
                  created: 'number',
                  payload: type({
                    date: 'number',
                    deploymentId: 'string',
                    id: 'string',
                    info: type({
                      'entrypoint?': 'string',
                      name: 'string',
                      'path?': 'string',
                      'step?': 'string',
                      type: 'string',
                    }),
                    serial: 'string',
                  }),
                  type: "'delimiter'",
                }),
              ),
            ).or(
              type({
                created: 'number',
                payload: type({
                  created: 'number',
                  date: 'number',
                  deploymentId: 'string',
                  id: 'string',
                  serial: 'string',
                  'text?': 'string',
                }),
                type: "'exit'",
              }),
            ),
          ).or(
            type({
              created: 'number',
              payload: type({
                date: 'number',
                deploymentId: 'string',
                id: 'string',
                info: type({
                  'entrypoint?': 'string',
                  name: 'string',
                  'path?': 'string',
                  'step?': 'string',
                  type: 'string',
                }),
                'requestId?': 'string',
                serial: 'string',
                'text?': 'string',
              }),
              type: "'middleware'",
            }),
          ),
        ).or(
          type({
            created: 'number',
            payload: type({
              date: 'number',
              deploymentId: 'string',
              id: 'string',
              info: type({
                'entrypoint?': 'string',
                name: 'string',
                'path?': 'string',
                'step?': 'string',
                type: 'string',
              }),
              'requestId?': 'string',
              serial: 'string',
              'statusCode?': 'number',
              'text?': 'string',
            }),
            type: "'delimiter' | 'command' | 'stdout' | 'stderr' | 'exit' | 'deployment-state' | 'middleware' | 'middleware-invocation' | 'edge-function-invocation' | 'fatal'",
          }),
        ),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DeploymentsIdAliases: t.procedure
    .input(
      type({
        id: type('string').describe('The ID of the deployment the aliases should be listed for'),
        'teamId?': 'string',
      }),
    )
    .output(
      type({
        aliases: type(
          type({
            alias: type('string').describe(
              'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
            ),
            created: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date when the alias was created'),
            'protectionBypass?': type({ '[string]': 'string' }).describe(
              'Construct a type with a set of properties K of type T',
            ),
            'redirect?': type('string | null').describe(
              'Target destination domain for redirect when the alias is a redirect',
            ),
            uid: type('string').describe('The unique identifier of the alias'),
          }).describe('A list of the aliases assigned to the deployment'),
        )
          .array()
          .describe('A list of the aliases assigned to the deployment'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DeploymentsIdAliases: t.procedure
    .input(
      type({
        id: type('string').describe('The ID of the deployment the aliases should be listed for'),
        'teamId?': 'string',
        'alias?': type('string').describe(
          'The alias we want to assign to the deployment defined in the URL',
        ),
        'redirect?': type('string | null').describe(
          'The redirect property will take precedence over the deployment id from the URL and consists of a hostname (like test.com) to which the alias should redirect using status code 307',
        ),
      }),
    )
    .output(
      type({
        alias: type('string').describe('The assigned alias name'),
        created: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date when the alias was created'),
        'oldDeploymentId?': type('string | null').describe(
          'The unique identifier of the previously aliased deployment, only received when the alias was used before',
        ),
        uid: type('string').describe('The unique identifier of the alias'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DomainsDomainRecords: t.procedure
    .input(
      type({
        domain: type('string').describe('The domain used to create the DNS record.'),
        'teamId?': 'string',
        type: type(
          "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
        ).describe('The type of record, it could be one of the valid DNS records.'),
      }),
    )
    .output(
      type(type({ uid: 'string', updated: 'number' })).or(
        type({ uid: type('string').describe('The id of the newly created DNS record') }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DomainsDomainRecordsRecordId: t.procedure
    .input(type({ domain: 'string', recordId: 'string', 'teamId?': 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Files: t.procedure
    .input(type({ 'teamId?': 'string' }))
    .output(
      type(
        type({ urls: type('string[]').describe('Array of URLs where the file was updated') }),
      ).or(type({})),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2IntegrationsLogDrains: t.procedure
    .input(type({ 'teamId?': 'string' }))
    .output(
      type(
        type({
          'branch?': type('string').describe('The branch regexp of log drain'),
          'clientId?': type('string').describe(
            'The oauth2 client application id that created this log drain',
          ),
          'configurationId?': type('string').describe(
            'The client configuration this log drain was created with',
          ),
          createdAt: type('number').describe(
            'A timestamp that tells you when the log drain was created',
          ),
          'createdFrom?': type("'self-served' | 'integration'").describe(
            'Whether the log drain was created by an integration or by a user',
          ),
          'deliveryFormat?': type("'json' | 'ndjson' | 'syslog'").describe(
            'The delivery log format',
          ),
          'environment?': type("'production' | 'preview'").describe('The environment of log drain'),
          'headers?': type({ '[string]': 'string' }).describe(
            'Construct a type with a set of properties K of type T',
          ),
          id: type('string').describe(
            'The unique identifier of the log drain. Always prefixed with `ld_`',
          ),
          name: type('string').describe('The name of the log drain'),
          ownerId: type('string').describe(
            'The identifier of the team or user whose events will trigger the log drain',
          ),
          'projectId?': 'string | null',
          'projectIds?': type('string[]').describe(
            'The identifier of the projects this log drain is associated with',
          ),
          'sources?': type(
            type("'static' | 'lambda' | 'build' | 'edge' | 'external'").describe(
              'The sources from which logs are currently being delivered to this log drain.',
            ),
          )
            .array()
            .describe(
              'The sources from which logs are currently being delivered to this log drain.',
            ),
          type: type("'json' | 'ndjson' | 'syslog'").describe('The type of log format'),
          url: type('string').describe('The URL to call when logs are generated'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2IntegrationsLogDrains: t.procedure
    .input(
      type({
        'teamId?': 'string',
        'branch?': type('string').describe('The branch regexp of log drain'),
        'deliveryFormat?': type("'json' | 'ndjson' | 'syslog'").describe('The delivery log format'),
        'environment?': type("'preview' | 'production'").describe('The environment of log drain'),
        'headers?': type({ '[string]': 'string' }).describe(
          'Headers to be sent together with the request',
        ),
        name: type('string')
          .and(/^[A-z0-9_ -]+$/)
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the log drain'),
        'projectIds?': type(type(type('string').and(/^[a-zA-z0-9_]+$/)).array()).and(
          type('1 <= unknown[] <= 50'),
        ),
        'secret?': type('string')
          .and(/^[A-z0-9_ -]+$/)
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'A secret to sign log drain notification headers so a consumer can verify their authenticity',
          ),
        'sources?': type(type("'static' | 'lambda' | 'build' | 'edge' | 'external'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        url: type('string.url')
          .and(/^(https?|syslog\\+tls|syslog):\/\//)
          .describe(
            'The url where you will receive logs. The protocol must be `https://` or `http://` when type is `json` and `ndjson`, and `syslog+tls:` or `syslog:` when the type is `syslog`.',
          ),
      }),
    )
    .output(
      type({
        'branch?': type('string').describe('The branch regexp of log drain'),
        'clientId?': type('string').describe(
          'The oauth2 client application id that created this log drain',
        ),
        'configurationId?': type('string').describe(
          'The client configuration this log drain was created with',
        ),
        createdAt: type('number').describe(
          'A timestamp that tells you when the log drain was created',
        ),
        'createdFrom?': type("'self-served' | 'integration'").describe(
          'Whether the log drain was created by an integration or by a user',
        ),
        'deliveryFormat?': type("'json' | 'ndjson' | 'syslog'").describe('The delivery log format'),
        'environment?': type("'preview' | 'production'").describe('The environment of log drain'),
        'headers?': type({ '[string]': 'string' }).describe(
          'Construct a type with a set of properties K of type T',
        ),
        id: type('string').describe(
          'The unique identifier of the log drain. Always prefixed with `ld_`',
        ),
        name: type('string').describe('The name of the log drain'),
        ownerId: type('string').describe(
          'The identifier of the team or user whose events will trigger the log drain',
        ),
        'projectId?': 'string | null',
        'projectIds?': type('string[]').describe(
          'The identifier of the projects this log drain is associated with',
        ),
        'sources?': type(
          type("'static' | 'lambda' | 'build' | 'edge' | 'external'").describe(
            'The sources from which logs are currently being delivered to this log drain.',
          ),
        )
          .array()
          .describe('The sources from which logs are currently being delivered to this log drain.'),
        type: type("'json' | 'ndjson' | 'syslog'").describe('The type of log format'),
        url: type('string').describe('The URL to call when logs are generated'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SecretsIdOrName: t.procedure
    .input(
      type({
        idOrName: type('string').describe(
          'The name or the unique identifier to which the secret belongs to.',
        ),
        'teamId?': 'string',
      }),
    )
    .output(
      type({
        created: type('number').describe('The date when the secret was created.'),
        name: type('string').describe('The name of the deleted secret.'),
        uid: type('string').describe('The unique identifier of the deleted secret.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SecretsName: t.procedure
    .input(
      type({
        'teamId?': 'string',
        name: 'string',
        'decryptable?': type('boolean').describe(
          'Whether the secret value can be decrypted after it has been created.',
        ),
        'projectId?': type('string').describe('Associate a secret to a project.'),
        value: type('string').describe('The value of the new secret.'),
      }),
    )
    .output(
      type({
        created: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date when the secret was created.'),
        'createdAt?': type('number').describe('Timestamp for when the secret was created.'),
        'decryptable?': type('boolean').describe(
          'Indicates whether the secret value can be decrypted after it has been created.',
        ),
        name: type('string').describe('The name of the secret.'),
        'projectId?': type('string').describe(
          'The unique identifier of the project which the secret belongs to.',
        ),
        'teamId?': type('string | null').describe(
          'The unique identifier of the team the secret was created for.',
        ),
        uid: type('string').describe('The unique identifier of the secret.'),
        'userId?': type('string').describe(
          'The unique identifier of the user who created the secret.',
        ),
        value: type({ 'data?': 'number[]', 'type?': "'Buffer'" }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SecretsName: t.procedure
    .input(type({ name: type('string').describe('The name of the secret.'), 'teamId?': 'string' }))
    .output(
      type({
        created: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Enables basic storage and retrieval of dates and times.'),
        name: 'string',
        oldName: 'string',
        uid: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Teams: t.procedure
    .input(
      type({
        'limit?': type('number').describe('Maximum number of Teams which may be returned.'),
        'since?': type('number').describe(
          'Timestamp (in milliseconds) to only include Teams created since then.',
        ),
        'until?': type('number').describe(
          'Timestamp (in milliseconds) to only include Teams created until then.',
        ),
      }),
    )
    .output(
      type({
        pagination: PaginationSchema,
        teams: type(type(TeamSchema).or(TeamLimitedSchema)).array(),
      }).describe('A paginated list of teams.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TeamsTeamId: t.procedure
    .input(type({ 'slug?': 'string', teamId: 'string' }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2TeamsTeamId: t.procedure
    .input(
      type({
        teamId: 'string',
        'avatar?': type('string').describe('The hash value of an uploaded image.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe('A short text that describes the team.'),
        'emailDomain?': 'string | null',
        'enablePreviewFeedback?': type('string').describe(
          'Enable preview comments: one of on, off or default.',
        ),
        'migrateExistingEnvVariablesToSensitive?': type('boolean').describe(
          'Runs a task that migrates all existing environment variables to sensitive environment variables.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the team.'),
        'previewDeploymentSuffix?': type(
          type(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        )
          .or('null')
          .describe('Suffix that will be used for all preview deployments.'),
        'regenerateInviteCode?': type('boolean').describe(
          'Create a new invite code and replace the current one.',
        ),
        'remoteCaching?': type({
          'enabled?': type('boolean').describe('Enable or disable remote caching for the team.'),
          '+': 'reject',
        }).describe('Whether or not remote caching is enabled for the team'),
        'saml?': type({
          'enforced?': type('boolean').describe(
            'Require that members of the team use SAML Single Sign-On.',
          ),
          'roles?': type({ '[string]': "'OWNER' | 'MEMBER' | 'VIEWER' | 'DEVELOPER' | 'BILLING'" }),
          '+': 'reject',
        }),
        'sensitiveEnvironmentVariablePolicy?': type('string').describe(
          'Sensitive environment variable policy: one of on, off or default.',
        ),
        'slug?': type('string').describe('A new slug for the team.'),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TeamsTeamIdMembers: t.procedure
    .input(
      type({
        'limit?': type('number').describe('Limit how many teams should be returned'),
        'since?': type('number').describe(
          'Timestamp in milliseconds to only include members added since then.',
        ),
        'until?': type('number').describe(
          'Timestamp in milliseconds to only include members added until then.',
        ),
        'search?': type('string').describe(
          'Search team members by their name, username, and email.',
        ),
        'role?': type("'OWNER' | 'MEMBER' | 'DEVELOPER' | 'VIEWER'").describe(
          'Only return members with the specified team role.',
        ),
        'excludeProject?': type('string').describe(
          'Exclude members who belong to the specified project.',
        ),
        teamId: 'string',
      }),
    )
    .output(
      type({
        'emailInviteCodes?': type(
          type({
            'createdAt?': 'number',
            'email?': 'string',
            id: 'string',
            isDSyncUser: 'boolean',
            role: "'MEMBER' | 'OWNER' | 'VIEWER' | 'DEVELOPER' | 'BILLING'",
          }),
        ).array(),
        members: type(
          type({
            'accessRequestedAt?': type('number').describe(
              'Timestamp in milliseconds for when this team member was accepted by an owner.',
            ),
            'avatar?': type('string').describe('ID of the file for the Avatar of this member.'),
            'bitbucket?': type({
              'accountId?': 'string',
              'email?': 'string',
              'login?': 'string',
              'userId?': 'number',
            }).describe('Information about the Bitbucket account of this user.'),
            confirmed: type('boolean').describe(
              'Boolean that indicates if this member was confirmed by an owner.',
            ),
            createdAt: type('number').describe(
              'Timestamp in milliseconds when this member was added.',
            ),
            email: type('string').describe('The email of this member.'),
            'github?': type({
              'accountId?': 'string',
              'email?': 'string',
              'login?': 'string',
              'userId?': 'number',
            }).describe('Information about the GitHub account for this user.'),
            'gitlab?': type({
              'accountId?': 'string',
              'email?': 'string',
              'login?': 'string',
              'userId?': 'number',
            }).describe('Information about the GitLab account of this user.'),
            'joinedFrom?': type({
              'commitId?': 'string',
              'dsyncConnectedAt?': 'number',
              'dsyncUserId?': 'string',
              'gitUserId?': 'string | number',
              'gitUserLogin?': 'string',
              'idpUserId?': 'string',
              origin:
                "'import' | 'gitlab' | 'bitbucket' | 'github' | 'mail' | 'link' | 'teams' | 'saml' | 'dsync' | 'feedback'",
              'repoId?': 'string',
              'repoPath?': 'string',
              'ssoConnectedAt?': 'number',
              'ssoUserId?': 'string',
            }).describe(
              'Map with information about the members origin if they joined by requesting access.',
            ),
            'name?': type('string').describe('The name of this user.'),
            role: type("'MEMBER' | 'OWNER' | 'VIEWER' | 'DEVELOPER' | 'BILLING'").describe(
              'Role of this user in the team.',
            ),
            uid: type('string').describe('The ID of this user.'),
            username: type('string').describe('The unique username of this user.'),
          }),
        ).array(),
        pagination: type({
          count: type('number').describe('Amount of items in the current page.'),
          hasNext: 'boolean',
          next: type('number | null').describe(
            'Timestamp that must be used to request the next page.',
          ),
          prev: type('number | null').describe(
            'Timestamp that must be used to request the previous page.',
          ),
        }),
      }).describe('Paginated list of members for the team.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2User: t.procedure
    .output(
      type({ user: type(AuthUserSchema).or(AuthUserLimitedSchema) }).describe(
        'Successful response.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
