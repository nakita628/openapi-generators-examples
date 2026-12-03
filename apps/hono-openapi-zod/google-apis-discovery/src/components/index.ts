import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const DirectoryListSchema = z
  .object({
    discoveryVersion: z
      .string()
      .default('v1')
      .meta({ description: 'Indicate the version of the Discovery API used to generate this doc.' })
      .exactOptional(),
    items: z
      .array(
        z.object({
          description: z
            .string()
            .meta({ description: 'The description of this API.' })
            .exactOptional(),
          discoveryLink: z
            .string()
            .meta({ description: 'A link to the discovery document.' })
            .exactOptional(),
          discoveryRestUrl: z
            .string()
            .meta({ description: 'The URL for the discovery REST document.' })
            .exactOptional(),
          documentationLink: z
            .string()
            .meta({ description: 'A link to human readable documentation for the API.' })
            .exactOptional(),
          icons: z
            .object({
              x16: z.string().meta({ description: 'The URL of the 16x16 icon.' }).exactOptional(),
              x32: z.string().meta({ description: 'The URL of the 32x32 icon.' }).exactOptional(),
            })
            .meta({ description: 'Links to 16x16 and 32x32 icons representing the API.' })
            .exactOptional(),
          id: z.string().meta({ description: 'The id of this API.' }).exactOptional(),
          kind: z
            .string()
            .default('discovery#directoryItem')
            .meta({ description: 'The kind for this response.' })
            .exactOptional(),
          labels: z
            .array(z.string())
            .meta({ description: 'Labels for the status of this API, such as labs or deprecated.' })
            .exactOptional(),
          name: z.string().meta({ description: 'The name of the API.' }).exactOptional(),
          preferred: z
            .boolean()
            .meta({ description: 'True if this version is the preferred version to use.' })
            .exactOptional(),
          title: z.string().meta({ description: 'The title of this API.' }).exactOptional(),
          version: z.string().meta({ description: 'The version of the API.' }).exactOptional(),
        }),
      )
      .meta({ description: 'The individual directory entries. One entry per api/version pair.' })
      .exactOptional(),
    kind: z
      .string()
      .default('discovery#directoryList')
      .meta({ description: 'The kind for this response.' })
      .exactOptional(),
  })
  .meta({ ref: 'DirectoryList' })

export type DirectoryList = z.infer<typeof DirectoryListSchema>

type JsonSchemaType = {
  $ref?: string
  additionalProperties?: JsonSchemaType
  annotations?: { required?: string[] }
  description?: string
  enum?: string[]
  enumDescriptions?: string[]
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
  variant?: { discriminant?: string; map?: { $ref?: string; type_value?: string }[] }
}

