import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AggregateSchema = Schema.Literals(['ok', 'test', 'staging', 'no']).annotate({
  description: 'Enumeration of aggregate values',
})

export type Aggregate = Schema.Schema.Type<typeof AggregateSchema>

export const AssemblySchema = Schema.Struct({
  group_probabilities: Schema.Array(Schema.Number).annotate({
    description:
      'Statistical probability of each group. It MUST have the same length as `sites_in_groups`.\nIt SHOULD sum to one.\nSee below for examples of how to specify the probability of the occurrence of a vacancy.\nThe possible reasons for the values not to sum to one are the same as already specified above for the `concentration` of each `species`.',
  }),
  sites_in_groups: Schema.Array(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
    description:
      'Index of the sites (0-based) that belong to each group for each assembly.\n\n- **Examples**:\n    - `[[1], [2]]`: two groups, one with the second site, one with the third.\n    - `[[1,2], [3]]`: one group with the second and third site, one with the fourth.',
  }),
}).annotate({
  description:
    'A description of groups of sites that are statistically correlated.\n\n- **Examples** (for each entry of the assemblies list):\n    - `{"sites_in_groups": [[0], [1]], "group_probabilities: [0.3, 0.7]}`: the first site and the second site never occur at the same time in the unit cell.\n      Statistically, 30 % of the times the first site is present, while 70 % of the times the second site is present.\n    - `{"sites_in_groups": [[1,2], [3]], "group_probabilities: [0.3, 0.7]}`: the second and third site are either present together or not present; they form the first group of atoms for this assembly.\n      The second group is formed by the fourth site. Sites of the first group (the second and the third) are never present at the same time as the fourth site.\n      30 % of times sites 1 and 2 are present (and site 3 is absent); 70 % of times site 3 is present (and sites 1 and 2 are absent).',
})

export type Assembly = Schema.Schema.Type<typeof AssemblySchema>

export const AttributesSchema = Schema.Struct({}).annotate({
  description:
    'Members of the attributes object ("attributes") represent information about the resource object in which it\'s defined.\nThe keys for Attributes MUST NOT be:\n    relationships\n    links\n    id\n    type',
})

export type Attributes = Schema.Schema.Type<typeof AttributesSchema>

export const AvailableApiVersionSchema = Schema.Struct({
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.isPattern(/.+\/v[0-1](\.[0-9]+)*\/?$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({
    description:
      'A string specifying a versioned base URL that MUST adhere to the rules in section Base URL',
  }),
  version: Schema.String.check(
    Schema.isPattern(
      /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/,
    ),
  ).annotate({
    description:
      "A string containing the full version number of the API served at that versioned base URL.\nThe version number string MUST NOT be prefixed by, e.g., 'v'.\nExamples: `1.0.0`, `1.0.0-rc.2`.",
  }),
}).annotate({ description: 'A JSON object containing information about an available API version' })

export type AvailableApiVersion = Schema.Schema.Type<typeof AvailableApiVersionSchema>

export const BaseInfoAttributesSchema = Schema.Struct({
  api_version: Schema.String.check(
    Schema.isPattern(
      /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/,
    ),
  ).annotate({
    description:
      'Presently used full version of the OPTIMADE API.\nThe version number string MUST NOT be prefixed by, e.g., "v".\nExamples: `1.0.0`, `1.0.0-rc.2`.',
  }),
  available_api_versions: Schema.Array(AvailableApiVersionSchema).annotate({
    description: 'A list of dictionaries of available API versions at other base URLs',
  }),
  available_endpoints: Schema.Array(Schema.String).annotate({
    description:
      'List of available endpoints (i.e., the string to be appended to the versioned base URL).',
  }),
  entry_types_by_format: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
    description: 'Available entry endpoints as a function of output formats.',
  }),
  formats: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(['json'])))
    .annotate({ description: 'List of available output formats.' }),
  is_index: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'If true, this is an index meta-database base URL (see section Index Meta-Database). If this member is not provided, the client MUST assume this is not an index meta-database base URL (i.e., the default is for `is_index` to be `false`).',
  }),
}).annotate({ description: 'Attributes for Base URL Info endpoint' })

export type BaseInfoAttributes = Schema.Schema.Type<typeof BaseInfoAttributesSchema>

export const MetaSchema = Schema.Struct({}).annotate({
  description:
    'Non-standard meta-information that can not be represented as an attribute or relationship.',
})

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const LinkSchema = Schema.Struct({
  href: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({ description: 'a string containing the link’s URL.' }),
  meta: Schema.optionalKey(
    MetaSchema.annotate({
      description: 'a meta object containing non-standard meta-information about the link.',
    }),
  ),
}).annotate({
  description:
    "A link **MUST** be represented as either: a string containing the link's URL or a link object.",
})

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const ResourceLinksSchema = Schema.Struct({
  self: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 65536, {
          expected: 'a string of at most 65536 characters',
        }),
      ),
      LinkSchema,
    ]).annotate({
      description: 'A link that identifies the resource represented by the resource object.',
    }),
  ),
}).annotate({ description: 'A Resource Links object' })

export type ResourceLinks = Schema.Schema.Type<typeof ResourceLinksSchema>

export const RelationshipsSchema = Schema.Struct({}).annotate({
  description:
    'Members of the relationships object ("relationships") represent references from the resource object in which it\'s defined to other resource objects.\nKeys MUST NOT be:\n    type\n    id',
})

export type Relationships = Schema.Schema.Type<typeof RelationshipsSchema>

export const BaseInfoResourceSchema = Schema.Struct({
  attributes: BaseInfoAttributesSchema,
  id: Schema.String.check(Schema.isPattern(/^\/$/)),
  links: Schema.optionalKey(
    ResourceLinksSchema.annotate({
      description: 'a links object containing links related to the resource.',
    }),
  ),
  meta: Schema.optionalKey(
    MetaSchema.annotate({
      description:
        'a meta object containing non-standard meta-information about a resource that can not be represented as an attribute or relationship.',
    }),
  ),
  relationships: Schema.optionalKey(
    RelationshipsSchema.annotate({
      description:
        '[Relationships object](https://jsonapi.org/format/1.0/#document-resource-object-relationships)\ndescribing relationships between the resource and other JSON API resources.',
    }),
  ),
  type: Schema.String.check(Schema.isPattern(/^info$/)),
}).annotate({
  description: 'Resource objects appear in a JSON API document to represent resources.',
})

export type BaseInfoResource = Schema.Schema.Type<typeof BaseInfoResourceSchema>

export const BaseRelationshipMetaSchema = Schema.Struct({
  description: Schema.String.annotate({
    description: 'OPTIONAL human-readable description of the relationship',
  }),
}).annotate({ description: 'Specific meta field for base relationship resource' })

export type BaseRelationshipMeta = Schema.Schema.Type<typeof BaseRelationshipMetaSchema>

export const BaseRelationshipResourceSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Resource ID' }),
  meta: Schema.optionalKey(
    BaseRelationshipMetaSchema.annotate({
      description: "Relationship meta field. MUST contain 'description' if supplied.",
    }),
  ),
  type: Schema.String.annotate({ description: 'Resource type' }),
}).annotate({ description: 'Minimum requirements to represent a relationship resource' })

export type BaseRelationshipResource = Schema.Schema.Type<typeof BaseRelationshipResourceSchema>

export const DataTypeSchema = Schema.Literals([
  'string',
  'integer',
  'float',
  'boolean',
  'timestamp',
  'list',
  'dictionary',
  'unknown',
]).annotate({
  description:
    'Optimade Data Types\n\nSee the section "Data types" in the OPTIMADE API specification for more information.',
})

export type DataType = Schema.Schema.Type<typeof DataTypeSchema>

export const EntryInfoPropertySchema = Schema.Struct({
  description: Schema.String.annotate({
    description: 'A human-readable description of the entry property',
  }),
  sortable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Defines whether the entry property can be used for sorting with the "sort" parameter.\nIf the entry listing endpoint supports sorting, this key MUST be present for sortable properties with value `true`.',
    }),
  ),
  type: Schema.optionalKey(
    DataTypeSchema.annotate({
      description:
        "The type of the property's value.\nThis MUST be any of the types defined in the Data types section.\nFor the purpose of compatibility with future versions of this specification, a client MUST accept values that are not `string` values specifying any of the OPTIMADE Data types, but MUST then also disregard the `type` field.\nNote, if the value is a nested type, only the outermost type should be reported.\nE.g., for the entry resource `structures`, the `species` property is defined as a list of dictionaries, hence its `type` value would be `list`.",
    }),
  ),
  unit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The physical unit of the entry property.\nThis MUST be a valid representation of units according to version 2.1 of [The Unified Code for Units of Measure](https://unitsofmeasure.org/ucum.html).\nIt is RECOMMENDED that non-standard (non-SI) units are described in the description for the property.',
    }),
  ),
})

export type EntryInfoProperty = Schema.Schema.Type<typeof EntryInfoPropertySchema>

export const EntryInfoResourceSchema = Schema.Struct({
  description: Schema.String.annotate({ description: 'Description of the entry.' }),
  formats: Schema.Array(Schema.String).annotate({
    description: 'List of output formats available for this type of entry.',
  }),
  output_fields_by_format: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
    description:
      'Dictionary of available output fields for this entry type, where the keys are the values of the `formats` list and the values are the keys of the `properties` dictionary.',
  }),
  properties: Schema.Record(Schema.String, EntryInfoPropertySchema).annotate({
    description:
      'A dictionary describing queryable properties for this entry type, where each key is a property name.',
  }),
})

export type EntryInfoResource = Schema.Schema.Type<typeof EntryInfoResourceSchema>

export const ErrorLinksSchema = Schema.Struct({
  about: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 65536, {
          expected: 'a string of at most 65536 characters',
        }),
      ),
      LinkSchema,
    ]).annotate({
      description:
        'A link that leads to further details about this particular occurrence of the problem.',
    }),
  ),
}).annotate({ description: 'A Links object specific to Error objects' })

export type ErrorLinks = Schema.Schema.Type<typeof ErrorLinksSchema>

export const ErrorSourceSchema = Schema.Struct({
  parameter: Schema.optionalKey(
    Schema.String.annotate({
      description: 'a string indicating which URI query parameter caused the error.',
    }),
  ),
  pointer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'a JSON Pointer [RFC6901] to the associated entity in the request document [e.g. "/data" for a primary data object, or "/data/attributes/title" for a specific attribute].',
    }),
  ),
}).annotate({ description: 'an object containing references to the source of the error' })

export type ErrorSource = Schema.Schema.Type<typeof ErrorSourceSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'an application-specific error code, expressed as a string value.',
    }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for this particular occurrence of the problem.',
    }),
  ),
  links: Schema.optionalKey(
    ErrorLinksSchema.annotate({ description: 'A links object storing about' }),
  ),
  meta: Schema.optionalKey(
    MetaSchema.annotate({
      description: 'a meta object containing non-standard meta-information about the error.',
    }),
  ),
  source: Schema.optionalKey(
    ErrorSourceSchema.annotate({
      description: 'An object containing references to the source of the error',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'the HTTP status code applicable to this problem, expressed as a string value.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short, human-readable summary of the problem. It **SHOULD NOT** change from occurrence to occurrence of the problem, except for purposes of localization.',
    }),
  ),
}).annotate({ description: 'An error response' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ResourceSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    AttributesSchema.annotate({
      description: 'an attributes object representing some of the resource’s data.',
    }),
  ),
  id: Schema.String.annotate({ description: 'Resource ID' }),
  links: Schema.optionalKey(
    ResourceLinksSchema.annotate({
      description: 'a links object containing links related to the resource.',
    }),
  ),
  meta: Schema.optionalKey(
    MetaSchema.annotate({
      description:
        'a meta object containing non-standard meta-information about a resource that can not be represented as an attribute or relationship.',
    }),
  ),
  relationships: Schema.optionalKey(
    RelationshipsSchema.annotate({
      description:
        '[Relationships object](https://jsonapi.org/format/1.0/#document-resource-object-relationships)\ndescribing relationships between the resource and other JSON API resources.',
    }),
  ),
  type: Schema.String.annotate({ description: 'Resource type' }),
}).annotate({
  description: 'Resource objects appear in a JSON API document to represent resources.',
})

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const JsonApiSchema = Schema.Struct({
  meta: Schema.optionalKey(MetaSchema.annotate({ description: 'Non-standard meta information' })),
  version: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))).annotate({
    description: 'Version of the json API used',
  }),
}).annotate({ description: "An object describing the server's implementation" })

export type JsonApi = Schema.Schema.Type<typeof JsonApiSchema>

export const ToplevelLinksSchema = Schema.Struct({
  first: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 65536, {
          expected: 'a string of at most 65536 characters',
        }),
      ),
      LinkSchema,
    ]).annotate({ description: 'The first page of data' }),
  ),
  last: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 65536, {
          expected: 'a string of at most 65536 characters',
        }),
      ),
      LinkSchema,
    ]).annotate({ description: 'The last page of data' }),
  ),
  next: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 65536, {
          expected: 'a string of at most 65536 characters',
        }),
      ),
      LinkSchema,
    ]).annotate({ description: 'The next page of data' }),
  ),
  prev: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 65536, {
          expected: 'a string of at most 65536 characters',
        }),
      ),
      LinkSchema,
    ]).annotate({ description: 'The previous page of data' }),
  ),
  related: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 65536, {
          expected: 'a string of at most 65536 characters',
        }),
      ),
      LinkSchema,
    ]).annotate({ description: 'A related resource link' }),
  ),
  self: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 65536, {
          expected: 'a string of at most 65536 characters',
        }),
      ),
      LinkSchema,
    ]).annotate({ description: 'A link to itself' }),
  ),
}).annotate({ description: 'A set of Links objects, possibly including pagination' })

export type ToplevelLinks = Schema.Schema.Type<typeof ToplevelLinksSchema>

