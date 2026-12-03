import { t, type UnwrapSchema } from 'elysia'

export const ObjectsModel = {
  GetObjectParams: t.Object({ object_id: t.String() }),
  GetObjectResponse200: t.Object({
    id: t.String({ description: 'An identifier unique to this `DrsObject`' }),
    name: t.Optional(
      t.String({
        description:
          'A string that can be used to name a `DrsObject`.\nThis string is made up of uppercase and lowercase letters, decimal digits, hyphen, period, and underscore [A-Za-z0-9.-_]. See http://pubs.opengroup.org/onlinepubs/9699919799/basedefs/V1_chap03.html#tag_03_282[portable filenames].',
      }),
    ),
    self_uri: t.String({
      example: 'drs://drs.example.org/314159',
      description:
        'A drs:// hostname-based URI, as defined in the DRS documentation, that tells clients how to access this object.\nThe intent of this field is to make DRS objects self-contained, and therefore easier for clients to store and pass around.  For example, if you arrive at this DRS JSON by resolving a compact identifier-based DRS URI, the `self_uri` presents you with a hostname and properly encoded DRS ID for use in subsequent `access` endpoint calls.',
    }),
    size: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'For blobs, the blob size in bytes.\nFor bundles, the cumulative size, in bytes, of items in the `contents` field.',
    }),
    created_time: t.Date({
      description:
        'Timestamp of content creation in RFC3339.\n(This is the creation time of the underlying content, not of the JSON object.)',
    }),
    updated_time: t.Optional(
      t.Date({
        description:
          'Timestamp of content update in RFC3339, identical to `created_time` in systems that do not support updates. (This is the update time of the underlying content, not of the JSON object.)',
      }),
    ),
    version: t.Optional(
      t.String({
        description:
          'A string representing a version.\n(Some systems may use checksum, a RFC3339 timestamp, or an incrementing version number.)',
      }),
    ),
    mime_type: t.Optional(
      t.String({
        example: 'application/json',
        description: 'A string providing the mime-type of the `DrsObject`.',
      }),
    ),
    checksums: t.Array(
      t.Object({
        checksum: t.String({ description: 'The hex-string encoded checksum for the data' }),
        type: t.String({
          example: 'sha-256',
          description:
            "The digest method used to create the checksum.\nThe value (e.g. `sha-256`) SHOULD be listed as `Hash Name String` in the https://www.iana.org/assignments/named-information/named-information.xhtml#hash-alg[IANA Named Information Hash Algorithm Registry]. Other values MAY be used, as long as implementors are aware of the issues discussed in https://tools.ietf.org/html/rfc6920#section-9.4[RFC6920].\nGA4GH may provide more explicit guidance for use of non-IANA-registered algorithms in the future. Until then, if implementers do choose such an algorithm (e.g. because it's implemented by their storage provider), they SHOULD use an existing standard `type` value such as `md5`, `etag`, `crc32c`, `trunc512`, or `sha1`.",
        }),
      }),
      {
        minItems: 1,
        description:
          'The checksum of the `DrsObject`. At least one checksum must be provided.\nFor blobs, the checksum is computed over the bytes in the blob.\nFor bundles, the checksum is computed over a sorted concatenation of the checksums of its top-level contained objects (not recursive, names not included). The list of checksums is sorted alphabetically (hex-code) before concatenation and a further checksum is performed on the concatenated checksum value.\nFor example, if a bundle contains blobs with the following checksums:\nmd5(blob1) = 72794b6d\nmd5(blob2) = 5e089d29\nThen the checksum of the bundle is:\nmd5( concat( sort( md5(blob1), md5(blob2) ) ) )\n= md5( concat( sort( 72794b6d, 5e089d29 ) ) )\n= md5( concat( 5e089d29, 72794b6d ) )\n= md5( 5e089d2972794b6d )\n= f7a29a04',
      },
    ),
    access_methods: t.Optional(
      t.Array(
        t.Object({
          type: t.UnionEnum(['s3', 'gs', 'ftp', 'gsiftp', 'globus', 'htsget', 'https', 'file'], {
            description: 'Type of the access method.',
            default: undefined,
          }),
          access_url: t.Optional(t.Intersect([t.Unknown(), t.Unknown()])),
          access_id: t.Optional(
            t.String({
              description:
                'An arbitrary string to be passed to the `/access` method to get an `AccessURL`. This string must be unique within the scope of a single object. Note that at least one of `access_url` and `access_id` must be provided.',
            }),
          ),
          cloud: t.Optional(
            t.String({
              example: 'aws, gcp, or azure',
              description:
                'Name of the cloud service provider that the object belongs to. If the cloud service is Amazon Web Services, Google Cloud Platform or Azure the values should be `aws`, `gcp`, or `azure` respectively.',
            }),
          ),
          region: t.Optional(
            t.String({
              example: 'us-east-1',
              description:
                'Name of the region in the cloud service provider that the object belongs to.',
            }),
          ),
          available: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Availablity of file in the cloud. This label defines if this file is immediately accessible via DRS. Any delay or requirement of thawing mechanism if the file is in offline/archival storage is classified as false, meaning it is unavailable.',
            }),
          ),
          authorizations: t.Optional(t.Intersect([t.Unknown(), t.Unknown()])),
        }),
        {
          minItems: 1,
          description:
            'The list of access methods that can be used to fetch the `DrsObject`.\nRequired for single blobs; optional for bundles.',
        },
      ),
    ),
    contents: t.Optional(
      t.Array(
        t.Object({
          name: t.String({
            description:
              'A name declared by the bundle author that must be used when materialising this object, overriding any name directly associated with the object itself. The name must be unique within the containing bundle. This string is made up of uppercase and lowercase letters, decimal digits, hyphen, period, and underscore [A-Za-z0-9.-_]. See http://pubs.opengroup.org/onlinepubs/9699919799/basedefs/V1_chap03.html#tag_03_282[portable filenames].',
          }),
          id: t.Optional(
            t.String({
              description:
                'A DRS identifier of a `DrsObject` (either a single blob or a nested bundle). If this ContentsObject is an object within a nested bundle, then the id is optional. Otherwise, the id is required.',
            }),
          ),
          drs_uri: t.Optional(
            t.Array(t.String(), {
              example: 'drs://drs.example.org/314159',
              description:
                'A list of full DRS identifier URI paths that may be used to obtain the object. These URIs may be external to this DRS instance.',
            }),
          ),
          contents: t.Optional(
            t.Array(t.Unknown(), {
              description:
                'If this ContentsObject describes a nested bundle and the caller specified "?expand=true" on the request, then this contents array must be present and describe the objects within the nested bundle.',
            }),
          ),
        }),
        {
          description:
            'If not set, this `DrsObject` is a single blob.\nIf set, this `DrsObject` is a bundle containing the listed `ContentsObject` s (some of which may be further nested).',
        },
      ),
    ),
    description: t.Optional(
      t.String({ description: 'A human readable description of the `DrsObject`.' }),
    ),
    aliases: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of strings that can be used to find other metadata about this `DrsObject` from external metadata sources. These aliases can be used to represent secondary accession numbers or external GUIDs.',
      }),
    ),
  }),
  PostObjectBody: t.Object({
    expand: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If false and the object_id refers to a bundle, then the ContentsObject array contains only those objects directly contained in the bundle. That is, if the bundle contains other bundles, those other bundles are not recursively included in the result.\nIf true and the object_id refers to a bundle, then the entire set of objects in the bundle is expanded. That is, if the bundle contains other bundles, then those other bundles are recursively expanded and included in the result. Recursion continues through the entire sub-tree of the bundle.\nIf the object_id refers to a blob, then the query parameter is ignored.',
      }),
    ),
    passports: t.Optional(
      t.Array(
        t.String({
          example:
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
        }),
        {
          description:
            'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
        },
      ),
    ),
  }),
  OptionsObjectResponse200: t.Object({
    drs_object_id: t.Optional(t.String()),
    supported_types: t.Optional(
      t.Array(
        t.UnionEnum(['None', 'BasicAuth', 'BearerAuth', 'PassportAuth'], { default: undefined }),
        {
          description:
            'An Optional list of support authorization types. More than one can be supported and tried in sequence. Defaults to `None` if empty or missing.',
        },
      ),
    ),
    passport_auth_issuers: t.Optional(
      t.Array(t.String(), {
        description:
          "If authorizations contain `PassportAuth` this is a required list of visa issuers (as found in a visa's `iss` claim) that may authorize access to this object. The caller must only provide passports that contain visas from this list. It is strongly recommended that the caller validate that it is appropriate to send the requested passport/visa to the DRS server to mitigate attacks by malicious DRS servers requesting credentials they should not have.",
      }),
    ),
    bearer_auth_issuers: t.Optional(
      t.Array(t.String(), {
        description:
          'If authorizations contain `BearerAuth` this is an optional list of issuers that may authorize access to this object. The caller must provide a token from one of these issuers. If this is empty or missing it assumed the caller knows which token to send via other means. It is strongly recommended that the caller validate that it is appropriate to send the requested token to the DRS server to mitigate attacks by malicious DRS servers requesting credentials they should not have.',
      }),
    ),
  }),
  GetBulkObjectsQuery: t.Object({ expand: t.Optional(t.Boolean()) }),
  GetBulkObjectsBody: t.Object(
    {
      passports: t.Optional(
        t.Array(
          t.String({
            example:
              'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
          }),
          {
            description:
              'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
          },
        ),
      ),
      bulk_object_ids: t.Optional(t.Array(t.String(), { description: 'An array of ObjectIDs.' })),
    },
    { description: 'The object that contains the DRS object IDs array' },
  ),
  GetBulkObjectsResponse200: t.Object({
    summary: t.Optional(
      t.Object(
        {
          requested: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Number of items requested.' }),
          ),
          resolved: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Number of objects resolved.' }),
          ),
          unresolved: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of objects not resolved.',
            }),
          ),
        },
        { description: 'A summary of what was resolved.' },
      ),
    ),
    unresolved_drs_objects: t.Optional(
      t.Array(
        t.Object({
          error_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          object_ids: t.Optional(t.Array(t.String())),
        }),
        { description: 'Error codes for each unresolved drs objects.' },
      ),
    ),
    resolved_drs_object: t.Optional(t.Array(t.Unknown())),
  }),
  GetBulkObjectsResponse400: t.Object(
    {
      msg: t.Optional(t.String({ description: 'A detailed error message.' })),
      status_code: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The integer representing the HTTP status code (e.g. 200, 404).',
        }),
      ),
    },
    { description: 'An object that can optionally include information about the error.' },
  ),
  GetBulkObjectsResponse401: t.Unknown(),
  GetBulkObjectsResponse403: t.Unknown(),
  GetBulkObjectsResponse404: t.Unknown(),
  GetBulkObjectsResponse413: t.Unknown(),
  GetBulkObjectsResponse500: t.Unknown(),
  OptionsBulkObjectBody: t.Object(
    { bulk_object_ids: t.Optional(t.Array(t.String(), { description: 'An array of ObjectIDs.' })) },
    { description: 'The object that contains the DRS object IDs array' },
  ),
  OptionsBulkObjectResponse200: t.Object({
    summary: t.Optional(t.Unknown()),
    unresolved_drs_objects: t.Optional(t.Unknown()),
    resolved_drs_object: t.Optional(t.Array(t.Unknown())),
  }),
  GetAccessURLParams: t.Object({ access_id: t.String() }),
  GetAccessURLResponse200: t.Object({
    url: t.String({
      description: 'A fully resolvable URL that can be used to fetch the actual object bytes.',
    }),
    headers: t.Optional(
      t.Array(t.String(), {
        example: 'Authorization: Basic Z2E0Z2g6ZHJz',
        description:
          'An optional list of headers to include in the HTTP request to `url`. These headers can be used to provide auth tokens required to fetch the object bytes.',
      }),
    ),
  }),
  PostAccessURLBody: t.Object({
    passports: t.Optional(
      t.Array(
        t.String({
          example:
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
        }),
        {
          description:
            'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
        },
      ),
    ),
  }),
  GetBulkAccessURLBody: t.Object(
    {
      passports: t.Optional(t.Array(t.String())),
      bulk_object_access_ids: t.Optional(
        t.Array(
          t.Object({
            bulk_object_id: t.Optional(t.String({ description: 'DRS object ID' })),
            bulk_access_ids: t.Optional(
              t.Array(t.String(), { description: 'DRS object access ID' }),
            ),
          }),
        ),
      ),
    },
    { description: 'The object that contains object_id/access_id tuples' },
  ),
  GetBulkAccessURLResponse200: t.Object({
    summary: t.Optional(t.Unknown()),
    unresolved_drs_objects: t.Optional(t.Unknown()),
    resolved_drs_object_access_urls: t.Optional(
      t.Array(
        t.Object({
          drs_object_id: t.Optional(t.String()),
          drs_access_id: t.Optional(t.String()),
          url: t.String({
            description:
              'A fully resolvable URL that can be used to fetch the actual object bytes.',
          }),
          headers: t.Optional(
            t.Array(t.String(), {
              example: 'Authorization: Basic Z2E0Z2g6ZHJz',
              description:
                'An optional list of headers to include in the HTTP request to `url`. These headers can be used to provide auth tokens required to fetch the object bytes.',
            }),
          ),
        }),
      ),
    ),
  }),
  GetBulkAccessURLResponse404: t.Unknown(),
} as const

export type ObjectsModel = {
  [k in keyof typeof ObjectsModel]: UnwrapSchema<(typeof ObjectsModel)[k]>
}
