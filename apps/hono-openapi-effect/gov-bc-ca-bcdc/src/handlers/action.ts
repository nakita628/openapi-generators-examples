import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ministry-of-agriculture')),
          ),
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ministry-of-agriculture')),
          ),
        }),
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
      Schema.toStandardSchemaV1(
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ministry-of-agriculture')),
          ),
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ministry-of-agriculture')),
          ),
        }),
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
      Schema.toStandardSchemaV1(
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permission: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('"edit_group"')),
          ),
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ministry-of-agriculture')),
          ),
        }),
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
      Schema.toStandardSchemaV1(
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
      Schema.toStandardSchemaV1(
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
      Schema.toStandardSchemaV1(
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
      Schema.toStandardSchemaV1(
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
      Schema.toStandardSchemaV1(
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
      Schema.toStandardSchemaV1(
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('grizzly-bear-population-units')),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('"Okanagan Lake"'))),
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('grizzly-bear-population-units')),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          dataset: Schema.optionalKey(Schema.String),
          type_filter: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          featured: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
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
      Schema.toStandardSchemaV1(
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
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
