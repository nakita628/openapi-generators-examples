import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleProtobufEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

export const GoogleSecuritySafebrowsingV4ChecksumSchema = type({
  'sha256?': type('string').describe(
    'The SHA256 hash of the client state; that is, of the sorted list of all hashes present in the database.',
  ),
}).describe("The expected state of a client's local database.")

export type GoogleSecuritySafebrowsingV4Checksum =
  typeof GoogleSecuritySafebrowsingV4ChecksumSchema.infer

export const GoogleSecuritySafebrowsingV4ClientInfoSchema = type({
  'clientId?': type('string').describe(
    'A client ID that (hopefully) uniquely identifies the client implementation of the Safe Browsing API.',
  ),
  'clientVersion?': type('string').describe('The version of the client implementation.'),
}).describe('The client metadata associated with Safe Browsing API requests.')

export type GoogleSecuritySafebrowsingV4ClientInfo =
  typeof GoogleSecuritySafebrowsingV4ClientInfoSchema.infer

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraintsSchema =
  type({
    'deviceLocation?': type('string').describe(
      "A client's physical location, expressed as a ISO 31166-1 alpha-2 region code.",
    ),
    'language?': type('string').describe(
      'Requests the lists for a specific language. Expects ISO 639 alpha-2 format.',
    ),
    'maxDatabaseEntries?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe(
      'Sets the maximum number of entries that the client is willing to have in the local database for the specified list. This should be a power of 2 between 2**10 and 2**20. If zero, no database size limit is set.',
    ),
    'maxUpdateEntries?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe(
      'The maximum size in number of entries. The update will not contain more entries than this value. This should be a power of 2 between 2**10 and 2**20. If zero, no update size limit is set.',
    ),
    'region?': type('string').describe(
      "Requests the list for a specific geographic location. If not set the server may pick that value based on the user's IP address. Expects ISO 3166-1 alpha-2 format.",
    ),
    'supportedCompressions?': type("'COMPRESSION_TYPE_UNSPECIFIED' | 'RAW' | 'RICE'")
      .array()
      .describe('The compression types supported by the client.'),
  }).describe('The constraints for this update.')

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraints =
  typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraintsSchema.infer

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema =
  type({
    'constraints?':
      GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraintsSchema.describe(
        'The constraints associated with this request.',
      ),
    'platformType?': type(
      "'PLATFORM_TYPE_UNSPECIFIED' | 'WINDOWS' | 'LINUX' | 'ANDROID' | 'OSX' | 'IOS' | 'ANY_PLATFORM' | 'ALL_PLATFORMS' | 'CHROME'",
    ).describe('The type of platform at risk by entries present in the list.'),
    'state?': type('string').describe(
      'The current state of the client for the requested list (the encrypted client state that was received from the last successful list update).',
    ),
    'threatEntryType?': type(
      "'THREAT_ENTRY_TYPE_UNSPECIFIED' | 'URL' | 'EXECUTABLE' | 'IP_RANGE' | 'CHROME_EXTENSION' | 'FILENAME' | 'CERT'",
    ).describe('The types of entries present in the list.'),
    'threatType?': type
      .enumerated(
        'THREAT_TYPE_UNSPECIFIED',
        'MALWARE',
        'SOCIAL_ENGINEERING',
        'UNWANTED_SOFTWARE',
        'POTENTIALLY_HARMFUL_APPLICATION',
        'SOCIAL_ENGINEERING_INTERNAL',
        'API_ABUSE',
        'MALICIOUS_BINARY',
        'CSD_WHITELIST',
        'CSD_DOWNLOAD_WHITELIST',
        'CLIENT_INCIDENT',
        'CLIENT_INCIDENT_WHITELIST',
        'APK_MALWARE_OFFLINE',
        'SUBRESOURCE_FILTER',
        'SUSPICIOUS',
        'TRICK_TO_BILL',
        'HIGH_CONFIDENCE_ALLOWLIST',
        'ACCURACY_TIPS',
      )
      .describe('The type of threat posed by entries present in the list.'),
  }).describe('A single list update request.')

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequest =
  typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema.infer

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestSchema = type({
  'client?': GoogleSecuritySafebrowsingV4ClientInfoSchema.describe('The client metadata.'),
  'listUpdateRequests?': type(
    GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema,
  )
    .array()
    .describe('The requested threat list updates.'),
}).describe(
  'Describes a Safe Browsing API update request. Clients can request updates for multiple lists in a single request. The server may not respond to all requests, if the server has no updates for that list. NOTE: Field index 2 is unused. NEXT: 5',
)

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequest =
  typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestSchema.infer

