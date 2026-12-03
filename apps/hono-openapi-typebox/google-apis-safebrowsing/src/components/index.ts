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

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

export const GoogleSecuritySafebrowsingV4ChecksumSchema = Type.Object(
  {
    sha256: Type.Optional(
      Type.String({
        description:
          'The SHA256 hash of the client state; that is, of the sorted list of all hashes present in the database.',
      }),
    ),
  },
  {
    ref: 'GoogleSecuritySafebrowsingV4Checksum',
    description: "The expected state of a client's local database.",
  },
)

export type GoogleSecuritySafebrowsingV4Checksum = Static<
  typeof GoogleSecuritySafebrowsingV4ChecksumSchema
>

export const GoogleSecuritySafebrowsingV4ClientInfoSchema = Type.Object(
  {
    clientId: Type.Optional(
      Type.String({
        description:
          'A client ID that (hopefully) uniquely identifies the client implementation of the Safe Browsing API.',
      }),
    ),
    clientVersion: Type.Optional(
      Type.String({ description: 'The version of the client implementation.' }),
    ),
  },
  {
    ref: 'GoogleSecuritySafebrowsingV4ClientInfo',
    description: 'The client metadata associated with Safe Browsing API requests.',
  },
)

export type GoogleSecuritySafebrowsingV4ClientInfo = Static<
  typeof GoogleSecuritySafebrowsingV4ClientInfoSchema
>

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraintsSchema =
  Type.Object(
    {
      deviceLocation: Type.Optional(
        Type.String({
          description:
            "A client's physical location, expressed as a ISO 31166-1 alpha-2 region code.",
        }),
      ),
      language: Type.Optional(
        Type.String({
          description:
            'Requests the lists for a specific language. Expects ISO 639 alpha-2 format.',
        }),
      ),
      maxDatabaseEntries: Type.Optional(
        Type.Integer({
          description:
            'Sets the maximum number of entries that the client is willing to have in the local database for the specified list. This should be a power of 2 between 2**10 and 2**20. If zero, no database size limit is set.',
        }),
      ),
      maxUpdateEntries: Type.Optional(
        Type.Integer({
          description:
            'The maximum size in number of entries. The update will not contain more entries than this value. This should be a power of 2 between 2**10 and 2**20. If zero, no update size limit is set.',
        }),
      ),
      region: Type.Optional(
        Type.String({
          description:
            "Requests the list for a specific geographic location. If not set the server may pick that value based on the user's IP address. Expects ISO 3166-1 alpha-2 format.",
        }),
      ),
      supportedCompressions: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('COMPRESSION_TYPE_UNSPECIFIED'),
            Type.Literal('RAW'),
            Type.Literal('RICE'),
          ]),
          { description: 'The compression types supported by the client.' },
        ),
      ),
    },
    {
      ref: 'GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraints',
      description: 'The constraints for this update.',
    },
  )

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraints =
  Static<
    typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraintsSchema
  >

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema =
  Type.Object(
    {
      constraints: Type.Optional(
        GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraintsSchema,
      ),
      platformType: Type.Optional(
        Type.Union(
          [
            Type.Literal('PLATFORM_TYPE_UNSPECIFIED'),
            Type.Literal('WINDOWS'),
            Type.Literal('LINUX'),
            Type.Literal('ANDROID'),
            Type.Literal('OSX'),
            Type.Literal('IOS'),
            Type.Literal('ANY_PLATFORM'),
            Type.Literal('ALL_PLATFORMS'),
            Type.Literal('CHROME'),
          ],
          { description: 'The type of platform at risk by entries present in the list.' },
        ),
      ),
      state: Type.Optional(
        Type.String({
          description:
            'The current state of the client for the requested list (the encrypted client state that was received from the last successful list update).',
        }),
      ),
      threatEntryType: Type.Optional(
        Type.Union(
          [
            Type.Literal('THREAT_ENTRY_TYPE_UNSPECIFIED'),
            Type.Literal('URL'),
            Type.Literal('EXECUTABLE'),
            Type.Literal('IP_RANGE'),
            Type.Literal('CHROME_EXTENSION'),
            Type.Literal('FILENAME'),
            Type.Literal('CERT'),
          ],
          { description: 'The types of entries present in the list.' },
        ),
      ),
      threatType: Type.Optional(
        Type.Union(
          [
            Type.Literal('THREAT_TYPE_UNSPECIFIED'),
            Type.Literal('MALWARE'),
            Type.Literal('SOCIAL_ENGINEERING'),
            Type.Literal('UNWANTED_SOFTWARE'),
            Type.Literal('POTENTIALLY_HARMFUL_APPLICATION'),
            Type.Literal('SOCIAL_ENGINEERING_INTERNAL'),
            Type.Literal('API_ABUSE'),
            Type.Literal('MALICIOUS_BINARY'),
            Type.Literal('CSD_WHITELIST'),
            Type.Literal('CSD_DOWNLOAD_WHITELIST'),
            Type.Literal('CLIENT_INCIDENT'),
            Type.Literal('CLIENT_INCIDENT_WHITELIST'),
            Type.Literal('APK_MALWARE_OFFLINE'),
            Type.Literal('SUBRESOURCE_FILTER'),
            Type.Literal('SUSPICIOUS'),
            Type.Literal('TRICK_TO_BILL'),
            Type.Literal('HIGH_CONFIDENCE_ALLOWLIST'),
            Type.Literal('ACCURACY_TIPS'),
          ],
          { description: 'The type of threat posed by entries present in the list.' },
        ),
      ),
    },
    {
      ref: 'GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequest',
      description: 'A single list update request.',
    },
  )

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequest = Static<
  typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema
