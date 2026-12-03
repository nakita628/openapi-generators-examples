import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const actionHandler = new Hono()
  .get(
    '/action/organization_activity_list',
    describeRoute({
      description: "Return an organization's activity stream",
      responses: { '200': { description: "List of an organization's activities" } },
      summary: 'Get the activity stream of an organization',
      tags: ['action'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ id: Type.Optional(Type.String({ default: 'ministry-of-agriculture' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/organization_activity_list_html',
    describeRoute({
      description: "Return an organization's activity stream as HTML",
      responses: { '200': { description: "List of an organization's activities in HTML" } },
      summary: 'Get the activity stream of an organization, HTML format',
      tags: ['action'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ id: Type.Optional(Type.String({ default: 'ministry-of-agriculture' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/organization_autocomplete',
    describeRoute({
      description: 'Return a list of organization names that contain a string',
      responses: { '200': { description: 'List of organizations' } },
      summary: 'Get names of organizations that match a query string',
      tags: ['action'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ default: 'ministry' })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/organization_follower_count',
    describeRoute({
      description: 'Return the number of followers of an organization',
      responses: { '200': { description: 'Count of organization followers' } },
      summary: 'Get number of followers of an organization',
      tags: ['action'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ id: Type.Optional(Type.String({ default: 'ministry-of-agriculture' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/organization_follower_list',
    describeRoute({
      description: 'Return a list of users that are following a given organization',
      responses: { '200': { description: 'List of organization followers' } },
      summary: 'Get users following an organization',
      tags: ['action'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ id: Type.Optional(Type.String({ default: 'ministry-of-agriculture' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/organization_list',
    describeRoute({
      description: 'Returns the names of all indexed organizations',
      responses: { '200': { description: 'List of organizations' } },
      summary: 'Get names of all organizations',
      tags: ['action'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/organization_list_for_user',
    describeRoute({
      description: 'Return the organizations that the user has a given permission for',
      responses: { '200': { description: 'List of organizations for given permission' } },
      summary: 'Get organizations that a user has a given permission for',
      tags: ['action'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ permission: Type.Optional(Type.String({ default: '"edit_group"' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/organization_revision_list',
    describeRoute({
      description: "Return an organization's revisions",
      responses: { '200': { description: "List of an organization's revisions" } },
      summary: 'Get organization revisions',
      tags: ['action'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ id: Type.Optional(Type.String({ default: 'ministry-of-agriculture' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/organization_show',
    describeRoute({
      description: 'Return the details of an organization',
      responses: { '200': { description: 'List organization details' } },
      summary: 'Get details of a specific organization',
      tags: ['action'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String({ default: 'ministry-of-agriculture' })),
          include_datasets: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/package_activity_list',
    describeRoute({
      description: "Returns a package's activity stream",
      responses: { '200': { description: 'List of activities' } },
      summary: 'Get the activity stream of a package (dataset)',
      tags: ['action'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String({ default: 'grizzly-bear-population-units' })),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '31' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/package_activity_list_html',
    describeRoute({
      description:
        "The activity stream is rendered as a snippet of HTML meant to be included in an HTML pag, i.e it doesn't have any header or footer.",
      responses: { '200': { description: 'List of activities rendered as HTML snippet' } },
      summary: 'Get the activity stream of a package (dataset), HTML format',
      tags: ['action'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String({ default: 'grizzly-bear-population-units' })),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '31' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/package_autocomplete',
    describeRoute({
      description: 'Return a list of datasets that match a string',
      responses: { '200': { description: 'List of datasets that match a string' } },
      summary: 'Find packages (datasets) matching a query',
      tags: ['action'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ default: '"Okanagan Lake"' })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/package_list',
    describeRoute({
      description: 'Returns the names of all indexed packages (datasets)',
      responses: { '200': { description: 'List of packages' } },
      summary: 'Get a list of all packages (datasets)',
      tags: ['action'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/package_relationships_list',
    describeRoute({
      description: "Return a dataset's relationships",
      responses: { '200': { description: 'List of dataset relationships' } },
      summary: 'Get package (dataset) relationships',
      tags: ['action'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String({ default: 'grizzly-bear-population-units' })),
          id2: Type.Optional(Type.String({ default: 'important-fossil-areas' })),
          rel: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/package_revision_list',
    describeRoute({
      description: "Return a dataset's revision as a list of dictionaries",
      responses: { '200': { description: 'List of dataset revisions' } },
      summary: 'Get list of revisions for a package (dataset)',
      tags: ['action'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String({ default: 'grizzly-bear-population-units' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/package_search',
    describeRoute({
      description: 'Searches for packages (datasets) matching the specified query terms',
      responses: { '200': { description: 'List of packages' } },
      summary: 'Find packages (datasets) matching query terms',
      tags: ['action'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ q: Type.Optional(Type.String({ default: '"Okanagan Lake"' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/package_show',
    describeRoute({
      description:
        'Returns metadata about the package (dataset) corresponding to the specified unique name',
      responses: { '200': { description: 'A package metadata object' } },
      summary: 'Get metadata about one specific package (dataset)',
      tags: ['action'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String({ default: 'grizzly-bear-population-units' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/related_list',
    describeRoute({
      description: "Returns a dataset's related items.",
      responses: { '200': { description: 'Search for related items' } },
      summary: 'Gets items related to a package (dataset)',
      tags: ['action'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          dataset: Type.Optional(Type.String()),
          type_filter: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
          featured: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/resource_search',
    describeRoute({
      description:
        'Returns a dictionary with two fields ``count`` and ``results``.             The ``count`` field contains the total number of Resources                found without the limit or query parameters having an effect.             The ``results`` field is a list of dictized Resource objects.             The query parameter is a required field. It is a string in                the form ``{field}:{term}`` or a list of strings, each of the             same form. Within each string, ``{field}`` is a field or extra             field on the Resource domain object.',
      responses: { '200': { description: 'Search for resources' } },
      summary: 'Find resources',
      tags: ['action'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.Optional(Type.String({ default: 'format:csv' })),
          fields: Type.Optional(Type.String()),
          order_by: Type.Optional(Type.String()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/resource_show',
    describeRoute({
      description: 'Return the metadata of a resource',
      responses: { '200': { description: 'Return metadata of a resource' } },
      summary: 'Get metadata for a specific resource',
      tags: ['action'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String({ default: 'e6c8bb1d-3726-418b-9b7e-1d97a9bbb817' })),
          include_tracking: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/status_show',
    describeRoute({
      description: 'Returns the site status',
      responses: {
        '200': { description: 'Returns the site status, version, installed extensions' },
      },
      summary: 'Get the site status',
      tags: ['action'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action/tag_list',
    describeRoute({
      description: 'Returns the names of all indexed tags',
      responses: { '200': { description: 'List of tags' } },
      summary: 'Get a list of tags',
      tags: ['action'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
