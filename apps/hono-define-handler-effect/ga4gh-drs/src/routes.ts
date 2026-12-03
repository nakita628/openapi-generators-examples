import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const BasicAuthSecurityScheme = {
  type: 'http',
  scheme: 'basic',
  description:
    'A valid authorization token must be passed in the \'Authorization\' header,\ne.g. "Basic ${token_string}"\n',
}
export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'A valid authorization token must be passed in the \'Authorization\' header, e.g. "Bearer ${token_string}"',
}
export const PassportAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  'x-in': 'body',
  bearerFormat: 'JWT',
  description:
    'A valid GA4GH Passport must be passed in the body of an HTTP POST request as a tokens[] array.',
}

export const getServiceInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        id: Schema.String.annotate({
          description:
            'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
          jsonSchemaExamples: ['org.ga4gh.myservice'],
        }),
        name: Schema.String.annotate({
          description: 'Name of this service. Should be human readable.',
          jsonSchemaExamples: ['My project'],
        }),
        type: Schema.Struct({
          group: Schema.String.annotate({
            description:
              "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
            jsonSchemaExamples: ['org.ga4gh'],
          }),
          artifact: Schema.String.annotate({
            description:
              'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
            jsonSchemaExamples: ['beacon'],
          }),
          version: Schema.String.annotate({
            description:
              'Version of the API or specification. GA4GH specifications use semantic versioning.',
            jsonSchemaExamples: ['1.0.0'],
          }),
        }).annotate({ description: 'Type of a GA4GH service' }),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Description of the service. Should be human readable and provide information about the service.',
            jsonSchemaExamples: ['This service provides...'],
          }),
        ),
        organization: Schema.Struct({
          name: Schema.String.annotate({
            description: 'Name of the organization responsible for the service',
            jsonSchemaExamples: ['My organization'],
          }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'URL of the website of the organization (RFC 3986 format)',
            jsonSchemaExamples: ['https://example.com'],
          }),
        }).annotate({ description: 'Organization providing the service' }),
        contactUrl: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description:
              'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
            jsonSchemaExamples: ['mailto:support@example.com'],
          }),
        ),
        documentationUrl: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description:
              'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
            jsonSchemaExamples: ['https://docs.myservice.example.com'],
          }),
        ),
        createdAt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
            jsonSchemaExamples: ['2019-06-04T12:58:19Z'],
          }),
        ),
        updatedAt: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'Timestamp describing when the service was last updated (RFC 3339 format)',
            jsonSchemaExamples: ['2019-06-04T12:58:19Z'],
          }),
        ),
        environment: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
            jsonSchemaExamples: ['test'],
          }),
        ),
        version: Schema.String.annotate({
          description:
            'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
          jsonSchemaExamples: ['1.0.0'],
        }),
      }).annotate({ description: 'GA4GH service' }).fields,
      ...Schema.Struct({
        maxBulkRequestLength: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'DEPRECATED - In 2.0 this will move to under the drs section of service info and not at the root level. The max length the bulk request endpoints can handle (>= 1) before generating a 413 error e.g. how long can the arrays bulk_object_ids and bulk_object_access_ids be for this server.',
        }),
        type: Schema.Struct({
          artifact: Schema.Literal('drs').annotate({ jsonSchemaExamples: ['drs'] }),
        }),
        drs: Schema.optionalKey(
          Schema.Struct({
            maxBulkRequestLength: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max length the bulk request endpoints can handle (>= 1) before generating a 413 error e.g. how long can the arrays bulk_object_ids and bulk_object_access_ids be for this server.',
            }),
            objectCount: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The total number of objects in this DRS service.',
              }),
            ),
            totalObjectSize: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The total size of all objects in this DRS service in bytes.  As a general best practice, file bytes are counted for each unique file and not cloud mirrors or other redundant copies.',
              }),
            ),
          }),
        ),
      }).fields,
    }),
  ),
})