>

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestSchema = Type.Object(
  {
    client: Type.Optional(GoogleSecuritySafebrowsingV4ClientInfoSchema),
    listUpdateRequests: Type.Optional(
      Type.Array(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema, {
        description: 'The requested threat list updates.',
      }),
    ),
  },
  {
    ref: 'GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequest',
    description:
      'Describes a Safe Browsing API update request. Clients can request updates for multiple lists in a single request. The server may not respond to all requests, if the server has no updates for that list. NOTE: Field index 2 is unused. NEXT: 5',
  },
)

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequest = Static<
  typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestSchema
>

export const GoogleSecuritySafebrowsingV4RawHashesSchema = Type.Object(
  {
    prefixSize: Type.Optional(
      Type.Integer({
        description:
          'The number of bytes for each prefix encoded below. This field can be anywhere from 4 (shortest prefix) to 32 (full SHA256 hash).',
      }),
    ),
    rawHashes: Type.Optional(
      Type.String({
        description:
          'The hashes, in binary format, concatenated into one long string. Hashes are sorted in lexicographic order. For JSON API users, hashes are base64-encoded.',
      }),
    ),
  },
  {
    ref: 'GoogleSecuritySafebrowsingV4RawHashes',
    description:
      'The uncompressed threat entries in hash format of a particular prefix length. Hashes can be anywhere from 4 to 32 bytes in size. A large majority are 4 bytes, but some hashes are lengthened if they collide with the hash of a popular URL. Used for sending ThreatEntrySet to clients that do not support compression, or when sending non-4-byte hashes to clients that do support compression.',
  },
)

export type GoogleSecuritySafebrowsingV4RawHashes = Static<
  typeof GoogleSecuritySafebrowsingV4RawHashesSchema
>

export const GoogleSecuritySafebrowsingV4RawIndicesSchema = Type.Object(
  {
    indices: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'The indices to remove from a lexicographically-sorted local list.',
      }),
    ),
  },
  {
    ref: 'GoogleSecuritySafebrowsingV4RawIndices',
    description: 'A set of raw indices to remove from a local list.',
  },
)

export type GoogleSecuritySafebrowsingV4RawIndices = Static<
  typeof GoogleSecuritySafebrowsingV4RawIndicesSchema
>