export const GoogleSecuritySafebrowsingV4RawHashesSchema = type({
  'prefixSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of bytes for each prefix encoded below. This field can be anywhere from 4 (shortest prefix) to 32 (full SHA256 hash).',
  ),
  'rawHashes?': type('string').describe(
    'The hashes, in binary format, concatenated into one long string. Hashes are sorted in lexicographic order. For JSON API users, hashes are base64-encoded.',
  ),
}).describe(
  'The uncompressed threat entries in hash format of a particular prefix length. Hashes can be anywhere from 4 to 32 bytes in size. A large majority are 4 bytes, but some hashes are lengthened if they collide with the hash of a popular URL. Used for sending ThreatEntrySet to clients that do not support compression, or when sending non-4-byte hashes to clients that do support compression.',
)

export type GoogleSecuritySafebrowsingV4RawHashes =
  typeof GoogleSecuritySafebrowsingV4RawHashesSchema.infer

export const GoogleSecuritySafebrowsingV4RawIndicesSchema = type({
  'indices?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('The indices to remove from a lexicographically-sorted local list.'),
}).describe('A set of raw indices to remove from a local list.')

export type GoogleSecuritySafebrowsingV4RawIndices =
  typeof GoogleSecuritySafebrowsingV4RawIndicesSchema.infer

export const GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema = type({
  'encodedData?': type('string').describe(
    'The encoded deltas that are encoded using the Golomb-Rice coder.',
  ),
  'firstValue?': type('string').describe(
    "The offset of the first entry in the encoded data, or, if only a single integer was encoded, that single integer's value. If the field is empty or missing, assume zero.",
  ),
  'numEntries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of entries that are delta encoded in the encoded data. If only a single integer was encoded, this will be zero and the single value will be stored in `first_value`.',
  ),
  'riceParameter?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Golomb-Rice parameter, which is a number between 2 and 28. This field is missing (that is, zero) if `num_entries` is zero.',
  ),
}).describe(
  'The Rice-Golomb encoded data. Used for sending compressed 4-byte hashes or compressed removal indices.',
)

export type GoogleSecuritySafebrowsingV4RiceDeltaEncoding =
  typeof GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema.infer

export const GoogleSecuritySafebrowsingV4ThreatEntrySetSchema = type({
  'compressionType?': type("'COMPRESSION_TYPE_UNSPECIFIED' | 'RAW' | 'RICE'").describe(
    'The compression type for the entries in this set.',
  ),
  'rawHashes?': GoogleSecuritySafebrowsingV4RawHashesSchema.describe(
    'The raw SHA256-formatted entries.',
  ),
  'rawIndices?': GoogleSecuritySafebrowsingV4RawIndicesSchema.describe(
    'The raw removal indices for a local list.',
  ),
  'riceHashes?': GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema.describe(
    'The encoded 4-byte prefixes of SHA256-formatted entries, using a Golomb-Rice encoding. The hashes are converted to uint32, sorted in ascending order, then delta encoded and stored as encoded_data.',
  ),
  'riceIndices?': GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema.describe(
    'The encoded local, lexicographically-sorted list indices, using a Golomb-Rice encoding. Used for sending compressed removal indices. The removal indices (uint32) are sorted in ascending order, then delta encoded and stored as encoded_data.',
  ),
}).describe("A set of threats that should be added or removed from a client's local database.")