export const ImplementationMaintainerSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: "the maintainer's email address" }),
}).annotate({ description: 'Details about the maintainer of the implementation' })

export type ImplementationMaintainer = Schema.Schema.Type<typeof ImplementationMaintainerSchema>

export const ImplementationSchema = Schema.Struct({
  homepage: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 65536, {
          expected: 'a string of at most 65536 characters',
        }),
      ),
      LinkSchema,
    ]).annotate({
      description:
        'A [JSON API links object](http://jsonapi.org/format/1.0/#document-links) pointing to the homepage of the implementation.',
    }),
  ),
  issue_tracker: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 65536, {
          expected: 'a string of at most 65536 characters',
        }),
      ),
      LinkSchema,
    ]).annotate({
      description:
        "A [JSON API links object](http://jsonapi.org/format/1.0/#document-links) pointing to the implementation's issue tracker.",
    }),
  ),
  maintainer: Schema.optionalKey(
    ImplementationMaintainerSchema.annotate({
      description: 'A dictionary providing details about the maintainer of the implementation.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'name of the implementation' })),
  source_url: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 65536, {
          expected: 'a string of at most 65536 characters',
        }),
      ),
      LinkSchema,
    ]).annotate({
      description:
        'A [JSON API links object](http://jsonapi.org/format/1.0/#document-links) pointing to the implementation source, either downloadable archive or version control system.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'version string of the current implementation' }),
  ),
}).annotate({ description: 'Information on the server implementation' })

export type Implementation = Schema.Schema.Type<typeof ImplementationSchema>

export const ProviderSchema = Schema.Struct({
  description: Schema.String.annotate({
    description: 'a longer description of the database provider',
  }),
  homepage: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 65536, {
          expected: 'a string of at most 65536 characters',
        }),
      ),
      LinkSchema,
    ]).annotate({
      description:
        'a [JSON API links object](http://jsonapi.org/format/1.0#document-links) pointing to homepage of the database provider, either directly as a string, or as a link object.',
    }),
  ),
  name: Schema.String.annotate({ description: 'a short name for the database provider' }),
  prefix: Schema.String.check(Schema.isPattern(/^[a-z]([a-z]|[0-9]|_)*$/)).annotate({
    description:
      'database-provider-specific prefix as found in section Database-Provider-Specific Namespace Prefixes.',
  }),
}).annotate({ description: 'Information on the database provider of the implementation.' })

export type Provider = Schema.Schema.Type<typeof ProviderSchema>

export const ResponseMetaQuerySchema = Schema.Struct({
  representation: Schema.String.annotate({
    description:
      'A string with the part of the URL following the versioned or unversioned base URL that serves the API.\nQuery parameters that have not been used in processing the request MAY be omitted.\nIn particular, if no query parameters have been involved in processing the request, the query part of the URL MAY be excluded.\nExample: `/structures?filter=nelements=2`',
  }),
}).annotate({ description: 'Information on the query that was requested.' })

export type ResponseMetaQuery = Schema.Schema.Type<typeof ResponseMetaQuerySchema>

export const WarningsSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'an application-specific error code, expressed as a string value.',
    }),
  ),
  detail: Schema.String.annotate({
    description: 'A human-readable explanation specific to this occurrence of the problem.',
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for this particular occurrence of the problem.',
    }),
  ),
  links: Schema.optionalKey(
    ErrorLinksSchema.annotate({ description: 'A links object storing about' }),
  ),
  meta: Schema.optionalKey(
    MetaSchema.annotate({
      description: 'a meta object containing non-standard meta-information about the error.',
    }),
  ),
  source: Schema.optionalKey(
    ErrorSourceSchema.annotate({
      description: 'An object containing references to the source of the error',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short, human-readable summary of the problem. It **SHOULD NOT** change from occurrence to occurrence of the problem, except for purposes of localization.',
    }),
  ),
  type: Schema.String.check(Schema.isPattern(/^warning$/)).annotate({
    description: 'Warnings must be of type "warning"',
  }),
}).annotate({
  description:
    'OPTIMADE-specific warning class based on OPTIMADE-specific JSON API Error.\n\nFrom the specification:\n\nA warning resource object is defined similarly to a JSON API error object, but MUST also include the field type, which MUST have the value "warning".\nThe field detail MUST be present and SHOULD contain a non-critical message, e.g., reporting unrecognized search attributes or deprecated features.\n\nNote: Must be named "Warnings", since "Warning" is a built-in Python class.',
})

export type Warnings = Schema.Schema.Type<typeof WarningsSchema>

export const ResponseMetaSchema = Schema.Struct({
  api_version: Schema.String.check(
    Schema.isPattern(
      /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/,
    ),
  ).annotate({
    description:
      'Presently used full version of the OPTIMADE API.\nThe version number string MUST NOT be prefixed by, e.g., "v".\nExamples: `1.0.0`, `1.0.0-rc.2`.',
  }),
  data_available: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'An integer containing the total number of data resource objects available in the database for the endpoint.',
    }),
  ),
  data_returned: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'An integer containing the total number of data resource objects returned for the current `filter` query, independent of pagination.',
    }),
  ),
  implementation: Schema.optionalKey(
    ImplementationSchema.annotate({
      description: 'a dictionary describing the server implementation',
    }),
  ),
  last_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string containing the last ID returned' }),
  ),
  more_data_available: Schema.Boolean.annotate({
    description:
      '`false` if the response contains all data for the request (e.g., a request issued to a single entry endpoint, or a `filter` query at the last page of a paginated response) and `true` if the response is incomplete in the sense that multiple objects match the request, and not all of them have been included in the response (e.g., a query with multiple pages that is not at the last page).',
  }),
  provider: Schema.optionalKey(
    ProviderSchema.annotate({
      description: 'information on the database provider of the implementation.',
    }),
  ),
  query: ResponseMetaQuerySchema.annotate({
    description: 'Information on the Query that was requested',
  }),
  response_message: Schema.optionalKey(
    Schema.String.annotate({ description: 'response string from the server' }),
  ),
  schema: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 65536, {
          expected: 'a string of at most 65536 characters',
        }),
      ),
      LinkSchema,
    ]).annotate({
      description:
        'A [JSON API links object](http://jsonapi.org/format/1.0/#document-links) that points to a schema for the response.\nIf it is a string, or a dictionary containing no `meta` field, the provided URL MUST point at an [OpenAPI](https://swagger.io/specification/) schema.\nIt is possible that future versions of this specification allows for alternative schema types.\nHence, if the `meta` field of the JSON API links object is provided and contains a field `schema_type` that is not equal to the string `OpenAPI` the client MUST not handle failures to parse the schema or to validate the response against the schema as errors.',
    }),
  ),
  time_stamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'A timestamp containing the date and time at which the query was executed.',
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(WarningsSchema)
      .check(Schema.isUnique())
      .annotate({
        description:
          'A list of warning resource objects representing non-critical errors or warnings.\nA warning resource object is defined similarly to a [JSON API error object](http://jsonapi.org/format/1.0/#error-objects), but MUST also include the field `type`, which MUST have the value `"warning"`.\nThe field `detail` MUST be present and SHOULD contain a non-critical message, e.g., reporting unrecognized search attributes or deprecated features.\nThe field `status`, representing a HTTP response status code, MUST NOT be present for a warning resource object.\nThis is an exclusive field for error resource objects.',
      }),
  ),
}).annotate({
  description:
    'A [JSON API meta member](https://jsonapi.org/format/1.0#document-meta)\nthat contains JSON API meta objects of non-standard\nmeta-information.\n\nOPTIONAL additional information global to the query that is not\nspecified in this document, MUST start with a\ndatabase-provider-specific prefix.',
})

export type ResponseMeta = Schema.Schema.Type<typeof ResponseMetaSchema>

export const EntryInfoResponseSchema = Schema.Struct({
  data: EntryInfoResourceSchema.annotate({
    description: 'OPTIMADE information for an entry endpoint',
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema)
      .check(Schema.isUnique())
      .annotate({ description: 'A list of unique errors' }),
  ),
  included: Schema.optionalKey(
    Schema.Array(ResourceSchema)
      .check(Schema.isUnique())
      .annotate({ description: 'A list of unique included resources' }),
  ),
  jsonapi: Schema.optionalKey(
    JsonApiSchema.annotate({ description: 'Information about the JSON API used' }),
  ),
  links: Schema.optionalKey(
    ToplevelLinksSchema.annotate({
      description: 'Links associated with the primary data or errors',
    }),
  ),
  meta: ResponseMetaSchema.annotate({
    description: 'A meta object containing non-standard information',
  }),
}).annotate({ description: 'errors are not allowed' })

export type EntryInfoResponse = Schema.Schema.Type<typeof EntryInfoResponseSchema>

export const RelationshipLinksSchema = Schema.Struct({
  related: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 65536, {
          expected: 'a string of at most 65536 characters',
        }),
      ),
      LinkSchema,
    ]).annotate({
      description:
        'A [related resource link](https://jsonapi.org/format/1.0/#document-resource-object-related-resource-links).',
    }),
  ),
  self: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 65536, {
          expected: 'a string of at most 65536 characters',
        }),
      ),
      LinkSchema,
    ]).annotate({
      description:
        "A link for the relationship itself (a 'relationship link').\nThis link allows the client to directly manipulate the relationship.\nWhen fetched successfully, this link returns the [linkage](https://jsonapi.org/format/1.0/#document-resource-object-linkage) for the related resources as its primary data.\n(See [Fetching Relationships](https://jsonapi.org/format/1.0/#fetching-relationships).)",
    }),
  ),
}).annotate({
  description:
    'A resource object **MAY** contain references to other resource objects ("relationships").\nRelationships may be to-one or to-many.\nRelationships can be specified by including a member in a resource\'s links object.',
})

export type RelationshipLinks = Schema.Schema.Type<typeof RelationshipLinksSchema>

export const ReferenceRelationshipSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Union([
      BaseRelationshipResourceSchema,
      Schema.Array(BaseRelationshipResourceSchema),
    ]).annotate({ description: 'Resource linkage' }),
  ),
  links: Schema.optionalKey(
    RelationshipLinksSchema.annotate({
      description: 'a links object containing at least one of the following: self, related',
    }),
  ),
  meta: Schema.optionalKey(
    MetaSchema.annotate({
      description:
        'a meta object that contains non-standard meta-information about the relationship.',
    }),
  ),
}).annotate({
  description:
    'Similar to normal JSON API relationship, but with addition of OPTIONAL meta field for a resource',
})

export type ReferenceRelationship = Schema.Schema.Type<typeof ReferenceRelationshipSchema>

export const StructureRelationshipSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Union([
      BaseRelationshipResourceSchema,
      Schema.Array(BaseRelationshipResourceSchema),
    ]).annotate({ description: 'Resource linkage' }),
  ),
  links: Schema.optionalKey(
    RelationshipLinksSchema.annotate({
      description: 'a links object containing at least one of the following: self, related',
    }),
  ),
  meta: Schema.optionalKey(
    MetaSchema.annotate({
      description:
        'a meta object that contains non-standard meta-information about the relationship.',
    }),
  ),
}).annotate({
  description:
    'Similar to normal JSON API relationship, but with addition of OPTIONAL meta field for a resource',
})

export type StructureRelationship = Schema.Schema.Type<typeof StructureRelationshipSchema>

export const EntryRelationshipsSchema = Schema.Struct({
  references: Schema.optionalKey(
    ReferenceRelationshipSchema.annotate({
      description:
        'Object containing links to relationships with entries of the `references` type.',
    }),
  ),
  structures: Schema.optionalKey(
    StructureRelationshipSchema.annotate({
      description:
        'Object containing links to relationships with entries of the `structures` type.',
    }),
  ),
}).annotate({
  description:
    'This model wraps the JSON API Relationships to include type-specific top level keys.',
})

export type EntryRelationships = Schema.Schema.Type<typeof EntryRelationshipsSchema>

export const EntryResourceAttributesSchema = Schema.Struct({
  immutable_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The entry\'s immutable ID (e.g., an UUID). This is important for databases having preferred IDs that point to "the latest version" of a record, but still offer access to older variants. This ID maps to the version-specific record, in case it changes in the future.\n\n- **Type**: string.\n\n- **Requirements/Conventions**:\n    - **Support**: OPTIONAL support in implementations, i.e., MAY be `null`.\n    - **Query**: MUST be a queryable property with support for all mandatory filter features.\n\n- **Examples**:\n    - `"8bd3e750-b477-41a0-9b11-3a799f21b44f"`\n    - `"fjeiwoj,54;@=%<>#32"` (Strings that are not URL-safe are allowed.)',
    }),
  ),
  last_modified: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'Date and time representing when the entry was last modified.\n\n- **Type**: timestamp.\n\n- **Requirements/Conventions**:\n    - **Support**: SHOULD be supported by all implementations, i.e., SHOULD NOT be `null`.\n    - **Query**: MUST be a queryable property with support for all mandatory filter features.\n    - **Response**: REQUIRED in the response unless the query parameter `response_fields` is present and does not include this property.\n\n- **Example**:\n    - As part of JSON response format: `"2007-04-05T14:30:20Z"` (i.e., encoded as an [RFC 3339 Internet Date/Time Format](https://tools.ietf.org/html/rfc3339#section-5.6) string.)',
  }),
}).annotate({ description: "Contains key-value pairs representing the entry's properties." })

export type EntryResourceAttributes = Schema.Schema.Type<typeof EntryResourceAttributesSchema>

