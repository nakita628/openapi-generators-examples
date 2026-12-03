import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const teamsHandler = new Hono()
  .get(
    '/teams/:organization_id_or_slug/:team_id_or_slug/',
    sValidator(
      'param',
      v.object({ organization_id_or_slug: v.string(), team_id_or_slug: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ expand: v.string(), collapse: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:organization_id_or_slug/:team_id_or_slug/',
    sValidator(
      'param',
      v.object({ organization_id_or_slug: v.string(), team_id_or_slug: v.string() }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          slug: v.pipe(
            v.pipe(v.string(), v.regex(/^(?![0-9]+$)[a-z0-9_\-]+$/), v.maxCodePoints(50)),
            v.description('Uniquely identifies a team. This is must be available.'),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('The name of the team.')),
          ),
        }),
        v.description(
          'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:organization_id_or_slug/:team_id_or_slug/',
    sValidator(
      'param',
      v.object({ organization_id_or_slug: v.string(), team_id_or_slug: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/',
    sValidator(
      'param',
      v.object({ organization_id_or_slug: v.string(), team_id_or_slug: v.string() }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          team_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('ID of the Sentry team to link to the external team.'),
          ),
          external_name: v.pipe(v.string(), v.description('The associated name for the provider.')),
          provider: v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
            ),
          ),
          integration_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The Integration ID.'),
          ),
          external_id: v.optional(
            v.pipe(v.nullable(v.string()), v.description('The associated user ID for provider.')),
          ),
        }),
        v.description(
          'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/:external_team_id/',
    sValidator(
      'param',
      v.object({
        organization_id_or_slug: v.string(),
        team_id_or_slug: v.string(),
        external_team_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          team_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('ID of the Sentry team to link to the external team.'),
          ),
          external_name: v.pipe(v.string(), v.description('The associated name for the provider.')),
          provider: v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
            ),
          ),
          integration_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The Integration ID.'),
          ),
          external_id: v.optional(
            v.pipe(v.nullable(v.string()), v.description('The associated user ID for provider.')),
          ),
        }),
        v.description(
          'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/:external_team_id/',
    sValidator(
      'param',
      v.object({
        organization_id_or_slug: v.string(),
        team_id_or_slug: v.string(),
        external_team_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:organization_id_or_slug/:team_id_or_slug/members/',
    sValidator(
      'param',
      v.object({ organization_id_or_slug: v.string(), team_id_or_slug: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ cursor: v.pipe(v.string(), v.minCodePoints(1)) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:organization_id_or_slug/:team_id_or_slug/projects/',
    sValidator(
      'param',
      v.object({ organization_id_or_slug: v.string(), team_id_or_slug: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ cursor: v.pipe(v.string(), v.minCodePoints(1)) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:organization_id_or_slug/:team_id_or_slug/projects/',
    sValidator(
      'param',
      v.object({ organization_id_or_slug: v.string(), team_id_or_slug: v.string() }),
    ),
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('The name for the project.'),
        ),
        slug: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.string(), v.regex(/^(?![0-9]+$)[a-z0-9_\-]+$/), v.maxCodePoints(100)),
            ),
            v.description(
              'Uniquely identifies a project and is used for the interface.\n        If not provided, it is automatically generated from the name.',
            ),
          ),
        ),
        platform: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The platform for the project.')),
        ),
        default_rules: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '\nDefaults to true where the behavior is to alert the user on every new\nissue. Setting this to false will turn this off and the user must create\ntheir own alerts to be notified of new issues.\n        ',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
