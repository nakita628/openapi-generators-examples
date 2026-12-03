import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v1Handler = new Hono()
  .get(
    '/v1/deployments/:deploymentId/checks',
    sValidator(
      'param',
      type({ deploymentId: type('string').describe('The deployment to get all checks for') }),
    ),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/deployments/:deploymentId/checks',
    sValidator(
      'param',
      type({ deploymentId: type('string').describe('The deployment to create the check for.') }),
    ),
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type({
        blocking: type('boolean').describe(
          'Whether the check should block a deployment from succeeding',
        ),
        'detailsUrl?': type('string').describe('URL to display for further details'),
        'externalId?': type('string').describe(
          'An identifier that can be used as an external reference',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the check being created'),
        'path?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Path of the page that is being checked'),
        'rerequestable?': type('boolean').describe(
          'Whether a user should be able to request for the check to be rerun if it fails',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/deployments/:deploymentId/checks/:checkId',
    sValidator(
      'param',
      type({
        deploymentId: type('string').describe('The deployment to get the check for.'),
        checkId: type('string').describe('The check to fetch'),
      }),
    ),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/deployments/:deploymentId/checks/:checkId',
    sValidator(
      'param',
      type({
        deploymentId: type('string').describe('The deployment to update the check for.'),
        checkId: type('string').describe('The check being updated'),
      }),
    ),
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type({
        'conclusion?': type("'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped'").describe(
          'The result of the check being run',
        ),
        'detailsUrl?': type('string').describe(
          'A URL a user may visit to see more information about the check',
        ),
        'externalId?': type('string').describe(
          'An identifier that can be used as an external reference',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the check being created'),
        'output?': type({
          'metrics?': type({
            CLS: type({
              'previousValue?': type('number').describe(
                'Previous Cumulative Layout Shift value to display a delta',
              ),
              source: "'web-vitals'",
              value: type('number | null').describe('Cumulative Layout Shift value'),
            }),
            FCP: type({
              'previousValue?': type('number').describe(
                'Previous First Contentful Paint value to display a delta',
              ),
              source: "'web-vitals'",
              value: type('number | null').describe('First Contentful Paint value'),
            }),
            LCP: type({
              'previousValue?': type('number').describe(
                'Previous Largest Contentful Paint value to display a delta',
              ),
              source: "'web-vitals'",
              value: type('number | null').describe('Largest Contentful Paint value'),
            }),
            TBT: type({
              'previousValue?': type('number').describe(
                'Previous Total Blocking Time value to display a delta',
              ),
              source: "'web-vitals'",
              value: type('number | null').describe('Total Blocking Time value'),
            }),
            'virtualExperienceScore?': type({
              'previousValue?': type('number.integer >= 0 & number.integer <= 100').describe(
                'A previous Virtual Experience Score value to display a delta, between 0 and 100',
              ),
              source: "'web-vitals'",
              value: type('number.integer >= 0 & number.integer <= 100 | null').describe(
                'The calculated Virtual Experience Score value, between 0 and 100',
              ),
            }),
            '+': 'reject',
          }).describe('Metrics about the page'),
        }).describe('The results of the check Run'),
        'path?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Path of the page that is being checked'),
        'status?': type("'running' | 'completed'").describe('The current status of the check'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/deployments/:deploymentId/checks/:checkId/rerequest',
    sValidator(
      'param',
      type({
        deploymentId: type('string').describe('The deployment to rerun the check for.'),
        checkId: type('string').describe('The check to rerun'),
      }),
    ),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/domains/records/:recordId',
    sValidator('param', type({ recordId: type('string').describe('The id of the DNS record') })),
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type({
        'mxPriority?': type('number.integer | null').describe(
          'The MX priority value of the DNS record',
        ),
        'name?': type('string | null').describe('The name of the DNS record'),
        'srv?': type(
          type({
            port: type('number.integer | null').describe(''),
            priority: type('number.integer | null').describe(''),
            target: type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            )
              .or('null')
              .describe(''),
            weight: type('number.integer | null').describe(''),
            '+': 'reject',
          }),
        ).or('null'),
        'ttl?': type('number.integer >= 60 & number.integer <= 2147483647 | null').describe(
          'The Time to live (TTL) value of the DNS record',
        ),
        'type?': type(
          "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS' | null",
        ).describe('The type of the DNS record'),
        'value?': type('string | null').describe('The value of the DNS record'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/configuration/:id',
    sValidator('param', type({ id: type('string').describe('ID of the configuration to check') })),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/integrations/configuration/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/configurations',
    sValidator('query', type({ view: "'account' | 'project'", 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/git-namespaces',
    sValidator(
      'query',
      type({ 'provider?': "'github' | 'gitlab' | 'bitbucket'", 'teamId?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/integrations/log-drains/:id',
    sValidator('param', type({ id: type('string').describe('ID of the log drain to be deleted') })),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/search-repo',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'namespaceId?': type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('string'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
        'provider?': "'github' | 'gitlab' | 'bitbucket'",
        'installationId?': 'string',
        'teamId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/log-drains',
    sValidator(
      'query',
      type({ 'projectId?': type('string').and(/^[a-zA-z0-9_]+$/), 'teamId?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/log-drains',
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type({
        'branch?': type('string').describe('The branch regexp of log drain'),
        deliveryFormat: type("'json' | 'ndjson'").describe('The delivery log format'),
        'environment?': type("'preview' | 'production'").describe('The environment of log drain'),
        'headers?': type({ '[string]': 'string' }).describe(
          'Headers to be sent together with the request',
        ),
        'projectIds?': type(type(type('string').and(/^[a-zA-z0-9_]+$/)).array()).and(
          type('1 <= unknown[] <= 50'),
        ),
        sources: type(type("'static' | 'lambda' | 'build' | 'edge' | 'external'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        url: type('string.url')
          .and(/^(http|https)?:\/\//)
          .describe('The log drain url'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/log-drains/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/log-drains/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:idOrName/env/:id',
    sValidator(
      'param',
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        id: type('string').describe(
          'The unique ID for the environment variable to get the decrypted value.',
        ),
      }),
    ),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams',
    sValidator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The desired name for the Team. It will be generated from the provided slug if nothing is provided',
          ),
        slug: type('string')
          .narrow((data, ctx) => [...data].length <= 48 || ctx.mustBe('at most 48 characters'))
          .describe('The desired slug for the Team'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/teams/:teamId',
    sValidator('param', type({ teamId: 'string' })),
    sValidator(
      'json',
      type({
        'reasons?': type(
          type({
            description: type('string').describe(
              'Description of the reason why the team is being deleted.',
            ),
            slug: type('string').describe(
              'Idenitifier slug of the reason why the team is being deleted.',
            ),
            '+': 'reject',
          }).describe('An object describing the reason why the team is being deleted.'),
        )
          .array()
          .describe(
            'Optional array of objects that describe the reason why the team is being deleted.',
          ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/teams/:teamId/invites/:inviteId',
    sValidator(
      'param',
      type({ inviteId: type('string').describe('The Team invite code ID.'), teamId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:teamId/members',
    sValidator('param', type({ teamId: 'string' })),
    sValidator(
      'json',
      type({
        'email?': type('string.email').describe('The email address of the user to invite'),
        'role?': 'unknown',
        'uid?': type('string').describe('The id of the user to invite'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:teamId/members/teams/join',
    sValidator('param', type({ teamId: 'string' })),
    sValidator(
      'json',
      type({
        'inviteCode?': type('string').describe('The invite code to join the team.'),
        'teamId?': type('string').describe('The team ID.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/teams/:teamId/members/:uid',
    sValidator(
      'param',
      type({ uid: type('string').describe('The user ID of the member.'), teamId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/teams/:teamId/members/:uid',
    sValidator(
      'param',
      type({ uid: type('string').describe('The ID of the member.'), teamId: 'string' }),
    ),
    sValidator(
      'json',
      type({
        'confirmed?': type('true').describe('Accept a user who requested access to the team.'),
        'joinedFrom?': type({ 'ssoUserId?': 'null', '+': 'reject' }),
        'role?': type('string').describe('The role in the team of the member.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:teamId/request',
    sValidator('param', type({ teamId: 'string' })),
    sValidator(
      'json',
      type({
        joinedFrom: type({
          'commitId?': type('string').describe('The commit sha if the origin is a git provider.'),
          'gitUserId?': type('string | number').describe(
            'The ID of the Git account of the user who requests access.',
          ),
          'gitUserLogin?': type('string').describe(
            'The login name for the Git account of the user who requests access.',
          ),
          origin: type(
            "'import' | 'teams' | 'github' | 'gitlab' | 'bitbucket' | 'feedback'",
          ).describe('The origin of the request.'),
          'repoId?': type('string').describe(
            'The ID of the repository for the given Git provider.',
          ),
          'repoPath?': type('string').describe(
            'The path to the repository for the given Git provider.',
          ),
          '+': 'reject',
        }),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/teams/:teamId/request/:userId',
    sValidator('param', type({ userId: 'string', teamId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/user',
    sValidator(
      'json',
      type({
        'reasons?': type(
          type({
            description: type('string').describe(
              'Description of the reason why the User account is being deleted.',
            ),
            slug: type('string').describe(
              'Idenitifier slug of the reason why the User account is being deleted.',
            ),
            '+': 'reject',
          }).describe('An object describing the reason why the User account is being deleted.'),
        )
          .array()
          .describe(
            'Optional array of objects that describe the reason why the User account is being deleted.',
          ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks',
    sValidator(
      'query',
      type({ 'projectId?': type('string').and(/^[a-zA-z0-9_]+$/), 'teamId?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks',
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type({
        events: type(
          type(
            type.enumerated(
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DomainCreate',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentCreate',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentErro',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentCancele',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentSucceede',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentRead',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentCheckRerequeste',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.IntegrationConfigurationPermissionUpgrade',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.IntegrationConfigurationRemove',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.IntegrationConfigurationScopeChangeConfirme',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.ProjectCreate',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.ProjectRemove',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentChecksComplete',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentRead',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentPrepare',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentErro',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentCheckRerequeste',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentCancele',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyProjectCreate',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyProjectRemove',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDomainCreate',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymen',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyIntegrationConfigurationPermissionUpdate',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyIntegrationConfigurationRemove',
              'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyIntegrationConfigurationScopeChangeConfirme',
            ),
          ).array(),
        ).and(type('unknown[] >= 1')),
        'projectIds?': type(type(type('string').and(/^[a-zA-z0-9_]+$/)).array()).and(
          type('1 <= unknown[] <= 50'),
        ),
        url: type('string.url').and(/^https?:\/\//),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/webhooks/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