export const EntryResourceSchema = Schema.Struct({
  attributes: EntryResourceAttributesSchema.annotate({
    description:
      "A dictionary, containing key-value pairs representing the entry's properties, except for `type` and `id`.\nDatabase-provider-specific properties need to include the database-provider-specific prefix (see section on Database-Provider-Specific Namespace Prefixes).",
  }),
  id: Schema.String.annotate({
    description:
      'An entry\'s ID as defined in section Definition of Terms.\n\n- **Type**: string.\n\n- **Requirements/Conventions**:\n    - **Support**: MUST be supported by all implementations, MUST NOT be `null`.\n    - **Query**: MUST be a queryable property with support for all mandatory filter features.\n    - **Response**: REQUIRED in the response.\n\n- **Examples**:\n    - `"db/1234567"`\n    - `"cod/2000000"`\n    - `"cod/2000000@1234567"`\n    - `"nomad/L1234567890"`\n    - `"42"`',
  }),
  links: Schema.optionalKey(
    ResourceLinksSchema.annotate({
      description: 'a links object containing links related to the resource.',
    }),
  ),
  meta: Schema.optionalKey(
    MetaSchema.annotate({
      description:
        'a meta object containing non-standard meta-information about a resource that can not be represented as an attribute or relationship.',
    }),
  ),
  relationships: Schema.optionalKey(
    EntryRelationshipsSchema.annotate({
      description:
        'A dictionary containing references to other entries according to the description in section Relationships encoded as [JSON API Relationships](https://jsonapi.org/format/1.0/#document-resource-object-relationships).\nThe OPTIONAL human-readable description of the relationship MAY be provided in the `description` field inside the `meta` dictionary of the JSON API resource identifier object.',
    }),
  ),
  type: Schema.String.annotate({
    description:
      'The name of the type of an entry.\n\n- **Type**: string.\n\n- **Requirements/Conventions**:\n    - **Support**: MUST be supported by all implementations, MUST NOT be `null`.\n    - **Query**: MUST be a queryable property with support for all mandatory filter features.\n    - **Response**: REQUIRED in the response.\n    - MUST be an existing entry type.\n    - The entry of type `<type>` and ID `<id>` MUST be returned in response to a request for `/<type>/<id>` under the versioned base URL.\n\n- **Example**: `"structures"`',
  }),
}).annotate({ description: 'The base model for an entry resource.' })

export type EntryResource = Schema.Schema.Type<typeof EntryResourceSchema>

export const OptimadeErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'an application-specific error code, expressed as a string value.',
    }),
  ),
  detail: Schema.String.annotate({
    description: 'A human-readable explanation specific to this occurrence of the problem.',
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for this particular occurrence of the problem.',
    }),
  ),
  links: Schema.optionalKey(
    ErrorLinksSchema.annotate({ description: 'A links object storing about' }),
  ),
  meta: Schema.optionalKey(
    MetaSchema.annotate({
      description: 'a meta object containing non-standard meta-information about the error.',
    }),
  ),
  source: Schema.optionalKey(
    ErrorSourceSchema.annotate({
      description: 'An object containing references to the source of the error',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'the HTTP status code applicable to this problem, expressed as a string value.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short, human-readable summary of the problem. It **SHOULD NOT** change from occurrence to occurrence of the problem, except for purposes of localization.',
    }),
  ),
}).annotate({ description: 'detail MUST be present' })

export type OptimadeError = Schema.Schema.Type<typeof OptimadeErrorSchema>

export const ErrorResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Union([ResourceSchema, Schema.Array(ResourceSchema)]).annotate({
      description: 'Outputted Data',
    }),
  ),
  errors: Schema.Array(OptimadeErrorSchema)
    .check(Schema.isUnique())
    .annotate({
      description:
        'A list of OPTIMADE-specific JSON API error objects, where the field detail MUST be present.',
    }),
  included: Schema.optionalKey(
    Schema.Array(ResourceSchema)
      .check(Schema.isUnique())
      .annotate({ description: 'A list of unique included resources' }),
  ),
  jsonapi: Schema.optionalKey(
    JsonApiSchema.annotate({ description: 'Information about the JSON API used' }),
  ),
  links: Schema.optionalKey(
    ToplevelLinksSchema.annotate({
      description: 'Links associated with the primary data or errors',
    }),
  ),
  meta: ResponseMetaSchema.annotate({
    description: 'A meta object containing non-standard information',
  }),
}).annotate({ description: 'errors MUST be present and data MUST be skipped' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const InfoResponseSchema = Schema.Struct({
  data: BaseInfoResourceSchema.annotate({ description: 'The implementations /info data' }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema)
      .check(Schema.isUnique())
      .annotate({ description: 'A list of unique errors' }),
  ),
  included: Schema.optionalKey(
    Schema.Array(ResourceSchema)
      .check(Schema.isUnique())
      .annotate({ description: 'A list of unique included resources' }),
  ),
  jsonapi: Schema.optionalKey(
    JsonApiSchema.annotate({ description: 'Information about the JSON API used' }),
  ),
  links: Schema.optionalKey(
    ToplevelLinksSchema.annotate({
      description: 'Links associated with the primary data or errors',
    }),
  ),
  meta: ResponseMetaSchema.annotate({
    description: 'A meta object containing non-standard information',
  }),
}).annotate({ description: 'errors are not allowed' })

export type InfoResponse = Schema.Schema.Type<typeof InfoResponseSchema>

export const LinkTypeSchema = Schema.Literals(['child', 'root', 'external', 'providers']).annotate({
  description: 'Enumeration of link_type values',
})

export type LinkType = Schema.Schema.Type<typeof LinkTypeSchema>

export const LinksResourceAttributesSchema = Schema.Struct({
  aggregate: AggregateSchema.pipe(Schema.withDecodingDefault(Effect.succeed('ok'))).annotate({
    description:
      'A string indicating whether a client that is following links to aggregate results from different OPTIMADE implementations should follow this link or not.\nThis flag SHOULD NOT be indicated for links where `link_type` is not `child`.\n\nIf not specified, clients MAY assume that the value is `ok`.\nIf specified, and the value is anything different than `ok`, the client MUST assume that the server is suggesting not to follow the link during aggregation by default (also if the value is not among the known ones, in case a future specification adds new accepted values).\n\nSpecific values indicate the reason why the server is providing the suggestion.\nA client MAY follow the link anyway if it has reason to do so (e.g., if the client is looking for all test databases, it MAY follow the links marked with `aggregate`=`test`).\n\nIf specified, it MUST be one of the values listed in section Link Aggregate Options.',
  }),
  base_url: Schema.Union([
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 65536, {
        expected: 'a string of at most 65536 characters',
      }),
    ),
    LinkSchema,
  ]).annotate({
    description: 'JSON API links object, pointing to the base URL for this implementation',
  }),
  description: Schema.String.annotate({
    description:
      'Human-readable description for the OPTIMADE API implementation, e.g., for use in clients to show a description to the end-user.',
  }),
  homepage: Schema.Union([
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 65536, {
        expected: 'a string of at most 65536 characters',
      }),
    ),
    LinkSchema,
  ]).annotate({
    description: 'JSON API links object, pointing to a homepage URL for this implementation',
  }),
  link_type: LinkTypeSchema.annotate({
    description:
      "The type of the linked relation.\nMUST be one of these values: 'child', 'root', 'external', 'providers'.",
  }),
  name: Schema.String.annotate({
    description:
      'Human-readable name for the OPTIMADE API implementation, e.g., for use in clients to show the name to the end-user.',
  }),
  no_aggregate_reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An OPTIONAL human-readable string indicating the reason for suggesting not to aggregate results following the link.\nIt SHOULD NOT be present if `aggregate`=`ok`.',
    }),
  ),
}).annotate({ description: 'Links endpoint resource object attributes' })

export type LinksResourceAttributes = Schema.Schema.Type<typeof LinksResourceAttributesSchema>

export const LinksResourceSchema = Schema.Struct({
  attributes: LinksResourceAttributesSchema.annotate({
    description:
      "A dictionary containing key-value pairs representing the Links resource's properties.",
  }),
  id: Schema.String.annotate({
    description:
      'An entry\'s ID as defined in section Definition of Terms.\n\n- **Type**: string.\n\n- **Requirements/Conventions**:\n    - **Support**: MUST be supported by all implementations, MUST NOT be `null`.\n    - **Query**: MUST be a queryable property with support for all mandatory filter features.\n    - **Response**: REQUIRED in the response.\n\n- **Examples**:\n    - `"db/1234567"`\n    - `"cod/2000000"`\n    - `"cod/2000000@1234567"`\n    - `"nomad/L1234567890"`\n    - `"42"`',
  }),
  links: Schema.optionalKey(
    ResourceLinksSchema.annotate({
      description: 'a links object containing links related to the resource.',
    }),
  ),
  meta: Schema.optionalKey(
    MetaSchema.annotate({
      description:
        'a meta object containing non-standard meta-information about a resource that can not be represented as an attribute or relationship.',
    }),
  ),
  relationships: Schema.optionalKey(
    EntryRelationshipsSchema.annotate({
      description:
        'A dictionary containing references to other entries according to the description in section Relationships encoded as [JSON API Relationships](https://jsonapi.org/format/1.0/#document-resource-object-relationships).\nThe OPTIONAL human-readable description of the relationship MAY be provided in the `description` field inside the `meta` dictionary of the JSON API resource identifier object.',
    }),
  ),
  type: Schema.String.check(Schema.isPattern(/^links$/)).annotate({
    description: 'These objects are described in detail in the section Links Endpoint',
  }),
}).annotate({ description: 'A Links endpoint resource object' })

export type LinksResource = Schema.Schema.Type<typeof LinksResourceSchema>

export const LinksResponseSchema = Schema.Struct({
  data: Schema.Union([Schema.Array(LinksResourceSchema), Schema.Array(Schema.Struct({}))]).annotate(
    { description: 'List of unique OPTIMADE links resource objects' },
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema)
      .check(Schema.isUnique())
      .annotate({ description: 'A list of unique errors' }),
  ),
  included: Schema.optionalKey(
    Schema.Union([Schema.Array(EntryResourceSchema), Schema.Array(Schema.Struct({}))]),
  ),
  jsonapi: Schema.optionalKey(
    JsonApiSchema.annotate({ description: 'Information about the JSON API used' }),
  ),
  links: Schema.optionalKey(
    ToplevelLinksSchema.annotate({
      description: 'Links associated with the primary data or errors',
    }),
  ),
  meta: ResponseMetaSchema.annotate({
    description: 'A meta object containing non-standard information',
  }),
}).annotate({ description: 'errors are not allowed' })

export type LinksResponse = Schema.Schema.Type<typeof LinksResponseSchema>

export const PeriodicitySchema = Schema.Literals([0, 1]).annotate({
  description: 'Integer enumeration of dimension_types values',
})

export type Periodicity = Schema.Schema.Type<typeof PeriodicitySchema>

export const PersonSchema = Schema.Struct({
  firstname: Schema.optionalKey(
    Schema.String.annotate({ description: 'First name of the person.' }),
  ),
  lastname: Schema.optionalKey(Schema.String.annotate({ description: 'Last name of the person.' })),
  name: Schema.String.annotate({ description: 'Full name of the person, REQUIRED.' }),
}).annotate({ description: 'A person, i.e., an author, editor or other.' })

export type Person = Schema.Schema.Type<typeof PersonSchema>

export const ReferenceResourceAttributesSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaning of property matches the BiBTeX specification.',
    }),
  ),
  annote: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaning of property matches the BiBTeX specification.',
    }),
  ),
  authors: Schema.optionalKey(
    Schema.Array(PersonSchema).annotate({
      description: 'List of person objects containing the authors of the reference.',
    }),
  ),
  bib_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of the reference, corresponding to the **type** property in the BiBTeX specification.',
    }),
  ),
  booktitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaning of property matches the BiBTeX specification.',
    }),
  ),
  chapter: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaning of property matches the BiBTeX specification.',
    }),
  ),
  crossref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaning of property matches the BiBTeX specification.',
    }),
  ),
  doi: Schema.optionalKey(
    Schema.String.annotate({ description: 'The digital object identifier of the reference.' }),
  ),
  edition: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaning of property matches the BiBTeX specification.',
    }),
  ),
  editors: Schema.optionalKey(
    Schema.Array(PersonSchema).annotate({
      description: 'List of person objects containing the editors of the reference.',
    }),
  ),
  howpublished: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaning of property matches the BiBTeX specification.',
    }),
  ),
  immutable_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The entry\'s immutable ID (e.g., an UUID). This is important for databases having preferred IDs that point to "the latest version" of a record, but still offer access to older variants. This ID maps to the version-specific record, in case it changes in the future.\n\n- **Type**: string.\n\n- **Requirements/Conventions**:\n    - **Support**: OPTIONAL support in implementations, i.e., MAY be `null`.\n    - **Query**: MUST be a queryable property with support for all mandatory filter features.\n\n- **Examples**:\n    - `"8bd3e750-b477-41a0-9b11-3a799f21b44f"`\n    - `"fjeiwoj,54;@=%<>#32"` (Strings that are not URL-safe are allowed.)',
    }),
  ),
  institution: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaning of property matches the BiBTeX specification.',
    }),
  ),
  journal: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaning of property matches the BiBTeX specification.',
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaning of property matches the BiBTeX specification.',
    }),
  ),
  last_modified: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'Date and time representing when the entry was last modified.\n\n- **Type**: timestamp.\n\n- **Requirements/Conventions**:\n    - **Support**: SHOULD be supported by all implementations, i.e., SHOULD NOT be `null`.\n    - **Query**: MUST be a queryable property with support for all mandatory filter features.\n    - **Response**: REQUIRED in the response unless the query parameter `response_fields` is present and does not include this property.\n\n- **Example**:\n    - As part of JSON response format: `"2007-04-05T14:30:20Z"` (i.e., encoded as an [RFC 3339 Internet Date/Time Format](https://tools.ietf.org/html/rfc3339#section-5.6) string.)',
  }),
  month: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaning of property matches the BiBTeX specification.',
    }),
  ),
  note: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaning of property matches the BiBTeX specification.',
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaning of property matches the BiBTeX specification.',
    }),
  ),
  organization: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaning of property matches the BiBTeX specification.',
    }),
  ),
  pages: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaning of property matches the BiBTeX specification.',
    }),
  ),
  publisher: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaning of property matches the BiBTeX specification.',
    }),
  ),
  school: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaning of property matches the BiBTeX specification.',
    }),
  ),
  series: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaning of property matches the BiBTeX specification.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaning of property matches the BiBTeX specification.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 65536, {
        expected: 'a string of at most 65536 characters',
      }),
    ).annotate({ description: 'The URL of the reference.' }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaning of property matches the BiBTeX specification.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Meaning of property matches the BiBTeX specification.',
    }),
  ),
}).annotate({
  description:
    'Model that stores the attributes of a reference.\n\nMany properties match the meaning described in the\n[BibTeX specification](http://bibtexml.sourceforge.net/btxdoc.pdf).',
})

