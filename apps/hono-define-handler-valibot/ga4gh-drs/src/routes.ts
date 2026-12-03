import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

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
  response: v.intersect([
    v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
          ),
          v.metadata({ examples: ['org.ga4gh.myservice'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of this service. Should be human readable.'),
          v.metadata({ examples: ['My project'] }),
        ),
        type: v.pipe(
          v.object({
            group: v.pipe(
              v.string(),
              v.description(
                "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
              ),
              v.metadata({ examples: ['org.ga4gh'] }),
            ),
            artifact: v.pipe(
              v.string(),
              v.description(
                'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
              ),
              v.metadata({ examples: ['beacon'] }),
            ),
            version: v.pipe(
              v.string(),
              v.description(
                'Version of the API or specification. GA4GH specifications use semantic versioning.',
              ),
              v.metadata({ examples: ['1.0.0'] }),
            ),
          }),
          v.description('Type of a GA4GH service'),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Description of the service. Should be human readable and provide information about the service.',
            ),
            v.metadata({ examples: ['This service provides...'] }),
          ),
        ),
        organization: v.pipe(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Name of the organization responsible for the service'),
              v.metadata({ examples: ['My organization'] }),
            ),
            url: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('URL of the website of the organization (RFC 3986 format)'),
              v.metadata({ examples: ['https://example.com'] }),
            ),
          }),
          v.description('Organization providing the service'),
        ),
        contactUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
            ),
            v.metadata({ examples: ['mailto:support@example.com'] }),
          ),
        ),
        documentationUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
            ),
            v.metadata({ examples: ['https://docs.myservice.example.com'] }),
          ),
        ),
        createdAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
            ),
            v.metadata({ examples: ['2019-06-04T12:58:19Z'] }),
          ),
        ),
        updatedAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Timestamp describing when the service was last updated (RFC 3339 format)',
            ),
            v.metadata({ examples: ['2019-06-04T12:58:19Z'] }),
          ),
        ),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
            ),
            v.metadata({ examples: ['test'] }),
          ),
        ),
        version: v.pipe(
          v.string(),
          v.description(
            'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
          ),
          v.metadata({ examples: ['1.0.0'] }),
        ),
      }),
      v.description('GA4GH service'),
    ),
    v.object({
      maxBulkRequestLength: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'DEPRECATED - In 2.0 this will move to under the drs section of service info and not at the root level. The max length the bulk request endpoints can handle (>= 1) before generating a 413 error e.g. how long can the arrays bulk_object_ids and bulk_object_access_ids be for this server.',
        ),
      ),
      type: v.object({ artifact: v.pipe(v.literal('drs'), v.metadata({ examples: ['drs'] })) }),
      drs: v.optional(
        v.object({
          maxBulkRequestLength: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The max length the bulk request endpoints can handle (>= 1) before generating a 413 error e.g. how long can the arrays bulk_object_ids and bulk_object_access_ids be for this server.',
            ),
          ),
          objectCount: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The total number of objects in this DRS service.'),
            ),
          ),
          totalObjectSize: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The total size of all objects in this DRS service in bytes.  As a general best practice, file bytes are counted for each unique file and not cloud mirrors or other redundant copies.',
              ),
            ),
          ),
        }),
      ),
    }),
  ]),
})