export const getObjectsObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ object_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'An identifier unique to this `DrsObject`' }),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A string that can be used to name a `DrsObject`.\nThis string is made up of uppercase and lowercase letters, decimal digits, hyphen, period, and underscore [A-Za-z0-9.-_]. See http://pubs.opengroup.org/onlinepubs/9699919799/basedefs/V1_chap03.html#tag_03_282[portable filenames].',
        }),
      ),
      self_uri: Schema.String.annotate({
        description:
          'A drs:// hostname-based URI, as defined in the DRS documentation, that tells clients how to access this object.\nThe intent of this field is to make DRS objects self-contained, and therefore easier for clients to store and pass around.  For example, if you arrive at this DRS JSON by resolving a compact identifier-based DRS URI, the `self_uri` presents you with a hostname and properly encoded DRS ID for use in subsequent `access` endpoint calls.',
        jsonSchemaExamples: ['drs://drs.example.org/314159'],
      }),
      size: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'For blobs, the blob size in bytes.\nFor bundles, the cumulative size, in bytes, of items in the `contents` field.',
        }),
      created_time: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Timestamp of content creation in RFC3339.\n(This is the creation time of the underlying content, not of the JSON object.)',
      }),
      updated_time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Timestamp of content update in RFC3339, identical to `created_time` in systems that do not support updates. (This is the update time of the underlying content, not of the JSON object.)',
        }),
      ),
      version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A string representing a version.\n(Some systems may use checksum, a RFC3339 timestamp, or an incrementing version number.)',
        }),
      ),
      mime_type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string providing the mime-type of the `DrsObject`.',
          jsonSchemaExamples: ['application/json'],
        }),
      ),
      checksums: Schema.Array(
        Schema.Struct({
          checksum: Schema.String.annotate({
            description: 'The hex-string encoded checksum for the data',
          }),
          type: Schema.String.annotate({
            description:
              "The digest method used to create the checksum.\nThe value (e.g. `sha-256`) SHOULD be listed as `Hash Name String` in the https://www.iana.org/assignments/named-information/named-information.xhtml#hash-alg[IANA Named Information Hash Algorithm Registry]. Other values MAY be used, as long as implementors are aware of the issues discussed in https://tools.ietf.org/html/rfc6920#section-9.4[RFC6920].\nGA4GH may provide more explicit guidance for use of non-IANA-registered algorithms in the future. Until then, if implementers do choose such an algorithm (e.g. because it's implemented by their storage provider), they SHOULD use an existing standard `type` value such as `md5`, `etag`, `crc32c`, `trunc512`, or `sha1`.",
            jsonSchemaExamples: ['sha-256'],
          }),
        }),
      )
        .check(Schema.isMinLength(1))
        .annotate({
          description:
            'The checksum of the `DrsObject`. At least one checksum must be provided.\nFor blobs, the checksum is computed over the bytes in the blob.\nFor bundles, the checksum is computed over a sorted concatenation of the checksums of its top-level contained objects (not recursive, names not included). The list of checksums is sorted alphabetically (hex-code) before concatenation and a further checksum is performed on the concatenated checksum value.\nFor example, if a bundle contains blobs with the following checksums:\nmd5(blob1) = 72794b6d\nmd5(blob2) = 5e089d29\nThen the checksum of the bundle is:\nmd5( concat( sort( md5(blob1), md5(blob2) ) ) )\n= md5( concat( sort( 72794b6d, 5e089d29 ) ) )\n= md5( concat( 5e089d29, 72794b6d ) )\n= md5( 5e089d2972794b6d )\n= f7a29a04',
        }),
      access_methods: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            type: Schema.Literals([
              's3',
              'gs',
              'ftp',
              'gsiftp',
              'globus',
              'htsget',
              'https',
              'file',
            ]).annotate({ description: 'Type of the access method.' }),
            access_url: Schema.optionalKey(
              (() => {
                const M0 =
                  Paths1objects1ObjectId1access1AccessIdGetResponses200ContentApplication1jsonSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'An `AccessURL` that can be used to fetch the actual object bytes. Note that at least one of `access_url` and `access_id` must be provided.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            access_id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'An arbitrary string to be passed to the `/access` method to get an `AccessURL`. This string must be unique within the scope of a single object. Note that at least one of `access_url` and `access_id` must be provided.',
              }),
            ),
            cloud: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Name of the cloud service provider that the object belongs to. If the cloud service is Amazon Web Services, Google Cloud Platform or Azure the values should be `aws`, `gcp`, or `azure` respectively.',
                jsonSchemaExamples: ['aws, gcp, or azure'],
              }),
            ),
            region: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Name of the region in the cloud service provider that the object belongs to.',
                jsonSchemaExamples: ['us-east-1'],
              }),
            ),
            available: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Availablity of file in the cloud. This label defines if this file is immediately accessible via DRS. Any delay or requirement of thawing mechanism if the file is in offline/archival storage is classified as false, meaning it is unavailable.',
                jsonSchemaExamples: [true],
              }),
            ),
            authorizations: Schema.optionalKey(
              (() => {
                const M0 = Paths1objects1ObjectIdOptionsResponses200ContentApplication1jsonSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'When `access_id` is provided, `authorizations` provides information about how to authorize the `/access` method.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }),
        )
          .check(Schema.isMinLength(1))
          .annotate({
            description:
              'The list of access methods that can be used to fetch the `DrsObject`.\nRequired for single blobs; optional for bundles.',
          }),
      ),
      contents: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.String.annotate({
              description:
                'A name declared by the bundle author that must be used when materialising this object, overriding any name directly associated with the object itself. The name must be unique within the containing bundle. This string is made up of uppercase and lowercase letters, decimal digits, hyphen, period, and underscore [A-Za-z0-9.-_]. See http://pubs.opengroup.org/onlinepubs/9699919799/basedefs/V1_chap03.html#tag_03_282[portable filenames].',
            }),
            id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A DRS identifier of a `DrsObject` (either a single blob or a nested bundle). If this ContentsObject is an object within a nested bundle, then the id is optional. Otherwise, the id is required.',
              }),
            ),
            drs_uri: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'A list of full DRS identifier URI paths that may be used to obtain the object. These URIs may be external to this DRS instance.',
                jsonSchemaExamples: ['drs://drs.example.org/314159'],
              }),
            ),
            contents: Schema.optionalKey(
              Schema.Array(
                Schema.suspend(
                  () =>
                    Paths1objects1ObjectIdGetResponses200ContentApplication1jsonSchemaPropertiesContentsItems,
                ),
              ).annotate({
                description:
                  'If this ContentsObject describes a nested bundle and the caller specified "?expand=true" on the request, then this contents array must be present and describe the objects within the nested bundle.',
              }),
            ),
          }),
        ).annotate({
          description:
            'If not set, this `DrsObject` is a single blob.\nIf set, this `DrsObject` is a bundle containing the listed `ContentsObject` s (some of which may be further nested).',
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'A human readable description of the `DrsObject`.' }),
      ),
      aliases: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A list of strings that can be used to find other metadata about this `DrsObject` from external metadata sources. These aliases can be used to represent secondary accession numbers or external GUIDs.',
        }),
      ),
    }),
  ),
})