export type ReferenceResourceAttributes = Schema.Schema.Type<
  typeof ReferenceResourceAttributesSchema
>

export const ReferenceResourceSchema = Schema.Struct({
  attributes: ReferenceResourceAttributesSchema,
  id: Schema.String.annotate({
    description:
      'An entry\'s ID as defined in section Definition of Terms.\n\n- **Type**: string.\n\n- **Requirements/Conventions**:\n    - **Support**: MUST be supported by all implementations, MUST NOT be `null`.\n    - **Query**: MUST be a queryable property with support for all mandatory filter features.\n    - **Response**: REQUIRED in the response.\n\n- **Examples**:\n    - `"db/1234567"`\n    - `"cod/2000000"`\n    - `"cod/2000000@1234567"`\n    - `"nomad/L1234567890"`\n    - `"42"`',
  }),
  links: Schema.optionalKey(
    ResourceLinksSchema.annotate({
      description: 'a links object containing links related to the resource.',
    }),
  ),
  meta: Schema.optionalKey(
    MetaSchema.annotate({
      description:
        'a meta object containing non-standard meta-information about a resource that can not be represented as an attribute or relationship.',
    }),
  ),
  relationships: Schema.optionalKey(
    EntryRelationshipsSchema.annotate({
      description:
        'A dictionary containing references to other entries according to the description in section Relationships encoded as [JSON API Relationships](https://jsonapi.org/format/1.0/#document-resource-object-relationships).\nThe OPTIONAL human-readable description of the relationship MAY be provided in the `description` field inside the `meta` dictionary of the JSON API resource identifier object.',
    }),
  ),
  type: Schema.String.check(Schema.isPattern(/^references$/)).annotate({
    description:
      'The name of the type of an entry.\n- **Type**: string.\n- **Requirements/Conventions**:\n    - **Support**: MUST be supported by all implementations, MUST NOT be `null`.\n    - **Query**: MUST be a queryable property with support for all mandatory filter features.\n    - **Response**: REQUIRED in the response.\n    - MUST be an existing entry type.\n    - The entry of type <type> and ID <id> MUST be returned in response to a request for `/<type>/<id>` under the versioned base URL.\n- **Example**: `"structures"`',
  }),
}).annotate({
  description:
    "The `references` entries describe bibliographic references.\n\nThe following properties are used to provide the bibliographic details:\n\n- **address**, **annote**, **booktitle**, **chapter**, **crossref**, **edition**, **howpublished**, **institution**, **journal**, **key**, **month**, **note**, **number**, **organization**, **pages**, **publisher**, **school**, **series**, **title**, **volume**, **year**: meanings of these properties match the [BibTeX specification](http://bibtexml.sourceforge.net/btxdoc.pdf), values are strings;\n- **bib_type**: type of the reference, corresponding to **type** property in the BibTeX specification, value is string;\n- **authors** and **editors**: lists of *person objects* which are dictionaries with the following keys:\n    - **name**: Full name of the person, REQUIRED.\n    - **firstname**, **lastname**: Parts of the person's name, OPTIONAL.\n- **doi** and **url**: values are strings.\n- **Requirements/Conventions**:\n    - **Support**: OPTIONAL support in implementations, i.e., any of the properties MAY be `null`.\n    - **Query**: Support for queries on any of these properties is OPTIONAL.\n        If supported, filters MAY support only a subset of comparison operators.\n    - Every references entry MUST contain at least one of the properties.",
})

export type ReferenceResource = Schema.Schema.Type<typeof ReferenceResourceSchema>

export const ReferenceResponseManySchema = Schema.Struct({
  data: Schema.Union([
    Schema.Array(ReferenceResourceSchema),
    Schema.Array(Schema.Struct({})),
  ]).annotate({ description: 'List of unique OPTIMADE references entry resource objects' }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema)
      .check(Schema.isUnique())
      .annotate({ description: 'A list of unique errors' }),
  ),
  included: Schema.optionalKey(
    Schema.Union([Schema.Array(EntryResourceSchema), Schema.Array(Schema.Struct({}))]),
  ),
  jsonapi: Schema.optionalKey(
    JsonApiSchema.annotate({ description: 'Information about the JSON API used' }),
  ),
  links: Schema.optionalKey(
    ToplevelLinksSchema.annotate({
      description: 'Links associated with the primary data or errors',
    }),
  ),
  meta: ResponseMetaSchema.annotate({
    description: 'A meta object containing non-standard information',
  }),
}).annotate({ description: 'errors are not allowed' })

export type ReferenceResponseMany = Schema.Schema.Type<typeof ReferenceResponseManySchema>

export const ReferenceResponseOneSchema = Schema.Struct({
  data: Schema.Union([ReferenceResourceSchema, Schema.Struct({})]).annotate({
    description: 'A single references entry resource',
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema)
      .check(Schema.isUnique())
      .annotate({ description: 'A list of unique errors' }),
  ),
  included: Schema.optionalKey(
    Schema.Union([Schema.Array(EntryResourceSchema), Schema.Array(Schema.Struct({}))]),
  ),
  jsonapi: Schema.optionalKey(
    JsonApiSchema.annotate({ description: 'Information about the JSON API used' }),
  ),
  links: Schema.optionalKey(
    ToplevelLinksSchema.annotate({
      description: 'Links associated with the primary data or errors',
    }),
  ),
  meta: ResponseMetaSchema.annotate({
    description: 'A meta object containing non-standard information',
  }),
}).annotate({ description: 'errors are not allowed' })

export type ReferenceResponseOne = Schema.Schema.Type<typeof ReferenceResponseOneSchema>

export const SpeciesSchema = Schema.Struct({
  attached: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'If provided MUST be a list of length 1 or more of strings of chemical symbols for the elements attached to this site, or "X" for a non-chemical element.',
    }),
  ),
  chemical_symbols: Schema.Array(Schema.String).annotate({
    description:
      'MUST be a list of strings of all chemical elements composing this species. Each item of the list MUST be one of the following:\n\n- a valid chemical-element name, or\n- the special value `"X"` to represent a non-chemical element, or\n- the special value `"vacancy"` to represent that this site has a non-zero probability of having a vacancy (the respective probability is indicated in the `concentration` list, see below).\n\nIf any one entry in the `species` list has a `chemical_symbols` list that is longer than 1 element, the correct flag MUST be set in the list `structure_features`.',
  }),
  concentration: Schema.Array(Schema.Number).annotate({
    description:
      'MUST be a list of floats, with same length as `chemical_symbols`. The numbers represent the relative concentration of the corresponding chemical symbol in this species. The numbers SHOULD sum to one. Cases in which the numbers do not sum to one typically fall only in the following two categories:\n\n- Numerical errors when representing float numbers in fixed precision, e.g. for two chemical symbols with concentrations `1/3` and `2/3`, the concentration might look something like `[0.33333333333, 0.66666666666]`. If the client is aware that the sum is not one because of numerical precision, it can renormalize the values so that the sum is exactly one.\n- Experimental errors in the data present in the database. In this case, it is the responsibility of the client to decide how to process the data.\n\nNote that concentrations are uncorrelated between different site (even of the same species).',
  }),
  mass: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description:
        'If present MUST be a list of floats expressed in a.m.u.\nElements denoting vacancies MUST have masses equal to 0.',
    }),
  ),
  name: Schema.String.annotate({
    description:
      'Gives the name of the species; the **name** value MUST be unique in the `species` list.',
  }),
  nattached: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'If provided MUST be a list of length 1 or more of integers indicating the number of attached atoms of the kind specified in the value of the :field:`attached` key.',
    }),
  ),
  original_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Can be any valid Unicode string, and SHOULD contain (if specified) the name of the species that is used internally in the source database.\n\nNote: With regards to "source database", we refer to the immediate source being queried via the OPTIMADE API implementation.',
    }),
  ),
}).annotate({
  description:
    'A list describing the species of the sites of this structure.\n\nSpecies can represent pure chemical elements, virtual-crystal atoms representing a\nstatistical occupation of a given site by multiple chemical elements, and/or a\nlocation to which there are attached atoms, i.e., atoms whose precise location are\nunknown beyond that they are attached to that position (frequently used to indicate\nhydrogen atoms attached to another element, e.g., a carbon with three attached\nhydrogens might represent a methyl group, -CH3).\n\n- **Examples**:\n    - `[ {"name": "Ti", "chemical_symbols": ["Ti"], "concentration": [1.0]} ]`: any site with this species is occupied by a Ti atom.\n    - `[ {"name": "Ti", "chemical_symbols": ["Ti", "vacancy"], "concentration": [0.9, 0.1]} ]`: any site with this species is occupied by a Ti atom with 90 % probability, and has a vacancy with 10 % probability.\n    - `[ {"name": "BaCa", "chemical_symbols": ["vacancy", "Ba", "Ca"], "concentration": [0.05, 0.45, 0.5], "mass": [0.0, 137.327, 40.078]} ]`: any site with this species is occupied by a Ba atom with 45 % probability, a Ca atom with 50 % probability, and by a vacancy with 5 % probability. The mass of this site is (on average) 88.5 a.m.u.\n    - `[ {"name": "C12", "chemical_symbols": ["C"], "concentration": [1.0], "mass": [12.0]} ]`: any site with this species is occupied by a carbon isotope with mass 12.\n    - `[ {"name": "C13", "chemical_symbols": ["C"], "concentration": [1.0], "mass": [13.0]} ]`: any site with this species is occupied by a carbon isotope with mass 13.\n    - `[ {"name": "CH3", "chemical_symbols": ["C"], "concentration": [1.0], "attached": ["H"], "nattached": [3]} ]`: any site with this species is occupied by a methyl group, -CH3, which is represented without specifying precise positions of the hydrogen atoms.',
})

export type Species = Schema.Schema.Type<typeof SpeciesSchema>

export const StructureFeaturesSchema = Schema.Literals([
  'disorder',
  'implicit_atoms',
  'site_attachments',
  'assemblies',
]).annotate({ description: 'Enumeration of structure_features values' })

export type StructureFeatures = Schema.Schema.Type<typeof StructureFeaturesSchema>

