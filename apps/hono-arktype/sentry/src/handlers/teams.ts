import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const teamsHandler = new Hono()
  .get(
    '/teams/:organization_id_or_slug/:team_id_or_slug/',
    sValidator('param', type({ organization_id_or_slug: 'string', team_id_or_slug: 'string' })),
    sValidator('query', type({ 'expand?': 'string', 'collapse?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:organization_id_or_slug/:team_id_or_slug/',
    sValidator('param', type({ organization_id_or_slug: 'string', team_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        slug: type('string')
          .and(/^(?![0-9]+$)[a-z0-9_\-]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Uniquely identifies a team. This is must be available.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the team.'),
      }).describe(
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:organization_id_or_slug/:team_id_or_slug/',
    sValidator('param', type({ organization_id_or_slug: 'string', team_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/',
    sValidator('param', type({ organization_id_or_slug: 'string', team_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        team_id: type('number.integer').describe(
          'ID of the Sentry team to link to the external team.',
        ),
        external_name: type('string').describe('The associated name for the provider.'),
        provider: type(
          "'github' | 'github_enterprise' | 'jira_server' | 'slack' | 'slack_staging' | 'perforce' | 'gitlab' | 'cursor_origin' | 'msteams' | 'custom_scm'",
        ).describe(
          'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
        ),
        integration_id: type('number.integer').describe('The Integration ID.'),
        'external_id?': type('string | null').describe('The associated user ID for provider.'),
      }).describe(
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/:external_team_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        team_id_or_slug: 'string',
        external_team_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        team_id: type('number.integer').describe(
          'ID of the Sentry team to link to the external team.',
        ),
        external_name: type('string').describe('The associated name for the provider.'),
        provider: type(
          "'github' | 'github_enterprise' | 'jira_server' | 'slack' | 'slack_staging' | 'perforce' | 'gitlab' | 'cursor_origin' | 'msteams' | 'custom_scm'",
        ).describe(
          'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
        ),
        integration_id: type('number.integer').describe('The Integration ID.'),
        'external_id?': type('string | null').describe('The associated user ID for provider.'),
      }).describe(
        'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/:external_team_id/',
    sValidator(
      'param',
      type({
        organization_id_or_slug: 'string',
        team_id_or_slug: 'string',
        external_team_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:organization_id_or_slug/:team_id_or_slug/members/',
    sValidator('param', type({ organization_id_or_slug: 'string', team_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:organization_id_or_slug/:team_id_or_slug/projects/',
    sValidator('param', type({ organization_id_or_slug: 'string', team_id_or_slug: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:organization_id_or_slug/:team_id_or_slug/projects/',
    sValidator('param', type({ organization_id_or_slug: 'string', team_id_or_slug: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The name for the project.'),
        'slug?': type(
          type('string')
            .and(/^(?![0-9]+$)[a-z0-9_\-]+$/)
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        )
          .or('null')
          .describe(
            'Uniquely identifies a project and is used for the interface.\n        If not provided, it is automatically generated from the name.',
          ),
        'platform?': type('string | null').describe('The platform for the project.'),
        'default_rules?': type('boolean').describe(
          '\nDefaults to true where the behavior is to alert the user on every new\nissue. Setting this to false will turn this off and the user must create\ntheir own alerts to be notified of new issues.\n        ',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
