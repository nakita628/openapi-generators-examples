import { defineHandler } from 'hono/factory'
import * as z from 'zod'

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
  query: z.object({ id: z.string().default('ministry-of-agriculture').exactOptional() }),
})

export const getActionOrganizationActivityListHtmlHandler = defineHandler({
  query: z.object({ id: z.string().default('ministry-of-agriculture').exactOptional() }),
})

export const getActionOrganizationAutocompleteHandler = defineHandler({
  query: z.object({
    q: z.string().default('ministry').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
  }),
})

export const getActionOrganizationFollowerCountHandler = defineHandler({
  query: z.object({ id: z.string().default('ministry-of-agriculture').exactOptional() }),
})

export const getActionOrganizationFollowerListHandler = defineHandler({
  query: z.object({ id: z.string().default('ministry-of-agriculture').exactOptional() }),
})

export const getActionOrganizationListHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
  }),
})

export const getActionOrganizationListForUserHandler = defineHandler({
  query: z.object({ permission: z.string().default('"edit_group"').exactOptional() }),
})

export const getActionOrganizationRevisionListHandler = defineHandler({
  query: z.object({ id: z.string().default('ministry-of-agriculture').exactOptional() }),
})

export const getActionOrganizationShowHandler = defineHandler({
  query: z.object({
    id: z.string().default('ministry-of-agriculture').exactOptional(),
    include_datasets: z.stringbool().default(true).exactOptional(),
  }),
})

export const getActionPackageActivityListHandler = defineHandler({
  query: z.object({
    id: z.string().default('grizzly-bear-population-units').exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(31)
      .exactOptional(),
  }),
})

export const getActionPackageActivityListHtmlHandler = defineHandler({
  query: z.object({
    id: z.string().default('grizzly-bear-population-units').exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(31)
      .exactOptional(),
  }),
})

export const getActionPackageAutocompleteHandler = defineHandler({
  query: z.object({
    q: z.string().default('"Okanagan Lake"').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
  }),
})

export const getActionPackageListHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
  }),
})

export const getActionPackageRelationshipsListHandler = defineHandler({
  query: z.object({
    id: z.string().default('grizzly-bear-population-units').exactOptional(),
    id2: z.string().default('important-fossil-areas').exactOptional(),
    rel: z.string().exactOptional(),
  }),
})

export const getActionPackageRevisionListHandler = defineHandler({
  query: z.object({ id: z.string().default('grizzly-bear-population-units').exactOptional() }),
})

export const getActionPackageSearchHandler = defineHandler({
  query: z.object({ q: z.string().default('"Okanagan Lake"').exactOptional() }),
})

export const getActionPackageShowHandler = defineHandler({
  query: z.object({ id: z.string().default('grizzly-bear-population-units').exactOptional() }),
})

export const getActionRelatedListHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    dataset: z.string().exactOptional(),
    type_filter: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    featured: z.string().exactOptional(),
  }),
})

export const getActionResourceSearchHandler = defineHandler({
  query: z.object({
    query: z.string().default('format:csv').exactOptional(),
    fields: z.string().exactOptional(),
    order_by: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
})

export const getActionResourceShowHandler = defineHandler({
  query: z.object({
    id: z.string().default('e6c8bb1d-3726-418b-9b7e-1d97a9bbb817').exactOptional(),
    include_tracking: z.stringbool().default(false).exactOptional(),
  }),
})

export const getActionStatusShowHandler = defineHandler({})

export const getActionTagListHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
  }),
})
