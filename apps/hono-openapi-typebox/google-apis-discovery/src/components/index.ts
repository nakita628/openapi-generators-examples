import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const DirectoryListSchema = Type.Object(
  {
    discoveryVersion: Type.Optional(
      Type.String({
        description: 'Indicate the version of the Discovery API used to generate this doc.',
        default: 'v1',
      }),
    ),
    items: Type.Optional(
      Type.Array(
        Type.Object({
          description: Type.Optional(Type.String({ description: 'The description of this API.' })),
          discoveryLink: Type.Optional(
            Type.String({ description: 'A link to the discovery document.' }),
          ),
          discoveryRestUrl: Type.Optional(
            Type.String({ description: 'The URL for the discovery REST document.' }),
          ),
          documentationLink: Type.Optional(
            Type.String({ description: 'A link to human readable documentation for the API.' }),
          ),
          icons: Type.Optional(
            Type.Object(
              {
                x16: Type.Optional(Type.String({ description: 'The URL of the 16x16 icon.' })),
                x32: Type.Optional(Type.String({ description: 'The URL of the 32x32 icon.' })),
              },
              { description: 'Links to 16x16 and 32x32 icons representing the API.' },
            ),
          ),
          id: Type.Optional(Type.String({ description: 'The id of this API.' })),
          kind: Type.Optional(
            Type.String({
              description: 'The kind for this response.',
              default: 'discovery#directoryItem',
            }),
          ),
          labels: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Labels for the status of this API, such as labs or deprecated.',
            }),
          ),
          name: Type.Optional(Type.String({ description: 'The name of the API.' })),
          preferred: Type.Optional(
            Type.Boolean({ description: 'True if this version is the preferred version to use.' }),
          ),
          title: Type.Optional(Type.String({ description: 'The title of this API.' })),
          version: Type.Optional(Type.String({ description: 'The version of the API.' })),
        }),
        { description: 'The individual directory entries. One entry per api/version pair.' },
      ),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'The kind for this response.',
        default: 'discovery#directoryList',
      }),
    ),
  },
  { ref: 'DirectoryList' },
)

export type DirectoryList = Static<typeof DirectoryListSchema>

export const JsonSchemaSchema = Type.Cyclic(
  {
    JsonSchemaSchema: Type.Object({
      $ref: Type.Optional(
        Type.String({
          description:
            'A reference to another schema. The value of this property is the "id" of another schema.',
        }),
      ),
      additionalProperties: Type.Optional(
        Type.Ref('JsonSchemaSchema', {
          description:
            'If this is a schema for an object, this property is the schema for any additional properties with dynamic keys on this object.',
        }),
      ),
      annotations: Type.Optional(
        Type.Object(
          {
            required: Type.Optional(
              Type.Array(Type.String(), {
                description: 'A list of methods for which this property is required on requests.',
              }),
            ),
          },
          { description: 'Additional information about this property.' },
        ),
      ),
      description: Type.Optional(Type.String({ description: 'A description of this object.' })),
      enum: Type.Optional(
        Type.Array(Type.String(), {
          description: 'Values this parameter may take (if it is an enum).',
        }),
      ),
      enumDescriptions: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'The descriptions for the enums. Each position maps to the corresponding value in the "enum" array.',
        }),
      ),
      format: Type.Optional(
        Type.String({
          description:
            'An additional regular expression or key that helps constrain the value. For more details see: http://tools.ietf.org/html/draft-zyp-json-schema-03#section-5.23',
        }),
      ),
      id: Type.Optional(Type.String({ description: 'Unique identifier for this schema.' })),
      items: Type.Optional(
        Type.Ref('JsonSchemaSchema', {
          description:
            'If this is a schema for an array, this property is the schema for each element in the array.',
        }),
      ),
      location: Type.Optional(
        Type.String({
          description: 'Whether this parameter goes in the query or the path for REST requests.',
        }),
      ),
      maximum: Type.Optional(Type.String({ description: 'The maximum value of this parameter.' })),
      minimum: Type.Optional(Type.String({ description: 'The minimum value of this parameter.' })),
      pattern: Type.Optional(
        Type.String({
          description:
            'The regular expression this parameter must conform to. Uses Java 6 regex format: http://docs.oracle.com/javase/6/docs/api/java/util/regex/Pattern.html',
        }),
      ),
      properties: Type.Optional(
        Type.Record(
          Type.String(),
          Type.Ref('JsonSchemaSchema', {
            description:
              'A single property of this object. The value is itself a JSON Schema object describing this property.',
          }),
          {
            description:
              'If this is a schema for an object, list the schema for each property of this object.',
          },
        ),
      ),
      readOnly: Type.Optional(
        Type.Boolean({
          description:
            'The value is read-only, generated by the service. The value cannot be modified by the client. If the value is included in a POST, PUT, or PATCH request, it is ignored by the service.',
        }),
      ),
      repeated: Type.Optional(
        Type.Boolean({ description: 'Whether this parameter may appear multiple times.' }),
      ),
      required: Type.Optional(Type.Boolean({ description: 'Whether the parameter is required.' })),
      type: Type.Optional(
        Type.String({
          description:
            'The value type for this schema. A list of values can be found here: http://tools.ietf.org/html/draft-zyp-json-schema-03#section-5.1',
        }),
      ),
      variant: Type.Optional(
        Type.Object(
          {
            discriminant: Type.Optional(
              Type.String({ description: 'The name of the type discriminant property.' }),
            ),
            map: Type.Optional(
              Type.Array(
                Type.Object({
                  $ref: Type.Optional(Type.String()),
                  type_value: Type.Optional(Type.String()),
                }),
                { description: 'The map of discriminant value to schema to use for parsing..' },
              ),
            ),
          },
          {
            description:
              'In a variant data type, the value of one property is used to determine how to interpret the entire entity. Its value must exist in a map of descriminant values to schema names.',
          },
        ),
      ),
    }),
  },
  'JsonSchemaSchema',
  { ref: 'JsonSchema' },
)