export const GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema = Type.Object(
  {
    encodedData: Type.Optional(
      Type.String({
        description: 'The encoded deltas that are encoded using the Golomb-Rice coder.',
      }),
    ),
    firstValue: Type.Optional(
      Type.String({
        description:
          "The offset of the first entry in the encoded data, or, if only a single integer was encoded, that single integer's value. If the field is empty or missing, assume zero.",
      }),
    ),
    numEntries: Type.Optional(
      Type.Integer({
        description:
          'The number of entries that are delta encoded in the encoded data. If only a single integer was encoded, this will be zero and the single value will be stored in `first_value`.',
      }),
    ),
    riceParameter: Type.Optional(
      Type.Integer({
        description:
          'The Golomb-Rice parameter, which is a number between 2 and 28. This field is missing (that is, zero) if `num_entries` is zero.',
      }),
    ),
  },
  {
    ref: 'GoogleSecuritySafebrowsingV4RiceDeltaEncoding',
    description:
      'The Rice-Golomb encoded data. Used for sending compressed 4-byte hashes or compressed removal indices.',
  },
)

export type GoogleSecuritySafebrowsingV4RiceDeltaEncoding = Static<
  typeof GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema
>

export const GoogleSecuritySafebrowsingV4ThreatEntrySetSchema = Type.Object(
  {
    compressionType: Type.Optional(
      Type.Union(
        [Type.Literal('COMPRESSION_TYPE_UNSPECIFIED'), Type.Literal('RAW'), Type.Literal('RICE')],
        { description: 'The compression type for the entries in this set.' },
      ),
    ),
    rawHashes: Type.Optional(GoogleSecuritySafebrowsingV4RawHashesSchema),
    rawIndices: Type.Optional(GoogleSecuritySafebrowsingV4RawIndicesSchema),
    riceHashes: Type.Optional(GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema),
    riceIndices: Type.Optional(GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema),
  },
  {
    ref: 'GoogleSecuritySafebrowsingV4ThreatEntrySet',
    description: "A set of threats that should be added or removed from a client's local database.",
  },
)

export type GoogleSecuritySafebrowsingV4ThreatEntrySet = Static<
  typeof GoogleSecuritySafebrowsingV4ThreatEntrySetSchema
>

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponseSchema =
  Type.Object(
    {
      additions: Type.Optional(
        Type.Array(GoogleSecuritySafebrowsingV4ThreatEntrySetSchema, {
          description:
            "A set of entries to add to a local threat type's list. Repeated to allow for a combination of compressed and raw data to be sent in a single response.",
        }),
      ),
      checksum: Type.Optional(GoogleSecuritySafebrowsingV4ChecksumSchema),
      newClientState: Type.Optional(
        Type.String({
          description: 'The new client state, in encrypted format. Opaque to clients.',
        }),
      ),
      platformType: Type.Optional(
        Type.Union(
          [
            Type.Literal('PLATFORM_TYPE_UNSPECIFIED'),
            Type.Literal('WINDOWS'),
            Type.Literal('LINUX'),
            Type.Literal('ANDROID'),
            Type.Literal('OSX'),
            Type.Literal('IOS'),
            Type.Literal('ANY_PLATFORM'),
            Type.Literal('ALL_PLATFORMS'),
            Type.Literal('CHROME'),
          ],
          { description: 'The platform type for which data is returned.' },
        ),
      ),
      removals: Type.Optional(
        Type.Array(GoogleSecuritySafebrowsingV4ThreatEntrySetSchema, {
          description:
            "A set of entries to remove from a local threat type's list. In practice, this field is empty or contains exactly one ThreatEntrySet.",
        }),
      ),
      responseType: Type.Optional(
        Type.Union(
          [
            Type.Literal('RESPONSE_TYPE_UNSPECIFIED'),
            Type.Literal('PARTIAL_UPDATE'),
            Type.Literal('FULL_UPDATE'),
          ],
          {
            description:
              'The type of response. This may indicate that an action is required by the client when the response is received.',
          },
        ),
      ),
      threatEntryType: Type.Optional(
        Type.Union(
          [
            Type.Literal('THREAT_ENTRY_TYPE_UNSPECIFIED'),
            Type.Literal('URL'),
            Type.Literal('EXECUTABLE'),
            Type.Literal('IP_RANGE'),
            Type.Literal('CHROME_EXTENSION'),
            Type.Literal('FILENAME'),
            Type.Literal('CERT'),
          ],
          { description: 'The format of the threats.' },
        ),
      ),
      threatType: Type.Optional(
        Type.Union(
          [
            Type.Literal('THREAT_TYPE_UNSPECIFIED'),
            Type.Literal('MALWARE'),
            Type.Literal('SOCIAL_ENGINEERING'),
            Type.Literal('UNWANTED_SOFTWARE'),
            Type.Literal('POTENTIALLY_HARMFUL_APPLICATION'),
            Type.Literal('SOCIAL_ENGINEERING_INTERNAL'),
            Type.Literal('API_ABUSE'),
            Type.Literal('MALICIOUS_BINARY'),
            Type.Literal('CSD_WHITELIST'),
            Type.Literal('CSD_DOWNLOAD_WHITELIST'),
            Type.Literal('CLIENT_INCIDENT'),
            Type.Literal('CLIENT_INCIDENT_WHITELIST'),
            Type.Literal('APK_MALWARE_OFFLINE'),
            Type.Literal('SUBRESOURCE_FILTER'),
            Type.Literal('SUSPICIOUS'),
            Type.Literal('TRICK_TO_BILL'),
            Type.Literal('HIGH_CONFIDENCE_ALLOWLIST'),
            Type.Literal('ACCURACY_TIPS'),
          ],
          { description: 'The threat type for which data is returned.' },
        ),
      ),
    },
    {
      ref: 'GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponse',
      description: 'An update to an individual list.',
    },
  )

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponse = Static<
  typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponseSchema
>

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema = Type.Object(
  {
    listUpdateResponses: Type.Optional(
      Type.Array(
        GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponseSchema,
        {
          description:
            'The list updates requested by the clients. The number of responses here may be less than the number of requests sent by clients. This is the case, for example, if the server has no updates for a particular list.',
        },
      ),
    ),
    minimumWaitDuration: Type.Optional(
      Type.String({
        description:
          'The minimum duration the client must wait before issuing any update request. If this field is not set clients may update as soon as they want.',
      }),
    ),
  },
  { ref: 'GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponse' },
)

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponse = Static<
  typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema
>

export const GoogleSecuritySafebrowsingV4ThreatEntrySchema = Type.Object(
  {
    digest: Type.Optional(
      Type.String({
        description:
          'The digest of an executable in SHA256 format. The API supports both binary and hex digests. For JSON requests, digests are base64-encoded.',
      }),
    ),
    hash: Type.Optional(
      Type.String({
        description:
          'A hash prefix, consisting of the most significant 4-32 bytes of a SHA256 hash. This field is in binary format. For JSON requests, hashes are base64-encoded.',
      }),
    ),
    url: Type.Optional(Type.String({ description: 'A URL.' })),
  },
  {
    ref: 'GoogleSecuritySafebrowsingV4ThreatEntry',
    description:
      'An individual threat; for example, a malicious URL or its hash representation. Only one of these fields should be set.',
  },
)

export type GoogleSecuritySafebrowsingV4ThreatEntry = Static<
  typeof GoogleSecuritySafebrowsingV4ThreatEntrySchema
>