export const StructureResourceAttributesSchema = Schema.Struct({
  assemblies: Schema.optionalKey(
    Schema.Array(AssemblySchema).annotate({
      description:
        'A description of groups of sites that are statistically correlated.\n\n- **Type**: list of dictionary with keys:\n    - `sites_in_groups`: list of list of integers (REQUIRED)\n    - `group_probabilities`: list of floats (REQUIRED)\n\n- **Requirements/Conventions**:\n    - **Support**: OPTIONAL support in implementations, i.e., MAY be `null`.\n    - **Query**: Support for queries on this property is OPTIONAL.\n        If supported, filters MAY support only a subset of comparison operators.\n    - The property SHOULD be `null` for entries that have no partial occupancies.\n    - If present, the correct flag MUST be set in the list `structure_features`.\n    - Client implementations MUST check its presence (as its presence changes the interpretation of the structure).\n    - If present, it MUST be a list of dictionaries, each of which represents an assembly and MUST have the following two keys:\n        - **sites_in_groups**: Index of the sites (0-based) that belong to each group for each assembly.\n\n            Example: `[[1], [2]]`: two groups, one with the second site, one with the third.\n            Example: `[[1,2], [3]]`: one group with the second and third site, one with the fourth.\n\n        - **group_probabilities**: Statistical probability of each group. It MUST have the same length as `sites_in_groups`.\n            It SHOULD sum to one.\n            See below for examples of how to specify the probability of the occurrence of a vacancy.\n            The possible reasons for the values not to sum to one are the same as already specified above for the `concentration` of each `species`.\n\n    - If a site is not present in any group, it means that it is present with 100 % probability (as if no assembly was specified).\n    - A site MUST NOT appear in more than one group.\n\n- **Examples** (for each entry of the assemblies list):\n    - `{"sites_in_groups": [[0], [1]], "group_probabilities: [0.3, 0.7]}`: the first site and the second site never occur at the same time in the unit cell.\n        Statistically, 30 % of the times the first site is present, while 70 % of the times the second site is present.\n    - `{"sites_in_groups": [[1,2], [3]], "group_probabilities: [0.3, 0.7]}`: the second and third site are either present together or not present; they form the first group of atoms for this assembly.\n        The second group is formed by the fourth site.\n        Sites of the first group (the second and the third) are never present at the same time as the fourth site.\n        30 % of times sites 1 and 2 are present (and site 3 is absent); 70 % of times site 3 is present (and sites 1 and 2 are absent).\n\n- **Notes**:\n    - Assemblies are essential to represent, for instance, the situation where an atom can statistically occupy two different positions (sites).\n\n    - By defining groups, it is possible to represent, e.g., the case where a functional molecule (and not just one atom) is either present or absent (or the case where it it is present in two conformations)\n\n    - Considerations on virtual alloys and on vacancies: In the special case of a virtual alloy, these specifications allow two different, equivalent ways of specifying them.\n        For instance, for a site at the origin with 30 % probability of being occupied by Si, 50 % probability of being occupied by Ge, and 20 % of being a vacancy, the following two representations are possible:\n\n        - Using a single species:\n            ```json\n            {\n              "cartesian_site_positions": [[0,0,0]],\n              "species_at_sites": ["SiGe-vac"],\n              "species": [\n              {\n                "name": "SiGe-vac",\n                "chemical_symbols": ["Si", "Ge", "vacancy"],\n                "concentration": [0.3, 0.5, 0.2]\n              }\n              ]\n              // ...\n            }\n            ```\n\n        - Using multiple species and the assemblies:\n            ```json\n            {\n              "cartesian_site_positions": [ [0,0,0], [0,0,0], [0,0,0] ],\n              "species_at_sites": ["Si", "Ge", "vac"],\n              "species": [\n                { "name": "Si", "chemical_symbols": ["Si"], "concentration": [1.0] },\n                { "name": "Ge", "chemical_symbols": ["Ge"], "concentration": [1.0] },\n                { "name": "vac", "chemical_symbols": ["vacancy"], "concentration": [1.0] }\n              ],\n              "assemblies": [\n                {\n              "sites_in_groups": [ [0], [1], [2] ],\n              "group_probabilities": [0.3, 0.5, 0.2]\n                }\n              ]\n              // ...\n            }\n            ```\n\n    - It is up to the database provider to decide which representation to use, typically depending on the internal format in which the structure is stored.\n        However, given a structure identified by a unique ID, the API implementation MUST always provide the same representation for it.\n\n    - The probabilities of occurrence of different assemblies are uncorrelated.\n        So, for instance in the following case with two assemblies:\n        ```json\n        {\n          "assemblies": [\n            {\n              "sites_in_groups": [ [0], [1] ],\n              "group_probabilities": [0.2, 0.8],\n            },\n            {\n              "sites_in_groups": [ [2], [3] ],\n              "group_probabilities": [0.3, 0.7]\n            }\n          ]\n        }\n        ```\n\n        Site 0 is present with a probability of 20 % and site 1 with a probability of 80 %. These two sites are correlated (either site 0 or 1 is present). Similarly, site 2 is present with a probability of 30 % and site 3 with a probability of 70 %.\n        These two sites are correlated (either site 2 or 3 is present).\n        However, the presence or absence of sites 0 and 1 is not correlated with the presence or absence of sites 2 and 3 (in the specific example, the pair of sites (0, 2) can occur with 0.2*0.3 = 6 % probability; the pair (0, 3) with 0.2*0.7 = 14 % probability; the pair (1, 2) with 0.8*0.3 = 24 % probability; and the pair (1, 3) with 0.8*0.7 = 56 % probability).',
    }),
  ),
  cartesian_site_positions: Schema.NullOr(
    Schema.Array(Schema.Array(Schema.Number).check(Schema.isBetweenLength(3, 3))),
  ).annotate({
    description:
      'Cartesian positions of each site in the structure.\nA site is usually used to describe positions of atoms; what atoms can be encountered at a given site is conveyed by the `species_at_sites` property, and the species themselves are described in the `species` property.\n\n- **Type**: list of list of floats\n\n- **Requirements/Conventions**:\n    - **Support**: SHOULD be supported by all implementations, i.e., SHOULD NOT be `null`.\n    - **Query**: Support for queries on this property is OPTIONAL.\n      If supported, filters MAY support only a subset of comparison operators.\n    - It MUST be a list of length equal to the number of sites in the structure, where every element is a list of the three Cartesian coordinates of a site expressed as float values in the unit angstrom (Å).\n    - An entry MAY have multiple sites at the same Cartesian position (for a relevant use of this, see e.g., the property `assemblies`).\n\n- **Examples**:\n    - `[[0,0,0],[0,0,2]]` indicates a structure with two sites, one sitting at the origin and one along the (positive) *z*-axis, 2 Å away from the origin.',
  }),
  chemical_formula_anonymous: Schema.NullOr(
    Schema.String.check(Schema.isPattern(/^([A-Z][a-z]?\d*)*$/)),
  ).annotate({
    description:
      'The anonymous formula is the `chemical_formula_reduced`, but where the elements are instead first ordered by their chemical proportion number, and then, in order left to right, replaced by anonymous symbols A, B, C, ..., Z, Aa, Ba, ..., Za, Ab, Bb, ... and so on.\n\n- **Type**: string\n\n- **Requirements/Conventions**:\n    - **Support**: SHOULD be supported by all implementations, i.e., SHOULD NOT be `null`.\n    - **Query**: MUST be a queryable property.\n      However, support for filters using partial string matching with this property is OPTIONAL (i.e., BEGINS WITH, ENDS WITH, and CONTAINS).\n\n- **Examples**:\n    - `"A2B"`\n    - `"A42B42C16D12E10F9G5"`\n\n- **Querying**:\n    - A filter that matches an exactly given formula is `chemical_formula_anonymous="A2B"`.',
  }),
  chemical_formula_descriptive: Schema.NullOr(Schema.String).annotate({
    description:
      'The chemical formula for a structure as a string in a form chosen by the API implementation.\n\n- **Type**: string\n\n- **Requirements/Conventions**:\n    - **Support**: SHOULD be supported by all implementations, i.e., SHOULD NOT be `null`.\n    - **Query**: MUST be a queryable property with support for all mandatory filter features.\n    - The chemical formula is given as a string consisting of properly capitalized element symbols followed by integers or decimal numbers, balanced parentheses, square, and curly brackets `(`,`)`, `[`,`]`, `{`, `}`, commas, the `+`, `-`, `:` and `=` symbols. The parentheses are allowed to be followed by a number. Spaces are allowed anywhere except within chemical symbols. The order of elements and any groupings indicated by parentheses or brackets are chosen freely by the API implementation.\n    - The string SHOULD be arithmetically consistent with the element ratios in the `chemical_formula_reduced` property.\n    - It is RECOMMENDED, but not mandatory, that symbols, parentheses and brackets, if used, are used with the meanings prescribed by [IUPAC\'s Nomenclature of Organic Chemistry](https://www.qmul.ac.uk/sbcs/iupac/bibliog/blue.html).\n\n- **Examples**:\n    - `"(H2O)2 Na"`\n    - `"NaCl"`\n    - `"CaCO3"`\n    - `"CCaO3"`\n    - `"(CH3)3N+ - [CH2]2-OH = Me3N+ - CH2 - CH2OH"`\n\n- **Query examples**:\n    - Note: the free-form nature of this property is likely to make queries on it across different databases inconsistent.\n    - A filter that matches an exactly given formula: `chemical_formula_descriptive="(H2O)2 Na"`.\n    - A filter that does a partial match: `chemical_formula_descriptive CONTAINS "H2O"`.',
  }),
  chemical_formula_hill: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^([A-Z][a-z]?\d*)*$/)).annotate({
      description:
        'The chemical formula for a structure in [Hill form](https://dx.doi.org/10.1021/ja02046a005) with element symbols followed by integer chemical proportion numbers. The proportion number MUST be omitted if it is 1.\n\n- **Type**: string\n\n- **Requirements/Conventions**:\n    - **Support**: OPTIONAL support in implementations, i.e., MAY be `null`.\n    - **Query**: Support for queries on this property is OPTIONAL.\n      If supported, only a subset of the filter features MAY be supported.\n    - The overall scale factor of the chemical proportions is chosen such that the resulting values are integers that indicate the most chemically relevant unit of which the system is composed.\n      For example, if the structure is a repeating unit cell with four hydrogens and four oxygens that represents two hydroperoxide molecules, `chemical_formula_hill` is `"H2O2"` (i.e., not `"HO"`, nor `"H4O4"`).\n    - If the chemical insight needed to ascribe a Hill formula to the system is not present, the property MUST be handled as unset.\n    - Element symbols MUST have proper capitalization (e.g., `"Si"`, not `"SI"` for "silicon").\n    - Elements MUST be placed in [Hill order](https://dx.doi.org/10.1021/ja02046a005), followed by their integer chemical proportion number.\n      Hill order means: if carbon is present, it is placed first, and if also present, hydrogen is placed second.\n      After that, all other elements are ordered alphabetically.\n      If carbon is not present, all elements are ordered alphabetically.\n    - If the system has sites with partial occupation and the total occupations of each element do not all sum up to integers, then the Hill formula SHOULD be handled as unset.\n    - No spaces or separators are allowed.\n\n- **Examples**:\n    - `"H2O2"`\n\n- **Query examples**:\n    - A filter that matches an exactly given formula is `chemical_formula_hill="H2O2"`.',
    }),
  ),
  chemical_formula_reduced: Schema.NullOr(
    Schema.String.check(Schema.isPattern(/^([A-Z][a-z]?\d*)*$/)),
  ).annotate({
    description:
      'The reduced chemical formula for a structure as a string with element symbols and integer chemical proportion numbers.\nThe proportion number MUST be omitted if it is 1.\n\n- **Type**: string\n\n- **Requirements/Conventions**:\n    - **Support**: SHOULD be supported by all implementations, i.e., SHOULD NOT be `null`.\n    - **Query**: MUST be a queryable property.\n      However, support for filters using partial string matching with this property is OPTIONAL (i.e., BEGINS WITH, ENDS WITH, and CONTAINS).\n      Intricate queries on formula components are instead suggested to be formulated using set-type filter operators on the multi valued `elements` and `elements_ratios` properties.\n    - Element symbols MUST have proper capitalization (e.g., `"Si"`, not `"SI"` for "silicon").\n    - Elements MUST be placed in alphabetical order, followed by their integer chemical proportion number.\n    - For structures with no partial occupation, the chemical proportion numbers are the smallest integers for which the chemical proportion is exactly correct.\n    - For structures with partial occupation, the chemical proportion numbers are integers that within reasonable approximation indicate the correct chemical proportions. The precise details of how to perform the rounding is chosen by the API implementation.\n    - No spaces or separators are allowed.\n\n- **Examples**:\n    - `"H2NaO"`\n    - `"ClNa"`\n    - `"CCaO3"`\n\n- **Query examples**:\n    - A filter that matches an exactly given formula is `chemical_formula_reduced="H2NaO"`.',
  }),
  dimension_types: Schema.NullOr(
    Schema.Array(PeriodicitySchema).check(Schema.isBetweenLength(3, 3)),
  ).annotate({
    description:
      'List of three integers.\nFor each of the three directions indicated by the three lattice vectors (see property `lattice_vectors`), this list indicates if the direction is periodic (value `1`) or non-periodic (value `0`).\nNote: the elements in this list each refer to the direction of the corresponding entry in `lattice_vectors` and *not* the Cartesian x, y, z directions.\n\n- **Type**: list of integers.\n\n- **Requirements/Conventions**:\n    - **Support**: SHOULD be supported by all implementations, i.e., SHOULD NOT be `null`.\n    - **Query**: Support for queries on this property is OPTIONAL.\n    - MUST be a list of length 3.\n    - Each integer element MUST assume only the value 0 or 1.\n\n- **Examples**:\n    - For a molecule: `[0, 0, 0]`\n    - For a wire along the direction specified by the third lattice vector: `[0, 0, 1]`\n    - For a 2D surface/slab, periodic on the plane defined by the first and third lattice vectors: `[1, 0, 1]`\n    - For a bulk 3D system: `[1, 1, 1]`',
  }),
  elements: Schema.NullOr(Schema.Array(Schema.String)).annotate({
    description:
      'Symbols of the different elements present in the structure.\n\n- **Type**: list of strings.\n\n- **Requirements/Conventions**:\n    - **Support**: SHOULD be supported by all implementations, i.e., SHOULD NOT be `null`.\n    - **Query**: MUST be a queryable property with support for all mandatory filter features.\n    - The strings are the chemical symbols, i.e., either a single uppercase letter or an uppercase letter followed by a number of lowercase letters.\n    - The order MUST be alphabetical.\n    - MUST refer to the same elements in the same order, and therefore be of the same length, as `elements_ratios`, if the latter is provided.\n    - Note: This property SHOULD NOT contain the string "X" to indicate non-chemical elements or "vacancy" to indicate vacancies (in contrast to the field `chemical_symbols` for the `species` property).\n\n- **Examples**:\n    - `["Si"]`\n    - `["Al","O","Si"]`\n\n- **Query examples**:\n    - A filter that matches all records of structures that contain Si, Al **and** O, and possibly other elements: `elements HAS ALL "Si", "Al", "O"`.\n    - To match structures with exactly these three elements, use `elements HAS ALL "Si", "Al", "O" AND elements LENGTH 3`.\n    - Note: length queries on this property can be equivalently formulated by filtering on the `nelements`_ property directly.',
  }),
  elements_ratios: Schema.NullOr(Schema.Array(Schema.Number)).annotate({
    description:
      'Relative proportions of different elements in the structure.\n\n- **Type**: list of floats\n\n- **Requirements/Conventions**:\n    - **Support**: SHOULD be supported by all implementations, i.e., SHOULD NOT be `null`.\n    - **Query**: MUST be a queryable property with support for all mandatory filter features.\n    - Composed by the proportions of elements in the structure as a list of floating point numbers.\n    - The sum of the numbers MUST be 1.0 (within floating point accuracy)\n    - MUST refer to the same elements in the same order, and therefore be of the same length, as `elements`, if the latter is provided.\n\n- **Examples**:\n    - `[1.0]`\n    - `[0.3333333333333333, 0.2222222222222222, 0.4444444444444444]`\n\n- **Query examples**:\n    - Note: Useful filters can be formulated using the set operator syntax for correlated values.\n      However, since the values are floating point values, the use of equality comparisons is generally inadvisable.\n    - OPTIONAL: a filter that matches structures where approximately 1/3 of the atoms in the structure are the element Al is: `elements:elements_ratios HAS ALL "Al":>0.3333, "Al":<0.3334`.',
  }),
  immutable_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The entry\'s immutable ID (e.g., an UUID). This is important for databases having preferred IDs that point to "the latest version" of a record, but still offer access to older variants. This ID maps to the version-specific record, in case it changes in the future.\n\n- **Type**: string.\n\n- **Requirements/Conventions**:\n    - **Support**: OPTIONAL support in implementations, i.e., MAY be `null`.\n    - **Query**: MUST be a queryable property with support for all mandatory filter features.\n\n- **Examples**:\n    - `"8bd3e750-b477-41a0-9b11-3a799f21b44f"`\n    - `"fjeiwoj,54;@=%<>#32"` (Strings that are not URL-safe are allowed.)',
    }),
  ),
  last_modified: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'Date and time representing when the entry was last modified.\n\n- **Type**: timestamp.\n\n- **Requirements/Conventions**:\n    - **Support**: SHOULD be supported by all implementations, i.e., SHOULD NOT be `null`.\n    - **Query**: MUST be a queryable property with support for all mandatory filter features.\n    - **Response**: REQUIRED in the response unless the query parameter `response_fields` is present and does not include this property.\n\n- **Example**:\n    - As part of JSON response format: `"2007-04-05T14:30:20Z"` (i.e., encoded as an [RFC 3339 Internet Date/Time Format](https://tools.ietf.org/html/rfc3339#section-5.6) string.)',
  }),
  lattice_vectors: Schema.NullOr(
    Schema.Array(Schema.Array(Schema.Number).check(Schema.isBetweenLength(3, 3))).check(
      Schema.isBetweenLength(3, 3),
    ),
  ).annotate({
    description:
      "The three lattice vectors in Cartesian coordinates, in ångström (Å).\n\n- **Type**: list of list of floats or unknown values.\n\n- **Requirements/Conventions**:\n    - **Support**: SHOULD be supported by all implementations, i.e., SHOULD NOT be `null`.\n    - **Query**: Support for queries on this property is OPTIONAL.\n      If supported, filters MAY support only a subset of comparison operators.\n    - MUST be a list of three vectors *a*, *b*, and *c*, where each of the vectors MUST BE a list of the vector's coordinates along the x, y, and z Cartesian coordinates.\n      (Therefore, the first index runs over the three lattice vectors and the second index runs over the x, y, z Cartesian coordinates).\n    - For databases that do not define an absolute Cartesian system (e.g., only defining the length and angles between vectors), the first lattice vector SHOULD be set along *x* and the second on the *xy*-plane.\n    - MUST always contain three vectors of three coordinates each, independently of the elements of property `dimension_types`.\n      The vectors SHOULD by convention be chosen so the determinant of the `lattice_vectors` matrix is different from zero.\n      The vectors in the non-periodic directions have no significance beyond fulfilling these requirements.\n    - The coordinates of the lattice vectors of non-periodic dimensions (i.e., those dimensions for which `dimension_types` is `0`) MAY be given as a list of all `null` values.\n        If a lattice vector contains the value `null`, all coordinates of that lattice vector MUST be `null`.\n\n- **Examples**:\n    - `[[4.0,0.0,0.0],[0.0,4.0,0.0],[0.0,1.0,4.0]]` represents a cell, where the first vector is `(4, 0, 0)`, i.e., a vector aligned along the `x` axis of length 4 Å; the second vector is `(0, 4, 0)`; and the third vector is `(0, 1, 4)`.",
  }),
  nelements: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      'Number of different elements in the structure as an integer.\n\n- **Type**: integer\n\n- **Requirements/Conventions**:\n    - **Support**: SHOULD be supported by all implementations, i.e., SHOULD NOT be `null`.\n    - **Query**: MUST be a queryable property with support for all mandatory filter features.\n    - MUST be equal to the lengths of the list properties `elements` and `elements_ratios`, if they are provided.\n\n- **Examples**:\n    - `3`\n\n- **Querying**:\n    - Note: queries on this property can equivalently be formulated using `elements LENGTH`.\n    - A filter that matches structures that have exactly 4 elements: `nelements=4`.\n    - A filter that matches structures that have between 2 and 7 elements: `nelements>=2 AND nelements<=7`.',
  }),
  nperiodic_dimensions: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      'An integer specifying the number of periodic dimensions in the structure, equivalent to the number of non-zero entries in `dimension_types`.\n\n- **Type**: integer\n\n- **Requirements/Conventions**:\n    - **Support**: SHOULD be supported by all implementations, i.e., SHOULD NOT be `null`.\n    - **Query**: MUST be a queryable property with support for all mandatory filter features.\n    - The integer value MUST be between 0 and 3 inclusive and MUST be equal to the sum of the items in the `dimension_types` property.\n    - This property only reflects the treatment of the lattice vectors provided for the structure, and not any physical interpretation of the dimensionality of its contents.\n\n- **Examples**:\n    - `2` should be indicated in cases where `dimension_types` is any of `[1, 1, 0]`, `[1, 0, 1]`, `[0, 1, 1]`.\n\n- **Query examples**:\n    - Match only structures with exactly 3 periodic dimensions: `nperiodic_dimensions=3`\n    - Match all structures with 2 or fewer periodic dimensions: `nperiodic_dimensions<=2`',
  }),
  nsites: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      'An integer specifying the length of the `cartesian_site_positions` property.\n\n- **Type**: integer\n\n- **Requirements/Conventions**:\n    - **Support**: SHOULD be supported by all implementations, i.e., SHOULD NOT be `null`.\n    - **Query**: MUST be a queryable property with support for all mandatory filter features.\n\n- **Examples**:\n    - `42`\n\n- **Query examples**:\n    - Match only structures with exactly 4 sites: `nsites=4`\n    - Match structures that have between 2 and 7 sites: `nsites>=2 AND nsites<=7`',
  }),
  species: Schema.NullOr(Schema.Array(SpeciesSchema)).annotate({
    description:
      'A list describing the species of the sites of this structure.\nSpecies can represent pure chemical elements, virtual-crystal atoms representing a statistical occupation of a given site by multiple chemical elements, and/or a location to which there are attached atoms, i.e., atoms whose precise location are unknown beyond that they are attached to that position (frequently used to indicate hydrogen atoms attached to another element, e.g., a carbon with three attached hydrogens might represent a methyl group, -CH3).\n\n- **Type**: list of dictionary with keys:\n    - `name`: string (REQUIRED)\n    - `chemical_symbols`: list of strings (REQUIRED)\n    - `concentration`: list of float (REQUIRED)\n    - `attached`: list of strings (REQUIRED)\n    - `nattached`: list of integers (OPTIONAL)\n    - `mass`: list of floats (OPTIONAL)\n    - `original_name`: string (OPTIONAL).\n\n- **Requirements/Conventions**:\n    - **Support**: SHOULD be supported by all implementations, i.e., SHOULD NOT be `null`.\n    - **Query**: Support for queries on this property is OPTIONAL.\n        If supported, filters MAY support only a subset of comparison operators.\n    - Each list member MUST be a dictionary with the following keys:\n        - **name**: REQUIRED; gives the name of the species; the **name** value MUST be unique in the `species` list;\n        - **chemical_symbols**: REQUIRED; MUST be a list of strings of all chemical elements composing this species.\n          Each item of the list MUST be one of the following:\n            - a valid chemical-element symbol, or\n            - the special value `"X"` to represent a non-chemical element, or\n            - the special value `"vacancy"` to represent that this site has a non-zero probability of having a vacancy (the respective probability is indicated in the `concentration` list, see below).\n\n          If any one entry in the `species` list has a `chemical_symbols` list that is longer than 1 element, the correct flag MUST be set in the list `structure_features`.\n\n        - **concentration**: REQUIRED; MUST be a list of floats, with same length as `chemical_symbols`.\n          The numbers represent the relative concentration of the corresponding chemical symbol in this species.\n          The numbers SHOULD sum to one. Cases in which the numbers do not sum to one typically fall only in the following two categories:\n\n            - Numerical errors when representing float numbers in fixed precision, e.g. for two chemical symbols with concentrations `1/3` and `2/3`, the concentration might look something like `[0.33333333333, 0.66666666666]`. If the client is aware that the sum is not one because of numerical precision, it can renormalize the values so that the sum is exactly one.\n            - Experimental errors in the data present in the database. In this case, it is the responsibility of the client to decide how to process the data.\n\n            Note that concentrations are uncorrelated between different sites (even of the same species).\n\n        - **attached**: OPTIONAL; if provided MUST be a list of length 1 or more of strings of chemical symbols for the elements attached to this site, or "X" for a non-chemical element.\n\n        - **nattached**: OPTIONAL; if provided MUST be a list of length 1 or more of integers indicating the number of attached atoms of the kind specified in the value of the `attached` key.\n\n          The implementation MUST include either both or none of the `attached` and `nattached` keys, and if they are provided, they MUST be of the same length.\n          Furthermore, if they are provided, the `structure_features` property MUST include the string `site_attachments`.\n\n        - **mass**: OPTIONAL. If present MUST be a list of floats, with the same length as `chemical_symbols`, providing element masses expressed in a.m.u.\n          Elements denoting vacancies MUST have masses equal to 0.\n\n        - **original_name**: OPTIONAL. Can be any valid Unicode string, and SHOULD contain (if specified) the name of the species that is used internally in the source database.\n\n          Note: With regards to "source database", we refer to the immediate source being queried via the OPTIMADE API implementation.\n\n          The main use of this field is for source databases that use species names, containing characters that are not allowed (see description of the list property `species_at_sites`).\n\n    - For systems that have only species formed by a single chemical symbol, and that have at most one species per chemical symbol, SHOULD use the chemical symbol as species name (e.g., `"Ti"` for titanium, `"O"` for oxygen, etc.)\n      However, note that this is OPTIONAL, and client implementations MUST NOT assume that the key corresponds to a chemical symbol, nor assume that if the species name is a valid chemical symbol, that it represents a species with that chemical symbol.\n      This means that a species `{"name": "C", "chemical_symbols": ["Ti"], "concentration": [1.0]}` is valid and represents a titanium species (and *not* a carbon species).\n    - It is NOT RECOMMENDED that a structure includes species that do not have at least one corresponding site.\n\n- **Examples**:\n    - `[ {"name": "Ti", "chemical_symbols": ["Ti"], "concentration": [1.0]} ]`: any site with this species is occupied by a Ti atom.\n    - `[ {"name": "Ti", "chemical_symbols": ["Ti", "vacancy"], "concentration": [0.9, 0.1]} ]`: any site with this species is occupied by a Ti atom with 90 % probability, and has a vacancy with 10 % probability.\n    - `[ {"name": "BaCa", "chemical_symbols": ["vacancy", "Ba", "Ca"], "concentration": [0.05, 0.45, 0.5], "mass": [0.0, 137.327, 40.078]} ]`: any site with this species is occupied by a Ba atom with 45 % probability, a Ca atom with 50 % probability, and by a vacancy with 5 % probability. The mass of this site is (on average) 88.5 a.m.u.\n    - `[ {"name": "C12", "chemical_symbols": ["C"], "concentration": [1.0], "mass": [12.0]} ]`: any site with this species is occupied by a carbon isotope with mass 12.\n    - `[ {"name": "C13", "chemical_symbols": ["C"], "concentration": [1.0], "mass": [13.0]} ]`: any site with this species is occupied by a carbon isotope with mass 13.\n    - `[ {"name": "CH3", "chemical_symbols": ["C"], "concentration": [1.0], "attached": ["H"], "nattached": [3]} ]`: any site with this species is occupied by a methyl group, -CH3, which is represented without specifying precise positions of the hydrogen atoms.',
  }),
  species_at_sites: Schema.NullOr(Schema.Array(Schema.String)).annotate({
    description:
      'Name of the species at each site (where values for sites are specified with the same order of the property `cartesian_site_positions`).\nThe properties of the species are found in the property `species`.\n\n- **Type**: list of strings.\n\n- **Requirements/Conventions**:\n    - **Support**: SHOULD be supported by all implementations, i.e., SHOULD NOT be `null`.\n    - **Query**: Support for queries on this property is OPTIONAL.\n      If supported, filters MAY support only a subset of comparison operators.\n    - MUST have length equal to the number of sites in the structure (first dimension of the list property `cartesian_site_positions`).\n    - Each species name mentioned in the `species_at_sites` list MUST be described in the list property `species` (i.e. for each value in the `species_at_sites` list there MUST exist exactly one dictionary in the `species` list with the `name` attribute equal to the corresponding `species_at_sites` value).\n    - Each site MUST be associated only to a single species.\n      **Note**: However, species can represent mixtures of atoms, and multiple species MAY be defined for the same chemical element.\n      This latter case is useful when different atoms of the same type need to be grouped or distinguished, for instance in simulation codes to assign different initial spin states.\n\n- **Examples**:\n    - `["Ti","O2"]` indicates that the first site is hosting a species labeled `"Ti"` and the second a species labeled `"O2"`.\n    - `["Ac", "Ac", "Ag", "Ir"]` indicating the first two sites contains the `"Ac"` species, while the third and fourth sites contain the `"Ag"` and `"Ir"` species, respectively.',
  }),
  structure_features: Schema.Array(StructureFeaturesSchema).annotate({
    description:
      'A list of strings that flag which special features are used by the structure.\n\n- **Type**: list of strings\n\n- **Requirements/Conventions**:\n    - **Support**: MUST be supported by all implementations, MUST NOT be `null`.\n    - **Query**: MUST be a queryable property.\n    Filters on the list MUST support all mandatory HAS-type queries.\n    Filter operators for comparisons on the string components MUST support equality, support for other comparison operators are OPTIONAL.\n    - MUST be an empty list if no special features are used.\n    - MUST be sorted alphabetically.\n    - If a special feature listed below is used, the list MUST contain the corresponding string.\n    - If a special feature listed below is not used, the list MUST NOT contain the corresponding string.\n    - **List of strings used to indicate special structure features**:\n        - `disorder`: this flag MUST be present if any one entry in the `species` list has a `chemical_symbols` list that is longer than 1 element.\n        - `implicit_atoms`: this flag MUST be present if the structure contains atoms that are not assigned to sites via the property `species_at_sites` (e.g., because their positions are unknown).\n           When this flag is present, the properties related to the chemical formula will likely not match the type and count of atoms represented by the `species_at_sites`, `species` and `assemblies` properties.\n        - `site_attachments`: this flag MUST be present if any one entry in the `species` list includes `attached` and `nattached`.\n        - `assemblies`: this flag MUST be present if the property `assemblies` is present.\n\n- **Examples**: A structure having implicit atoms and using assemblies: `["assemblies", "implicit_atoms"]`',
  }),
}).annotate({
  description:
    'This class contains the Field for the attributes used to represent a structure, e.g. unit cell, atoms, positions.',
})

