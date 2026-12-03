import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v1Handler = new Hono()
  .get(
    '/v1/deployments/:deploymentId/checks',
    tbValidator(
      'param',
      Type.Object({
        deploymentId: Type.String({
          description: 'The deployment to get all checks for',
          examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/deployments/:deploymentId/checks',
    tbValidator(
      'param',
      Type.Object({
        deploymentId: Type.String({
          description: 'The deployment to create the check for.',
          examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({
        blocking: Type.Boolean({
          description: 'Whether the check should block a deployment from succeeding',
          examples: [true],
        }),
        detailsUrl: Type.Optional(
          Type.String({
            description: 'URL to display for further details',
            examples: ['http://example.com'],
          }),
        ),
        externalId: Type.Optional(
          Type.String({
            description: 'An identifier that can be used as an external reference',
            examples: ['1234abc'],
          }),
        ),
        name: Type.String({
          maxLength: 100,
          description: 'The name of the check being created',
          examples: ['Performance Check'],
        }),
        path: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'Path of the page that is being checked',
            examples: ['/'],
          }),
        ),
        rerequestable: Type.Optional(
          Type.Boolean({
            description:
              'Whether a user should be able to request for the check to be rerun if it fails',
            examples: [true],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/deployments/:deploymentId/checks/:checkId',
    tbValidator(
      'param',
      Type.Object({
        deploymentId: Type.String({
          description: 'The deployment to get the check for.',
          examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
        }),
        checkId: Type.String({
          description: 'The check to fetch',
          examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/deployments/:deploymentId/checks/:checkId',
    tbValidator(
      'param',
      Type.Object({
        deploymentId: Type.String({
          description: 'The deployment to update the check for.',
          examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
        }),
        checkId: Type.String({
          description: 'The check being updated',
          examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({
        conclusion: Type.Optional(
          Type.Union(
            [
              Type.Literal('canceled'),
              Type.Literal('failed'),
              Type.Literal('neutral'),
              Type.Literal('succeeded'),
              Type.Literal('skipped'),
            ],
            { description: 'The result of the check being run' },
          ),
        ),
        detailsUrl: Type.Optional(
          Type.String({
            description: 'A URL a user may visit to see more information about the check',
            examples: ['https://example.com/check/run/1234abc'],
          }),
        ),
        externalId: Type.Optional(
          Type.String({
            description: 'An identifier that can be used as an external reference',
            examples: ['1234abc'],
          }),
        ),
        name: Type.Optional(
          Type.String({
            maxLength: 100,
            description: 'The name of the check being created',
            examples: ['Performance Check'],
          }),
        ),
        output: Type.Optional(
          Type.Object(
            {
              metrics: Type.Optional(
                Type.Object(
                  {
                    CLS: Type.Object({
                      previousValue: Type.Optional(
                        Type.Number({
                          description: 'Previous Cumulative Layout Shift value to display a delta',
                          examples: [2],
                        }),
                      ),
                      source: Type.Literal('web-vitals'),
                      value: Type.Union([
                        Type.Number({
                          description: 'Cumulative Layout Shift value',
                          examples: [4],
                        }),
                        Type.Null(),
                      ]),
                    }),
                    FCP: Type.Object({
                      previousValue: Type.Optional(
                        Type.Number({
                          description: 'Previous First Contentful Paint value to display a delta',
                          examples: [900],
                        }),
                      ),
                      source: Type.Literal('web-vitals'),
                      value: Type.Union([
                        Type.Number({
                          description: 'First Contentful Paint value',
                          examples: [1200],
                        }),
                        Type.Null(),
                      ]),
                    }),
                    LCP: Type.Object({
                      previousValue: Type.Optional(
                        Type.Number({
                          description: 'Previous Largest Contentful Paint value to display a delta',
                          examples: [1000],
                        }),
                      ),
                      source: Type.Literal('web-vitals'),
                      value: Type.Union([
                        Type.Number({
                          description: 'Largest Contentful Paint value',
                          examples: [1200],
                        }),
                        Type.Null(),
                      ]),
                    }),
                    TBT: Type.Object({
                      previousValue: Type.Optional(
                        Type.Number({
                          description: 'Previous Total Blocking Time value to display a delta',
                          examples: [3500],
                        }),
                      ),
                      source: Type.Literal('web-vitals'),
                      value: Type.Union([
                        Type.Number({ description: 'Total Blocking Time value', examples: [3000] }),
                        Type.Null(),
                      ]),
                    }),
                    virtualExperienceScore: Type.Optional(
                      Type.Object({
                        previousValue: Type.Optional(
                          Type.Integer({
                            minimum: 0,
                            maximum: 100,
                            description:
                              'A previous Virtual Experience Score value to display a delta, between 0 and 100',
                            examples: [35],
                          }),
                        ),
                        source: Type.Literal('web-vitals'),
                        value: Type.Union([
                          Type.Integer({
                            minimum: 0,
                            maximum: 100,
                            description:
                              'The calculated Virtual Experience Score value, between 0 and 100',
                            examples: [30],
                          }),
                          Type.Null(),
                        ]),
                      }),
                    ),
                  },
                  { additionalProperties: false, description: 'Metrics about the page' },
                ),
              ),
            },
            { description: 'The results of the check Run' },
          ),
        ),
        path: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'Path of the page that is being checked',
            examples: ['/'],
          }),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('running'), Type.Literal('completed')], {
            description: 'The current status of the check',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/deployments/:deploymentId/checks/:checkId/rerequest',
    tbValidator(
      'param',
      Type.Object({
        deploymentId: Type.String({
          description: 'The deployment to rerun the check for.',
          examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
        }),
        checkId: Type.String({
          description: 'The check to rerun',
          examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/domains/records/:recordId',
    tbValidator(
      'param',
      Type.Object({
        recordId: Type.String({
          description: 'The id of the DNS record',
          examples: ['rec_2qn7pzrx89yxy34vezpd31y9'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object(
        {
          mxPriority: Type.Optional(
            Type.Union([
              Type.Integer({ description: 'The MX priority value of the DNS record' }),
              Type.Null(),
            ]),
          ),
          name: Type.Optional(
            Type.Union([
              Type.String({ description: 'The name of the DNS record', examples: ['example-1'] }),
              Type.Null(),
            ]),
          ),
          srv: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  port: Type.Union([Type.Integer({ description: '' }), Type.Null()]),
                  priority: Type.Union([Type.Integer({ description: '' }), Type.Null()]),
                  target: Type.Union([
                    Type.String({ maxLength: 255, description: '', examples: ['example2.com.'] }),
                    Type.Null(),
                  ]),
                  weight: Type.Union([Type.Integer({ description: '' }), Type.Null()]),
                },
                { additionalProperties: false },
              ),
              Type.Null(),
            ]),
          ),
          ttl: Type.Optional(
            Type.Union([
              Type.Integer({
                minimum: 60,
                maximum: 2147483647,
                description: 'The Time to live (TTL) value of the DNS record',
                examples: ['60'],
              }),
              Type.Null(),
            ]),
          ),
          type: Type.Optional(
            Type.Union([
              Type.Union(
                [
                  Type.Literal('A'),
                  Type.Literal('AAAA'),
                  Type.Literal('ALIAS'),
                  Type.Literal('CAA'),
                  Type.Literal('CNAME'),
                  Type.Literal('MX'),
                  Type.Literal('SRV'),
                  Type.Literal('TXT'),
                  Type.Literal('NS'),
                ],
                { description: 'The type of the DNS record', examples: ['A'] },
              ),
              Type.Null(),
            ]),
          ),
          value: Type.Optional(
            Type.Union([
              Type.String({ description: 'The value of the DNS record', examples: ['google.com'] }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/configuration/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          description: 'ID of the configuration to check',
          examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/integrations/configuration/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/configurations',
    tbValidator(
      'query',
      Type.Object({
        view: Type.Union([Type.Literal('account'), Type.Literal('project')]),
        teamId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/git-namespaces',
    tbValidator(
      'query',
      Type.Object({
        provider: Type.Optional(
          Type.Union([Type.Literal('github'), Type.Literal('gitlab'), Type.Literal('bitbucket')]),
        ),
        teamId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/integrations/log-drains/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'ID of the log drain to be deleted' }) }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/search-repo',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        namespaceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        provider: Type.Optional(
          Type.Union([Type.Literal('github'), Type.Literal('gitlab'), Type.Literal('bitbucket')]),
        ),
        installationId: Type.Optional(Type.String()),
        teamId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/log-drains',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(Type.String({ pattern: '^[a-zA-z0-9_]+$' })),
        teamId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/log-drains',
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object(
        {
          branch: Type.Optional(
            Type.String({ description: 'The branch regexp of log drain', examples: ['feature/*'] }),
          ),
          deliveryFormat: Type.Union([Type.Literal('json'), Type.Literal('ndjson')], {
            description: 'The delivery log format',
            examples: ['json'],
          }),
          environment: Type.Optional(
            Type.Union([Type.Literal('preview'), Type.Literal('production')], {
              description: 'The environment of log drain',
              examples: ['production'],
            }),
          ),
          headers: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description: 'Headers to be sent together with the request',
            }),
          ),
          projectIds: Type.Optional(
            Type.Array(Type.String({ pattern: '^[a-zA-z0-9_]+$' }), { minItems: 1, maxItems: 50 }),
          ),
          sources: Type.Array(
            Type.Union([
              Type.Literal('static'),
              Type.Literal('lambda'),
              Type.Literal('build'),
              Type.Literal('edge'),
              Type.Literal('external'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
          url: Type.String({
            format: 'uri',
            pattern: '^(http|https)?://',
            description: 'The log drain url',
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/log-drains/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/log-drains/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:idOrName/env/:id',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          description: 'The unique project identifier or the project name',
          examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
        }),
        id: Type.String({
          description: 'The unique ID for the environment variable to get the decrypted value.',
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams',
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.String({
              maxLength: 256,
              description:
                'The desired name for the Team. It will be generated from the provided slug if nothing is provided',
              examples: ['A Random Team'],
            }),
          ),
          slug: Type.String({
            maxLength: 48,
            description: 'The desired slug for the Team',
            examples: ['a-random-team'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/teams/:teamId',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          reasons: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  description: Type.String({
                    description: 'Description of the reason why the team is being deleted.',
                  }),
                  slug: Type.String({
                    description: 'Idenitifier slug of the reason why the team is being deleted.',
                  }),
                },
                {
                  additionalProperties: false,
                  description: 'An object describing the reason why the team is being deleted.',
                },
              ),
              {
                description:
                  'Optional array of objects that describe the reason why the team is being deleted.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/teams/:teamId/invites/:inviteId',
    tbValidator(
      'param',
      Type.Object({
        inviteId: Type.String({
          description: 'The Team invite code ID.',
          examples: ['2wn2hudbr4chb1ecywo9dvzo7g9sscs6mzcz8htdde0txyom4l'],
        }),
        teamId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:teamId/members',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        email: Type.Optional(
          Type.String({
            format: 'email',
            description: 'The email address of the user to invite',
            examples: ['john@example.com'],
          }),
        ),
        role: Type.Optional(Type.Any()),
        uid: Type.Optional(
          Type.String({
            description: 'The id of the user to invite',
            examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:teamId/members/teams/join',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        inviteCode: Type.Optional(
          Type.String({
            description: 'The invite code to join the team.',
            examples: ['fisdh38aejkeivn34nslfore9vjtn4ls'],
          }),
        ),
        teamId: Type.Optional(
          Type.String({ description: 'The team ID.', examples: ['team_3oNwMKqLHqEBh02CTPsrbNbe'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/teams/:teamId/members/:uid',
    tbValidator(
      'param',
      Type.Object({
        uid: Type.String({
          description: 'The user ID of the member.',
          examples: ['ndlgr43fadlPyCtREAqxxdyFK'],
        }),
        teamId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/teams/:teamId/members/:uid',
    tbValidator(
      'param',
      Type.Object({
        uid: Type.String({
          description: 'The ID of the member.',
          examples: ['ndfasllgPyCtREAqxxdyFKb'],
        }),
        teamId: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        confirmed: Type.Optional(
          Type.Literal(true, {
            description: 'Accept a user who requested access to the team.',
            examples: [true],
          }),
        ),
        joinedFrom: Type.Optional(
          Type.Object({ ssoUserId: Type.Optional(Type.Null()) }, { additionalProperties: false }),
        ),
        role: Type.Optional(
          Type.String({
            description: 'The role in the team of the member.',
            examples: [['MEMBER', 'VIEWER']],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:teamId/request',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          joinedFrom: Type.Object(
            {
              commitId: Type.Optional(
                Type.String({
                  description: 'The commit sha if the origin is a git provider.',
                  examples: ['f498d25d8bd654b578716203be73084b31130cd7'],
                }),
              ),
              gitUserId: Type.Optional(
                Type.Union([Type.String(), Type.Number()], {
                  description: 'The ID of the Git account of the user who requests access.',
                  examples: [103053343],
                }),
              ),
              gitUserLogin: Type.Optional(
                Type.String({
                  description:
                    'The login name for the Git account of the user who requests access.',
                  examples: ['jane-doe'],
                }),
              ),
              origin: Type.Union(
                [
                  Type.Literal('import'),
                  Type.Literal('teams'),
                  Type.Literal('github'),
                  Type.Literal('gitlab'),
                  Type.Literal('bitbucket'),
                  Type.Literal('feedback'),
                ],
                { description: 'The origin of the request.', examples: ['github'] },
              ),
              repoId: Type.Optional(
                Type.String({
                  description: 'The ID of the repository for the given Git provider.',
                  examples: ['67753070'],
                }),
              ),
              repoPath: Type.Optional(
                Type.String({
                  description: 'The path to the repository for the given Git provider.',
                  examples: ['jane-doe/example'],
                }),
              ),
            },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/teams/:teamId/request/:userId',
    tbValidator('param', Type.Object({ userId: Type.String(), teamId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/user',
    tbValidator(
      'json',
      Type.Object(
        {
          reasons: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  description: Type.String({
                    description: 'Description of the reason why the User account is being deleted.',
                  }),
                  slug: Type.String({
                    description:
                      'Idenitifier slug of the reason why the User account is being deleted.',
                  }),
                },
                {
                  additionalProperties: false,
                  description:
                    'An object describing the reason why the User account is being deleted.',
                },
              ),
              {
                description:
                  'Optional array of objects that describe the reason why the User account is being deleted.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(Type.String({ pattern: '^[a-zA-z0-9_]+$' })),
        teamId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks',
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object(
        {
          events: Type.Array(
            Type.Union([
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DomainCreate',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentCreate',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentErro',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentCancele',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentSucceede',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentRead',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentCheckRerequeste',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.IntegrationConfigurationPermissionUpgrade',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.IntegrationConfigurationRemove',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.IntegrationConfigurationScopeChangeConfirme',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.ProjectCreate',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.ProjectRemove',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentChecksComplete',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentRead',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentPrepare',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentErro',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentCheckRerequeste',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentCancele',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyProjectCreate',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyProjectRemove',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDomainCreate',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymen',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyIntegrationConfigurationPermissionUpdate',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyIntegrationConfigurationRemove',
              ),
              Type.Literal(
                'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyIntegrationConfigurationScopeChangeConfirme',
              ),
            ]),
            { minItems: 1 },
          ),
          projectIds: Type.Optional(
            Type.Array(Type.String({ pattern: '^[a-zA-z0-9_]+$' }), { minItems: 1, maxItems: 50 }),
          ),
          url: Type.String({ format: 'uri', pattern: '^https?://' }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/webhooks/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