export const GoogleSecuritySafebrowsingV4ThreatInfoSchema = Type.Object(
  {
    platformTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('PLATFORM_TYPE_UNSPECIFIED'),
          Type.Literal('WINDOWS'),
          Type.Literal('LINUX'),
          Type.Literal('ANDROID'),
          Type.Literal('OSX'),
          Type.Literal('IOS'),
          Type.Literal('ANY_PLATFORM'),
          Type.Literal('ALL_PLATFORMS'),
          Type.Literal('CHROME'),
        ]),
        { description: 'The platform types to be checked.' },
      ),
    ),
    threatEntries: Type.Optional(
      Type.Array(GoogleSecuritySafebrowsingV4ThreatEntrySchema, {
        description: 'The threat entries to be checked.',
      }),
    ),
    threatEntryTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('THREAT_ENTRY_TYPE_UNSPECIFIED'),
          Type.Literal('URL'),
          Type.Literal('EXECUTABLE'),
          Type.Literal('IP_RANGE'),
          Type.Literal('CHROME_EXTENSION'),
          Type.Literal('FILENAME'),
          Type.Literal('CERT'),
        ]),
        { description: 'The entry types to be checked.' },
      ),
    ),
    threatTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('THREAT_TYPE_UNSPECIFIED'),
          Type.Literal('MALWARE'),
          Type.Literal('SOCIAL_ENGINEERING'),
          Type.Literal('UNWANTED_SOFTWARE'),
          Type.Literal('POTENTIALLY_HARMFUL_APPLICATION'),
          Type.Literal('SOCIAL_ENGINEERING_INTERNAL'),
          Type.Literal('API_ABUSE'),
          Type.Literal('MALICIOUS_BINARY'),
          Type.Literal('CSD_WHITELIST'),
          Type.Literal('CSD_DOWNLOAD_WHITELIST'),
          Type.Literal('CLIENT_INCIDENT'),
          Type.Literal('CLIENT_INCIDENT_WHITELIST'),
          Type.Literal('APK_MALWARE_OFFLINE'),
          Type.Literal('SUBRESOURCE_FILTER'),
          Type.Literal('SUSPICIOUS'),
          Type.Literal('TRICK_TO_BILL'),
          Type.Literal('HIGH_CONFIDENCE_ALLOWLIST'),
          Type.Literal('ACCURACY_TIPS'),
        ]),
        { description: 'The threat types to be checked.' },
      ),
    ),
  },
  {
    ref: 'GoogleSecuritySafebrowsingV4ThreatInfo',
    description:
      'The information regarding one or more threats that a client submits when checking for matches in threat lists.',
  },
)

export type GoogleSecuritySafebrowsingV4ThreatInfo = Static<
  typeof GoogleSecuritySafebrowsingV4ThreatInfoSchema
>

export const GoogleSecuritySafebrowsingV4FindFullHashesRequestSchema = Type.Object(
  {
    apiClient: Type.Optional(GoogleSecuritySafebrowsingV4ClientInfoSchema),
    client: Type.Optional(GoogleSecuritySafebrowsingV4ClientInfoSchema),
    clientStates: Type.Optional(
      Type.Array(Type.String(), {
        description: "The current client states for each of the client's local threat lists.",
      }),
    ),
    threatInfo: Type.Optional(GoogleSecuritySafebrowsingV4ThreatInfoSchema),
  },
  {
    ref: 'GoogleSecuritySafebrowsingV4FindFullHashesRequest',
    description: 'Request to return full hashes matched by the provided hash prefixes.',
  },
)

export type GoogleSecuritySafebrowsingV4FindFullHashesRequest = Static<
  typeof GoogleSecuritySafebrowsingV4FindFullHashesRequestSchema
>

export const GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntrySchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description: 'The metadata entry key. For JSON requests, the key is base64-encoded.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description: 'The metadata entry value. For JSON requests, the value is base64-encoded.',
      }),
    ),
  },
  {
    ref: 'GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntry',
    description: 'A single metadata entry.',
  },
)

export type GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntry = Static<
  typeof GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntrySchema
>

export const GoogleSecuritySafebrowsingV4ThreatEntryMetadataSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntrySchema, {
        description: 'The metadata entries.',
      }),
    ),
  },
  {
    ref: 'GoogleSecuritySafebrowsingV4ThreatEntryMetadata',
    description:
      'The metadata associated with a specific threat entry. The client is expected to know the metadata key/value pairs associated with each threat type.',
  },
)

export type GoogleSecuritySafebrowsingV4ThreatEntryMetadata = Static<
  typeof GoogleSecuritySafebrowsingV4ThreatEntryMetadataSchema
>