export type StructureResourceAttributes = Schema.Schema.Type<
  typeof StructureResourceAttributesSchema
>

export const StructureResourceSchema = Schema.Struct({
  attributes: StructureResourceAttributesSchema,
  id: Schema.String.annotate({
    description:
      'An entry\'s ID as defined in section Definition of Terms.\n\n- **Type**: string.\n\n- **Requirements/Conventions**:\n    - **Support**: MUST be supported by all implementations, MUST NOT be `null`.\n    - **Query**: MUST be a queryable property with support for all mandatory filter features.\n    - **Response**: REQUIRED in the response.\n\n- **Examples**:\n    - `"db/1234567"`\n    - `"cod/2000000"`\n    - `"cod/2000000@1234567"`\n    - `"nomad/L1234567890"`\n    - `"42"`',
  }),
  links: Schema.optionalKey(
    ResourceLinksSchema.annotate({
      description: 'a links object containing links related to the resource.',
    }),
  ),
  meta: Schema.optionalKey(
    MetaSchema.annotate({
      description:
        'a meta object containing non-standard meta-information about a resource that can not be represented as an attribute or relationship.',
    }),
  ),
  relationships: Schema.optionalKey(
    EntryRelationshipsSchema.annotate({
      description:
        'A dictionary containing references to other entries according to the description in section Relationships encoded as [JSON API Relationships](https://jsonapi.org/format/1.0/#document-resource-object-relationships).\nThe OPTIONAL human-readable description of the relationship MAY be provided in the `description` field inside the `meta` dictionary of the JSON API resource identifier object.',
    }),
  ),
  type: Schema.String.check(Schema.isPattern(/^structures$/)).annotate({
    description:
      'The name of the type of an entry.\n\n- **Type**: string.\n\n- **Requirements/Conventions**:\n    - **Support**: MUST be supported by all implementations, MUST NOT be `null`.\n    - **Query**: MUST be a queryable property with support for all mandatory filter features.\n    - **Response**: REQUIRED in the response.\n    - MUST be an existing entry type.\n    - The entry of type `<type>` and ID `<id>` MUST be returned in response to a request for `/<type>/<id>` under the versioned base URL.\n\n- **Examples**:\n    - `"structures"`',
  }),
}).annotate({ description: 'Representing a structure.' })

