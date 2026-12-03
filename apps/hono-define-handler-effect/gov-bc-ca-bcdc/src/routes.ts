import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const GithubAccessCodeSecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://github.com/login/oauth/authorize',
      scopes: {
        'admin:org': 'Fully manage organization, teams, and memberships.',
        'admin:public_key': 'Fully manage public keys.',
        'admin:repo_hook':
          'Grants read, write, ping, and delete access to hooks in public or private repositories.',
        delete_repo: 'Grants access to delete adminable repositories.',
        gist: 'Grants write access to gists.',
        notifications:
          "Grants read access to a user's notifications. repo also provides this access.",
        public_repo:
          'Grants read/write access to code, commit statuses, and deployment statuses for public repositories and organizations.',
        'read:org': 'Read-only access to organization, teams, and membership.',
        'read:public_key': 'List and view details for public keys.',
        'read:repo_hook': 'Grants read and ping access to hooks in public or private repositories.',
        repo: 'Grants read/write access to code, commit statuses, and deployment statuses for public and private repositories and organizations.',
        'repo:status':
          'Grants read/write access to public and private repository commit statuses. This scope is only necessary to grant other users or services access to private repository commit statuses without granting access to the code.',
        repo_deployment:
          'Grants access to deployment statuses for public and private repositories. This scope is only necessary to grant other users or services access to deployment statuses, without granting access to the code.',
        user: 'Grants read/write access to profile info only. Note that this scope includes user:email and user:follow.',
        'user:email': "Grants read access to a user's email addresses.",
        'user:follow': 'Grants access to follow or unfollow other users.',
        'write:org': 'Publicize and unpublicize organization membership.',
        'write:public_key': 'Create, list, and view details for public keys.',
        'write:repo_hook':
          'Grants read, write, and ping access to hooks in public or private repositories.',
      },
      tokenUrl: 'https://github.com/login/oauth/access_token',
    },
  },
  type: 'oauth2',
}
export const InternalApiKeySecurityScheme = { in: 'header', name: 'ckan_api_key', type: 'apiKey' }

export const getActionOrganizationActivityListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('ministry-of-agriculture')),
      ),
    }),
  ),
})

export const getActionOrganizationActivityListHtmlHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('ministry-of-agriculture')),
      ),
    }),
  ),
})

export const getActionOrganizationAutocompleteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ministry'))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
})

export const getActionOrganizationFollowerCountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('ministry-of-agriculture')),
      ),
    }),
  ),
})

export const getActionOrganizationFollowerListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('ministry-of-agriculture')),
      ),
    }),
  ),
})

export const getActionOrganizationListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
})

export const getActionOrganizationListForUserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      permission: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('"edit_group"')),
      ),
    }),
  ),
})

export const getActionOrganizationRevisionListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('ministry-of-agriculture')),
      ),
    }),
  ),
})

export const getActionOrganizationShowHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('ministry-of-agriculture')),
      ),
      include_datasets: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const getActionPackageActivityListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('grizzly-bear-population-units')),
      ),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(31))),
    }),
  ),
})

export const getActionPackageActivityListHtmlHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('grizzly-bear-population-units')),
      ),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(31))),
    }),
  ),
})

export const getActionPackageAutocompleteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('"Okanagan Lake"'))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
})

export const getActionPackageListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
})

export const getActionPackageRelationshipsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('grizzly-bear-population-units')),
      ),
      id2: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('important-fossil-areas')),
      ),
      rel: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionPackageRevisionListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('grizzly-bear-population-units')),
      ),
    }),
  ),
})

export const getActionPackageSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('"Okanagan Lake"'))),
    }),
  ),
})

export const getActionPackageShowHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('grizzly-bear-population-units')),
      ),
    }),
  ),
})

export const getActionRelatedListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      dataset: Schema.optionalKey(Schema.String),
      type_filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      featured: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionResourceSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('format:csv'))),
      fields: Schema.optionalKey(Schema.String),
      order_by: Schema.optionalKey(Schema.String),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
})

export const getActionResourceShowHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('e6c8bb1d-3726-418b-9b7e-1d97a9bbb817')),
      ),
      include_tracking: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getActionStatusShowHandler = defineHandler({})

export const getActionTagListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
})