export const GoogleSecuritySafebrowsingV4ThreatMatchSchema = Type.Object(
  {
    cacheDuration: Type.Optional(
      Type.String({
        description:
          'The cache lifetime for the returned match. Clients must not cache this response for more than this duration to avoid false positives.',
      }),
    ),
    platformType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLATFORM_TYPE_UNSPECIFIED'),
          Type.Literal('WINDOWS'),
          Type.Literal('LINUX'),
          Type.Literal('ANDROID'),
          Type.Literal('OSX'),
          Type.Literal('IOS'),
          Type.Literal('ANY_PLATFORM'),
          Type.Literal('ALL_PLATFORMS'),
          Type.Literal('CHROME'),
        ],
        { description: 'The platform type matching this threat.' },
      ),
    ),
    threat: Type.Optional(GoogleSecuritySafebrowsingV4ThreatEntrySchema),
    threatEntryMetadata: Type.Optional(GoogleSecuritySafebrowsingV4ThreatEntryMetadataSchema),
    threatEntryType: Type.Optional(
      Type.Union(
        [
          Type.Literal('THREAT_ENTRY_TYPE_UNSPECIFIED'),
          Type.Literal('URL'),
          Type.Literal('EXECUTABLE'),
          Type.Literal('IP_RANGE'),
          Type.Literal('CHROME_EXTENSION'),
          Type.Literal('FILENAME'),
          Type.Literal('CERT'),
        ],
        { description: 'The threat entry type matching this threat.' },
      ),
    ),
    threatType: Type.Optional(
      Type.Union(
        [
          Type.Literal('THREAT_TYPE_UNSPECIFIED'),
          Type.Literal('MALWARE'),
          Type.Literal('SOCIAL_ENGINEERING'),
          Type.Literal('UNWANTED_SOFTWARE'),
          Type.Literal('POTENTIALLY_HARMFUL_APPLICATION'),
          Type.Literal('SOCIAL_ENGINEERING_INTERNAL'),
          Type.Literal('API_ABUSE'),
          Type.Literal('MALICIOUS_BINARY'),
          Type.Literal('CSD_WHITELIST'),
          Type.Literal('CSD_DOWNLOAD_WHITELIST'),
          Type.Literal('CLIENT_INCIDENT'),
          Type.Literal('CLIENT_INCIDENT_WHITELIST'),
          Type.Literal('APK_MALWARE_OFFLINE'),
          Type.Literal('SUBRESOURCE_FILTER'),
          Type.Literal('SUSPICIOUS'),
          Type.Literal('TRICK_TO_BILL'),
          Type.Literal('HIGH_CONFIDENCE_ALLOWLIST'),
          Type.Literal('ACCURACY_TIPS'),
        ],
        { description: 'The threat type matching this threat.' },
      ),
    ),
  },
  {
    ref: 'GoogleSecuritySafebrowsingV4ThreatMatch',
    description: 'A match when checking a threat entry in the Safe Browsing threat lists.',
  },
)

export type GoogleSecuritySafebrowsingV4ThreatMatch = Static<
  typeof GoogleSecuritySafebrowsingV4ThreatMatchSchema
>

export const GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema = Type.Object(
  {
    matches: Type.Optional(
      Type.Array(GoogleSecuritySafebrowsingV4ThreatMatchSchema, {
        description: 'The full hashes that matched the requested prefixes.',
      }),
    ),
    minimumWaitDuration: Type.Optional(
      Type.String({
        description:
          'The minimum duration the client must wait before issuing any find hashes request. If this field is not set, clients can issue a request as soon as they want.',
      }),
    ),
    negativeCacheDuration: Type.Optional(
      Type.String({
        description:
          'For requested entities that did not match the threat list, how long to cache the response.',
      }),
    ),
  },
  { ref: 'GoogleSecuritySafebrowsingV4FindFullHashesResponse' },
)

export type GoogleSecuritySafebrowsingV4FindFullHashesResponse = Static<
  typeof GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema
>

export const GoogleSecuritySafebrowsingV4FindThreatMatchesRequestSchema = Type.Object(
  {
    client: Type.Optional(GoogleSecuritySafebrowsingV4ClientInfoSchema),
    threatInfo: Type.Optional(GoogleSecuritySafebrowsingV4ThreatInfoSchema),
  },
  {
    ref: 'GoogleSecuritySafebrowsingV4FindThreatMatchesRequest',
    description: 'Request to check entries against lists.',
  },
)