export type StructureResource = Schema.Schema.Type<typeof StructureResourceSchema>

export const StructureResponseManySchema = Schema.Struct({
  data: Schema.Union([
    Schema.Array(StructureResourceSchema),
    Schema.Array(Schema.Struct({})),
  ]).annotate({ description: 'List of unique OPTIMADE structures entry resource objects' }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema)
      .check(Schema.isUnique())
      .annotate({ description: 'A list of unique errors' }),
  ),
  included: Schema.optionalKey(
    Schema.Union([Schema.Array(EntryResourceSchema), Schema.Array(Schema.Struct({}))]),
  ),
  jsonapi: Schema.optionalKey(
    JsonApiSchema.annotate({ description: 'Information about the JSON API used' }),
  ),
  links: Schema.optionalKey(
    ToplevelLinksSchema.annotate({
      description: 'Links associated with the primary data or errors',
    }),
  ),
  meta: ResponseMetaSchema.annotate({
    description: 'A meta object containing non-standard information',
  }),
}).annotate({ description: 'errors are not allowed' })

export type StructureResponseMany = Schema.Schema.Type<typeof StructureResponseManySchema>

export const StructureResponseOneSchema = Schema.Struct({
  data: Schema.Union([StructureResourceSchema, Schema.Struct({})]).annotate({
    description: 'A single structures entry resource',
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema)
      .check(Schema.isUnique())
      .annotate({ description: 'A list of unique errors' }),
  ),
  included: Schema.optionalKey(
    Schema.Union([Schema.Array(EntryResourceSchema), Schema.Array(Schema.Struct({}))]),
  ),
  jsonapi: Schema.optionalKey(
    JsonApiSchema.annotate({ description: 'Information about the JSON API used' }),
  ),
  links: Schema.optionalKey(
    ToplevelLinksSchema.annotate({
      description: 'Links associated with the primary data or errors',
    }),
  ),
  meta: ResponseMetaSchema.annotate({
    description: 'A meta object containing non-standard information',
  }),
}).annotate({ description: 'errors are not allowed' })

export type StructureResponseOne = Schema.Schema.Type<typeof StructureResponseOneSchema>

export const getInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(InfoResponseSchema),
})

export const getInfoEntryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ entry: Schema.String })),
  response: Schema.toStandardSchemaV1(EntryInfoResponseSchema),
})

export const getLinksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))).annotate({
        description:
          'A filter string, in the format described in section API Filtering Format Specification of the specification.',
      }),
      response_format: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ).annotate({
        description:
          "The output format requested (see section Response Format).\nDefaults to the format string 'json', which specifies the standard output format described in this specification.\nExample: `http://example.com/v1/structures?response_format=xml`",
      }),
      email_address: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
        .annotate({
          description:
            'An email address of the user making the request.\nThe email SHOULD be that of a person and not an automatic system.\nExample: `http://example.com/v1/structures?email_address=user@example.com`',
        }),
      response_fields: Schema.String.check(
        Schema.isPattern(/([a-z_][a-z_0-9]*(,[a-z_][a-z_0-9]*)*)?/),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
        .annotate({
          description:
            'A comma-delimited set of fields to be provided in the output.\nIf provided, these fields MUST be returned along with the REQUIRED fields.\nOther OPTIONAL fields MUST NOT be returned when this parameter is present.\nExample: `http://example.com/v1/structures?response_fields=last_modified,nsites`',
        }),
      sort: Schema.String.check(Schema.isPattern(/([a-z_][a-z_0-9]*(,[a-z_][a-z_0-9]*)*)?/))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
        .annotate({
          description:
            'If supporting sortable queries, an implementation MUST use the `sort` query parameter with format as specified by [JSON API 1.0](https://jsonapi.org/format/1.0/#fetching-sorting).\n\nAn implementation MAY support multiple sort fields for a single query.\nIf it does, it again MUST conform to the JSON API 1.0 specification.\n\nIf an implementation supports sorting for an entry listing endpoint, then the `/info/<entries>` endpoint MUST include, for each field name `<fieldname>` in its `data.properties.<fieldname>` response value that can be used for sorting, the key `sortable` with value `true`.\nIf a field name under an entry listing endpoint supporting sorting cannot be used for sorting, the server MUST either leave out the `sortable` key or set it equal to `false` for the specific field name.\nThe set of field names, with `sortable` equal to `true` are allowed to be used in the "sort fields" list according to its definition in the JSON API 1.0 specification.\nThe field `sortable` is in addition to each property description and other OPTIONAL fields.\nAn example is shown in the section Entry Listing Info Endpoints.',
        }),
      page_limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'Sets a numerical limit on the number of entries returned.\nSee [JSON API 1.0](https://jsonapi.org/format/1.0/#fetching-pagination).\nThe API implementation MUST return no more than the number specified.\nIt MAY return fewer.\nThe database MAY have a maximum limit and not accept larger numbers (in which case an error code -- 403 Forbidden -- MUST be returned).\nThe default limit value is up to the API implementation to decide.\nExample: `http://example.com/optimade/v1/structures?page_limit=100`',
        }),
      page_offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'RECOMMENDED for use with _offset-based_ pagination: using `page_offset` and `page_limit` is RECOMMENDED.\nExample: Skip 50 structures and fetch up to 100: `/structures?page_offset=50&page_limit=100`.',
        }),
      page_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'RECOMMENDED for use with _page-based_ pagination: using `page_number` and `page_limit` is RECOMMENDED.\nIt is RECOMMENDED that the first page has number 1, i.e., that `page_number` is 1-based.\nExample: Fetch page 2 of up to 50 structures per page: `/structures?page_number=2&page_limit=50`.',
        }),
      page_cursor: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'RECOMMENDED for use with _cursor-based_ pagination: using `page_cursor` and `page_limit` is RECOMMENDED.',
        }),
      page_above: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'RECOMMENDED for use with _value-based_ pagination: using `page_above`/`page_below` and `page_limit` is RECOMMENDED.\nExample: Fetch up to 100 structures above sort-field value 4000 (in this example, server chooses to fetch results sorted by increasing `id`, so `page_above` value refers to an `id` value): `/structures?page_above=4000&page_limit=100`.',
        }),
      page_below: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'RECOMMENDED for use with _value-based_ pagination: using `page_above`/`page_below` and `page_limit` is RECOMMENDED.',
        }),
      include: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('references')),
      ).annotate({
        description:
          'A server MAY implement the JSON API concept of returning [compound documents](https://jsonapi.org/format/1.0/#document-compound-documents) by utilizing the `include` query parameter as specified by [JSON API 1.0](https://jsonapi.org/format/1.0/#fetching-includes).\n\nAll related resource objects MUST be returned as part of an array value for the top-level `included` field, see the section JSON Response Schema: Common Fields.\n\nThe value of `include` MUST be a comma-separated list of "relationship paths", as defined in the [JSON API](https://jsonapi.org/format/1.0/#fetching-includes).\nIf relationship paths are not supported, or a server is unable to identify a relationship path a `400 Bad Request` response MUST be made.\n\nThe **default value** for `include` is `references`.\nThis means `references` entries MUST always be included under the top-level field `included` as default, since a server assumes if `include` is not specified by a client in the request, it is still specified as `include=references`.\nNote, if a client explicitly specifies `include` and leaves out `references`, `references` resource objects MUST NOT be included under the top-level field `included`, as per the definition of `included`, see section JSON Response Schema: Common Fields.\n\n> **Note**: A query with the parameter `include` set to the empty string means no related resource objects are to be returned under the top-level field `included`.',
      }),
      api_hint: Schema.String.check(Schema.isPattern(/(v[0-9]+(\.[0-9]+)?)?/))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
        .annotate({
          description:
            'If the client provides the parameter, the value SHOULD have the format `vMAJOR` or `vMAJOR.MINOR`, where MAJOR is a major version and MINOR is a minor version of the API. For example, if a client appends `api_hint=v1.0` to the query string, the hint provided is for major version 1 and minor version 0.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(LinksResponseSchema),
})