export type JsonSchema = Static<typeof JsonSchemaSchema>

export const RestMethodSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Description of this method.' })),
    etagRequired: Type.Optional(
      Type.Boolean({
        description:
          'Whether this method requires an ETag to be specified. The ETag is sent as an HTTP If-Match or If-None-Match header.',
      }),
    ),
    flatPath: Type.Optional(
      Type.String({
        description:
          'The URI path of this REST method in (RFC 6570) format without level 2 features ({+var}). Supplementary to the path property.',
      }),
    ),
    httpMethod: Type.Optional(Type.String({ description: 'HTTP method used by this method.' })),
    id: Type.Optional(
      Type.String({
        description:
          'A unique ID for this method. This property can be used to match methods between different versions of Discovery.',
      }),
    ),
    mediaUpload: Type.Optional(
      Type.Object(
        {
          accept: Type.Optional(
            Type.Array(Type.String(), {
              description: 'MIME Media Ranges for acceptable media uploads to this method.',
            }),
          ),
          maxSize: Type.Optional(
            Type.String({
              description: 'Maximum size of a media upload, such as "1MB", "2GB" or "3TB".',
            }),
          ),
          protocols: Type.Optional(
            Type.Object(
              {
                resumable: Type.Optional(
                  Type.Object(
                    {
                      multipart: Type.Optional(
                        Type.Boolean({
                          description: 'True if this endpoint supports uploading multipart media.',
                          default: true,
                        }),
                      ),
                      path: Type.Optional(
                        Type.String({
                          description:
                            'The URI path to be used for upload. Should be used in conjunction with the basePath property at the api-level.',
                        }),
                      ),
                    },
                    { description: 'Supports the Resumable Media Upload protocol.' },
                  ),
                ),
                simple: Type.Optional(
                  Type.Object(
                    {
                      multipart: Type.Optional(
                        Type.Boolean({
                          description: 'True if this endpoint supports upload multipart media.',
                          default: true,
                        }),
                      ),
                      path: Type.Optional(
                        Type.String({
                          description:
                            'The URI path to be used for upload. Should be used in conjunction with the basePath property at the api-level.',
                        }),
                      ),
                    },
                    { description: 'Supports uploading as a single HTTP request.' },
                  ),
                ),
              },
              { description: 'Supported upload protocols.' },
            ),
          ),
        },
        { description: 'Media upload parameters.' },
      ),
    ),
    parameterOrder: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Ordered list of required parameters, serves as a hint to clients on how to structure their method signatures. The array is ordered such that the "most-significant" parameter appears first.',
      }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), JsonSchemaSchema, {
        description: 'Details for all parameters in this method.',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          'The URI path of this REST method. Should be used in conjunction with the basePath property at the api-level.',
      }),
    ),
    request: Type.Optional(
      Type.Object(
        {
          $ref: Type.Optional(Type.String({ description: 'Schema ID for the request schema.' })),
          parameterName: Type.Optional(Type.String({ description: 'parameter name.' })),
        },
        { description: 'The schema for the request.' },
      ),
    ),
    response: Type.Optional(
      Type.Object(
        { $ref: Type.Optional(Type.String({ description: 'Schema ID for the response schema.' })) },
        { description: 'The schema for the response.' },
      ),
    ),
    scopes: Type.Optional(
      Type.Array(Type.String(), { description: 'OAuth 2.0 scopes applicable to this method.' }),
    ),
    supportsMediaDownload: Type.Optional(
      Type.Boolean({ description: 'Whether this method supports media downloads.' }),
    ),
    supportsMediaUpload: Type.Optional(
      Type.Boolean({ description: 'Whether this method supports media uploads.' }),
    ),
    supportsSubscription: Type.Optional(
      Type.Boolean({ description: 'Whether this method supports subscriptions.' }),
    ),
    useMediaDownloadService: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that downloads from this method should use the download service URL (i.e. "/download"). Only applies if the method supports media download.',
      }),
    ),
  },
  { ref: 'RestMethod' },
)

