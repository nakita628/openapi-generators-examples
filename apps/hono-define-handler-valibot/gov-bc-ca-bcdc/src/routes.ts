import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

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
  query: v.object({ id: v.optional(v.string(), 'ministry-of-agriculture') }),
})

export const getActionOrganizationActivityListHtmlHandler = defineHandler({
  query: v.object({ id: v.optional(v.string(), 'ministry-of-agriculture') }),
})

export const getActionOrganizationAutocompleteHandler = defineHandler({
  query: v.object({
    q: v.optional(v.string(), 'ministry'),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
})

export const getActionOrganizationFollowerCountHandler = defineHandler({
  query: v.object({ id: v.optional(v.string(), 'ministry-of-agriculture') }),
})

export const getActionOrganizationFollowerListHandler = defineHandler({
  query: v.object({ id: v.optional(v.string(), 'ministry-of-agriculture') }),
})

export const getActionOrganizationListHandler = defineHandler({
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
})

export const getActionOrganizationListForUserHandler = defineHandler({
  query: v.object({ permission: v.optional(v.string(), '"edit_group"') }),
})

export const getActionOrganizationRevisionListHandler = defineHandler({
  query: v.object({ id: v.optional(v.string(), 'ministry-of-agriculture') }),
})

export const getActionOrganizationShowHandler = defineHandler({
  query: v.object({
    id: v.optional(v.string(), 'ministry-of-agriculture'),
    include_datasets: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const getActionPackageActivityListHandler = defineHandler({
  query: v.object({
    id: v.optional(v.string(), 'grizzly-bear-population-units'),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '31',
      ),
      v.metadata({ default: 31 }),
    ),
  }),
})

export const getActionPackageActivityListHtmlHandler = defineHandler({
  query: v.object({
    id: v.optional(v.string(), 'grizzly-bear-population-units'),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '31',
      ),
      v.metadata({ default: 31 }),
    ),
  }),
})

export const getActionPackageAutocompleteHandler = defineHandler({
  query: v.object({
    q: v.optional(v.string(), '"Okanagan Lake"'),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
})

export const getActionPackageListHandler = defineHandler({
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
})

export const getActionPackageRelationshipsListHandler = defineHandler({
  query: v.object({
    id: v.optional(v.string(), 'grizzly-bear-population-units'),
    id2: v.optional(v.string(), 'important-fossil-areas'),
    rel: v.optional(v.string()),
  }),
})

export const getActionPackageRevisionListHandler = defineHandler({
  query: v.object({ id: v.optional(v.string(), 'grizzly-bear-population-units') }),
})

export const getActionPackageSearchHandler = defineHandler({
  query: v.object({ q: v.optional(v.string(), '"Okanagan Lake"') }),
})

export const getActionPackageShowHandler = defineHandler({
  query: v.object({ id: v.optional(v.string(), 'grizzly-bear-population-units') }),
})

export const getActionRelatedListHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      dataset: v.string(),
      type_filter: v.string(),
      sort: v.string(),
      featured: v.string(),
    }),
  ),
})

export const getActionResourceSearchHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string(), 'format:csv'),
    fields: v.optional(v.string()),
    order_by: v.optional(v.string()),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
})

export const getActionResourceShowHandler = defineHandler({
  query: v.object({
    id: v.optional(v.string(), 'e6c8bb1d-3726-418b-9b7e-1d97a9bbb817'),
    include_tracking: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getActionStatusShowHandler = defineHandler({})

export const getActionTagListHandler = defineHandler({
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
})