export const getObjectsObjectIdHandler = defineHandler({
  param: v.object({ object_id: v.string() }),
  response: v.object({
    id: v.pipe(v.string(), v.description('An identifier unique to this `DrsObject`')),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string that can be used to name a `DrsObject`.\nThis string is made up of uppercase and lowercase letters, decimal digits, hyphen, period, and underscore [A-Za-z0-9.-_]. See http://pubs.opengroup.org/onlinepubs/9699919799/basedefs/V1_chap03.html#tag_03_282[portable filenames].',
        ),
      ),
    ),
    self_uri: v.pipe(
      v.string(),
      v.description(
        'A drs:// hostname-based URI, as defined in the DRS documentation, that tells clients how to access this object.\nThe intent of this field is to make DRS objects self-contained, and therefore easier for clients to store and pass around.  For example, if you arrive at this DRS JSON by resolving a compact identifier-based DRS URI, the `self_uri` presents you with a hostname and properly encoded DRS ID for use in subsequent `access` endpoint calls.',
      ),
      v.metadata({ examples: ['drs://drs.example.org/314159'] }),
    ),
    size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'For blobs, the blob size in bytes.\nFor bundles, the cumulative size, in bytes, of items in the `contents` field.',
      ),
    ),
    created_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Timestamp of content creation in RFC3339.\n(This is the creation time of the underlying content, not of the JSON object.)',
      ),
    ),
    updated_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Timestamp of content update in RFC3339, identical to `created_time` in systems that do not support updates. (This is the update time of the underlying content, not of the JSON object.)',
        ),
      ),
    ),
    version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string representing a version.\n(Some systems may use checksum, a RFC3339 timestamp, or an incrementing version number.)',
        ),
      ),
    ),
    mime_type: v.optional(
      v.pipe(
        v.string(),
        v.description('A string providing the mime-type of the `DrsObject`.'),
        v.metadata({ examples: ['application/json'] }),
      ),
    ),
    checksums: v.pipe(
      v.pipe(
        v.array(
          v.object({
            checksum: v.pipe(
              v.string(),
              v.description('The hex-string encoded checksum for the data'),
            ),
            type: v.pipe(
              v.string(),
              v.description(
                "The digest method used to create the checksum.\nThe value (e.g. `sha-256`) SHOULD be listed as `Hash Name String` in the https://www.iana.org/assignments/named-information/named-information.xhtml#hash-alg[IANA Named Information Hash Algorithm Registry]. Other values MAY be used, as long as implementors are aware of the issues discussed in https://tools.ietf.org/html/rfc6920#section-9.4[RFC6920].\nGA4GH may provide more explicit guidance for use of non-IANA-registered algorithms in the future. Until then, if implementers do choose such an algorithm (e.g. because it's implemented by their storage provider), they SHOULD use an existing standard `type` value such as `md5`, `etag`, `crc32c`, `trunc512`, or `sha1`.",
              ),
              v.metadata({ examples: ['sha-256'] }),
            ),
          }),
        ),
        v.minLength(1),
      ),
      v.description(
        'The checksum of the `DrsObject`. At least one checksum must be provided.\nFor blobs, the checksum is computed over the bytes in the blob.\nFor bundles, the checksum is computed over a sorted concatenation of the checksums of its top-level contained objects (not recursive, names not included). The list of checksums is sorted alphabetically (hex-code) before concatenation and a further checksum is performed on the concatenated checksum value.\nFor example, if a bundle contains blobs with the following checksums:\nmd5(blob1) = 72794b6d\nmd5(blob2) = 5e089d29\nThen the checksum of the bundle is:\nmd5( concat( sort( md5(blob1), md5(blob2) ) ) )\n= md5( concat( sort( 72794b6d, 5e089d29 ) ) )\n= md5( concat( 5e089d29, 72794b6d ) )\n= md5( 5e089d2972794b6d )\n= f7a29a04',
      ),
    ),
    access_methods: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              type: v.pipe(
                v.picklist(['s3', 'gs', 'ftp', 'gsiftp', 'globus', 'htsget', 'https', 'file']),
                v.description('Type of the access method.'),
              ),
              access_url: v.optional(
                v.intersect([
                  Paths1objects1ObjectId1access1AccessIdGetResponses200ContentApplication1jsonSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An `AccessURL` that can be used to fetch the actual object bytes. Note that at least one of `access_url` and `access_id` must be provided.',
                    ),
                  ),
                ]),
              ),
              access_id: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'An arbitrary string to be passed to the `/access` method to get an `AccessURL`. This string must be unique within the scope of a single object. Note that at least one of `access_url` and `access_id` must be provided.',
                  ),
                ),
              ),
              cloud: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Name of the cloud service provider that the object belongs to. If the cloud service is Amazon Web Services, Google Cloud Platform or Azure the values should be `aws`, `gcp`, or `azure` respectively.',
                  ),
                  v.metadata({ examples: ['aws, gcp, or azure'] }),
                ),
              ),
              region: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Name of the region in the cloud service provider that the object belongs to.',
                  ),
                  v.metadata({ examples: ['us-east-1'] }),
                ),
              ),
              available: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Availablity of file in the cloud. This label defines if this file is immediately accessible via DRS. Any delay or requirement of thawing mechanism if the file is in offline/archival storage is classified as false, meaning it is unavailable.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
              ),
              authorizations: v.optional(
                v.intersect([
                  Paths1objects1ObjectIdOptionsResponses200ContentApplication1jsonSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'When `access_id` is provided, `authorizations` provides information about how to authorize the `/access` method.',
                    ),
                  ),
                ]),
              ),
            }),
          ),
          v.minLength(1),
        ),
        v.description(
          'The list of access methods that can be used to fetch the `DrsObject`.\nRequired for single blobs; optional for bundles.',
        ),
      ),
    ),
    contents: v.optional(
      v.pipe(
        v.array(
          v.object({
            name: v.pipe(
              v.string(),
              v.description(
                'A name declared by the bundle author that must be used when materialising this object, overriding any name directly associated with the object itself. The name must be unique within the containing bundle. This string is made up of uppercase and lowercase letters, decimal digits, hyphen, period, and underscore [A-Za-z0-9.-_]. See http://pubs.opengroup.org/onlinepubs/9699919799/basedefs/V1_chap03.html#tag_03_282[portable filenames].',
              ),
            ),
            id: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A DRS identifier of a `DrsObject` (either a single blob or a nested bundle). If this ContentsObject is an object within a nested bundle, then the id is optional. Otherwise, the id is required.',
                ),
              ),
            ),
            drs_uri: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'A list of full DRS identifier URI paths that may be used to obtain the object. These URIs may be external to this DRS instance.',
                ),
                v.metadata({ examples: ['drs://drs.example.org/314159'] }),
              ),
            ),
            contents: v.optional(
              v.pipe(
                v.array(
                  v.lazy(
                    () =>
                      Paths1objects1ObjectIdGetResponses200ContentApplication1jsonSchemaPropertiesContentsItems,
                  ),
                ),
                v.description(
                  'If this ContentsObject describes a nested bundle and the caller specified "?expand=true" on the request, then this contents array must be present and describe the objects within the nested bundle.',
                ),
              ),
            ),
          }),
        ),
        v.description(
          'If not set, this `DrsObject` is a single blob.\nIf set, this `DrsObject` is a bundle containing the listed `ContentsObject` s (some of which may be further nested).',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('A human readable description of the `DrsObject`.')),
    ),
    aliases: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'A list of strings that can be used to find other metadata about this `DrsObject` from external metadata sources. These aliases can be used to represent secondary accession numbers or external GUIDs.',
        ),
      ),
    ),
  }),
})