export type GoogleSecuritySafebrowsingV4ThreatEntrySet =
  typeof GoogleSecuritySafebrowsingV4ThreatEntrySetSchema.infer

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponseSchema =
  type({
    'additions?': type(GoogleSecuritySafebrowsingV4ThreatEntrySetSchema)
      .array()
      .describe(
        "A set of entries to add to a local threat type's list. Repeated to allow for a combination of compressed and raw data to be sent in a single response.",
      ),
    'checksum?': GoogleSecuritySafebrowsingV4ChecksumSchema.describe(
      "The expected SHA256 hash of the client state; that is, of the sorted list of all hashes present in the database after applying the provided update. If the client state doesn't match the expected state, the client must disregard this update and retry later.",
    ),
    'newClientState?': type('string').describe(
      'The new client state, in encrypted format. Opaque to clients.',
    ),
    'platformType?': type(
      "'PLATFORM_TYPE_UNSPECIFIED' | 'WINDOWS' | 'LINUX' | 'ANDROID' | 'OSX' | 'IOS' | 'ANY_PLATFORM' | 'ALL_PLATFORMS' | 'CHROME'",
    ).describe('The platform type for which data is returned.'),
    'removals?': type(GoogleSecuritySafebrowsingV4ThreatEntrySetSchema)
      .array()
      .describe(
        "A set of entries to remove from a local threat type's list. In practice, this field is empty or contains exactly one ThreatEntrySet.",
      ),
    'responseType?': type(
      "'RESPONSE_TYPE_UNSPECIFIED' | 'PARTIAL_UPDATE' | 'FULL_UPDATE'",
    ).describe(
      'The type of response. This may indicate that an action is required by the client when the response is received.',
    ),
    'threatEntryType?': type(
      "'THREAT_ENTRY_TYPE_UNSPECIFIED' | 'URL' | 'EXECUTABLE' | 'IP_RANGE' | 'CHROME_EXTENSION' | 'FILENAME' | 'CERT'",
    ).describe('The format of the threats.'),
    'threatType?': type
      .enumerated(
        'THREAT_TYPE_UNSPECIFIED',
        'MALWARE',
        'SOCIAL_ENGINEERING',
        'UNWANTED_SOFTWARE',
        'POTENTIALLY_HARMFUL_APPLICATION',
        'SOCIAL_ENGINEERING_INTERNAL',
        'API_ABUSE',
        'MALICIOUS_BINARY',
        'CSD_WHITELIST',
        'CSD_DOWNLOAD_WHITELIST',
        'CLIENT_INCIDENT',
        'CLIENT_INCIDENT_WHITELIST',
        'APK_MALWARE_OFFLINE',
        'SUBRESOURCE_FILTER',
        'SUSPICIOUS',
        'TRICK_TO_BILL',
        'HIGH_CONFIDENCE_ALLOWLIST',
        'ACCURACY_TIPS',
      )
      .describe('The threat type for which data is returned.'),
  }).describe('An update to an individual list.')

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponse =
  typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponseSchema.infer

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema = type({
  'listUpdateResponses?': type(
    GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponseSchema,
  )
    .array()
    .describe(
      'The list updates requested by the clients. The number of responses here may be less than the number of requests sent by clients. This is the case, for example, if the server has no updates for a particular list.',
    ),
  'minimumWaitDuration?': type('string').describe(
    'The minimum duration the client must wait before issuing any update request. If this field is not set clients may update as soon as they want.',
  ),
})

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponse =
  typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema.infer

export const GoogleSecuritySafebrowsingV4ThreatEntrySchema = type({
  'digest?': type('string').describe(
    'The digest of an executable in SHA256 format. The API supports both binary and hex digests. For JSON requests, digests are base64-encoded.',
  ),
  'hash?': type('string').describe(
    'A hash prefix, consisting of the most significant 4-32 bytes of a SHA256 hash. This field is in binary format. For JSON requests, hashes are base64-encoded.',
  ),
  'url?': type('string').describe('A URL.'),
}).describe(
  'An individual threat; for example, a malicious URL or its hash representation. Only one of these fields should be set.',
)

export type GoogleSecuritySafebrowsingV4ThreatEntry =
  typeof GoogleSecuritySafebrowsingV4ThreatEntrySchema.infer

