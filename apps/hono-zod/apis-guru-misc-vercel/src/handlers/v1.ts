import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono()
  .get(
    '/v1/deployments/:deploymentId/checks',
    sValidator(
      'param',
      z.object({
        deploymentId: z
          .string()
          .meta({
            description: 'The deployment to get all checks for',
            examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/deployments/:deploymentId/checks',
    sValidator(
      'param',
      z.object({
        deploymentId: z
          .string()
          .meta({
            description: 'The deployment to create the check for.',
            examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.object({
        blocking: z
          .boolean()
          .meta({
            description: 'Whether the check should block a deployment from succeeding',
            examples: [true],
          }),
        detailsUrl: z
          .string()
          .meta({
            description: 'URL to display for further details',
            examples: ['http://example.com'],
          })
          .exactOptional(),
        externalId: z
          .string()
          .meta({
            description: 'An identifier that can be used as an external reference',
            examples: ['1234abc'],
          })
          .exactOptional(),
        name: z
          .string()
          .max(100)
          .meta({
            description: 'The name of the check being created',
            examples: ['Performance Check'],
          }),
        path: z
          .string()
          .max(255)
          .meta({ description: 'Path of the page that is being checked', examples: ['/'] })
          .exactOptional(),
        rerequestable: z
          .boolean()
          .meta({
            description:
              'Whether a user should be able to request for the check to be rerun if it fails',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/deployments/:deploymentId/checks/:checkId',
    sValidator(
      'param',
      z.object({
        deploymentId: z
          .string()
          .meta({
            description: 'The deployment to get the check for.',
            examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
        checkId: z
          .string()
          .meta({
            description: 'The check to fetch',
            examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/deployments/:deploymentId/checks/:checkId',
    sValidator(
      'param',
      z.object({
        deploymentId: z
          .string()
          .meta({
            description: 'The deployment to update the check for.',
            examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
        checkId: z
          .string()
          .meta({
            description: 'The check being updated',
            examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.object({
        conclusion: z
          .enum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped'])
          .meta({ description: 'The result of the check being run' })
          .exactOptional(),
        detailsUrl: z
          .string()
          .meta({
            description: 'A URL a user may visit to see more information about the check',
            examples: ['https://example.com/check/run/1234abc'],
          })
          .exactOptional(),
        externalId: z
          .string()
          .meta({
            description: 'An identifier that can be used as an external reference',
            examples: ['1234abc'],
          })
          .exactOptional(),
        name: z
          .string()
          .max(100)
          .meta({
            description: 'The name of the check being created',
            examples: ['Performance Check'],
          })
          .exactOptional(),
        output: z
          .object({
            metrics: z
              .strictObject({
                CLS: z.object({
                  previousValue: z
                    .number()
                    .meta({
                      description: 'Previous Cumulative Layout Shift value to display a delta',
                      examples: [2],
                    })
                    .exactOptional(),
                  source: z.literal('web-vitals'),
                  value: z
                    .number()
                    .nullable()
                    .meta({ description: 'Cumulative Layout Shift value', examples: [4] }),
                }),
                FCP: z.object({
                  previousValue: z
                    .number()
                    .meta({
                      description: 'Previous First Contentful Paint value to display a delta',
                      examples: [900],
                    })
                    .exactOptional(),
                  source: z.literal('web-vitals'),
                  value: z
                    .number()
                    .nullable()
                    .meta({ description: 'First Contentful Paint value', examples: [1200] }),
                }),
                LCP: z.object({
                  previousValue: z
                    .number()
                    .meta({
                      description: 'Previous Largest Contentful Paint value to display a delta',
                      examples: [1000],
                    })
                    .exactOptional(),
                  source: z.literal('web-vitals'),
                  value: z
                    .number()
                    .nullable()
                    .meta({ description: 'Largest Contentful Paint value', examples: [1200] }),
                }),
                TBT: z.object({
                  previousValue: z
                    .number()
                    .meta({
                      description: 'Previous Total Blocking Time value to display a delta',
                      examples: [3500],
                    })
                    .exactOptional(),
                  source: z.literal('web-vitals'),
                  value: z
                    .number()
                    .nullable()
                    .meta({ description: 'Total Blocking Time value', examples: [3000] }),
                }),
                virtualExperienceScore: z
                  .object({
                    previousValue: z
                      .int()
                      .min(0)
                      .max(100)
                      .meta({
                        description:
                          'A previous Virtual Experience Score value to display a delta, between 0 and 100',
                        examples: [35],
                      })
                      .exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z
                      .int()
                      .min(0)
                      .max(100)
                      .nullable()
                      .meta({
                        description:
                          'The calculated Virtual Experience Score value, between 0 and 100',
                        examples: [30],
                      }),
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Metrics about the page' })
              .exactOptional(),
          })
          .meta({ description: 'The results of the check Run' })
          .exactOptional(),
        path: z
          .string()
          .max(255)
          .meta({ description: 'Path of the page that is being checked', examples: ['/'] })
          .exactOptional(),
        status: z
          .enum(['running', 'completed'])
          .meta({ description: 'The current status of the check' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/deployments/:deploymentId/checks/:checkId/rerequest',
    sValidator(
      'param',
      z.object({
        deploymentId: z
          .string()
          .meta({
            description: 'The deployment to rerun the check for.',
            examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
        checkId: z
          .string()
          .meta({
            description: 'The check to rerun',
            examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
          }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/domains/records/:recordId',
    sValidator(
      'param',
      z.object({
        recordId: z
          .string()
          .meta({
            description: 'The id of the DNS record',
            examples: ['rec_2qn7pzrx89yxy34vezpd31y9'],
          }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.strictObject({
        mxPriority: z
          .int()
          .nullable()
          .meta({ description: 'The MX priority value of the DNS record' })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the DNS record', examples: ['example-1'] })
          .exactOptional(),
        srv: z
          .strictObject({
            port: z.int().nullable().meta({ description: '' }),
            priority: z.int().nullable().meta({ description: '' }),
            target: z
              .string()
              .max(255)
              .nullable()
              .meta({ description: '', examples: ['example2.com.'] }),
            weight: z.int().nullable().meta({ description: '' }),
          })
          .nullable()
          .exactOptional(),
        ttl: z
          .int()
          .min(60)
          .max(2147483647)
          .nullable()
          .meta({ description: 'The Time to live (TTL) value of the DNS record', examples: ['60'] })
          .exactOptional(),
        type: z
          .enum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'])
          .nullable()
          .meta({ description: 'The type of the DNS record', examples: ['A'] })
          .exactOptional(),
        value: z
          .string()
          .nullable()
          .meta({ description: 'The value of the DNS record', examples: ['google.com'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/configuration/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .meta({
            description: 'ID of the configuration to check',
            examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'],
          }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/integrations/configuration/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/configurations',
    sValidator(
      'query',
      z.object({ view: z.enum(['account', 'project']), teamId: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/git-namespaces',
    sValidator(
      'query',
      z.object({
        provider: z.enum(['github', 'gitlab', 'bitbucket']).exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/integrations/log-drains/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ description: 'ID of the log drain to be deleted' }) }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/search-repo',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        namespaceId: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.string(),
          ])
          .nullable()
          .exactOptional(),
        provider: z.enum(['github', 'gitlab', 'bitbucket']).exactOptional(),
        installationId: z.string().exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/log-drains',
    sValidator(
      'query',
      z.object({
        projectId: z
          .string()
          .regex(/^[a-zA-z0-9_]+$/)
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/log-drains',
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.strictObject({
        branch: z
          .string()
          .meta({ description: 'The branch regexp of log drain', examples: ['feature/*'] })
          .exactOptional(),
        deliveryFormat: z
          .enum(['json', 'ndjson'])
          .meta({ description: 'The delivery log format', examples: ['json'] }),
        environment: z
          .enum(['preview', 'production'])
          .meta({ description: 'The environment of log drain', examples: ['production'] })
          .exactOptional(),
        headers: z
          .record(z.string(), z.string())
          .meta({ description: 'Headers to be sent together with the request' })
          .exactOptional(),
        projectIds: z
          .array(z.string().regex(/^[a-zA-z0-9_]+$/))
          .min(1)
          .max(50)
          .exactOptional(),
        sources: z
          .array(z.enum(['static', 'lambda', 'build', 'edge', 'external']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        url: z
          .url()
          .regex(/^(http|https)?:\/\//)
          .meta({ description: 'The log drain url' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/log-drains/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/log-drains/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:idOrName/env/:id',
    sValidator(
      'param',
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
          }),
        id: z
          .string()
          .meta({
            description: 'The unique ID for the environment variable to get the decrypted value.',
          }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams',
    sValidator(
      'json',
      z.strictObject({
        name: z
          .string()
          .max(256)
          .meta({
            description:
              'The desired name for the Team. It will be generated from the provided slug if nothing is provided',
            examples: ['A Random Team'],
          })
          .exactOptional(),
        slug: z
          .string()
          .max(48)
          .meta({ description: 'The desired slug for the Team', examples: ['a-random-team'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/teams/:teamId',
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        reasons: z
          .array(
            z
              .strictObject({
                description: z
                  .string()
                  .meta({
                    description: 'Description of the reason why the team is being deleted.',
                  }),
                slug: z
                  .string()
                  .meta({
                    description: 'Idenitifier slug of the reason why the team is being deleted.',
                  }),
              })
              .meta({
                description: 'An object describing the reason why the team is being deleted.',
              }),
          )
          .meta({
            description:
              'Optional array of objects that describe the reason why the team is being deleted.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/teams/:teamId/invites/:inviteId',
    sValidator(
      'param',
      z.object({
        inviteId: z
          .string()
          .meta({
            description: 'The Team invite code ID.',
            examples: ['2wn2hudbr4chb1ecywo9dvzo7g9sscs6mzcz8htdde0txyom4l'],
          }),
        teamId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:teamId/members',
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator(
      'json',
      z.object({
        email: z
          .email()
          .meta({
            description: 'The email address of the user to invite',
            examples: ['john@example.com'],
          })
          .exactOptional(),
        role: z.any().exactOptional(),
        uid: z
          .string()
          .meta({
            description: 'The id of the user to invite',
            examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:teamId/members/teams/join',
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator(
      'json',
      z.object({
        inviteCode: z
          .string()
          .meta({
            description: 'The invite code to join the team.',
            examples: ['fisdh38aejkeivn34nslfore9vjtn4ls'],
          })
          .exactOptional(),
        teamId: z
          .string()
          .meta({ description: 'The team ID.', examples: ['team_3oNwMKqLHqEBh02CTPsrbNbe'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/teams/:teamId/members/:uid',
    sValidator(
      'param',
      z.object({
        uid: z
          .string()
          .meta({
            description: 'The user ID of the member.',
            examples: ['ndlgr43fadlPyCtREAqxxdyFK'],
          }),
        teamId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/teams/:teamId/members/:uid',
    sValidator(
      'param',
      z.object({
        uid: z
          .string()
          .meta({ description: 'The ID of the member.', examples: ['ndfasllgPyCtREAqxxdyFKb'] }),
        teamId: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        confirmed: z
          .literal(true)
          .meta({
            description: 'Accept a user who requested access to the team.',
            examples: [true],
          })
          .exactOptional(),
        joinedFrom: z.strictObject({ ssoUserId: z.null().exactOptional() }).exactOptional(),
        role: z
          .string()
          .meta({
            description: 'The role in the team of the member.',
            examples: [['MEMBER', 'VIEWER']],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:teamId/request',
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        joinedFrom: z.strictObject({
          commitId: z
            .string()
            .meta({
              description: 'The commit sha if the origin is a git provider.',
              examples: ['f498d25d8bd654b578716203be73084b31130cd7'],
            })
            .exactOptional(),
          gitUserId: z
            .xor([z.string(), z.number()])
            .meta({
              description: 'The ID of the Git account of the user who requests access.',
              examples: [103053343],
            })
            .exactOptional(),
          gitUserLogin: z
            .string()
            .meta({
              description: 'The login name for the Git account of the user who requests access.',
              examples: ['jane-doe'],
            })
            .exactOptional(),
          origin: z
            .enum(['import', 'teams', 'github', 'gitlab', 'bitbucket', 'feedback'])
            .meta({ description: 'The origin of the request.', examples: ['github'] }),
          repoId: z
            .string()
            .meta({
              description: 'The ID of the repository for the given Git provider.',
              examples: ['67753070'],
            })
            .exactOptional(),
          repoPath: z
            .string()
            .meta({
              description: 'The path to the repository for the given Git provider.',
              examples: ['jane-doe/example'],
            })
            .exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/teams/:teamId/request/:userId',
    sValidator('param', z.object({ userId: z.string(), teamId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/user',
    sValidator(
      'json',
      z.strictObject({
        reasons: z
          .array(
            z
              .strictObject({
                description: z
                  .string()
                  .meta({
                    description: 'Description of the reason why the User account is being deleted.',
                  }),
                slug: z
                  .string()
                  .meta({
                    description:
                      'Idenitifier slug of the reason why the User account is being deleted.',
                  }),
              })
              .meta({
                description:
                  'An object describing the reason why the User account is being deleted.',
              }),
          )
          .meta({
            description:
              'Optional array of objects that describe the reason why the User account is being deleted.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks',
    sValidator(
      'query',
      z.object({
        projectId: z
          .string()
          .regex(/^[a-zA-z0-9_]+$/)
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks',
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.strictObject({
        events: z
          .array(
            z.enum([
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
          )
          .min(1),
        projectIds: z
          .array(z.string().regex(/^[a-zA-z0-9_]+$/))
          .min(1)
          .max(50)
          .exactOptional(),
        url: z.url().regex(/^https?:\/\//),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/webhooks/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