export const postObjectsObjectIdHandler = defineHandler({
  json: v.partial(
    v.object({
      expand: v.pipe(
        v.boolean(),
        v.description(
          'If false and the object_id refers to a bundle, then the ContentsObject array contains only those objects directly contained in the bundle. That is, if the bundle contains other bundles, those other bundles are not recursively included in the result.\nIf true and the object_id refers to a bundle, then the entire set of objects in the bundle is expanded. That is, if the bundle contains other bundles, then those other bundles are recursively expanded and included in the result. Recursion continues through the entire sub-tree of the bundle.\nIf the object_id refers to a blob, then the query parameter is ignored.',
        ),
        v.metadata({ examples: [false] }),
      ),
      passports: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
              ],
            }),
          ),
        ),
        v.description(
          'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
        ),
      ),
    }),
  ),
})

export const optionsObjectsObjectIdHandler = defineHandler({
  response: v.partial(
    v.object({
      drs_object_id: v.string(),
      supported_types: v.pipe(
        v.array(v.picklist(['None', 'BasicAuth', 'BearerAuth', 'PassportAuth'])),
        v.description(
          'An Optional list of support authorization types. More than one can be supported and tried in sequence. Defaults to `None` if empty or missing.',
        ),
      ),
      passport_auth_issuers: v.pipe(
        v.array(v.string()),
        v.description(
          "If authorizations contain `PassportAuth` this is a required list of visa issuers (as found in a visa's `iss` claim) that may authorize access to this object. The caller must only provide passports that contain visas from this list. It is strongly recommended that the caller validate that it is appropriate to send the requested passport/visa to the DRS server to mitigate attacks by malicious DRS servers requesting credentials they should not have.",
        ),
      ),
      bearer_auth_issuers: v.pipe(
        v.array(v.string()),
        v.description(
          'If authorizations contain `BearerAuth` this is an optional list of issuers that may authorize access to this object. The caller must provide a token from one of these issuers. If this is empty or missing it assumed the caller knows which token to send via other means. It is strongly recommended that the caller validate that it is appropriate to send the requested token to the DRS server to mitigate attacks by malicious DRS servers requesting credentials they should not have.',
        ),
      ),
    }),
  ),
})

