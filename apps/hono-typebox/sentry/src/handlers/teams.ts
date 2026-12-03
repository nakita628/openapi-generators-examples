import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const teamsHandler = new Hono()
  .get(
    '/teams/:organization_id_or_slug/:team_id_or_slug/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), team_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({ expand: Type.Optional(Type.String()), collapse: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:organization_id_or_slug/:team_id_or_slug/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), team_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          slug: Type.String({
            pattern: '^(?![0-9]+$)[a-z0-9_\\-]+$',
            maxLength: 50,
            description: 'Uniquely identifies a team. This is must be available.',
          }),
          name: Type.Optional(Type.String({ maxLength: 64, description: 'The name of the team.' })),
        },
        {
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:organization_id_or_slug/:team_id_or_slug/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), team_id_or_slug: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), team_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          team_id: Type.Integer({
            description: 'ID of the Sentry team to link to the external team.',
          }),
          external_name: Type.String({ description: 'The associated name for the provider.' }),
          provider: Type.Union(
            [
              Type.Literal('github'),
              Type.Literal('github_enterprise'),
              Type.Literal('jira_server'),
              Type.Literal('slack'),
              Type.Literal('slack_staging'),
              Type.Literal('perforce'),
              Type.Literal('gitlab'),
              Type.Literal('cursor_origin'),
              Type.Literal('msteams'),
              Type.Literal('custom_scm'),
            ],
            {
              description:
                'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
            },
          ),
          integration_id: Type.Integer({ description: 'The Integration ID.' }),
          external_id: Type.Optional(
            Type.Union([
              Type.String({ description: 'The associated user ID for provider.' }),
              Type.Null(),
            ]),
          ),
        },
        {
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/:external_team_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        team_id_or_slug: Type.String(),
        external_team_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          team_id: Type.Integer({
            description: 'ID of the Sentry team to link to the external team.',
          }),
          external_name: Type.String({ description: 'The associated name for the provider.' }),
          provider: Type.Union(
            [
              Type.Literal('github'),
              Type.Literal('github_enterprise'),
              Type.Literal('jira_server'),
              Type.Literal('slack'),
              Type.Literal('slack_staging'),
              Type.Literal('perforce'),
              Type.Literal('gitlab'),
              Type.Literal('cursor_origin'),
              Type.Literal('msteams'),
              Type.Literal('custom_scm'),
            ],
            {
              description:
                'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
            },
          ),
          integration_id: Type.Integer({ description: 'The Integration ID.' }),
          external_id: Type.Optional(
            Type.Union([
              Type.String({ description: 'The associated user ID for provider.' }),
              Type.Null(),
            ]),
          ),
        },
        {
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/:external_team_id/',
    tbValidator(
      'param',
      Type.Object({
        organization_id_or_slug: Type.String(),
        team_id_or_slug: Type.String(),
        external_team_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:organization_id_or_slug/:team_id_or_slug/members/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), team_id_or_slug: Type.String() }),
    ),
    tbValidator('query', Type.Object({ cursor: Type.Optional(Type.String({ minLength: 1 })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:organization_id_or_slug/:team_id_or_slug/projects/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), team_id_or_slug: Type.String() }),
    ),
    tbValidator('query', Type.Object({ cursor: Type.Optional(Type.String({ minLength: 1 })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:organization_id_or_slug/:team_id_or_slug/projects/',
    tbValidator(
      'param',
      Type.Object({ organization_id_or_slug: Type.String(), team_id_or_slug: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ maxLength: 50, description: 'The name for the project.' }),
        slug: Type.Optional(
          Type.Union([
            Type.String({
              pattern: '^(?![0-9]+$)[a-z0-9_\\-]+$',
              maxLength: 100,
              description:
                'Uniquely identifies a project and is used for the interface.\n        If not provided, it is automatically generated from the name.',
            }),
            Type.Null(),
          ]),
        ),
        platform: Type.Optional(
          Type.Union([Type.String({ description: 'The platform for the project.' }), Type.Null()]),
        ),
        default_rules: Type.Optional(
          Type.Boolean({
            description:
              '\nDefaults to true where the behavior is to alert the user on every new\nissue. Setting this to false will turn this off and the user must create\ntheir own alerts to be notified of new issues.\n        ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
