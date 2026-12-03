import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const DirectoryListSchema = Schema.Struct({
  discoveryVersion: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('v1'))).annotate({
    description: 'Indicate the version of the Discovery API used to generate this doc.',
  }),
  items: Schema.Array(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'The description of this API.' }),
      ),
      discoveryLink: Schema.optionalKey(
        Schema.String.annotate({ description: 'A link to the discovery document.' }),
      ),
      discoveryRestUrl: Schema.optionalKey(
        Schema.String.annotate({ description: 'The URL for the discovery REST document.' }),
      ),
      documentationLink: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A link to human readable documentation for the API.',
        }),
      ),
      icons: Schema.optionalKey(
        Schema.Struct({
          x16: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URL of the 16x16 icon.' }),
          ),
          x32: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URL of the 32x32 icon.' }),
          ),
        }).annotate({ description: 'Links to 16x16 and 32x32 icons representing the API.' }),
      ),
      id: Schema.optionalKey(Schema.String.annotate({ description: 'The id of this API.' })),
      kind: Schema.String.pipe(
        Schema.withDecodingDefault(Effect.succeed('discovery#directoryItem')),
      ).annotate({ description: 'The kind for this response.' }),
      labels: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Labels for the status of this API, such as labs or deprecated.',
        }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the API.' })),
      preferred: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'True if this version is the preferred version to use.',
        }),
      ),
      title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of this API.' })),
      version: Schema.optionalKey(
        Schema.String.annotate({ description: 'The version of the API.' }),
      ),
    }),
  ).annotate({ description: 'The individual directory entries. One entry per api/version pair.' }),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('discovery#directoryList')),
  ).annotate({ description: 'The kind for this response.' }),
})

export type DirectoryList = Schema.Schema.Type<typeof DirectoryListSchema>

type JsonSchemaType = {
  $ref?: string
  additionalProperties?: JsonSchemaType
  annotations?: { required?: readonly string[] }
  description?: string
  enum?: readonly string[]
  enumDescriptions?: readonly string[]
  format?: string
  id?: string
  items?: JsonSchemaType
  location?: string
  maximum?: string
  minimum?: string
  pattern?: string
  properties?: { [key: string]: JsonSchemaType }
  readOnly?: boolean
  repeated?: boolean
  required?: boolean
  type?: string
  variant?: { discriminant?: string; map?: readonly { $ref?: string; type_value?: string }[] }
}

export const JsonSchemaSchema: Schema.Codec<JsonSchemaType, unknown> = Schema.Struct({
  $ref: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A reference to another schema. The value of this property is the "id" of another schema.',
    }),
  ),
  additionalProperties: Schema.optionalKey(
    Schema.suspend(() => JsonSchemaSchema).annotate({
      description:
        'If this is a schema for an object, this property is the schema for any additional properties with dynamic keys on this object.',
    }),
  ),
  annotations: Schema.optionalKey(
    Schema.Struct({
      required: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'A list of methods for which this property is required on requests.',
        }),
      ),
    }).annotate({ description: 'Additional information about this property.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of this object.' }),
  ),
  enum: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Values this parameter may take (if it is an enum).',
    }),
  ),
  enumDescriptions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The descriptions for the enums. Each position maps to the corresponding value in the "enum" array.',
    }),
  ),
  format: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An additional regular expression or key that helps constrain the value. For more details see: http://tools.ietf.org/html/draft-zyp-json-schema-03#section-5.23',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for this schema.' }),
  ),
  items: Schema.optionalKey(
    Schema.suspend(() => JsonSchemaSchema).annotate({
      description:
        'If this is a schema for an array, this property is the schema for each element in the array.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Whether this parameter goes in the query or the path for REST requests.',
    }),
  ),
  maximum: Schema.optionalKey(
    Schema.String.annotate({ description: 'The maximum value of this parameter.' }),
  ),
  minimum: Schema.optionalKey(
    Schema.String.annotate({ description: 'The minimum value of this parameter.' }),
  ),
  pattern: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The regular expression this parameter must conform to. Uses Java 6 regex format: http://docs.oracle.com/javase/6/docs/api/java/util/regex/Pattern.html',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.suspend(() => JsonSchemaSchema).annotate({
        description:
          'A single property of this object. The value is itself a JSON Schema object describing this property.',
      }),
    ).annotate({
      description:
        'If this is a schema for an object, list the schema for each property of this object.',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The value is read-only, generated by the service. The value cannot be modified by the client. If the value is included in a POST, PUT, or PATCH request, it is ignored by the service.',
    }),
  ),
  repeated: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this parameter may appear multiple times.' }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the parameter is required.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value type for this schema. A list of values can be found here: http://tools.ietf.org/html/draft-zyp-json-schema-03#section-5.1',
    }),
  ),
  variant: Schema.optionalKey(
    Schema.Struct({
      discriminant: Schema.optionalKey(
        Schema.String.annotate({ description: 'The name of the type discriminant property.' }),
      ),
      map: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            $ref: Schema.optionalKey(Schema.String),
            type_value: Schema.optionalKey(Schema.String),
          }),
        ).annotate({ description: 'The map of discriminant value to schema to use for parsing..' }),
      ),
    }).annotate({
      description:
        'In a variant data type, the value of one property is used to determine how to interpret the entire entity. Its value must exist in a map of descriminant values to schema names.',
    }),
  ),
})