export const getReferencesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))).annotate({
        description:
          'A filter string, in the format described in section API Filtering Format Specification of the specification.',
      }),
      response_format: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ).annotate({
        description:
          "The output format requested (see section Response Format).\nDefaults to the format string 'json', which specifies the standard output format described in this specification.\nExample: `http://example.com/v1/structures?response_format=xml`",
      }),
      email_address: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
        .annotate({
          description:
            'An email address of the user making the request.\nThe email SHOULD be that of a person and not an automatic system.\nExample: `http://example.com/v1/structures?email_address=user@example.com`',
        }),
      response_fields: Schema.String.check(
        Schema.isPattern(/([a-z_][a-z_0-9]*(,[a-z_][a-z_0-9]*)*)?/),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
        .annotate({
          description:
            'A comma-delimited set of fields to be provided in the output.\nIf provided, these fields MUST be returned along with the REQUIRED fields.\nOther OPTIONAL fields MUST NOT be returned when this parameter is present.\nExample: `http://example.com/v1/structures?response_fields=last_modified,nsites`',
        }),
      sort: Schema.String.check(Schema.isPattern(/([a-z_][a-z_0-9]*(,[a-z_][a-z_0-9]*)*)?/))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
        .annotate({
          description:
            'If supporting sortable queries, an implementation MUST use the `sort` query parameter with format as specified by [JSON API 1.0](https://jsonapi.org/format/1.0/#fetching-sorting).\n\nAn implementation MAY support multiple sort fields for a single query.\nIf it does, it again MUST conform to the JSON API 1.0 specification.\n\nIf an implementation supports sorting for an entry listing endpoint, then the `/info/<entries>` endpoint MUST include, for each field name `<fieldname>` in its `data.properties.<fieldname>` response value that can be used for sorting, the key `sortable` with value `true`.\nIf a field name under an entry listing endpoint supporting sorting cannot be used for sorting, the server MUST either leave out the `sortable` key or set it equal to `false` for the specific field name.\nThe set of field names, with `sortable` equal to `true` are allowed to be used in the "sort fields" list according to its definition in the JSON API 1.0 specification.\nThe field `sortable` is in addition to each property description and other OPTIONAL fields.\nAn example is shown in the section Entry Listing Info Endpoints.',
        }),
      page_limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'Sets a numerical limit on the number of entries returned.\nSee [JSON API 1.0](https://jsonapi.org/format/1.0/#fetching-pagination).\nThe API implementation MUST return no more than the number specified.\nIt MAY return fewer.\nThe database MAY have a maximum limit and not accept larger numbers (in which case an error code -- 403 Forbidden -- MUST be returned).\nThe default limit value is up to the API implementation to decide.\nExample: `http://example.com/optimade/v1/structures?page_limit=100`',
        }),
      page_offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'RECOMMENDED for use with _offset-based_ pagination: using `page_offset` and `page_limit` is RECOMMENDED.\nExample: Skip 50 structures and fetch up to 100: `/structures?page_offset=50&page_limit=100`.',
        }),
      page_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'RECOMMENDED for use with _page-based_ pagination: using `page_number` and `page_limit` is RECOMMENDED.\nIt is RECOMMENDED that the first page has number 1, i.e., that `page_number` is 1-based.\nExample: Fetch page 2 of up to 50 structures per page: `/structures?page_number=2&page_limit=50`.',
        }),
      page_cursor: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'RECOMMENDED for use with _cursor-based_ pagination: using `page_cursor` and `page_limit` is RECOMMENDED.',
        }),
      page_above: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'RECOMMENDED for use with _value-based_ pagination: using `page_above`/`page_below` and `page_limit` is RECOMMENDED.\nExample: Fetch up to 100 structures above sort-field value 4000 (in this example, server chooses to fetch results sorted by increasing `id`, so `page_above` value refers to an `id` value): `/structures?page_above=4000&page_limit=100`.',
        }),
      page_below: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'RECOMMENDED for use with _value-based_ pagination: using `page_above`/`page_below` and `page_limit` is RECOMMENDED.',
        }),
      include: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('references')),
      ).annotate({
        description:
          'A server MAY implement the JSON API concept of returning [compound documents](https://jsonapi.org/format/1.0/#document-compound-documents) by utilizing the `include` query parameter as specified by [JSON API 1.0](https://jsonapi.org/format/1.0/#fetching-includes).\n\nAll related resource objects MUST be returned as part of an array value for the top-level `included` field, see the section JSON Response Schema: Common Fields.\n\nThe value of `include` MUST be a comma-separated list of "relationship paths", as defined in the [JSON API](https://jsonapi.org/format/1.0/#fetching-includes).\nIf relationship paths are not supported, or a server is unable to identify a relationship path a `400 Bad Request` response MUST be made.\n\nThe **default value** for `include` is `references`.\nThis means `references` entries MUST always be included under the top-level field `included` as default, since a server assumes if `include` is not specified by a client in the request, it is still specified as `include=references`.\nNote, if a client explicitly specifies `include` and leaves out `references`, `references` resource objects MUST NOT be included under the top-level field `included`, as per the definition of `included`, see section JSON Response Schema: Common Fields.\n\n> **Note**: A query with the parameter `include` set to the empty string means no related resource objects are to be returned under the top-level field `included`.',
      }),
      api_hint: Schema.String.check(Schema.isPattern(/(v[0-9]+(\.[0-9]+)?)?/))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
        .annotate({
          description:
            'If the client provides the parameter, the value SHOULD have the format `vMAJOR` or `vMAJOR.MINOR`, where MAJOR is a major version and MINOR is a minor version of the API. For example, if a client appends `api_hint=v1.0` to the query string, the hint provided is for major version 1 and minor version 0.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReferenceResponseManySchema),
})

export const getReferencesEntryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ entry_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      response_format: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ).annotate({
        description:
          "The output format requested (see section Response Format).\nDefaults to the format string 'json', which specifies the standard output format described in this specification.\nExample: `http://example.com/v1/structures?response_format=xml`",
      }),
      email_address: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
        .annotate({
          description:
            'An email address of the user making the request.\nThe email SHOULD be that of a person and not an automatic system.\nExample: `http://example.com/v1/structures?email_address=user@example.com`',
        }),
      response_fields: Schema.String.check(
        Schema.isPattern(/([a-z_][a-z_0-9]*(,[a-z_][a-z_0-9]*)*)?/),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
        .annotate({
          description:
            'A comma-delimited set of fields to be provided in the output.\nIf provided, these fields MUST be returned along with the REQUIRED fields.\nOther OPTIONAL fields MUST NOT be returned when this parameter is present.\nExample: `http://example.com/v1/structures?response_fields=last_modified,nsites`',
        }),
      include: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('references')),
      ).annotate({
        description:
          'A server MAY implement the JSON API concept of returning [compound documents](https://jsonapi.org/format/1.0/#document-compound-documents) by utilizing the `include` query parameter as specified by [JSON API 1.0](https://jsonapi.org/format/1.0/#fetching-includes).\n\nAll related resource objects MUST be returned as part of an array value for the top-level `included` field, see the section JSON Response Schema: Common Fields.\n\nThe value of `include` MUST be a comma-separated list of "relationship paths", as defined in the [JSON API](https://jsonapi.org/format/1.0/#fetching-includes).\nIf relationship paths are not supported, or a server is unable to identify a relationship path a `400 Bad Request` response MUST be made.\n\nThe **default value** for `include` is `references`.\nThis means `references` entries MUST always be included under the top-level field `included` as default, since a server assumes if `include` is not specified by a client in the request, it is still specified as `include=references`.\nNote, if a client explicitly specifies `include` and leaves out `references`, `references` resource objects MUST NOT be included under the top-level field `included`, as per the definition of `included`, see section JSON Response Schema: Common Fields.\n\n> **Note**: A query with the parameter `include` set to the empty string means no related resource objects are to be returned under the top-level field `included`.',
      }),
      api_hint: Schema.String.check(Schema.isPattern(/(v[0-9]+(\.[0-9]+)?)?/))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
        .annotate({
          description:
            'If the client provides the parameter, the value SHOULD have the format `vMAJOR` or `vMAJOR.MINOR`, where MAJOR is a major version and MINOR is a minor version of the API. For example, if a client appends `api_hint=v1.0` to the query string, the hint provided is for major version 1 and minor version 0.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReferenceResponseOneSchema),
})

export const getStructuresHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))).annotate({
        description:
          'A filter string, in the format described in section API Filtering Format Specification of the specification.',
      }),
      response_format: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ).annotate({
        description:
          "The output format requested (see section Response Format).\nDefaults to the format string 'json', which specifies the standard output format described in this specification.\nExample: `http://example.com/v1/structures?response_format=xml`",
      }),
      email_address: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
        .annotate({
          description:
            'An email address of the user making the request.\nThe email SHOULD be that of a person and not an automatic system.\nExample: `http://example.com/v1/structures?email_address=user@example.com`',
        }),
      response_fields: Schema.String.check(
        Schema.isPattern(/([a-z_][a-z_0-9]*(,[a-z_][a-z_0-9]*)*)?/),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
        .annotate({
          description:
            'A comma-delimited set of fields to be provided in the output.\nIf provided, these fields MUST be returned along with the REQUIRED fields.\nOther OPTIONAL fields MUST NOT be returned when this parameter is present.\nExample: `http://example.com/v1/structures?response_fields=last_modified,nsites`',
        }),
      sort: Schema.String.check(Schema.isPattern(/([a-z_][a-z_0-9]*(,[a-z_][a-z_0-9]*)*)?/))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
        .annotate({
          description:
            'If supporting sortable queries, an implementation MUST use the `sort` query parameter with format as specified by [JSON API 1.0](https://jsonapi.org/format/1.0/#fetching-sorting).\n\nAn implementation MAY support multiple sort fields for a single query.\nIf it does, it again MUST conform to the JSON API 1.0 specification.\n\nIf an implementation supports sorting for an entry listing endpoint, then the `/info/<entries>` endpoint MUST include, for each field name `<fieldname>` in its `data.properties.<fieldname>` response value that can be used for sorting, the key `sortable` with value `true`.\nIf a field name under an entry listing endpoint supporting sorting cannot be used for sorting, the server MUST either leave out the `sortable` key or set it equal to `false` for the specific field name.\nThe set of field names, with `sortable` equal to `true` are allowed to be used in the "sort fields" list according to its definition in the JSON API 1.0 specification.\nThe field `sortable` is in addition to each property description and other OPTIONAL fields.\nAn example is shown in the section Entry Listing Info Endpoints.',
        }),
      page_limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'Sets a numerical limit on the number of entries returned.\nSee [JSON API 1.0](https://jsonapi.org/format/1.0/#fetching-pagination).\nThe API implementation MUST return no more than the number specified.\nIt MAY return fewer.\nThe database MAY have a maximum limit and not accept larger numbers (in which case an error code -- 403 Forbidden -- MUST be returned).\nThe default limit value is up to the API implementation to decide.\nExample: `http://example.com/optimade/v1/structures?page_limit=100`',
        }),
      page_offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'RECOMMENDED for use with _offset-based_ pagination: using `page_offset` and `page_limit` is RECOMMENDED.\nExample: Skip 50 structures and fetch up to 100: `/structures?page_offset=50&page_limit=100`.',
        }),
      page_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'RECOMMENDED for use with _page-based_ pagination: using `page_number` and `page_limit` is RECOMMENDED.\nIt is RECOMMENDED that the first page has number 1, i.e., that `page_number` is 1-based.\nExample: Fetch page 2 of up to 50 structures per page: `/structures?page_number=2&page_limit=50`.',
        }),
      page_cursor: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'RECOMMENDED for use with _cursor-based_ pagination: using `page_cursor` and `page_limit` is RECOMMENDED.',
        }),
      page_above: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'RECOMMENDED for use with _value-based_ pagination: using `page_above`/`page_below` and `page_limit` is RECOMMENDED.\nExample: Fetch up to 100 structures above sort-field value 4000 (in this example, server chooses to fetch results sorted by increasing `id`, so `page_above` value refers to an `id` value): `/structures?page_above=4000&page_limit=100`.',
        }),
      page_below: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'RECOMMENDED for use with _value-based_ pagination: using `page_above`/`page_below` and `page_limit` is RECOMMENDED.',
        }),
      include: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('references')),
      ).annotate({
        description:
          'A server MAY implement the JSON API concept of returning [compound documents](https://jsonapi.org/format/1.0/#document-compound-documents) by utilizing the `include` query parameter as specified by [JSON API 1.0](https://jsonapi.org/format/1.0/#fetching-includes).\n\nAll related resource objects MUST be returned as part of an array value for the top-level `included` field, see the section JSON Response Schema: Common Fields.\n\nThe value of `include` MUST be a comma-separated list of "relationship paths", as defined in the [JSON API](https://jsonapi.org/format/1.0/#fetching-includes).\nIf relationship paths are not supported, or a server is unable to identify a relationship path a `400 Bad Request` response MUST be made.\n\nThe **default value** for `include` is `references`.\nThis means `references` entries MUST always be included under the top-level field `included` as default, since a server assumes if `include` is not specified by a client in the request, it is still specified as `include=references`.\nNote, if a client explicitly specifies `include` and leaves out `references`, `references` resource objects MUST NOT be included under the top-level field `included`, as per the definition of `included`, see section JSON Response Schema: Common Fields.\n\n> **Note**: A query with the parameter `include` set to the empty string means no related resource objects are to be returned under the top-level field `included`.',
      }),
      api_hint: Schema.String.check(Schema.isPattern(/(v[0-9]+(\.[0-9]+)?)?/))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
        .annotate({
          description:
            'If the client provides the parameter, the value SHOULD have the format `vMAJOR` or `vMAJOR.MINOR`, where MAJOR is a major version and MINOR is a minor version of the API. For example, if a client appends `api_hint=v1.0` to the query string, the hint provided is for major version 1 and minor version 0.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(StructureResponseManySchema),
})

export const getStructuresEntryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ entry_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      response_format: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ).annotate({
        description:
          "The output format requested (see section Response Format).\nDefaults to the format string 'json', which specifies the standard output format described in this specification.\nExample: `http://example.com/v1/structures?response_format=xml`",
      }),
      email_address: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
        .annotate({
          description:
            'An email address of the user making the request.\nThe email SHOULD be that of a person and not an automatic system.\nExample: `http://example.com/v1/structures?email_address=user@example.com`',
        }),
      response_fields: Schema.String.check(
        Schema.isPattern(/([a-z_][a-z_0-9]*(,[a-z_][a-z_0-9]*)*)?/),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
        .annotate({
          description:
            'A comma-delimited set of fields to be provided in the output.\nIf provided, these fields MUST be returned along with the REQUIRED fields.\nOther OPTIONAL fields MUST NOT be returned when this parameter is present.\nExample: `http://example.com/v1/structures?response_fields=last_modified,nsites`',
        }),
      include: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('references')),
      ).annotate({
        description:
          'A server MAY implement the JSON API concept of returning [compound documents](https://jsonapi.org/format/1.0/#document-compound-documents) by utilizing the `include` query parameter as specified by [JSON API 1.0](https://jsonapi.org/format/1.0/#fetching-includes).\n\nAll related resource objects MUST be returned as part of an array value for the top-level `included` field, see the section JSON Response Schema: Common Fields.\n\nThe value of `include` MUST be a comma-separated list of "relationship paths", as defined in the [JSON API](https://jsonapi.org/format/1.0/#fetching-includes).\nIf relationship paths are not supported, or a server is unable to identify a relationship path a `400 Bad Request` response MUST be made.\n\nThe **default value** for `include` is `references`.\nThis means `references` entries MUST always be included under the top-level field `included` as default, since a server assumes if `include` is not specified by a client in the request, it is still specified as `include=references`.\nNote, if a client explicitly specifies `include` and leaves out `references`, `references` resource objects MUST NOT be included under the top-level field `included`, as per the definition of `included`, see section JSON Response Schema: Common Fields.\n\n> **Note**: A query with the parameter `include` set to the empty string means no related resource objects are to be returned under the top-level field `included`.',
      }),
      api_hint: Schema.String.check(Schema.isPattern(/(v[0-9]+(\.[0-9]+)?)?/))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
        .annotate({
          description:
            'If the client provides the parameter, the value SHOULD have the format `vMAJOR` or `vMAJOR.MINOR`, where MAJOR is a major version and MINOR is a minor version of the API. For example, if a client appends `api_hint=v1.0` to the query string, the hint provided is for major version 1 and minor version 0.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(StructureResponseOneSchema),
})

export const getVersionsHandler = defineHandler({})