export const postObjectsObjectIdHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If false and the object_id refers to a bundle, then the ContentsObject array contains only those objects directly contained in the bundle. That is, if the bundle contains other bundles, those other bundles are not recursively included in the result.\nIf true and the object_id refers to a bundle, then the entire set of objects in the bundle is expanded. That is, if the bundle contains other bundles, then those other bundles are recursively expanded and included in the result. Recursion continues through the entire sub-tree of the bundle.\nIf the object_id refers to a blob, then the query parameter is ignored.',
          jsonSchemaExamples: [false],
        }),
      ),
      passports: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            jsonSchemaExamples: [
              'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
            ],
          }),
        ).annotate({
          description:
            'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
        }),
      ),
    }),
  ),
})

export const optionsObjectsObjectIdHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      drs_object_id: Schema.optionalKey(Schema.String),
      supported_types: Schema.optionalKey(
        Schema.Array(Schema.Literals(['None', 'BasicAuth', 'BearerAuth', 'PassportAuth'])).annotate(
          {
            description:
              'An Optional list of support authorization types. More than one can be supported and tried in sequence. Defaults to `None` if empty or missing.',
          },
        ),
      ),
      passport_auth_issuers: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "If authorizations contain `PassportAuth` this is a required list of visa issuers (as found in a visa's `iss` claim) that may authorize access to this object. The caller must only provide passports that contain visas from this list. It is strongly recommended that the caller validate that it is appropriate to send the requested passport/visa to the DRS server to mitigate attacks by malicious DRS servers requesting credentials they should not have.",
        }),
      ),
      bearer_auth_issuers: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'If authorizations contain `BearerAuth` this is an optional list of issuers that may authorize access to this object. The caller must provide a token from one of these issuers. If this is empty or missing it assumed the caller knows which token to send via other means. It is strongly recommended that the caller validate that it is appropriate to send the requested token to the DRS server to mitigate attacks by malicious DRS servers requesting credentials they should not have.',
        }),
      ),
    }),
  ),
})