export const GoogleSecuritySafebrowsingV4ThreatInfoSchema = type({
  'platformTypes?': type(
    "'PLATFORM_TYPE_UNSPECIFIED' | 'WINDOWS' | 'LINUX' | 'ANDROID' | 'OSX' | 'IOS' | 'ANY_PLATFORM' | 'ALL_PLATFORMS' | 'CHROME'",
  )
    .array()
    .describe('The platform types to be checked.'),
  'threatEntries?': type(GoogleSecuritySafebrowsingV4ThreatEntrySchema)
    .array()
    .describe('The threat entries to be checked.'),
  'threatEntryTypes?': type(
    "'THREAT_ENTRY_TYPE_UNSPECIFIED' | 'URL' | 'EXECUTABLE' | 'IP_RANGE' | 'CHROME_EXTENSION' | 'FILENAME' | 'CERT'",
  )
    .array()
    .describe('The entry types to be checked.'),
  'threatTypes?': type(
    type.enumerated(
      'THREAT_TYPE_UNSPECIFIED',
      'MALWARE',
      'SOCIAL_ENGINEERING',
      'UNWANTED_SOFTWARE',
      'POTENTIALLY_HARMFUL_APPLICATION',
      'SOCIAL_ENGINEERING_INTERNAL',
      'API_ABUSE',
      'MALICIOUS_BINARY',
      'CSD_WHITELIST',
      'CSD_DOWNLOAD_WHITELIST',
      'CLIENT_INCIDENT',
      'CLIENT_INCIDENT_WHITELIST',
      'APK_MALWARE_OFFLINE',
      'SUBRESOURCE_FILTER',
      'SUSPICIOUS',
      'TRICK_TO_BILL',
      'HIGH_CONFIDENCE_ALLOWLIST',
      'ACCURACY_TIPS',
    ),
  )
    .array()
    .describe('The threat types to be checked.'),
}).describe(
  'The information regarding one or more threats that a client submits when checking for matches in threat lists.',
)

export type GoogleSecuritySafebrowsingV4ThreatInfo =
  typeof GoogleSecuritySafebrowsingV4ThreatInfoSchema.infer

export const GoogleSecuritySafebrowsingV4FindFullHashesRequestSchema = type({
  'apiClient?': GoogleSecuritySafebrowsingV4ClientInfoSchema.describe(
    "Client metadata associated with callers of higher-level APIs built on top of the client's implementation.",
  ),
  'client?': GoogleSecuritySafebrowsingV4ClientInfoSchema.describe('The client metadata.'),
  'clientStates?': type('string[]').describe(
    "The current client states for each of the client's local threat lists.",
  ),
  'threatInfo?': GoogleSecuritySafebrowsingV4ThreatInfoSchema.describe(
    'The lists and hashes to be checked.',
  ),
}).describe('Request to return full hashes matched by the provided hash prefixes.')

export type GoogleSecuritySafebrowsingV4FindFullHashesRequest =
  typeof GoogleSecuritySafebrowsingV4FindFullHashesRequestSchema.infer

export const GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntrySchema = type({
  'key?': type('string').describe(
    'The metadata entry key. For JSON requests, the key is base64-encoded.',
  ),
  'value?': type('string').describe(
    'The metadata entry value. For JSON requests, the value is base64-encoded.',
  ),
}).describe('A single metadata entry.')

export type GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntry =
  typeof GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntrySchema.infer

export const GoogleSecuritySafebrowsingV4ThreatEntryMetadataSchema = type({
  'entries?': type(GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntrySchema)
    .array()
    .describe('The metadata entries.'),
}).describe(
  'The metadata associated with a specific threat entry. The client is expected to know the metadata key/value pairs associated with each threat type.',
)

export type GoogleSecuritySafebrowsingV4ThreatEntryMetadata =
  typeof GoogleSecuritySafebrowsingV4ThreatEntryMetadataSchema.infer

export const GoogleSecuritySafebrowsingV4ThreatMatchSchema = type({
  'cacheDuration?': type('string').describe(
    'The cache lifetime for the returned match. Clients must not cache this response for more than this duration to avoid false positives.',
  ),
  'platformType?': type(
    "'PLATFORM_TYPE_UNSPECIFIED' | 'WINDOWS' | 'LINUX' | 'ANDROID' | 'OSX' | 'IOS' | 'ANY_PLATFORM' | 'ALL_PLATFORMS' | 'CHROME'",
  ).describe('The platform type matching this threat.'),
  'threat?': GoogleSecuritySafebrowsingV4ThreatEntrySchema.describe(
    'The threat matching this threat.',
  ),
  'threatEntryMetadata?': GoogleSecuritySafebrowsingV4ThreatEntryMetadataSchema.describe(
    'Optional metadata associated with this threat.',
  ),
  'threatEntryType?': type(
    "'THREAT_ENTRY_TYPE_UNSPECIFIED' | 'URL' | 'EXECUTABLE' | 'IP_RANGE' | 'CHROME_EXTENSION' | 'FILENAME' | 'CERT'",
  ).describe('The threat entry type matching this threat.'),
  'threatType?': type
    .enumerated(
      'THREAT_TYPE_UNSPECIFIED',
      'MALWARE',
      'SOCIAL_ENGINEERING',
      'UNWANTED_SOFTWARE',
      'POTENTIALLY_HARMFUL_APPLICATION',
      'SOCIAL_ENGINEERING_INTERNAL',
      'API_ABUSE',
      'MALICIOUS_BINARY',
      'CSD_WHITELIST',
      'CSD_DOWNLOAD_WHITELIST',
      'CLIENT_INCIDENT',
      'CLIENT_INCIDENT_WHITELIST',
      'APK_MALWARE_OFFLINE',
      'SUBRESOURCE_FILTER',
      'SUSPICIOUS',
      'TRICK_TO_BILL',
      'HIGH_CONFIDENCE_ALLOWLIST',
      'ACCURACY_TIPS',
    )
    .describe('The threat type matching this threat.'),
}).describe('A match when checking a threat entry in the Safe Browsing threat lists.')