export type JsonSchema = Schema.Schema.Type<typeof JsonSchemaSchema>

export const RestMethodSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of this method.' }),
  ),
  etagRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this method requires an ETag to be specified. The ETag is sent as an HTTP If-Match or If-None-Match header.',
    }),
  ),
  flatPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI path of this REST method in (RFC 6570) format without level 2 features ({+var}). Supplementary to the path property.',
    }),
  ),
  httpMethod: Schema.optionalKey(
    Schema.String.annotate({ description: 'HTTP method used by this method.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique ID for this method. This property can be used to match methods between different versions of Discovery.',
    }),
  ),
  mediaUpload: Schema.Struct({
    accept: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'MIME Media Ranges for acceptable media uploads to this method.',
      }),
    ),
    maxSize: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Maximum size of a media upload, such as "1MB", "2GB" or "3TB".',
      }),
    ),
    protocols: Schema.Struct({
      resumable: Schema.Struct({
        multipart: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
          description: 'True if this endpoint supports uploading multipart media.',
        }),
        path: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The URI path to be used for upload. Should be used in conjunction with the basePath property at the api-level.',
          }),
        ),
      }).annotate({ description: 'Supports the Resumable Media Upload protocol.' }),
      simple: Schema.Struct({
        multipart: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
          description: 'True if this endpoint supports upload multipart media.',
        }),
        path: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The URI path to be used for upload. Should be used in conjunction with the basePath property at the api-level.',
          }),
        ),
      }).annotate({ description: 'Supports uploading as a single HTTP request.' }),
    }).annotate({ description: 'Supported upload protocols.' }),
  }).annotate({ description: 'Media upload parameters.' }),
  parameterOrder: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Ordered list of required parameters, serves as a hint to clients on how to structure their method signatures. The array is ordered such that the "most-significant" parameter appears first.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      JsonSchemaSchema.annotate({ description: 'Details for a single parameter in this method.' }),
    ).annotate({ description: 'Details for all parameters in this method.' }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI path of this REST method. Should be used in conjunction with the basePath property at the api-level.',
    }),
  ),
  request: Schema.optionalKey(
    Schema.Struct({
      $ref: Schema.optionalKey(
        Schema.String.annotate({ description: 'Schema ID for the request schema.' }),
      ),
      parameterName: Schema.optionalKey(Schema.String.annotate({ description: 'parameter name.' })),
    }).annotate({ description: 'The schema for the request.' }),
  ),
  response: Schema.optionalKey(
    Schema.Struct({
      $ref: Schema.optionalKey(
        Schema.String.annotate({ description: 'Schema ID for the response schema.' }),
      ),
    }).annotate({ description: 'The schema for the response.' }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'OAuth 2.0 scopes applicable to this method.',
    }),
  ),
  supportsMediaDownload: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this method supports media downloads.' }),
  ),
  supportsMediaUpload: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this method supports media uploads.' }),
  ),
  supportsSubscription: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this method supports subscriptions.' }),
  ),
  useMediaDownloadService: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that downloads from this method should use the download service URL (i.e. "/download"). Only applies if the method supports media download.',
    }),
  ),
})

export type RestMethod = Schema.Schema.Type<typeof RestMethodSchema>

type RestResourceType = {
  methods?: { [key: string]: Schema.Schema.Type<typeof RestMethodSchema> }
  resources?: { [key: string]: RestResourceType }
}

