import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const teamsHandler = new Hono()
  .get(
    '/teams/:organization_id_or_slug/:team_id_or_slug/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), team_id_or_slug: z.string() }),
    ),
    sValidator(
      'query',
      z.object({ expand: z.string().exactOptional(), collapse: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:organization_id_or_slug/:team_id_or_slug/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), team_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z
        .object({
          slug: z
            .string()
            .regex(/^(?![0-9]+$)[a-z0-9_\-]+$/)
            .max(50)
            .meta({ description: 'Uniquely identifies a team. This is must be available.' }),
          name: z.string().max(64).meta({ description: 'The name of the team.' }).exactOptional(),
        })
        .meta({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:organization_id_or_slug/:team_id_or_slug/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), team_id_or_slug: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), team_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z
        .object({
          team_id: z
            .int()
            .meta({ description: 'ID of the Sentry team to link to the external team.' }),
          external_name: z.string().meta({ description: 'The associated name for the provider.' }),
          provider: z
            .enum([
              'github',
              'github_enterprise',
              'jira_server',
              'slack',
              'slack_staging',
              'perforce',
              'gitlab',
              'cursor_origin',
              'msteams',
              'custom_scm',
            ])
            .meta({
              description:
                'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
            }),
          integration_id: z.int().meta({ description: 'The Integration ID.' }),
          external_id: z
            .string()
            .nullable()
            .meta({ description: 'The associated user ID for provider.' })
            .exactOptional(),
        })
        .meta({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/:external_team_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        team_id_or_slug: z.string(),
        external_team_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          team_id: z
            .int()
            .meta({ description: 'ID of the Sentry team to link to the external team.' }),
          external_name: z.string().meta({ description: 'The associated name for the provider.' }),
          provider: z
            .enum([
              'github',
              'github_enterprise',
              'jira_server',
              'slack',
              'slack_staging',
              'perforce',
              'gitlab',
              'cursor_origin',
              'msteams',
              'custom_scm',
            ])
            .meta({
              description:
                'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
            }),
          integration_id: z.int().meta({ description: 'The Integration ID.' }),
          external_id: z
            .string()
            .nullable()
            .meta({ description: 'The associated user ID for provider.' })
            .exactOptional(),
        })
        .meta({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/:external_team_id/',
    sValidator(
      'param',
      z.object({
        organization_id_or_slug: z.string(),
        team_id_or_slug: z.string(),
        external_team_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:organization_id_or_slug/:team_id_or_slug/members/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), team_id_or_slug: z.string() }),
    ),
    sValidator('query', z.object({ cursor: z.string().min(1).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:organization_id_or_slug/:team_id_or_slug/projects/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), team_id_or_slug: z.string() }),
    ),
    sValidator('query', z.object({ cursor: z.string().min(1).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:organization_id_or_slug/:team_id_or_slug/projects/',
    sValidator(
      'param',
      z.object({ organization_id_or_slug: z.string(), team_id_or_slug: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        name: z.string().max(50).meta({ description: 'The name for the project.' }),
        slug: z
          .string()
          .regex(/^(?![0-9]+$)[a-z0-9_\-]+$/)
          .max(100)
          .nullable()
          .meta({
            description:
              'Uniquely identifies a project and is used for the interface.\n        If not provided, it is automatically generated from the name.',
          })
          .exactOptional(),
        platform: z
          .string()
          .nullable()
          .meta({ description: 'The platform for the project.' })
          .exactOptional(),
        default_rules: z
          .boolean()
          .meta({
            description:
              '\nDefaults to true where the behavior is to alert the user on every new\nissue. Setting this to false will turn this off and the user must create\ntheir own alerts to be notified of new issues.\n        ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
