import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const DirectoryListSchema = v.pipe(
  v.object({
    discoveryVersion: v.pipe(
      v.optional(v.string(), 'v1'),
      v.description('Indicate the version of the Discovery API used to generate this doc.'),
    ),
    items: v.optional(
      v.pipe(
        v.array(
          v.object({
            description: v.optional(
              v.pipe(v.string(), v.description('The description of this API.')),
            ),
            discoveryLink: v.optional(
              v.pipe(v.string(), v.description('A link to the discovery document.')),
            ),
            discoveryRestUrl: v.optional(
              v.pipe(v.string(), v.description('The URL for the discovery REST document.')),
            ),
            documentationLink: v.optional(
              v.pipe(
                v.string(),
                v.description('A link to human readable documentation for the API.'),
              ),
            ),
            icons: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    x16: v.pipe(v.string(), v.description('The URL of the 16x16 icon.')),
                    x32: v.pipe(v.string(), v.description('The URL of the 32x32 icon.')),
                  }),
                ),
                v.description('Links to 16x16 and 32x32 icons representing the API.'),
              ),
            ),
            id: v.optional(v.pipe(v.string(), v.description('The id of this API.'))),
            kind: v.pipe(
              v.optional(v.string(), 'discovery#directoryItem'),
              v.description('The kind for this response.'),
            ),
            labels: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description('Labels for the status of this API, such as labs or deprecated.'),
              ),
            ),
            name: v.optional(v.pipe(v.string(), v.description('The name of the API.'))),
            preferred: v.optional(
              v.pipe(
                v.boolean(),
                v.description('True if this version is the preferred version to use.'),
              ),
            ),
            title: v.optional(v.pipe(v.string(), v.description('The title of this API.'))),
            version: v.optional(v.pipe(v.string(), v.description('The version of the API.'))),
          }),
        ),
        v.description('The individual directory entries. One entry per api/version pair.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'discovery#directoryList'),
      v.description('The kind for this response.'),
    ),
  }),
  v.metadata({ ref: 'DirectoryList' }),
)

export type DirectoryList = v.InferOutput<typeof DirectoryListSchema>

type JsonSchemaType = {
  $ref?: string | undefined
  additionalProperties?: JsonSchemaType | undefined
  annotations?: { required?: string[] | undefined } | undefined
  description?: string | undefined
  enum?: string[] | undefined
  enumDescriptions?: string[] | undefined
  format?: string | undefined
  id?: string | undefined
  items?: JsonSchemaType | undefined
  location?: string | undefined
  maximum?: string | undefined
  minimum?: string | undefined
  pattern?: string | undefined
  properties?: { [key: string]: JsonSchemaType } | undefined
  readOnly?: boolean | undefined
  repeated?: boolean | undefined
  required?: boolean | undefined
  type?: string | undefined
  variant?:
    | {
        discriminant?: string | undefined
        map?: { $ref?: string | undefined; type_value?: string | undefined }[] | undefined
      }
    | undefined
}

