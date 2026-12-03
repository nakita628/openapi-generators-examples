import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const teamsHandler = new Hono()
  .get(
    '/teams/:organization_id_or_slug/:team_id_or_slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, team_id_or_slug: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          collapse: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:organization_id_or_slug/:team_id_or_slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, team_id_or_slug: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.check(
            Schema.isPattern(/^(?![0-9]+$)[a-z0-9_\-]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'Uniquely identifies a team. This is must be available.' }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'The name of the team.' }),
          ),
        }).annotate({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:organization_id_or_slug/:team_id_or_slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, team_id_or_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, team_id_or_slug: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the Sentry team to link to the external team.',
          }),
          external_name: Schema.String.annotate({
            description: 'The associated name for the provider.',
          }),
          provider: Schema.Literals([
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
          ]).annotate({
            description:
              'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
          }),
          integration_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The Integration ID.',
          }),
          external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The associated user ID for provider.',
            }),
          ),
        }).annotate({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/:external_team_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          team_id_or_slug: Schema.String,
          external_team_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the Sentry team to link to the external team.',
          }),
          external_name: Schema.String.annotate({
            description: 'The associated name for the provider.',
          }),
          provider: Schema.Literals([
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
          ]).annotate({
            description:
              'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
          }),
          integration_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The Integration ID.',
          }),
          external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The associated user ID for provider.',
            }),
          ),
        }).annotate({
          description:
            'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/:external_team_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          team_id_or_slug: Schema.String,
          external_team_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:organization_id_or_slug/:team_id_or_slug/members/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, team_id_or_slug: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:organization_id_or_slug/:team_id_or_slug/projects/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, team_id_or_slug: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:organization_id_or_slug/:team_id_or_slug/projects/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, team_id_or_slug: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'The name for the project.' }),
          slug: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?![0-9]+$)[a-z0-9_\-]+$/),
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ).annotate({
              description:
                'Uniquely identifies a project and is used for the interface.\n        If not provided, it is automatically generated from the name.',
            }),
          ),
          platform: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The platform for the project.' }),
          ),
          default_rules: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '\nDefaults to true where the behavior is to alert the user on every new\nissue. Setting this to false will turn this off and the user must create\ntheir own alerts to be notified of new issues.\n        ',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