export const postObjectsHandler = defineHandler({
  query: v.partial(
    v.object({
      expand: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.pipe(
    v.partial(
      v.object({
        passports: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
                ],
              }),
            ),
          ),
          v.description(
            'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
          ),
        ),
        bulk_object_ids: v.pipe(v.array(v.string()), v.description('An array of ObjectIDs.')),
      }),
    ),
    v.description('The object that contains the DRS object IDs array'),
  ),
  response: v.partial(
    v.object({
      summary: v.pipe(
        v.partial(
          v.object({
            requested: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of items requested.'),
            ),
            resolved: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of objects resolved.'),
            ),
            unresolved: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of objects not resolved.'),
            ),
          }),
        ),
        v.description('A summary of what was resolved.'),
      ),
      unresolved_drs_objects: v.pipe(
        v.array(
          v.partial(
            v.object({
              error_code: v.pipe(v.number(), v.integer()),
              object_ids: v.array(v.string()),
            }),
          ),
        ),
        v.description('Error codes for each unresolved drs objects.'),
      ),
      resolved_drs_object: v.array(
        Paths1objects1ObjectIdGetResponses200ContentApplication1jsonSchema,
      ),
    }),
  ),
})

export const optionsObjectsHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        bulk_object_ids: v.pipe(v.array(v.string()), v.description('An array of ObjectIDs.')),
      }),
    ),
    v.description('The object that contains the DRS object IDs array'),
  ),
  response: v.partial(
    v.object({
      summary: v.lazy(
        () => Paths1objectsPostResponses200ContentApplication1jsonSchemaPropertiesSummary,
      ),
      unresolved_drs_objects: v.lazy(
        () =>
          Paths1objectsPostResponses200ContentApplication1jsonSchemaPropertiesUnresolvedDrsObjects,
      ),
      resolved_drs_object: v.array(
        Paths1objects1ObjectIdOptionsResponses200ContentApplication1jsonSchema,
      ),
    }),
  ),
})

export const getObjectsObjectIdAccessAccessIdHandler = defineHandler({
  param: v.object({ access_id: v.string() }),
  response: v.object({
    url: v.pipe(
      v.string(),
      v.description('A fully resolvable URL that can be used to fetch the actual object bytes.'),
    ),
    headers: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'An optional list of headers to include in the HTTP request to `url`. These headers can be used to provide auth tokens required to fetch the object bytes.',
        ),
        v.metadata({ examples: ['Authorization: Basic Z2E0Z2g6ZHJz'] }),
      ),
    ),
  }),
})

export const postObjectsObjectIdAccessAccessIdHandler = defineHandler({
  json: v.partial(
    v.object({
      passports: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
              ],
            }),
          ),
        ),
        v.description(
          'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
        ),
      ),
    }),
  ),
})

export const postObjectsAccessHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        passports: v.array(v.string()),
        bulk_object_access_ids: v.array(
          v.partial(
            v.object({
              bulk_object_id: v.pipe(v.string(), v.description('DRS object ID')),
              bulk_access_ids: v.pipe(v.array(v.string()), v.description('DRS object access ID')),
            }),
          ),
        ),
      }),
    ),
    v.description('The object that contains object_id/access_id tuples'),
  ),
  response: v.partial(
    v.object({
      summary: v.lazy(
        () => Paths1objectsPostResponses200ContentApplication1jsonSchemaPropertiesSummary,
      ),
      unresolved_drs_objects: v.lazy(
        () =>
          Paths1objectsPostResponses200ContentApplication1jsonSchemaPropertiesUnresolvedDrsObjects,
      ),
      resolved_drs_object_access_urls: v.array(
        v.object({
          drs_object_id: v.optional(v.string()),
          drs_access_id: v.optional(v.string()),
          url: v.pipe(
            v.string(),
            v.description(
              'A fully resolvable URL that can be used to fetch the actual object bytes.',
            ),
          ),
          headers: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'An optional list of headers to include in the HTTP request to `url`. These headers can be used to provide auth tokens required to fetch the object bytes.',
              ),
              v.metadata({ examples: ['Authorization: Basic Z2E0Z2g6ZHJz'] }),
            ),
          ),
        }),
      ),
    }),
  ),
})