export const JsonSchemaSchema: v.GenericSchema<JsonSchemaType> = v.pipe(
  v.partial(
    v.object({
      $ref: v.pipe(
        v.string(),
        v.description(
          'A reference to another schema. The value of this property is the "id" of another schema.',
        ),
      ),
      additionalProperties: v.pipe(
        v.lazy(() => JsonSchemaSchema),
        v.description(
          'If this is a schema for an object, this property is the schema for any additional properties with dynamic keys on this object.',
        ),
      ),
      annotations: v.pipe(
        v.partial(
          v.object({
            required: v.pipe(
              v.array(v.string()),
              v.description('A list of methods for which this property is required on requests.'),
            ),
          }),
        ),
        v.description('Additional information about this property.'),
      ),
      description: v.pipe(v.string(), v.description('A description of this object.')),
      enum: v.pipe(
        v.array(v.string()),
        v.description('Values this parameter may take (if it is an enum).'),
      ),
      enumDescriptions: v.pipe(
        v.array(v.string()),
        v.description(
          'The descriptions for the enums. Each position maps to the corresponding value in the "enum" array.',
        ),
      ),
      format: v.pipe(
        v.string(),
        v.description(
          'An additional regular expression or key that helps constrain the value. For more details see: http://tools.ietf.org/html/draft-zyp-json-schema-03#section-5.23',
        ),
      ),
      id: v.pipe(v.string(), v.description('Unique identifier for this schema.')),
      items: v.pipe(
        v.lazy(() => JsonSchemaSchema),
        v.description(
          'If this is a schema for an array, this property is the schema for each element in the array.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description('Whether this parameter goes in the query or the path for REST requests.'),
      ),
      maximum: v.pipe(v.string(), v.description('The maximum value of this parameter.')),
      minimum: v.pipe(v.string(), v.description('The minimum value of this parameter.')),
      pattern: v.pipe(
        v.string(),
        v.description(
          'The regular expression this parameter must conform to. Uses Java 6 regex format: http://docs.oracle.com/javase/6/docs/api/java/util/regex/Pattern.html',
        ),
      ),
      properties: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.lazy(() => JsonSchemaSchema),
            v.description(
              'A single property of this object. The value is itself a JSON Schema object describing this property.',
            ),
          ),
        ),
        v.description(
          'If this is a schema for an object, list the schema for each property of this object.',
        ),
      ),
      readOnly: v.pipe(
        v.boolean(),
        v.description(
          'The value is read-only, generated by the service. The value cannot be modified by the client. If the value is included in a POST, PUT, or PATCH request, it is ignored by the service.',
        ),
      ),
      repeated: v.pipe(
        v.boolean(),
        v.description('Whether this parameter may appear multiple times.'),
      ),
      required: v.pipe(v.boolean(), v.description('Whether the parameter is required.')),
      type: v.pipe(
        v.string(),
        v.description(
          'The value type for this schema. A list of values can be found here: http://tools.ietf.org/html/draft-zyp-json-schema-03#section-5.1',
        ),
      ),
      variant: v.pipe(
        v.partial(
          v.object({
            discriminant: v.pipe(
              v.string(),
              v.description('The name of the type discriminant property.'),
            ),
            map: v.pipe(
              v.array(v.partial(v.object({ $ref: v.string(), type_value: v.string() }))),
              v.description('The map of discriminant value to schema to use for parsing..'),
            ),
          }),
        ),
        v.description(
          'In a variant data type, the value of one property is used to determine how to interpret the entire entity. Its value must exist in a map of descriminant values to schema names.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'JsonSchema' }),
)

export type JsonSchema = v.InferOutput<typeof JsonSchemaSchema>

export const RestMethodSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Description of this method.')),
      etagRequired: v.pipe(
        v.boolean(),
        v.description(
          'Whether this method requires an ETag to be specified. The ETag is sent as an HTTP If-Match or If-None-Match header.',
        ),
      ),
      flatPath: v.pipe(
        v.string(),
        v.description(
          'The URI path of this REST method in (RFC 6570) format without level 2 features ({+var}). Supplementary to the path property.',
        ),
      ),
      httpMethod: v.pipe(v.string(), v.description('HTTP method used by this method.')),
      id: v.pipe(
        v.string(),
        v.description(
          'A unique ID for this method. This property can be used to match methods between different versions of Discovery.',
        ),
      ),
      mediaUpload: v.pipe(
        v.partial(
          v.object({
            accept: v.pipe(
              v.array(v.string()),
              v.description('MIME Media Ranges for acceptable media uploads to this method.'),
            ),
            maxSize: v.pipe(
              v.string(),
              v.description('Maximum size of a media upload, such as "1MB", "2GB" or "3TB".'),
            ),
            protocols: v.pipe(
              v.partial(
                v.object({
                  resumable: v.pipe(
                    v.object({
                      multipart: v.pipe(
                        v.optional(v.boolean(), true),
                        v.description('True if this endpoint supports uploading multipart media.'),
                      ),
                      path: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'The URI path to be used for upload. Should be used in conjunction with the basePath property at the api-level.',
                          ),
                        ),
                      ),
                    }),
                    v.description('Supports the Resumable Media Upload protocol.'),
                  ),
                  simple: v.pipe(
                    v.object({
                      multipart: v.pipe(
                        v.optional(v.boolean(), true),
                        v.description('True if this endpoint supports upload multipart media.'),
                      ),
                      path: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'The URI path to be used for upload. Should be used in conjunction with the basePath property at the api-level.',
                          ),
                        ),
                      ),
                    }),
                    v.description('Supports uploading as a single HTTP request.'),
                  ),
                }),
              ),
              v.description('Supported upload protocols.'),
            ),
          }),
        ),
        v.description('Media upload parameters.'),
      ),
      parameterOrder: v.pipe(
        v.array(v.string()),
        v.description(
          'Ordered list of required parameters, serves as a hint to clients on how to structure their method signatures. The array is ordered such that the "most-significant" parameter appears first.',
        ),
      ),
      parameters: v.pipe(
        v.record(
          v.string(),
          v.pipe(JsonSchemaSchema, v.description('Details for a single parameter in this method.')),
        ),
        v.description('Details for all parameters in this method.'),
      ),
      path: v.pipe(
        v.string(),
        v.description(
          'The URI path of this REST method. Should be used in conjunction with the basePath property at the api-level.',
        ),
      ),
      request: v.pipe(
        v.partial(
          v.object({
            $ref: v.pipe(v.string(), v.description('Schema ID for the request schema.')),
            parameterName: v.pipe(v.string(), v.description('parameter name.')),
          }),
        ),
        v.description('The schema for the request.'),
      ),
      response: v.pipe(
        v.partial(
          v.object({
            $ref: v.pipe(v.string(), v.description('Schema ID for the response schema.')),
          }),
        ),
        v.description('The schema for the response.'),
      ),
      scopes: v.pipe(
        v.array(v.string()),
        v.description('OAuth 2.0 scopes applicable to this method.'),
      ),
      supportsMediaDownload: v.pipe(
        v.boolean(),
        v.description('Whether this method supports media downloads.'),
      ),
      supportsMediaUpload: v.pipe(
        v.boolean(),
        v.description('Whether this method supports media uploads.'),
      ),
      supportsSubscription: v.pipe(
        v.boolean(),
        v.description('Whether this method supports subscriptions.'),
      ),
      useMediaDownloadService: v.pipe(
        v.boolean(),
        v.description(
          'Indicates that downloads from this method should use the download service URL (i.e. "/download"). Only applies if the method supports media download.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'RestMethod' }),
)

export type RestMethod = v.InferOutput<typeof RestMethodSchema>

type RestResourceType = {
  methods?: { [key: string]: v.InferOutput<typeof RestMethodSchema> } | undefined
  resources?: { [key: string]: RestResourceType } | undefined
}

export const RestResourceSchema: v.GenericSchema<RestResourceType> = v.pipe(
  v.partial(
    v.object({
      methods: v.pipe(
        v.record(
          v.string(),
          v.pipe(RestMethodSchema, v.description('Description for any methods on this resource.')),
        ),
        v.description('Methods on this resource.'),
      ),
      resources: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.lazy(() => RestResourceSchema),
            v.description('Description for any sub-resources on this resource.'),
          ),
        ),
        v.description('Sub-resources on this resource.'),
      ),
    }),
  ),
  v.metadata({ ref: 'RestResource' }),
)