export type GoogleSecuritySafebrowsingV4FindThreatMatchesRequest = Static<
  typeof GoogleSecuritySafebrowsingV4FindThreatMatchesRequestSchema
>

export const GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema = Type.Object(
  {
    matches: Type.Optional(
      Type.Array(GoogleSecuritySafebrowsingV4ThreatMatchSchema, {
        description: 'The threat list matches.',
      }),
    ),
  },
  { ref: 'GoogleSecuritySafebrowsingV4FindThreatMatchesResponse' },
)

export type GoogleSecuritySafebrowsingV4FindThreatMatchesResponse = Static<
  typeof GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema
>

export const GoogleSecuritySafebrowsingV4ThreatListDescriptorSchema = Type.Object(
  {
    platformType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLATFORM_TYPE_UNSPECIFIED'),
          Type.Literal('WINDOWS'),
          Type.Literal('LINUX'),
          Type.Literal('ANDROID'),
          Type.Literal('OSX'),
          Type.Literal('IOS'),
          Type.Literal('ANY_PLATFORM'),
          Type.Literal('ALL_PLATFORMS'),
          Type.Literal('CHROME'),
        ],
        { description: "The platform type targeted by the list's entries." },
      ),
    ),
    threatEntryType: Type.Optional(
      Type.Union(
        [
          Type.Literal('THREAT_ENTRY_TYPE_UNSPECIFIED'),
          Type.Literal('URL'),
          Type.Literal('EXECUTABLE'),
          Type.Literal('IP_RANGE'),
          Type.Literal('CHROME_EXTENSION'),
          Type.Literal('FILENAME'),
          Type.Literal('CERT'),
        ],
        { description: 'The entry types contained in the list.' },
      ),
    ),
    threatType: Type.Optional(
      Type.Union(
        [
          Type.Literal('THREAT_TYPE_UNSPECIFIED'),
          Type.Literal('MALWARE'),
          Type.Literal('SOCIAL_ENGINEERING'),
          Type.Literal('UNWANTED_SOFTWARE'),
          Type.Literal('POTENTIALLY_HARMFUL_APPLICATION'),
          Type.Literal('SOCIAL_ENGINEERING_INTERNAL'),
          Type.Literal('API_ABUSE'),
          Type.Literal('MALICIOUS_BINARY'),
          Type.Literal('CSD_WHITELIST'),
          Type.Literal('CSD_DOWNLOAD_WHITELIST'),
          Type.Literal('CLIENT_INCIDENT'),
          Type.Literal('CLIENT_INCIDENT_WHITELIST'),
          Type.Literal('APK_MALWARE_OFFLINE'),
          Type.Literal('SUBRESOURCE_FILTER'),
          Type.Literal('SUSPICIOUS'),
          Type.Literal('TRICK_TO_BILL'),
          Type.Literal('HIGH_CONFIDENCE_ALLOWLIST'),
          Type.Literal('ACCURACY_TIPS'),
        ],
        { description: "The threat type posed by the list's entries." },
      ),
    ),
  },
  {
    ref: 'GoogleSecuritySafebrowsingV4ThreatListDescriptor',
    description:
      'Describes an individual threat list. A list is defined by three parameters: the type of threat posed, the type of platform targeted by the threat, and the type of entries in the list.',
  },
)

export type GoogleSecuritySafebrowsingV4ThreatListDescriptor = Static<
  typeof GoogleSecuritySafebrowsingV4ThreatListDescriptorSchema
>

export const GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema = Type.Object(
  {
    threatLists: Type.Optional(
      Type.Array(GoogleSecuritySafebrowsingV4ThreatListDescriptorSchema, {
        description: 'The lists available for download by the client.',
      }),
    ),
  },
  { ref: 'GoogleSecuritySafebrowsingV4ListThreatListsResponse' },
)

export type GoogleSecuritySafebrowsingV4ListThreatListsResponse = Static<
  typeof GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema
>