export type GoogleSecuritySafebrowsingV4ThreatMatch =
  typeof GoogleSecuritySafebrowsingV4ThreatMatchSchema.infer

export const GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema = type({
  'matches?': type(GoogleSecuritySafebrowsingV4ThreatMatchSchema)
    .array()
    .describe('The full hashes that matched the requested prefixes.'),
  'minimumWaitDuration?': type('string').describe(
    'The minimum duration the client must wait before issuing any find hashes request. If this field is not set, clients can issue a request as soon as they want.',
  ),
  'negativeCacheDuration?': type('string').describe(
    'For requested entities that did not match the threat list, how long to cache the response.',
  ),
})

export type GoogleSecuritySafebrowsingV4FindFullHashesResponse =
  typeof GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema.infer

export const GoogleSecuritySafebrowsingV4FindThreatMatchesRequestSchema = type({
  'client?': GoogleSecuritySafebrowsingV4ClientInfoSchema.describe('The client metadata.'),
  'threatInfo?': GoogleSecuritySafebrowsingV4ThreatInfoSchema.describe(
    'The lists and entries to be checked for matches.',
  ),
}).describe('Request to check entries against lists.')

export type GoogleSecuritySafebrowsingV4FindThreatMatchesRequest =
  typeof GoogleSecuritySafebrowsingV4FindThreatMatchesRequestSchema.infer

export const GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema = type({
  'matches?': type(GoogleSecuritySafebrowsingV4ThreatMatchSchema)
    .array()
    .describe('The threat list matches.'),
})

export type GoogleSecuritySafebrowsingV4FindThreatMatchesResponse =
  typeof GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema.infer

export const GoogleSecuritySafebrowsingV4ThreatListDescriptorSchema = type({
  'platformType?': type(
    "'PLATFORM_TYPE_UNSPECIFIED' | 'WINDOWS' | 'LINUX' | 'ANDROID' | 'OSX' | 'IOS' | 'ANY_PLATFORM' | 'ALL_PLATFORMS' | 'CHROME'",
  ).describe("The platform type targeted by the list's entries."),
  'threatEntryType?': type(
    "'THREAT_ENTRY_TYPE_UNSPECIFIED' | 'URL' | 'EXECUTABLE' | 'IP_RANGE' | 'CHROME_EXTENSION' | 'FILENAME' | 'CERT'",
  ).describe('The entry types contained in the list.'),
  'threatType?': type
    .enumerated(
      'THREAT_TYPE_UNSPECIFIED',
      'MALWARE',
      'SOCIAL_ENGINEERING',
      'UNWANTED_SOFTWARE',
      'POTENTIALLY_HARMFUL_APPLICATION',
      'SOCIAL_ENGINEERING_INTERNAL',
      'API_ABUSE',
      'MALICIOUS_BINARY',
      'CSD_WHITELIST',
      'CSD_DOWNLOAD_WHITELIST',
      'CLIENT_INCIDENT',
      'CLIENT_INCIDENT_WHITELIST',
      'APK_MALWARE_OFFLINE',
      'SUBRESOURCE_FILTER',
      'SUSPICIOUS',
      'TRICK_TO_BILL',
      'HIGH_CONFIDENCE_ALLOWLIST',
      'ACCURACY_TIPS',
    )
    .describe("The threat type posed by the list's entries."),
}).describe(
  'Describes an individual threat list. A list is defined by three parameters: the type of threat posed, the type of platform targeted by the threat, and the type of entries in the list.',
)

export type GoogleSecuritySafebrowsingV4ThreatListDescriptor =
  typeof GoogleSecuritySafebrowsingV4ThreatListDescriptorSchema.infer