export type RestMethod = Static<typeof RestMethodSchema>

export const RestResourceSchema = Type.Cyclic(
  {
    RestResourceSchema: Type.Object({
      methods: Type.Optional(
        Type.Record(Type.String(), RestMethodSchema, { description: 'Methods on this resource.' }),
      ),
      resources: Type.Optional(
        Type.Record(
          Type.String(),
          Type.Ref('RestResourceSchema', {
            description: 'Description for any sub-resources on this resource.',
          }),
          { description: 'Sub-resources on this resource.' },
        ),
      ),
    }),
  },
  'RestResourceSchema',
  { ref: 'RestResource' },
)

export type RestResource = Static<typeof RestResourceSchema>

export const RestDescriptionSchema = Type.Object(
  {
    auth: Type.Optional(
      Type.Object(
        {
          oauth2: Type.Optional(
            Type.Object(
              {
                scopes: Type.Optional(
                  Type.Record(
                    Type.String(),
                    Type.Object(
                      {
                        description: Type.Optional(
                          Type.String({ description: 'Description of scope.' }),
                        ),
                      },
                      { description: 'The scope value.' },
                    ),
                    { description: 'Available OAuth 2.0 scopes.' },
                  ),
                ),
              },
              { description: 'OAuth 2.0 authentication information.' },
            ),
          ),
        },
        { description: 'Authentication information.' },
      ),
    ),
    basePath: Type.Optional(
      Type.String({ description: '[DEPRECATED] The base path for REST requests.' }),
    ),
    baseUrl: Type.Optional(
      Type.String({ description: '[DEPRECATED] The base URL for REST requests.' }),
    ),
    batchPath: Type.Optional(Type.String({ description: 'The path for REST batch requests.' })),
    canonicalName: Type.Optional(
      Type.String({
        description:
          'Indicates how the API name should be capitalized and split into various parts. Useful for generating pretty class names.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of this API.' })),
    discoveryVersion: Type.Optional(
      Type.String({
        description: 'Indicate the version of the Discovery API used to generate this doc.',
        default: 'v1',
      }),
    ),
    documentationLink: Type.Optional(
      Type.String({ description: 'A link to human readable documentation for the API.' }),
    ),
    etag: Type.Optional(
      Type.String({ description: 'The ETag for this response.', readOnly: true }),
    ),
    exponentialBackoffDefault: Type.Optional(
      Type.Boolean({
        description: 'Enable exponential backoff for suitable methods in the generated clients.',
      }),
    ),
    features: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of supported features for this API.' }),
    ),
    icons: Type.Optional(
      Type.Object(
        {
          x16: Type.Optional(Type.String({ description: 'The URL of the 16x16 icon.' })),
          x32: Type.Optional(Type.String({ description: 'The URL of the 32x32 icon.' })),
        },
        { description: 'Links to 16x16 and 32x32 icons representing the API.' },
      ),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of this API.' })),
    kind: Type.Optional(
      Type.String({
        description: 'The kind for this response.',
        default: 'discovery#restDescription',
      }),
    ),
    labels: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Labels for the status of this API, such as labs or deprecated.',
      }),
    ),
    methods: Type.Optional(
      Type.Record(Type.String(), RestMethodSchema, {
        description: 'API-level methods for this API.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of this API.' })),
    ownerDomain: Type.Optional(
      Type.String({
        description:
          'The domain of the owner of this API. Together with the ownerName and a packagePath values, this can be used to generate a library for this API which would have a unique fully qualified name.',
      }),
    ),
    ownerName: Type.Optional(
      Type.String({ description: 'The name of the owner of this API. See ownerDomain.' }),
    ),
    packagePath: Type.Optional(
      Type.String({ description: 'The package of the owner of this API. See ownerDomain.' }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), JsonSchemaSchema, {
        description: 'Common parameters that apply across all apis.',
      }),
    ),
    protocol: Type.Optional(
      Type.String({ description: 'The protocol described by this document.', default: 'rest' }),
    ),
    resources: Type.Optional(
      Type.Record(Type.String(), RestResourceSchema, { description: 'The resources in this API.' }),
    ),
    revision: Type.Optional(Type.String({ description: 'The version of this API.' })),
    rootUrl: Type.Optional(
      Type.String({ description: 'The root URL under which all API services live.' }),
    ),
    schemas: Type.Optional(
      Type.Record(Type.String(), JsonSchemaSchema, { description: 'The schemas for this API.' }),
    ),
    servicePath: Type.Optional(
      Type.String({ description: 'The base path for all REST requests.' }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of this API.' })),
    version: Type.Optional(Type.String({ description: 'The version of this API.' })),
    version_module: Type.Optional(Type.Boolean()),
  },
  { ref: 'RestDescription' },
)

export type RestDescription = Static<typeof RestDescriptionSchema>

export const AltParamsSchema = resolver(toStandardSchemaV1(Type.Literal('json')))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserIpParamsSchema = resolver(toStandardSchemaV1(Type.String()))