export const JsonSchemaSchema: z.ZodType<JsonSchemaType> = z
  .object({
    $ref: z
      .string()
      .meta({
        description:
          'A reference to another schema. The value of this property is the "id" of another schema.',
      })
      .exactOptional(),
    additionalProperties: z
      .lazy(() => JsonSchemaSchema)
      .meta({
        description:
          'If this is a schema for an object, this property is the schema for any additional properties with dynamic keys on this object.',
      })
      .exactOptional(),
    annotations: z
      .object({
        required: z
          .array(z.string())
          .meta({
            description: 'A list of methods for which this property is required on requests.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Additional information about this property.' })
      .exactOptional(),
    description: z.string().meta({ description: 'A description of this object.' }).exactOptional(),
    enum: z
      .array(z.string())
      .meta({ description: 'Values this parameter may take (if it is an enum).' })
      .exactOptional(),
    enumDescriptions: z
      .array(z.string())
      .meta({
        description:
          'The descriptions for the enums. Each position maps to the corresponding value in the "enum" array.',
      })
      .exactOptional(),
    format: z
      .string()
      .meta({
        description:
          'An additional regular expression or key that helps constrain the value. For more details see: http://tools.ietf.org/html/draft-zyp-json-schema-03#section-5.23',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique identifier for this schema.' }).exactOptional(),
    items: z
      .lazy(() => JsonSchemaSchema)
      .meta({
        description:
          'If this is a schema for an array, this property is the schema for each element in the array.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description: 'Whether this parameter goes in the query or the path for REST requests.',
      })
      .exactOptional(),
    maximum: z
      .string()
      .meta({ description: 'The maximum value of this parameter.' })
      .exactOptional(),
    minimum: z
      .string()
      .meta({ description: 'The minimum value of this parameter.' })
      .exactOptional(),
    pattern: z
      .string()
      .meta({
        description:
          'The regular expression this parameter must conform to. Uses Java 6 regex format: http://docs.oracle.com/javase/6/docs/api/java/util/regex/Pattern.html',
      })
      .exactOptional(),
    properties: z
      .record(
        z.string(),
        z
          .lazy(() => JsonSchemaSchema)
          .meta({
            description:
              'A single property of this object. The value is itself a JSON Schema object describing this property.',
          }),
      )
      .meta({
        description:
          'If this is a schema for an object, list the schema for each property of this object.',
      })
      .exactOptional(),
    readOnly: z
      .boolean()
      .meta({
        description:
          'The value is read-only, generated by the service. The value cannot be modified by the client. If the value is included in a POST, PUT, or PATCH request, it is ignored by the service.',
      })
      .exactOptional(),
    repeated: z
      .boolean()
      .meta({ description: 'Whether this parameter may appear multiple times.' })
      .exactOptional(),
    required: z
      .boolean()
      .meta({ description: 'Whether the parameter is required.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The value type for this schema. A list of values can be found here: http://tools.ietf.org/html/draft-zyp-json-schema-03#section-5.1',
      })
      .exactOptional(),
    variant: z
      .object({
        discriminant: z
          .string()
          .meta({ description: 'The name of the type discriminant property.' })
          .exactOptional(),
        map: z
          .array(
            z.object({ $ref: z.string().exactOptional(), type_value: z.string().exactOptional() }),
          )
          .meta({ description: 'The map of discriminant value to schema to use for parsing..' })
          .exactOptional(),
      })
      .meta({
        description:
          'In a variant data type, the value of one property is used to determine how to interpret the entire entity. Its value must exist in a map of descriminant values to schema names.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'JsonSchema' })

export type JsonSchema = z.infer<typeof JsonSchemaSchema>

export const RestMethodSchema = z
  .object({
    description: z.string().meta({ description: 'Description of this method.' }).exactOptional(),
    etagRequired: z
      .boolean()
      .meta({
        description:
          'Whether this method requires an ETag to be specified. The ETag is sent as an HTTP If-Match or If-None-Match header.',
      })
      .exactOptional(),
    flatPath: z
      .string()
      .meta({
        description:
          'The URI path of this REST method in (RFC 6570) format without level 2 features ({+var}). Supplementary to the path property.',
      })
      .exactOptional(),
    httpMethod: z
      .string()
      .meta({ description: 'HTTP method used by this method.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'A unique ID for this method. This property can be used to match methods between different versions of Discovery.',
      })
      .exactOptional(),
    mediaUpload: z
      .object({
        accept: z
          .array(z.string())
          .meta({ description: 'MIME Media Ranges for acceptable media uploads to this method.' })
          .exactOptional(),
        maxSize: z
          .string()
          .meta({ description: 'Maximum size of a media upload, such as "1MB", "2GB" or "3TB".' })
          .exactOptional(),
        protocols: z
          .object({
            resumable: z
              .object({
                multipart: z
                  .boolean()
                  .default(true)
                  .meta({
                    description: 'True if this endpoint supports uploading multipart media.',
                  })
                  .exactOptional(),
                path: z
                  .string()
                  .meta({
                    description:
                      'The URI path to be used for upload. Should be used in conjunction with the basePath property at the api-level.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Supports the Resumable Media Upload protocol.' })
              .exactOptional(),
            simple: z
              .object({
                multipart: z
                  .boolean()
                  .default(true)
                  .meta({ description: 'True if this endpoint supports upload multipart media.' })
                  .exactOptional(),
                path: z
                  .string()
                  .meta({
                    description:
                      'The URI path to be used for upload. Should be used in conjunction with the basePath property at the api-level.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Supports uploading as a single HTTP request.' })
              .exactOptional(),
          })
          .meta({ description: 'Supported upload protocols.' })
          .exactOptional(),
      })
      .meta({ description: 'Media upload parameters.' })
      .exactOptional(),
    parameterOrder: z
      .array(z.string())
      .meta({
        description:
          'Ordered list of required parameters, serves as a hint to clients on how to structure their method signatures. The array is ordered such that the "most-significant" parameter appears first.',
      })
      .exactOptional(),
    parameters: z
      .record(
        z.string(),
        JsonSchemaSchema.meta({ description: 'Details for a single parameter in this method.' }),
      )
      .meta({ description: 'Details for all parameters in this method.' })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description:
          'The URI path of this REST method. Should be used in conjunction with the basePath property at the api-level.',
      })
      .exactOptional(),
    request: z
      .object({
        $ref: z.string().meta({ description: 'Schema ID for the request schema.' }).exactOptional(),
        parameterName: z.string().meta({ description: 'parameter name.' }).exactOptional(),
      })
      .meta({ description: 'The schema for the request.' })
      .exactOptional(),
    response: z
      .object({
        $ref: z
          .string()
          .meta({ description: 'Schema ID for the response schema.' })
          .exactOptional(),
      })
      .meta({ description: 'The schema for the response.' })
      .exactOptional(),
    scopes: z
      .array(z.string())
      .meta({ description: 'OAuth 2.0 scopes applicable to this method.' })
      .exactOptional(),
    supportsMediaDownload: z
      .boolean()
      .meta({ description: 'Whether this method supports media downloads.' })
      .exactOptional(),
    supportsMediaUpload: z
      .boolean()
      .meta({ description: 'Whether this method supports media uploads.' })
      .exactOptional(),
    supportsSubscription: z
      .boolean()
      .meta({ description: 'Whether this method supports subscriptions.' })
      .exactOptional(),
    useMediaDownloadService: z
      .boolean()
      .meta({
        description:
          'Indicates that downloads from this method should use the download service URL (i.e. "/download"). Only applies if the method supports media download.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'RestMethod' })

export type RestMethod = z.infer<typeof RestMethodSchema>

type RestResourceType = {
  methods?: { [key: string]: z.infer<typeof RestMethodSchema> }
  resources?: { [key: string]: RestResourceType }
}

export const RestResourceSchema: z.ZodType<RestResourceType> = z
  .object({
    methods: z
      .record(
        z.string(),
        RestMethodSchema.meta({ description: 'Description for any methods on this resource.' }),
      )
      .meta({ description: 'Methods on this resource.' })
      .exactOptional(),
    resources: z
      .record(
        z.string(),
        z
          .lazy(() => RestResourceSchema)
          .meta({ description: 'Description for any sub-resources on this resource.' }),
      )
      .meta({ description: 'Sub-resources on this resource.' })
      .exactOptional(),
  })
  .meta({ ref: 'RestResource' })

export type RestResource = z.infer<typeof RestResourceSchema>

export const RestDescriptionSchema = z
  .object({
    auth: z
      .object({
        oauth2: z
          .object({
            scopes: z
              .record(
                z.string(),
                z
                  .object({
                    description: z
                      .string()
                      .meta({ description: 'Description of scope.' })
                      .exactOptional(),
                  })
                  .meta({ description: 'The scope value.' }),
              )
              .meta({ description: 'Available OAuth 2.0 scopes.' })
              .exactOptional(),
          })
          .meta({ description: 'OAuth 2.0 authentication information.' })
          .exactOptional(),
      })
      .meta({ description: 'Authentication information.' })
      .exactOptional(),
    basePath: z
      .string()
      .meta({ description: '[DEPRECATED] The base path for REST requests.' })
      .exactOptional(),
    baseUrl: z
      .string()
      .meta({ description: '[DEPRECATED] The base URL for REST requests.' })
      .exactOptional(),
    batchPath: z
      .string()
      .meta({ description: 'The path for REST batch requests.' })
      .exactOptional(),
    canonicalName: z
      .string()
      .meta({
        description:
          'Indicates how the API name should be capitalized and split into various parts. Useful for generating pretty class names.',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'The description of this API.' }).exactOptional(),
    discoveryVersion: z
      .string()
      .default('v1')
      .meta({ description: 'Indicate the version of the Discovery API used to generate this doc.' })
      .exactOptional(),
    documentationLink: z
      .string()
      .meta({ description: 'A link to human readable documentation for the API.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({ description: 'The ETag for this response.', readOnly: true })
      .exactOptional(),
    exponentialBackoffDefault: z
      .boolean()
      .meta({
        description: 'Enable exponential backoff for suitable methods in the generated clients.',
      })
      .exactOptional(),
    features: z
      .array(z.string())
      .meta({ description: 'A list of supported features for this API.' })
      .exactOptional(),
    icons: z
      .object({
        x16: z.string().meta({ description: 'The URL of the 16x16 icon.' }).exactOptional(),
        x32: z.string().meta({ description: 'The URL of the 32x32 icon.' }).exactOptional(),
      })
      .meta({ description: 'Links to 16x16 and 32x32 icons representing the API.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of this API.' }).exactOptional(),
    kind: z
      .string()
      .default('discovery#restDescription')
      .meta({ description: 'The kind for this response.' })
      .exactOptional(),
    labels: z
      .array(z.string())
      .meta({ description: 'Labels for the status of this API, such as labs or deprecated.' })
      .exactOptional(),
    methods: z
      .record(
        z.string(),
        RestMethodSchema.meta({ description: 'An individual method description.' }),
      )
      .meta({ description: 'API-level methods for this API.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of this API.' }).exactOptional(),
    ownerDomain: z
      .string()
      .meta({
        description:
          'The domain of the owner of this API. Together with the ownerName and a packagePath values, this can be used to generate a library for this API which would have a unique fully qualified name.',
      })
      .exactOptional(),
    ownerName: z
      .string()
      .meta({ description: 'The name of the owner of this API. See ownerDomain.' })
      .exactOptional(),
    packagePath: z
      .string()
      .meta({ description: 'The package of the owner of this API. See ownerDomain.' })
      .exactOptional(),
    parameters: z
      .record(
        z.string(),
        JsonSchemaSchema.meta({ description: 'Description of a single parameter.' }),
      )
      .meta({ description: 'Common parameters that apply across all apis.' })
      .exactOptional(),
    protocol: z
      .string()
      .default('rest')
      .meta({ description: 'The protocol described by this document.' })
      .exactOptional(),
    resources: z
      .record(
        z.string(),
        RestResourceSchema.meta({
          description:
            'An individual resource description. Contains methods and sub-resources related to this resource.',
        }),
      )
      .meta({ description: 'The resources in this API.' })
      .exactOptional(),
    revision: z.string().meta({ description: 'The version of this API.' }).exactOptional(),
    rootUrl: z
      .string()
      .meta({ description: 'The root URL under which all API services live.' })
      .exactOptional(),
    schemas: z
      .record(
        z.string(),
        JsonSchemaSchema.meta({ description: 'An individual schema description.' }),
      )
      .meta({ description: 'The schemas for this API.' })
      .exactOptional(),
    servicePath: z
      .string()
      .meta({ description: 'The base path for all REST requests.' })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of this API.' }).exactOptional(),
    version: z.string().meta({ description: 'The version of this API.' }).exactOptional(),
    version_module: z.boolean().exactOptional(),
  })
  .meta({ ref: 'RestDescription' })

export type RestDescription = z.infer<typeof RestDescriptionSchema>

export const AltParamsSchema = resolver(z.literal('json'))
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UserIpParamsSchema = resolver(z.string())