export const GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema = type({
  'threatLists?': type(GoogleSecuritySafebrowsingV4ThreatListDescriptorSchema)
    .array()
    .describe('The lists available for download by the client.'),
})

export type GoogleSecuritySafebrowsingV4ListThreatListsResponse =
  typeof GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema.infer

export const GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema = type({
  'referrer?': type('string').describe(
    'Referrer of the resource. Only set if the referrer is available.',
  ),
  'remoteIp?': type('string').describe(
    'The remote IP of the resource in ASCII format. Either IPv4 or IPv6.',
  ),
  'type?': type(
    "'THREAT_SOURCE_TYPE_UNSPECIFIED' | 'MATCHING_URL' | 'TAB_URL' | 'TAB_REDIRECT' | 'TAB_RESOURCE'",
  ).describe('The type of source reported.'),
  'url?': type('string').describe('The URL of the resource.'),
}).describe('A single resource related to a threat hit.')

export type GoogleSecuritySafebrowsingV4ThreatHitThreatSource =
  typeof GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema.infer

export const GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema = type({
  'regionCode?': type('string').describe(
    "The UN M.49 region code associated with the user's location.",
  ),
  'userId?': type('string').describe('Unique user identifier defined by the client.'),
}).describe('Details about the user that encountered the threat.')

export type GoogleSecuritySafebrowsingV4ThreatHitUserInfo =
  typeof GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema.infer

export const GoogleSecuritySafebrowsingV4ThreatHitSchema = type({
  'clientInfo?': GoogleSecuritySafebrowsingV4ClientInfoSchema.describe(
    'Client-reported identification.',
  ),
  'entry?': GoogleSecuritySafebrowsingV4ThreatEntrySchema.describe(
    'The threat entry responsible for the hit. Full hash should be reported for hash-based hits.',
  ),
  'platformType?': type(
    "'PLATFORM_TYPE_UNSPECIFIED' | 'WINDOWS' | 'LINUX' | 'ANDROID' | 'OSX' | 'IOS' | 'ANY_PLATFORM' | 'ALL_PLATFORMS' | 'CHROME'",
  ).describe('The platform type reported.'),
  'resources?': type(GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema)
    .array()
    .describe('The resources related to the threat hit.'),
  'threatType?': type
    .enumerated(
      'THREAT_TYPE_UNSPECIFIED',
      'MALWARE',
      'SOCIAL_ENGINEERING',
      'UNWANTED_SOFTWARE',
      'POTENTIALLY_HARMFUL_APPLICATION',
      'SOCIAL_ENGINEERING_INTERNAL',
      'API_ABUSE',
      'MALICIOUS_BINARY',
      'CSD_WHITELIST',
      'CSD_DOWNLOAD_WHITELIST',
      'CLIENT_INCIDENT',
      'CLIENT_INCIDENT_WHITELIST',
      'APK_MALWARE_OFFLINE',
      'SUBRESOURCE_FILTER',
      'SUSPICIOUS',
      'TRICK_TO_BILL',
      'HIGH_CONFIDENCE_ALLOWLIST',
      'ACCURACY_TIPS',
    )
    .describe('The threat type reported.'),
  'userInfo?': GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema.describe(
    'Details about the user that encountered the threat.',
  ),
})

export type GoogleSecuritySafebrowsingV4ThreatHit =
  typeof GoogleSecuritySafebrowsingV4ThreatHitSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const getV4EncodedFullHashesEncodedRequestHandler = defineHandler({
  param: { '~standard': type({ encodedRequest: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'clientId?': 'string',
      'clientVersion?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema['~standard'] },
})

export const getV4EncodedUpdatesEncodedRequestHandler = defineHandler({
  param: { '~standard': type({ encodedRequest: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'clientId?': 'string',
      'clientVersion?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema['~standard'],
  },
})

export const postV4FullHashesFindHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleSecuritySafebrowsingV4FindFullHashesRequestSchema['~standard'] },
  response: { '~standard': GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema['~standard'] },
})

export const postV4ThreatHitsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleSecuritySafebrowsingV4ThreatHitSchema['~standard'] },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV4ThreatListUpdatesFetchHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema['~standard'],
  },
})

export const getV4ThreatListsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema['~standard'] },
})

export const postV4ThreatMatchesFindHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleSecuritySafebrowsingV4FindThreatMatchesRequestSchema['~standard'] },
  response: {
    '~standard': GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema['~standard'],
  },
})