export const RestResourceSchema: Schema.Codec<RestResourceType, unknown> = Schema.Struct({
  methods: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      RestMethodSchema.annotate({ description: 'Description for any methods on this resource.' }),
    ).annotate({ description: 'Methods on this resource.' }),
  ),
  resources: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.suspend(() => RestResourceSchema).annotate({
        description: 'Description for any sub-resources on this resource.',
      }),
    ).annotate({ description: 'Sub-resources on this resource.' }),
  ),
})

export type RestResource = Schema.Schema.Type<typeof RestResourceSchema>

export const RestDescriptionSchema = Schema.Struct({
  auth: Schema.optionalKey(
    Schema.Struct({
      oauth2: Schema.optionalKey(
        Schema.Struct({
          scopes: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Struct({
                description: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Description of scope.' }),
                ),
              }).annotate({ description: 'The scope value.' }),
            ).annotate({ description: 'Available OAuth 2.0 scopes.' }),
          ),
        }).annotate({ description: 'OAuth 2.0 authentication information.' }),
      ),
    }).annotate({ description: 'Authentication information.' }),
  ),
  basePath: Schema.optionalKey(
    Schema.String.annotate({ description: '[DEPRECATED] The base path for REST requests.' }),
  ),
  baseUrl: Schema.optionalKey(
    Schema.String.annotate({ description: '[DEPRECATED] The base URL for REST requests.' }),
  ),
  batchPath: Schema.optionalKey(
    Schema.String.annotate({ description: 'The path for REST batch requests.' }),
  ),
  canonicalName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates how the API name should be capitalized and split into various parts. Useful for generating pretty class names.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of this API.' }),
  ),
  discoveryVersion: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('v1'))).annotate({
    description: 'Indicate the version of the Discovery API used to generate this doc.',
  }),
  documentationLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'A link to human readable documentation for the API.' }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ETag for this response.', readOnly: true }),
  ),
  exponentialBackoffDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable exponential backoff for suitable methods in the generated clients.',
    }),
  ),
  features: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of supported features for this API.',
    }),
  ),
  icons: Schema.optionalKey(
    Schema.Struct({
      x16: Schema.optionalKey(
        Schema.String.annotate({ description: 'The URL of the 16x16 icon.' }),
      ),
      x32: Schema.optionalKey(
        Schema.String.annotate({ description: 'The URL of the 32x32 icon.' }),
      ),
    }).annotate({ description: 'Links to 16x16 and 32x32 icons representing the API.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of this API.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('discovery#restDescription')),
  ).annotate({ description: 'The kind for this response.' }),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Labels for the status of this API, such as labs or deprecated.',
    }),
  ),
  methods: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      RestMethodSchema.annotate({ description: 'An individual method description.' }),
    ).annotate({ description: 'API-level methods for this API.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of this API.' })),
  ownerDomain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The domain of the owner of this API. Together with the ownerName and a packagePath values, this can be used to generate a library for this API which would have a unique fully qualified name.',
    }),
  ),
  ownerName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the owner of this API. See ownerDomain.' }),
  ),
  packagePath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The package of the owner of this API. See ownerDomain.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      JsonSchemaSchema.annotate({ description: 'Description of a single parameter.' }),
    ).annotate({ description: 'Common parameters that apply across all apis.' }),
  ),
  protocol: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('rest'))).annotate({
    description: 'The protocol described by this document.',
  }),
  resources: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      RestResourceSchema.annotate({
        description:
          'An individual resource description. Contains methods and sub-resources related to this resource.',
      }),
    ).annotate({ description: 'The resources in this API.' }),
  ),
  revision: Schema.optionalKey(Schema.String.annotate({ description: 'The version of this API.' })),
  rootUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The root URL under which all API services live.' }),
  ),
  schemas: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      JsonSchemaSchema.annotate({ description: 'An individual schema description.' }),
    ).annotate({ description: 'The schemas for this API.' }),
  ),
  servicePath: Schema.optionalKey(
    Schema.String.annotate({ description: 'The base path for all REST requests.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of this API.' })),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'The version of this API.' })),
  version_module: Schema.optionalKey(Schema.Boolean),
})

export type RestDescription = Schema.Schema.Type<typeof RestDescriptionSchema>

export const AltParamsSchema = Schema.Literal('json')
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UserIpParamsSchema = Schema.String

export const getApisHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      preferred: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DirectoryListSchema),
})

export const getApisApiVersionRestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ api: Schema.String, version: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RestDescriptionSchema),
})