export type RestResource = v.InferOutput<typeof RestResourceSchema>

export const RestDescriptionSchema = v.pipe(
  v.object({
    auth: v.optional(
      v.pipe(
        v.partial(
          v.object({
            oauth2: v.pipe(
              v.partial(
                v.object({
                  scopes: v.pipe(
                    v.record(
                      v.string(),
                      v.pipe(
                        v.partial(
                          v.object({
                            description: v.pipe(v.string(), v.description('Description of scope.')),
                          }),
                        ),
                        v.description('The scope value.'),
                      ),
                    ),
                    v.description('Available OAuth 2.0 scopes.'),
                  ),
                }),
              ),
              v.description('OAuth 2.0 authentication information.'),
            ),
          }),
        ),
        v.description('Authentication information.'),
      ),
    ),
    basePath: v.optional(
      v.pipe(v.string(), v.description('[DEPRECATED] The base path for REST requests.')),
    ),
    baseUrl: v.optional(
      v.pipe(v.string(), v.description('[DEPRECATED] The base URL for REST requests.')),
    ),
    batchPath: v.optional(v.pipe(v.string(), v.description('The path for REST batch requests.'))),
    canonicalName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Indicates how the API name should be capitalized and split into various parts. Useful for generating pretty class names.',
        ),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description('The description of this API.'))),
    discoveryVersion: v.pipe(
      v.optional(v.string(), 'v1'),
      v.description('Indicate the version of the Discovery API used to generate this doc.'),
    ),
    documentationLink: v.optional(
      v.pipe(v.string(), v.description('A link to human readable documentation for the API.')),
    ),
    etag: v.optional(
      v.pipe(
        v.string(),
        v.description('The ETag for this response.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    exponentialBackoffDefault: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Enable exponential backoff for suitable methods in the generated clients.'),
      ),
    ),
    features: v.optional(
      v.pipe(v.array(v.string()), v.description('A list of supported features for this API.')),
    ),
    icons: v.optional(
      v.pipe(
        v.partial(
          v.object({
            x16: v.pipe(v.string(), v.description('The URL of the 16x16 icon.')),
            x32: v.pipe(v.string(), v.description('The URL of the 32x32 icon.')),
          }),
        ),
        v.description('Links to 16x16 and 32x32 icons representing the API.'),
      ),
    ),
    id: v.optional(v.pipe(v.string(), v.description('The ID of this API.'))),
    kind: v.pipe(
      v.optional(v.string(), 'discovery#restDescription'),
      v.description('The kind for this response.'),
    ),
    labels: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Labels for the status of this API, such as labs or deprecated.'),
      ),
    ),
    methods: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(RestMethodSchema, v.description('An individual method description.')),
        ),
        v.description('API-level methods for this API.'),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('The name of this API.'))),
    ownerDomain: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The domain of the owner of this API. Together with the ownerName and a packagePath values, this can be used to generate a library for this API which would have a unique fully qualified name.',
        ),
      ),
    ),
    ownerName: v.optional(
      v.pipe(v.string(), v.description('The name of the owner of this API. See ownerDomain.')),
    ),
    packagePath: v.optional(
      v.pipe(v.string(), v.description('The package of the owner of this API. See ownerDomain.')),
    ),
    parameters: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(JsonSchemaSchema, v.description('Description of a single parameter.')),
        ),
        v.description('Common parameters that apply across all apis.'),
      ),
    ),
    protocol: v.pipe(
      v.optional(v.string(), 'rest'),
      v.description('The protocol described by this document.'),
    ),
    resources: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            RestResourceSchema,
            v.description(
              'An individual resource description. Contains methods and sub-resources related to this resource.',
            ),
          ),
        ),
        v.description('The resources in this API.'),
      ),
    ),
    revision: v.optional(v.pipe(v.string(), v.description('The version of this API.'))),
    rootUrl: v.optional(
      v.pipe(v.string(), v.description('The root URL under which all API services live.')),
    ),
    schemas: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(JsonSchemaSchema, v.description('An individual schema description.')),
        ),
        v.description('The schemas for this API.'),
      ),
    ),
    servicePath: v.optional(
      v.pipe(v.string(), v.description('The base path for all REST requests.')),
    ),
    title: v.optional(v.pipe(v.string(), v.description('The title of this API.'))),
    version: v.optional(v.pipe(v.string(), v.description('The version of this API.'))),
    version_module: v.optional(v.boolean()),
  }),
  v.metadata({ ref: 'RestDescription' }),
)

export type RestDescription = v.InferOutput<typeof RestDescriptionSchema>

export const AltParamsSchema = resolver(v.literal('json'))
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UserIpParamsSchema = resolver(v.string())