export const postObjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      passports: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            jsonSchemaExamples: [
              'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
            ],
          }),
        ).annotate({
          description:
            'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
        }),
      ),
      bulk_object_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'An array of ObjectIDs.' }),
      ),
    }).annotate({ description: 'The object that contains the DRS object IDs array' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      summary: Schema.optionalKey(
        Schema.Struct({
          requested: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of items requested.',
            }),
          ),
          resolved: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of objects resolved.',
            }),
          ),
          unresolved: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of objects not resolved.',
            }),
          ),
        }).annotate({ description: 'A summary of what was resolved.' }),
      ),
      unresolved_drs_objects: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            object_ids: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
        ).annotate({ description: 'Error codes for each unresolved drs objects.' }),
      ),
      resolved_drs_object: Schema.optionalKey(
        Schema.Array(Paths1objects1ObjectIdGetResponses200ContentApplication1jsonSchema),
      ),
    }),
  ),
})

export const optionsObjectsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      bulk_object_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'An array of ObjectIDs.' }),
      ),
    }).annotate({ description: 'The object that contains the DRS object IDs array' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      summary: Schema.optionalKey(
        Schema.suspend(
          () => Paths1objectsPostResponses200ContentApplication1jsonSchemaPropertiesSummary,
        ),
      ),
      unresolved_drs_objects: Schema.optionalKey(
        Schema.suspend(
          () =>
            Paths1objectsPostResponses200ContentApplication1jsonSchemaPropertiesUnresolvedDrsObjects,
        ),
      ),
      resolved_drs_object: Schema.optionalKey(
        Schema.Array(Paths1objects1ObjectIdOptionsResponses200ContentApplication1jsonSchema),
      ),
    }),
  ),
})

export const getObjectsObjectIdAccessAccessIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ access_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.String.annotate({
        description: 'A fully resolvable URL that can be used to fetch the actual object bytes.',
      }),
      headers: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An optional list of headers to include in the HTTP request to `url`. These headers can be used to provide auth tokens required to fetch the object bytes.',
          jsonSchemaExamples: ['Authorization: Basic Z2E0Z2g6ZHJz'],
        }),
      ),
    }),
  ),
})

export const postObjectsObjectIdAccessAccessIdHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      passports: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            jsonSchemaExamples: [
              'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
            ],
          }),
        ).annotate({
          description:
            'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
        }),
      ),
    }),
  ),
})

export const postObjectsAccessHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      passports: Schema.optionalKey(Schema.Array(Schema.String)),
      bulk_object_access_ids: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            bulk_object_id: Schema.optionalKey(
              Schema.String.annotate({ description: 'DRS object ID' }),
            ),
            bulk_access_ids: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({ description: 'DRS object access ID' }),
            ),
          }),
        ),
      ),
    }).annotate({ description: 'The object that contains object_id/access_id tuples' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      summary: Schema.optionalKey(
        Schema.suspend(
          () => Paths1objectsPostResponses200ContentApplication1jsonSchemaPropertiesSummary,
        ),
      ),
      unresolved_drs_objects: Schema.optionalKey(
        Schema.suspend(
          () =>
            Paths1objectsPostResponses200ContentApplication1jsonSchemaPropertiesUnresolvedDrsObjects,
        ),
      ),
      resolved_drs_object_access_urls: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            drs_object_id: Schema.optionalKey(Schema.String),
            drs_access_id: Schema.optionalKey(Schema.String),
            url: Schema.String.annotate({
              description:
                'A fully resolvable URL that can be used to fetch the actual object bytes.',
            }),
            headers: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'An optional list of headers to include in the HTTP request to `url`. These headers can be used to provide auth tokens required to fetch the object bytes.',
                jsonSchemaExamples: ['Authorization: Basic Z2E0Z2g6ZHJz'],
              }),
            ),
          }),
        ),
      ),
    }),
  ),
})
