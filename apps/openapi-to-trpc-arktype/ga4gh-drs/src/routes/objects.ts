import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const objectsRouter = t.router({
  getObjectsObjectId: t.procedure
    .input(type({ object_id: 'string' }))
    .output(
      type({
        id: type('string').describe('An identifier unique to this `DrsObject`'),
        'name?': type('string').describe(
          'A string that can be used to name a `DrsObject`.\nThis string is made up of uppercase and lowercase letters, decimal digits, hyphen, period, and underscore [A-Za-z0-9.-_]. See http://pubs.opengroup.org/onlinepubs/9699919799/basedefs/V1_chap03.html#tag_03_282[portable filenames].',
        ),
        self_uri: type('string').describe(
          'A drs:// hostname-based URI, as defined in the DRS documentation, that tells clients how to access this object.\nThe intent of this field is to make DRS objects self-contained, and therefore easier for clients to store and pass around.  For example, if you arrive at this DRS JSON by resolving a compact identifier-based DRS URI, the `self_uri` presents you with a hostname and properly encoded DRS ID for use in subsequent `access` endpoint calls.',
        ),
        size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'For blobs, the blob size in bytes.\nFor bundles, the cumulative size, in bytes, of items in the `contents` field.',
          ),
        created_time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Timestamp of content creation in RFC3339.\n(This is the creation time of the underlying content, not of the JSON object.)',
        ),
        'updated_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Timestamp of content update in RFC3339, identical to `created_time` in systems that do not support updates. (This is the update time of the underlying content, not of the JSON object.)',
        ),
        'version?': type('string').describe(
          'A string representing a version.\n(Some systems may use checksum, a RFC3339 timestamp, or an incrementing version number.)',
        ),
        'mime_type?': type('string').describe(
          'A string providing the mime-type of the `DrsObject`.',
        ),
        checksums: type(
          type(
            type({
              checksum: type('string').describe('The hex-string encoded checksum for the data'),
              type: type('string').describe(
                "The digest method used to create the checksum.\nThe value (e.g. `sha-256`) SHOULD be listed as `Hash Name String` in the https://www.iana.org/assignments/named-information/named-information.xhtml#hash-alg[IANA Named Information Hash Algorithm Registry]. Other values MAY be used, as long as implementors are aware of the issues discussed in https://tools.ietf.org/html/rfc6920#section-9.4[RFC6920].\nGA4GH may provide more explicit guidance for use of non-IANA-registered algorithms in the future. Until then, if implementers do choose such an algorithm (e.g. because it's implemented by their storage provider), they SHOULD use an existing standard `type` value such as `md5`, `etag`, `crc32c`, `trunc512`, or `sha1`.",
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .describe(
            'The checksum of the `DrsObject`. At least one checksum must be provided.\nFor blobs, the checksum is computed over the bytes in the blob.\nFor bundles, the checksum is computed over a sorted concatenation of the checksums of its top-level contained objects (not recursive, names not included). The list of checksums is sorted alphabetically (hex-code) before concatenation and a further checksum is performed on the concatenated checksum value.\nFor example, if a bundle contains blobs with the following checksums:\nmd5(blob1) = 72794b6d\nmd5(blob2) = 5e089d29\nThen the checksum of the bundle is:\nmd5( concat( sort( md5(blob1), md5(blob2) ) ) )\n= md5( concat( sort( 72794b6d, 5e089d29 ) ) )\n= md5( concat( 5e089d29, 72794b6d ) )\n= md5( 5e089d2972794b6d )\n= f7a29a04',
          ),
        'access_methods?': type(
          type(
            type({
              type: type(
                "'s3' | 'gs' | 'ftp' | 'gsiftp' | 'globus' | 'htsget' | 'https' | 'file'",
              ).describe('Type of the access method.'),
              'access_url?': type(
                Paths1objects1ObjectId1access1AccessIdGetResponses200ContentApplication1jsonSchema,
              ).and(
                type('unknown').describe(
                  'An `AccessURL` that can be used to fetch the actual object bytes. Note that at least one of `access_url` and `access_id` must be provided.',
                ),
              ),
              'access_id?': type('string').describe(
                'An arbitrary string to be passed to the `/access` method to get an `AccessURL`. This string must be unique within the scope of a single object. Note that at least one of `access_url` and `access_id` must be provided.',
              ),
              'cloud?': type('string').describe(
                'Name of the cloud service provider that the object belongs to. If the cloud service is Amazon Web Services, Google Cloud Platform or Azure the values should be `aws`, `gcp`, or `azure` respectively.',
              ),
              'region?': type('string').describe(
                'Name of the region in the cloud service provider that the object belongs to.',
              ),
              'available?': type('boolean').describe(
                'Availablity of file in the cloud. This label defines if this file is immediately accessible via DRS. Any delay or requirement of thawing mechanism if the file is in offline/archival storage is classified as false, meaning it is unavailable.',
              ),
              'authorizations?': type(
                Paths1objects1ObjectIdOptionsResponses200ContentApplication1jsonSchema,
              ).and(
                type('unknown').describe(
                  'When `access_id` is provided, `authorizations` provides information about how to authorize the `/access` method.',
                ),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .describe(
            'The list of access methods that can be used to fetch the `DrsObject`.\nRequired for single blobs; optional for bundles.',
          ),
        'contents?': type(
          type({
            name: type('string').describe(
              'A name declared by the bundle author that must be used when materialising this object, overriding any name directly associated with the object itself. The name must be unique within the containing bundle. This string is made up of uppercase and lowercase letters, decimal digits, hyphen, period, and underscore [A-Za-z0-9.-_]. See http://pubs.opengroup.org/onlinepubs/9699919799/basedefs/V1_chap03.html#tag_03_282[portable filenames].',
            ),
            'id?': type('string').describe(
              'A DRS identifier of a `DrsObject` (either a single blob or a nested bundle). If this ContentsObject is an object within a nested bundle, then the id is optional. Otherwise, the id is required.',
            ),
            'drs_uri?': type('string[]').describe(
              'A list of full DRS identifier URI paths that may be used to obtain the object. These URIs may be external to this DRS instance.',
            ),
            'contents?': type(
              Paths1objects1ObjectIdGetResponses200ContentApplication1jsonSchemaPropertiesContentsItems,
            )
              .array()
              .describe(
                'If this ContentsObject describes a nested bundle and the caller specified "?expand=true" on the request, then this contents array must be present and describe the objects within the nested bundle.',
              ),
          }),
        )
          .array()
          .describe(
            'If not set, this `DrsObject` is a single blob.\nIf set, this `DrsObject` is a bundle containing the listed `ContentsObject` s (some of which may be further nested).',
          ),
        'description?': type('string').describe('A human readable description of the `DrsObject`.'),
        'aliases?': type('string[]').describe(
          'A list of strings that can be used to find other metadata about this `DrsObject` from external metadata sources. These aliases can be used to represent secondary accession numbers or external GUIDs.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsObjectId: t.procedure
    .input(
      type({
        'expand?': type('boolean').describe(
          'If false and the object_id refers to a bundle, then the ContentsObject array contains only those objects directly contained in the bundle. That is, if the bundle contains other bundles, those other bundles are not recursively included in the result.\nIf true and the object_id refers to a bundle, then the entire set of objects in the bundle is expanded. That is, if the bundle contains other bundles, then those other bundles are recursively expanded and included in the result. Recursion continues through the entire sub-tree of the bundle.\nIf the object_id refers to a blob, then the query parameter is ignored.',
        ),
        'passports?': type('string[]').describe(
          'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsObjectsObjectId: t.procedure
    .output(
      type({
        'drs_object_id?': 'string',
        'supported_types?': type("'None' | 'BasicAuth' | 'BearerAuth' | 'PassportAuth'")
          .array()
          .describe(
            'An Optional list of support authorization types. More than one can be supported and tried in sequence. Defaults to `None` if empty or missing.',
          ),
        'passport_auth_issuers?': type('string[]').describe(
          "If authorizations contain `PassportAuth` this is a required list of visa issuers (as found in a visa's `iss` claim) that may authorize access to this object. The caller must only provide passports that contain visas from this list. It is strongly recommended that the caller validate that it is appropriate to send the requested passport/visa to the DRS server to mitigate attacks by malicious DRS servers requesting credentials they should not have.",
        ),
        'bearer_auth_issuers?': type('string[]').describe(
          'If authorizations contain `BearerAuth` this is an optional list of issuers that may authorize access to this object. The caller must provide a token from one of these issuers. If this is empty or missing it assumed the caller knows which token to send via other means. It is strongly recommended that the caller validate that it is appropriate to send the requested token to the DRS server to mitigate attacks by malicious DRS servers requesting credentials they should not have.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjects: t.procedure
    .input(
      type({
        'expand?': 'boolean',
        'passports?': type('string[]').describe(
          'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
        ),
        'bulk_object_ids?': type('string[]').describe('An array of ObjectIDs.'),
      }),
    )
    .output(
      type({
        'summary?': type({
          'requested?': type('number.integer').describe('Number of items requested.'),
          'resolved?': type('number.integer').describe('Number of objects resolved.'),
          'unresolved?': type('number.integer').describe('Number of objects not resolved.'),
        }).describe('A summary of what was resolved.'),
        'unresolved_drs_objects?': type(
          type({ 'error_code?': 'number.integer', 'object_ids?': 'string[]' }),
        )
          .array()
          .describe('Error codes for each unresolved drs objects.'),
        'resolved_drs_object?': type(
          Paths1objects1ObjectIdGetResponses200ContentApplication1jsonSchema,
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsObjects: t.procedure
    .input(
      type({ 'bulk_object_ids?': type('string[]').describe('An array of ObjectIDs.') }).describe(
        'The object that contains the DRS object IDs array',
      ),
    )
    .output(
      type({
        'summary?': Paths1objectsPostResponses200ContentApplication1jsonSchemaPropertiesSummary,
        'unresolved_drs_objects?':
          Paths1objectsPostResponses200ContentApplication1jsonSchemaPropertiesUnresolvedDrsObjects,
        'resolved_drs_object?': type(
          Paths1objects1ObjectIdOptionsResponses200ContentApplication1jsonSchema,
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsObjectIdAccessAccessId: t.procedure
    .input(type({ access_id: 'string' }))
    .output(
      type({
        url: type('string').describe(
          'A fully resolvable URL that can be used to fetch the actual object bytes.',
        ),
        'headers?': type('string[]').describe(
          'An optional list of headers to include in the HTTP request to `url`. These headers can be used to provide auth tokens required to fetch the object bytes.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsObjectIdAccessAccessId: t.procedure
    .input(
      type({
        'passports?': type('string[]').describe(
          'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsAccess: t.procedure
    .input(
      type({
        'passports?': 'string[]',
        'bulk_object_access_ids?': type(
          type({
            'bulk_object_id?': type('string').describe('DRS object ID'),
            'bulk_access_ids?': type('string[]').describe('DRS object access ID'),
          }),
        ).array(),
      }).describe('The object that contains object_id/access_id tuples'),
    )
    .output(
      type({
        'summary?': Paths1objectsPostResponses200ContentApplication1jsonSchemaPropertiesSummary,
        'unresolved_drs_objects?':
          Paths1objectsPostResponses200ContentApplication1jsonSchemaPropertiesUnresolvedDrsObjects,
        'resolved_drs_object_access_urls?': type(
          type({
            'drs_object_id?': 'string',
            'drs_access_id?': 'string',
            url: type('string').describe(
              'A fully resolvable URL that can be used to fetch the actual object bytes.',
            ),
            'headers?': type('string[]').describe(
              'An optional list of headers to include in the HTTP request to `url`. These headers can be used to provide auth tokens required to fetch the object bytes.',
            ),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