export const GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema = Type.Object(
  {
    referrer: Type.Optional(
      Type.String({
        description: 'Referrer of the resource. Only set if the referrer is available.',
      }),
    ),
    remoteIp: Type.Optional(
      Type.String({
        description: 'The remote IP of the resource in ASCII format. Either IPv4 or IPv6.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('THREAT_SOURCE_TYPE_UNSPECIFIED'),
          Type.Literal('MATCHING_URL'),
          Type.Literal('TAB_URL'),
          Type.Literal('TAB_REDIRECT'),
          Type.Literal('TAB_RESOURCE'),
        ],
        { description: 'The type of source reported.' },
      ),
    ),
    url: Type.Optional(Type.String({ description: 'The URL of the resource.' })),
  },
  {
    ref: 'GoogleSecuritySafebrowsingV4ThreatHitThreatSource',
    description: 'A single resource related to a threat hit.',
  },
)

export type GoogleSecuritySafebrowsingV4ThreatHitThreatSource = Static<
  typeof GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema
>

export const GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema = Type.Object(
  {
    regionCode: Type.Optional(
      Type.String({ description: "The UN M.49 region code associated with the user's location." }),
    ),
    userId: Type.Optional(
      Type.String({ description: 'Unique user identifier defined by the client.' }),
    ),
  },
  {
    ref: 'GoogleSecuritySafebrowsingV4ThreatHitUserInfo',
    description: 'Details about the user that encountered the threat.',
  },
)

export type GoogleSecuritySafebrowsingV4ThreatHitUserInfo = Static<
  typeof GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema
>

export const GoogleSecuritySafebrowsingV4ThreatHitSchema = Type.Object(
  {
    clientInfo: Type.Optional(GoogleSecuritySafebrowsingV4ClientInfoSchema),
    entry: Type.Optional(GoogleSecuritySafebrowsingV4ThreatEntrySchema),
    platformType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLATFORM_TYPE_UNSPECIFIED'),
          Type.Literal('WINDOWS'),
          Type.Literal('LINUX'),
          Type.Literal('ANDROID'),
          Type.Literal('OSX'),
          Type.Literal('IOS'),
          Type.Literal('ANY_PLATFORM'),
          Type.Literal('ALL_PLATFORMS'),
          Type.Literal('CHROME'),
        ],
        { description: 'The platform type reported.' },
      ),
    ),
    resources: Type.Optional(
      Type.Array(GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema, {
        description: 'The resources related to the threat hit.',
      }),
    ),
    threatType: Type.Optional(
      Type.Union(
        [
          Type.Literal('THREAT_TYPE_UNSPECIFIED'),
          Type.Literal('MALWARE'),
          Type.Literal('SOCIAL_ENGINEERING'),
          Type.Literal('UNWANTED_SOFTWARE'),
          Type.Literal('POTENTIALLY_HARMFUL_APPLICATION'),
          Type.Literal('SOCIAL_ENGINEERING_INTERNAL'),
          Type.Literal('API_ABUSE'),
          Type.Literal('MALICIOUS_BINARY'),
          Type.Literal('CSD_WHITELIST'),
          Type.Literal('CSD_DOWNLOAD_WHITELIST'),
          Type.Literal('CLIENT_INCIDENT'),
          Type.Literal('CLIENT_INCIDENT_WHITELIST'),
          Type.Literal('APK_MALWARE_OFFLINE'),
          Type.Literal('SUBRESOURCE_FILTER'),
          Type.Literal('SUSPICIOUS'),
          Type.Literal('TRICK_TO_BILL'),
          Type.Literal('HIGH_CONFIDENCE_ALLOWLIST'),
          Type.Literal('ACCURACY_TIPS'),
        ],
        { description: 'The threat type reported.' },
      ),
    ),
    userInfo: Type.Optional(GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema),
  },
  { ref: 'GoogleSecuritySafebrowsingV4ThreatHit' },
)

export type GoogleSecuritySafebrowsingV4ThreatHit = Static<
  typeof GoogleSecuritySafebrowsingV4ThreatHitSchema
>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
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
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))
