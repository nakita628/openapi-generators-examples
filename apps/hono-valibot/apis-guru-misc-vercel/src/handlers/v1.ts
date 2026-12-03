import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono()
  .get(
    '/v1/deployments/:deploymentId/checks',
    sValidator(
      'param',
      v.object({
        deploymentId: v.pipe(
          v.string(),
          v.description('The deployment to get all checks for'),
          v.metadata({ examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/deployments/:deploymentId/checks',
    sValidator(
      'param',
      v.object({
        deploymentId: v.pipe(
          v.string(),
          v.description('The deployment to create the check for.'),
          v.metadata({ examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.object({
        blocking: v.pipe(
          v.boolean(),
          v.description('Whether the check should block a deployment from succeeding'),
          v.metadata({ examples: [true] }),
        ),
        detailsUrl: v.optional(
          v.pipe(
            v.string(),
            v.description('URL to display for further details'),
            v.metadata({ examples: ['http://example.com'] }),
          ),
        ),
        externalId: v.optional(
          v.pipe(
            v.string(),
            v.description('An identifier that can be used as an external reference'),
            v.metadata({ examples: ['1234abc'] }),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The name of the check being created'),
          v.metadata({ examples: ['Performance Check'] }),
        ),
        path: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Path of the page that is being checked'),
            v.metadata({ examples: ['/'] }),
          ),
        ),
        rerequestable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether a user should be able to request for the check to be rerun if it fails',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/deployments/:deploymentId/checks/:checkId',
    sValidator(
      'param',
      v.object({
        deploymentId: v.pipe(
          v.string(),
          v.description('The deployment to get the check for.'),
          v.metadata({ examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
        checkId: v.pipe(
          v.string(),
          v.description('The check to fetch'),
          v.metadata({ examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/deployments/:deploymentId/checks/:checkId',
    sValidator(
      'param',
      v.object({
        deploymentId: v.pipe(
          v.string(),
          v.description('The deployment to update the check for.'),
          v.metadata({ examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
        checkId: v.pipe(
          v.string(),
          v.description('The check being updated'),
          v.metadata({ examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.partial(
        v.object({
          conclusion: v.pipe(
            v.picklist(['canceled', 'failed', 'neutral', 'succeeded', 'skipped']),
            v.description('The result of the check being run'),
          ),
          detailsUrl: v.pipe(
            v.string(),
            v.description('A URL a user may visit to see more information about the check'),
            v.metadata({ examples: ['https://example.com/check/run/1234abc'] }),
          ),
          externalId: v.pipe(
            v.string(),
            v.description('An identifier that can be used as an external reference'),
            v.metadata({ examples: ['1234abc'] }),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The name of the check being created'),
            v.metadata({ examples: ['Performance Check'] }),
          ),
          output: v.pipe(
            v.partial(
              v.object({
                metrics: v.pipe(
                  v.strictObject({
                    CLS: v.object({
                      previousValue: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            'Previous Cumulative Layout Shift value to display a delta',
                          ),
                          v.metadata({ examples: [2] }),
                        ),
                      ),
                      source: v.literal('web-vitals'),
                      value: v.pipe(
                        v.nullable(v.number()),
                        v.description('Cumulative Layout Shift value'),
                        v.metadata({ examples: [4] }),
                      ),
                    }),
                    FCP: v.object({
                      previousValue: v.optional(
                        v.pipe(
                          v.number(),
                          v.description('Previous First Contentful Paint value to display a delta'),
                          v.metadata({ examples: [900] }),
                        ),
                      ),
                      source: v.literal('web-vitals'),
                      value: v.pipe(
                        v.nullable(v.number()),
                        v.description('First Contentful Paint value'),
                        v.metadata({ examples: [1200] }),
                      ),
                    }),
                    LCP: v.object({
                      previousValue: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            'Previous Largest Contentful Paint value to display a delta',
                          ),
                          v.metadata({ examples: [1000] }),
                        ),
                      ),
                      source: v.literal('web-vitals'),
                      value: v.pipe(
                        v.nullable(v.number()),
                        v.description('Largest Contentful Paint value'),
                        v.metadata({ examples: [1200] }),
                      ),
                    }),
                    TBT: v.object({
                      previousValue: v.optional(
                        v.pipe(
                          v.number(),
                          v.description('Previous Total Blocking Time value to display a delta'),
                          v.metadata({ examples: [3500] }),
                        ),
                      ),
                      source: v.literal('web-vitals'),
                      value: v.pipe(
                        v.nullable(v.number()),
                        v.description('Total Blocking Time value'),
                        v.metadata({ examples: [3000] }),
                      ),
                    }),
                    virtualExperienceScore: v.optional(
                      v.object({
                        previousValue: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                            v.description(
                              'A previous Virtual Experience Score value to display a delta, between 0 and 100',
                            ),
                            v.metadata({ examples: [35] }),
                          ),
                        ),
                        source: v.literal('web-vitals'),
                        value: v.pipe(
                          v.nullable(
                            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                          ),
                          v.description(
                            'The calculated Virtual Experience Score value, between 0 and 100',
                          ),
                          v.metadata({ examples: [30] }),
                        ),
                      }),
                    ),
                  }),
                  v.description('Metrics about the page'),
                ),
              }),
            ),
            v.description('The results of the check Run'),
          ),
          path: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Path of the page that is being checked'),
            v.metadata({ examples: ['/'] }),
          ),
          status: v.pipe(
            v.picklist(['running', 'completed']),
            v.description('The current status of the check'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/deployments/:deploymentId/checks/:checkId/rerequest',
    sValidator(
      'param',
      v.object({
        deploymentId: v.pipe(
          v.string(),
          v.description('The deployment to rerun the check for.'),
          v.metadata({ examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
        checkId: v.pipe(
          v.string(),
          v.description('The check to rerun'),
          v.metadata({ examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/domains/records/:recordId',
    sValidator(
      'param',
      v.object({
        recordId: v.pipe(
          v.string(),
          v.description('The id of the DNS record'),
          v.metadata({ examples: ['rec_2qn7pzrx89yxy34vezpd31y9'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          mxPriority: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The MX priority value of the DNS record'),
          ),
          name: v.pipe(
            v.nullable(v.string()),
            v.description('The name of the DNS record'),
            v.metadata({ examples: ['example-1'] }),
          ),
          srv: v.nullable(
            v.strictObject({
              port: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('')),
              priority: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('')),
              target: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
                v.description(''),
                v.metadata({ examples: ['example2.com.'] }),
              ),
              weight: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('')),
            }),
          ),
          ttl: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(2147483647))),
            v.description('The Time to live (TTL) value of the DNS record'),
            v.metadata({ examples: ['60'] }),
          ),
          type: v.pipe(
            v.nullable(
              v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
            ),
            v.description('The type of the DNS record'),
            v.metadata({ examples: ['A'] }),
          ),
          value: v.pipe(
            v.nullable(v.string()),
            v.description('The value of the DNS record'),
            v.metadata({ examples: ['google.com'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/configuration/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.description('ID of the configuration to check'),
          v.metadata({ examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/integrations/configuration/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/configurations',
    sValidator(
      'query',
      v.object({ view: v.picklist(['account', 'project']), teamId: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/git-namespaces',
    sValidator(
      'query',
      v.partial(
        v.object({ provider: v.picklist(['github', 'gitlab', 'bitbucket']), teamId: v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/integrations/log-drains/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('ID of the log drain to be deleted')) }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/search-repo',
    sValidator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          namespaceId: v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.string(),
            ]),
          ),
          provider: v.picklist(['github', 'gitlab', 'bitbucket']),
          installationId: v.string(),
          teamId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/log-drains',
    sValidator(
      'query',
      v.partial(
        v.object({ projectId: v.pipe(v.string(), v.regex(/^[a-zA-z0-9_]+$/)), teamId: v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/log-drains',
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.strictObject({
        branch: v.optional(
          v.pipe(
            v.string(),
            v.description('The branch regexp of log drain'),
            v.metadata({ examples: ['feature/*'] }),
          ),
        ),
        deliveryFormat: v.pipe(
          v.picklist(['json', 'ndjson']),
          v.description('The delivery log format'),
          v.metadata({ examples: ['json'] }),
        ),
        environment: v.optional(
          v.pipe(
            v.picklist(['preview', 'production']),
            v.description('The environment of log drain'),
            v.metadata({ examples: ['production'] }),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Headers to be sent together with the request'),
          ),
        ),
        projectIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[a-zA-z0-9_]+$/))),
            v.minLength(1),
            v.maxLength(50),
          ),
        ),
        sources: v.pipe(
          v.array(v.picklist(['static', 'lambda', 'build', 'edge', 'external'])),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url(), v.regex(/^(http|https)?:\/\//)),
          v.description('The log drain url'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/log-drains/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/log-drains/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:idOrName/env/:id',
    sValidator(
      'param',
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
          v.metadata({ examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The unique ID for the environment variable to get the decrypted value.'),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams',
    sValidator(
      'json',
      v.strictObject({
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description(
              'The desired name for the Team. It will be generated from the provided slug if nothing is provided',
            ),
            v.metadata({ examples: ['A Random Team'] }),
          ),
        ),
        slug: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(48)),
          v.description('The desired slug for the Team'),
          v.metadata({ examples: ['a-random-team'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/teams/:teamId',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          reasons: v.pipe(
            v.array(
              v.pipe(
                v.strictObject({
                  description: v.pipe(
                    v.string(),
                    v.description('Description of the reason why the team is being deleted.'),
                  ),
                  slug: v.pipe(
                    v.string(),
                    v.description('Idenitifier slug of the reason why the team is being deleted.'),
                  ),
                }),
                v.description('An object describing the reason why the team is being deleted.'),
              ),
            ),
            v.description(
              'Optional array of objects that describe the reason why the team is being deleted.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/teams/:teamId/invites/:inviteId',
    sValidator(
      'param',
      v.object({
        inviteId: v.pipe(
          v.string(),
          v.description('The Team invite code ID.'),
          v.metadata({ examples: ['2wn2hudbr4chb1ecywo9dvzo7g9sscs6mzcz8htdde0txyom4l'] }),
        ),
        teamId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:teamId/members',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('The email address of the user to invite'),
            v.metadata({ examples: ['john@example.com'] }),
          ),
          role: v.any(),
          uid: v.pipe(
            v.string(),
            v.description('The id of the user to invite'),
            v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:teamId/members/teams/join',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          inviteCode: v.pipe(
            v.string(),
            v.description('The invite code to join the team.'),
            v.metadata({ examples: ['fisdh38aejkeivn34nslfore9vjtn4ls'] }),
          ),
          teamId: v.pipe(
            v.string(),
            v.description('The team ID.'),
            v.metadata({ examples: ['team_3oNwMKqLHqEBh02CTPsrbNbe'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/teams/:teamId/members/:uid',
    sValidator(
      'param',
      v.object({
        uid: v.pipe(
          v.string(),
          v.description('The user ID of the member.'),
          v.metadata({ examples: ['ndlgr43fadlPyCtREAqxxdyFK'] }),
        ),
        teamId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/teams/:teamId/members/:uid',
    sValidator(
      'param',
      v.object({
        uid: v.pipe(
          v.string(),
          v.description('The ID of the member.'),
          v.metadata({ examples: ['ndfasllgPyCtREAqxxdyFKb'] }),
        ),
        teamId: v.string(),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          confirmed: v.pipe(
            v.literal(true),
            v.description('Accept a user who requested access to the team.'),
            v.metadata({ examples: [true] }),
          ),
          joinedFrom: v.partial(v.strictObject({ ssoUserId: v.null() })),
          role: v.pipe(
            v.string(),
            v.description('The role in the team of the member.'),
            v.metadata({ examples: [['MEMBER', 'VIEWER']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:teamId/request',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator(
      'json',
      v.strictObject({
        joinedFrom: v.strictObject({
          commitId: v.optional(
            v.pipe(
              v.string(),
              v.description('The commit sha if the origin is a git provider.'),
              v.metadata({ examples: ['f498d25d8bd654b578716203be73084b31130cd7'] }),
            ),
          ),
          gitUserId: v.optional(
            v.pipe(
              v.union([v.string(), v.number()]),
              v.description('The ID of the Git account of the user who requests access.'),
              v.metadata({ examples: [103053343] }),
            ),
          ),
          gitUserLogin: v.optional(
            v.pipe(
              v.string(),
              v.description('The login name for the Git account of the user who requests access.'),
              v.metadata({ examples: ['jane-doe'] }),
            ),
          ),
          origin: v.pipe(
            v.picklist(['import', 'teams', 'github', 'gitlab', 'bitbucket', 'feedback']),
            v.description('The origin of the request.'),
            v.metadata({ examples: ['github'] }),
          ),
          repoId: v.optional(
            v.pipe(
              v.string(),
              v.description('The ID of the repository for the given Git provider.'),
              v.metadata({ examples: ['67753070'] }),
            ),
          ),
          repoPath: v.optional(
            v.pipe(
              v.string(),
              v.description('The path to the repository for the given Git provider.'),
              v.metadata({ examples: ['jane-doe/example'] }),
            ),
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/teams/:teamId/request/:userId',
    sValidator('param', v.object({ userId: v.string(), teamId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/user',
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          reasons: v.pipe(
            v.array(
              v.pipe(
                v.strictObject({
                  description: v.pipe(
                    v.string(),
                    v.description(
                      'Description of the reason why the User account is being deleted.',
                    ),
                  ),
                  slug: v.pipe(
                    v.string(),
                    v.description(
                      'Idenitifier slug of the reason why the User account is being deleted.',
                    ),
                  ),
                }),
                v.description(
                  'An object describing the reason why the User account is being deleted.',
                ),
              ),
            ),
            v.description(
              'Optional array of objects that describe the reason why the User account is being deleted.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks',
    sValidator(
      'query',
      v.partial(
        v.object({ projectId: v.pipe(v.string(), v.regex(/^[a-zA-z0-9_]+$/)), teamId: v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks',
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.strictObject({
        events: v.pipe(
          v.array(
            v.picklist([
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
            ]),
          ),
          v.minLength(1),
        ),
        projectIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[a-zA-z0-9_]+$/))),
            v.minLength(1),
            v.maxLength(50),
          ),
        ),
        url: v.pipe(v.string(), v.url(), v.regex(/^https?:\/\//)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/webhooks/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
