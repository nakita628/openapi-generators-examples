import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleProtobufEmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

export const GoogleSecuritySafebrowsingV4ChecksumSchema = v.pipe(
  v.partial(
    v.object({
      sha256: v.pipe(
        v.string(),
        v.description(
          'The SHA256 hash of the client state; that is, of the sorted list of all hashes present in the database.',
        ),
      ),
    }),
  ),
  v.description("The expected state of a client's local database."),
)

export type GoogleSecuritySafebrowsingV4Checksum = v.InferOutput<
  typeof GoogleSecuritySafebrowsingV4ChecksumSchema
>

export const GoogleSecuritySafebrowsingV4ClientInfoSchema = v.pipe(
  v.partial(
    v.object({
      clientId: v.pipe(
        v.string(),
        v.description(
          'A client ID that (hopefully) uniquely identifies the client implementation of the Safe Browsing API.',
        ),
      ),
      clientVersion: v.pipe(v.string(), v.description('The version of the client implementation.')),
    }),
  ),
  v.description('The client metadata associated with Safe Browsing API requests.'),
)

export type GoogleSecuritySafebrowsingV4ClientInfo = v.InferOutput<
  typeof GoogleSecuritySafebrowsingV4ClientInfoSchema
>

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraintsSchema =
  v.pipe(
    v.partial(
      v.object({
        deviceLocation: v.pipe(
          v.string(),
          v.description(
            "A client's physical location, expressed as a ISO 31166-1 alpha-2 region code.",
          ),
        ),
        language: v.pipe(
          v.string(),
          v.description(
            'Requests the lists for a specific language. Expects ISO 639 alpha-2 format.',
          ),
        ),
        maxDatabaseEntries: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Sets the maximum number of entries that the client is willing to have in the local database for the specified list. This should be a power of 2 between 2**10 and 2**20. If zero, no database size limit is set.',
          ),
        ),
        maxUpdateEntries: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The maximum size in number of entries. The update will not contain more entries than this value. This should be a power of 2 between 2**10 and 2**20. If zero, no update size limit is set.',
          ),
        ),
        region: v.pipe(
          v.string(),
          v.description(
            "Requests the list for a specific geographic location. If not set the server may pick that value based on the user's IP address. Expects ISO 3166-1 alpha-2 format.",
          ),
        ),
        supportedCompressions: v.pipe(
          v.array(v.picklist(['COMPRESSION_TYPE_UNSPECIFIED', 'RAW', 'RICE'])),
          v.description('The compression types supported by the client.'),
        ),
      }),
    ),
    v.description('The constraints for this update.'),
  )

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraints =
  v.InferOutput<
    typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraintsSchema
  >

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema =
  v.pipe(
    v.partial(
      v.object({
        constraints: v.pipe(
          GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraintsSchema,
          v.description('The constraints associated with this request.'),
        ),
        platformType: v.pipe(
          v.picklist([
            'PLATFORM_TYPE_UNSPECIFIED',
            'WINDOWS',
            'LINUX',
            'ANDROID',
            'OSX',
            'IOS',
            'ANY_PLATFORM',
            'ALL_PLATFORMS',
            'CHROME',
          ]),
          v.description('The type of platform at risk by entries present in the list.'),
        ),
        state: v.pipe(
          v.string(),
          v.description(
            'The current state of the client for the requested list (the encrypted client state that was received from the last successful list update).',
          ),
        ),
        threatEntryType: v.pipe(
          v.picklist([
            'THREAT_ENTRY_TYPE_UNSPECIFIED',
            'URL',
            'EXECUTABLE',
            'IP_RANGE',
            'CHROME_EXTENSION',
            'FILENAME',
            'CERT',
          ]),
          v.description('The types of entries present in the list.'),
        ),
        threatType: v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of threat posed by entries present in the list.'),
        ),
      }),
    ),
    v.description('A single list update request.'),
  )

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequest =
  v.InferOutput<
    typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema
  >

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestSchema = v.pipe(
  v.partial(
    v.object({
      client: v.pipe(
        GoogleSecuritySafebrowsingV4ClientInfoSchema,
        v.description('The client metadata.'),
      ),
      listUpdateRequests: v.pipe(
        v.array(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema),
        v.description('The requested threat list updates.'),
      ),
    }),
  ),
  v.description(
    'Describes a Safe Browsing API update request. Clients can request updates for multiple lists in a single request. The server may not respond to all requests, if the server has no updates for that list. NOTE: Field index 2 is unused. NEXT: 5',
  ),
)

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequest = v.InferOutput<
  typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestSchema
>

export const GoogleSecuritySafebrowsingV4RawHashesSchema = v.pipe(
  v.partial(
    v.object({
      prefixSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of bytes for each prefix encoded below. This field can be anywhere from 4 (shortest prefix) to 32 (full SHA256 hash).',
        ),
      ),
      rawHashes: v.pipe(
        v.string(),
        v.description(
          'The hashes, in binary format, concatenated into one long string. Hashes are sorted in lexicographic order. For JSON API users, hashes are base64-encoded.',
        ),
      ),
    }),
  ),
  v.description(
    'The uncompressed threat entries in hash format of a particular prefix length. Hashes can be anywhere from 4 to 32 bytes in size. A large majority are 4 bytes, but some hashes are lengthened if they collide with the hash of a popular URL. Used for sending ThreatEntrySet to clients that do not support compression, or when sending non-4-byte hashes to clients that do support compression.',
  ),
)

export type GoogleSecuritySafebrowsingV4RawHashes = v.InferOutput<
  typeof GoogleSecuritySafebrowsingV4RawHashesSchema
>

export const GoogleSecuritySafebrowsingV4RawIndicesSchema = v.pipe(
  v.partial(
    v.object({
      indices: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description('The indices to remove from a lexicographically-sorted local list.'),
      ),
    }),
  ),
  v.description('A set of raw indices to remove from a local list.'),
)

export type GoogleSecuritySafebrowsingV4RawIndices = v.InferOutput<
  typeof GoogleSecuritySafebrowsingV4RawIndicesSchema
>

export const GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema = v.pipe(
  v.partial(
    v.object({
      encodedData: v.pipe(
        v.string(),
        v.description('The encoded deltas that are encoded using the Golomb-Rice coder.'),
      ),
      firstValue: v.pipe(
        v.string(),
        v.description(
          "The offset of the first entry in the encoded data, or, if only a single integer was encoded, that single integer's value. If the field is empty or missing, assume zero.",
        ),
      ),
      numEntries: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of entries that are delta encoded in the encoded data. If only a single integer was encoded, this will be zero and the single value will be stored in `first_value`.',
        ),
      ),
      riceParameter: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The Golomb-Rice parameter, which is a number between 2 and 28. This field is missing (that is, zero) if `num_entries` is zero.',
        ),
      ),
    }),
  ),
  v.description(
    'The Rice-Golomb encoded data. Used for sending compressed 4-byte hashes or compressed removal indices.',
  ),
)

export type GoogleSecuritySafebrowsingV4RiceDeltaEncoding = v.InferOutput<
  typeof GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema
>

export const GoogleSecuritySafebrowsingV4ThreatEntrySetSchema = v.pipe(
  v.partial(
    v.object({
      compressionType: v.pipe(
        v.picklist(['COMPRESSION_TYPE_UNSPECIFIED', 'RAW', 'RICE']),
        v.description('The compression type for the entries in this set.'),
      ),
      rawHashes: v.pipe(
        GoogleSecuritySafebrowsingV4RawHashesSchema,
        v.description('The raw SHA256-formatted entries.'),
      ),
      rawIndices: v.pipe(
        GoogleSecuritySafebrowsingV4RawIndicesSchema,
        v.description('The raw removal indices for a local list.'),
      ),
      riceHashes: v.pipe(
        GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema,
        v.description(
          'The encoded 4-byte prefixes of SHA256-formatted entries, using a Golomb-Rice encoding. The hashes are converted to uint32, sorted in ascending order, then delta encoded and stored as encoded_data.',
        ),
      ),
      riceIndices: v.pipe(
        GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema,
        v.description(
          'The encoded local, lexicographically-sorted list indices, using a Golomb-Rice encoding. Used for sending compressed removal indices. The removal indices (uint32) are sorted in ascending order, then delta encoded and stored as encoded_data.',
        ),
      ),
    }),
  ),
  v.description("A set of threats that should be added or removed from a client's local database."),
)

export type GoogleSecuritySafebrowsingV4ThreatEntrySet = v.InferOutput<
  typeof GoogleSecuritySafebrowsingV4ThreatEntrySetSchema
>

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponseSchema =
  v.pipe(
    v.partial(
      v.object({
        additions: v.pipe(
          v.array(GoogleSecuritySafebrowsingV4ThreatEntrySetSchema),
          v.description(
            "A set of entries to add to a local threat type's list. Repeated to allow for a combination of compressed and raw data to be sent in a single response.",
          ),
        ),
        checksum: v.pipe(
          GoogleSecuritySafebrowsingV4ChecksumSchema,
          v.description(
            "The expected SHA256 hash of the client state; that is, of the sorted list of all hashes present in the database after applying the provided update. If the client state doesn't match the expected state, the client must disregard this update and retry later.",
          ),
        ),
        newClientState: v.pipe(
          v.string(),
          v.description('The new client state, in encrypted format. Opaque to clients.'),
        ),
        platformType: v.pipe(
          v.picklist([
            'PLATFORM_TYPE_UNSPECIFIED',
            'WINDOWS',
            'LINUX',
            'ANDROID',
            'OSX',
            'IOS',
            'ANY_PLATFORM',
            'ALL_PLATFORMS',
            'CHROME',
          ]),
          v.description('The platform type for which data is returned.'),
        ),
        removals: v.pipe(
          v.array(GoogleSecuritySafebrowsingV4ThreatEntrySetSchema),
          v.description(
            "A set of entries to remove from a local threat type's list. In practice, this field is empty or contains exactly one ThreatEntrySet.",
          ),
        ),
        responseType: v.pipe(
          v.picklist(['RESPONSE_TYPE_UNSPECIFIED', 'PARTIAL_UPDATE', 'FULL_UPDATE']),
          v.description(
            'The type of response. This may indicate that an action is required by the client when the response is received.',
          ),
        ),
        threatEntryType: v.pipe(
          v.picklist([
            'THREAT_ENTRY_TYPE_UNSPECIFIED',
            'URL',
            'EXECUTABLE',
            'IP_RANGE',
            'CHROME_EXTENSION',
            'FILENAME',
            'CERT',
          ]),
          v.description('The format of the threats.'),
        ),
        threatType: v.pipe(
          v.picklist([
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
          ]),
          v.description('The threat type for which data is returned.'),
        ),
      }),
    ),
    v.description('An update to an individual list.'),
  )

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponse =
  v.InferOutput<
    typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponseSchema
  >

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema = v.partial(
  v.object({
    listUpdateResponses: v.pipe(
      v.array(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponseSchema),
      v.description(
        'The list updates requested by the clients. The number of responses here may be less than the number of requests sent by clients. This is the case, for example, if the server has no updates for a particular list.',
      ),
    ),
    minimumWaitDuration: v.pipe(
      v.string(),
      v.description(
        'The minimum duration the client must wait before issuing any update request. If this field is not set clients may update as soon as they want.',
      ),
    ),
  }),
)

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponse = v.InferOutput<
  typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema
>

export const GoogleSecuritySafebrowsingV4ThreatEntrySchema = v.pipe(
  v.partial(
    v.object({
      digest: v.pipe(
        v.string(),
        v.description(
          'The digest of an executable in SHA256 format. The API supports both binary and hex digests. For JSON requests, digests are base64-encoded.',
        ),
      ),
      hash: v.pipe(
        v.string(),
        v.description(
          'A hash prefix, consisting of the most significant 4-32 bytes of a SHA256 hash. This field is in binary format. For JSON requests, hashes are base64-encoded.',
        ),
      ),
      url: v.pipe(v.string(), v.description('A URL.')),
    }),
  ),
  v.description(
    'An individual threat; for example, a malicious URL or its hash representation. Only one of these fields should be set.',
  ),
)

export type GoogleSecuritySafebrowsingV4ThreatEntry = v.InferOutput<
  typeof GoogleSecuritySafebrowsingV4ThreatEntrySchema
>

export const GoogleSecuritySafebrowsingV4ThreatInfoSchema = v.pipe(
  v.partial(
    v.object({
      platformTypes: v.pipe(
        v.array(
          v.picklist([
            'PLATFORM_TYPE_UNSPECIFIED',
            'WINDOWS',
            'LINUX',
            'ANDROID',
            'OSX',
            'IOS',
            'ANY_PLATFORM',
            'ALL_PLATFORMS',
            'CHROME',
          ]),
        ),
        v.description('The platform types to be checked.'),
      ),
      threatEntries: v.pipe(
        v.array(GoogleSecuritySafebrowsingV4ThreatEntrySchema),
        v.description('The threat entries to be checked.'),
      ),
      threatEntryTypes: v.pipe(
        v.array(
          v.picklist([
            'THREAT_ENTRY_TYPE_UNSPECIFIED',
            'URL',
            'EXECUTABLE',
            'IP_RANGE',
            'CHROME_EXTENSION',
            'FILENAME',
            'CERT',
          ]),
        ),
        v.description('The entry types to be checked.'),
      ),
      threatTypes: v.pipe(
        v.array(
          v.picklist([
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
          ]),
        ),
        v.description('The threat types to be checked.'),
      ),
    }),
  ),
  v.description(
    'The information regarding one or more threats that a client submits when checking for matches in threat lists.',
  ),
)

export type GoogleSecuritySafebrowsingV4ThreatInfo = v.InferOutput<
  typeof GoogleSecuritySafebrowsingV4ThreatInfoSchema
>

export const GoogleSecuritySafebrowsingV4FindFullHashesRequestSchema = v.pipe(
  v.partial(
    v.object({
      apiClient: v.pipe(
        GoogleSecuritySafebrowsingV4ClientInfoSchema,
        v.description(
          "Client metadata associated with callers of higher-level APIs built on top of the client's implementation.",
        ),
      ),
      client: v.pipe(
        GoogleSecuritySafebrowsingV4ClientInfoSchema,
        v.description('The client metadata.'),
      ),
      clientStates: v.pipe(
        v.array(v.string()),
        v.description("The current client states for each of the client's local threat lists."),
      ),
      threatInfo: v.pipe(
        GoogleSecuritySafebrowsingV4ThreatInfoSchema,
        v.description('The lists and hashes to be checked.'),
      ),
    }),
  ),
  v.description('Request to return full hashes matched by the provided hash prefixes.'),
)

export type GoogleSecuritySafebrowsingV4FindFullHashesRequest = v.InferOutput<
  typeof GoogleSecuritySafebrowsingV4FindFullHashesRequestSchema
>

export const GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntrySchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(
        v.string(),
        v.description('The metadata entry key. For JSON requests, the key is base64-encoded.'),
      ),
      value: v.pipe(
        v.string(),
        v.description('The metadata entry value. For JSON requests, the value is base64-encoded.'),
      ),
    }),
  ),
  v.description('A single metadata entry.'),
)

export type GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntry = v.InferOutput<
  typeof GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntrySchema
>

export const GoogleSecuritySafebrowsingV4ThreatEntryMetadataSchema = v.pipe(
  v.partial(
    v.object({
      entries: v.pipe(
        v.array(GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntrySchema),
        v.description('The metadata entries.'),
      ),
    }),
  ),
  v.description(
    'The metadata associated with a specific threat entry. The client is expected to know the metadata key/value pairs associated with each threat type.',
  ),
)

export type GoogleSecuritySafebrowsingV4ThreatEntryMetadata = v.InferOutput<
  typeof GoogleSecuritySafebrowsingV4ThreatEntryMetadataSchema
>

export const GoogleSecuritySafebrowsingV4ThreatMatchSchema = v.pipe(
  v.partial(
    v.object({
      cacheDuration: v.pipe(
        v.string(),
        v.description(
          'The cache lifetime for the returned match. Clients must not cache this response for more than this duration to avoid false positives.',
        ),
      ),
      platformType: v.pipe(
        v.picklist([
          'PLATFORM_TYPE_UNSPECIFIED',
          'WINDOWS',
          'LINUX',
          'ANDROID',
          'OSX',
          'IOS',
          'ANY_PLATFORM',
          'ALL_PLATFORMS',
          'CHROME',
        ]),
        v.description('The platform type matching this threat.'),
      ),
      threat: v.pipe(
        GoogleSecuritySafebrowsingV4ThreatEntrySchema,
        v.description('The threat matching this threat.'),
      ),
      threatEntryMetadata: v.pipe(
        GoogleSecuritySafebrowsingV4ThreatEntryMetadataSchema,
        v.description('Optional metadata associated with this threat.'),
      ),
      threatEntryType: v.pipe(
        v.picklist([
          'THREAT_ENTRY_TYPE_UNSPECIFIED',
          'URL',
          'EXECUTABLE',
          'IP_RANGE',
          'CHROME_EXTENSION',
          'FILENAME',
          'CERT',
        ]),
        v.description('The threat entry type matching this threat.'),
      ),
      threatType: v.pipe(
        v.picklist([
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
        ]),
        v.description('The threat type matching this threat.'),
      ),
    }),
  ),
  v.description('A match when checking a threat entry in the Safe Browsing threat lists.'),
)

export type GoogleSecuritySafebrowsingV4ThreatMatch = v.InferOutput<
  typeof GoogleSecuritySafebrowsingV4ThreatMatchSchema
>

export const GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema = v.partial(
  v.object({
    matches: v.pipe(
      v.array(GoogleSecuritySafebrowsingV4ThreatMatchSchema),
      v.description('The full hashes that matched the requested prefixes.'),
    ),
    minimumWaitDuration: v.pipe(
      v.string(),
      v.description(
        'The minimum duration the client must wait before issuing any find hashes request. If this field is not set, clients can issue a request as soon as they want.',
      ),
    ),
    negativeCacheDuration: v.pipe(
      v.string(),
      v.description(
        'For requested entities that did not match the threat list, how long to cache the response.',
      ),
    ),
  }),
)

export type GoogleSecuritySafebrowsingV4FindFullHashesResponse = v.InferOutput<
  typeof GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema
>

export const GoogleSecuritySafebrowsingV4FindThreatMatchesRequestSchema = v.pipe(
  v.partial(
    v.object({
      client: v.pipe(
        GoogleSecuritySafebrowsingV4ClientInfoSchema,
        v.description('The client metadata.'),
      ),
      threatInfo: v.pipe(
        GoogleSecuritySafebrowsingV4ThreatInfoSchema,
        v.description('The lists and entries to be checked for matches.'),
      ),
    }),
  ),
  v.description('Request to check entries against lists.'),
)

export type GoogleSecuritySafebrowsingV4FindThreatMatchesRequest = v.InferOutput<
  typeof GoogleSecuritySafebrowsingV4FindThreatMatchesRequestSchema
>

export const GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema = v.partial(
  v.object({
    matches: v.pipe(
      v.array(GoogleSecuritySafebrowsingV4ThreatMatchSchema),
      v.description('The threat list matches.'),
    ),
  }),
)

export type GoogleSecuritySafebrowsingV4FindThreatMatchesResponse = v.InferOutput<
  typeof GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema
>

export const GoogleSecuritySafebrowsingV4ThreatListDescriptorSchema = v.pipe(
  v.partial(
    v.object({
      platformType: v.pipe(
        v.picklist([
          'PLATFORM_TYPE_UNSPECIFIED',
          'WINDOWS',
          'LINUX',
          'ANDROID',
          'OSX',
          'IOS',
          'ANY_PLATFORM',
          'ALL_PLATFORMS',
          'CHROME',
        ]),
        v.description("The platform type targeted by the list's entries."),
      ),
      threatEntryType: v.pipe(
        v.picklist([
          'THREAT_ENTRY_TYPE_UNSPECIFIED',
          'URL',
          'EXECUTABLE',
          'IP_RANGE',
          'CHROME_EXTENSION',
          'FILENAME',
          'CERT',
        ]),
        v.description('The entry types contained in the list.'),
      ),
      threatType: v.pipe(
        v.picklist([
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
        ]),
        v.description("The threat type posed by the list's entries."),
      ),
    }),
  ),
  v.description(
    'Describes an individual threat list. A list is defined by three parameters: the type of threat posed, the type of platform targeted by the threat, and the type of entries in the list.',
  ),
)

export type GoogleSecuritySafebrowsingV4ThreatListDescriptor = v.InferOutput<
  typeof GoogleSecuritySafebrowsingV4ThreatListDescriptorSchema
>

export const GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema = v.partial(
  v.object({
    threatLists: v.pipe(
      v.array(GoogleSecuritySafebrowsingV4ThreatListDescriptorSchema),
      v.description('The lists available for download by the client.'),
    ),
  }),
)

export type GoogleSecuritySafebrowsingV4ListThreatListsResponse = v.InferOutput<
  typeof GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema
>

export const GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema = v.pipe(
  v.partial(
    v.object({
      referrer: v.pipe(
        v.string(),
        v.description('Referrer of the resource. Only set if the referrer is available.'),
      ),
      remoteIp: v.pipe(
        v.string(),
        v.description('The remote IP of the resource in ASCII format. Either IPv4 or IPv6.'),
      ),
      type: v.pipe(
        v.picklist([
          'THREAT_SOURCE_TYPE_UNSPECIFIED',
          'MATCHING_URL',
          'TAB_URL',
          'TAB_REDIRECT',
          'TAB_RESOURCE',
        ]),
        v.description('The type of source reported.'),
      ),
      url: v.pipe(v.string(), v.description('The URL of the resource.')),
    }),
  ),
  v.description('A single resource related to a threat hit.'),
)

export type GoogleSecuritySafebrowsingV4ThreatHitThreatSource = v.InferOutput<
  typeof GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema
>

export const GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema = v.pipe(
  v.partial(
    v.object({
      regionCode: v.pipe(
        v.string(),
        v.description("The UN M.49 region code associated with the user's location."),
      ),
      userId: v.pipe(v.string(), v.description('Unique user identifier defined by the client.')),
    }),
  ),
  v.description('Details about the user that encountered the threat.'),
)

export type GoogleSecuritySafebrowsingV4ThreatHitUserInfo = v.InferOutput<
  typeof GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema
>

export const GoogleSecuritySafebrowsingV4ThreatHitSchema = v.partial(
  v.object({
    clientInfo: v.pipe(
      GoogleSecuritySafebrowsingV4ClientInfoSchema,
      v.description('Client-reported identification.'),
    ),
    entry: v.pipe(
      GoogleSecuritySafebrowsingV4ThreatEntrySchema,
      v.description(
        'The threat entry responsible for the hit. Full hash should be reported for hash-based hits.',
      ),
    ),
    platformType: v.pipe(
      v.picklist([
        'PLATFORM_TYPE_UNSPECIFIED',
        'WINDOWS',
        'LINUX',
        'ANDROID',
        'OSX',
        'IOS',
        'ANY_PLATFORM',
        'ALL_PLATFORMS',
        'CHROME',
      ]),
      v.description('The platform type reported.'),
    ),
    resources: v.pipe(
      v.array(GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema),
      v.description('The resources related to the threat hit.'),
    ),
    threatType: v.pipe(
      v.picklist([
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
      ]),
      v.description('The threat type reported.'),
    ),
    userInfo: v.pipe(
      GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema,
      v.description('Details about the user that encountered the threat.'),
    ),
  }),
)

export type GoogleSecuritySafebrowsingV4ThreatHit = v.InferOutput<
  typeof GoogleSecuritySafebrowsingV4ThreatHitSchema
>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const getV4EncodedFullHashesEncodedRequestHandler = defineHandler({
  param: v.object({ encodedRequest: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      clientId: v.string(),
      clientVersion: v.string(),
    }),
  ),
  response: GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema,
})

export const getV4EncodedUpdatesEncodedRequestHandler = defineHandler({
  param: v.object({ encodedRequest: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      clientId: v.string(),
      clientVersion: v.string(),
    }),
  ),
  response: GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema,
})

export const postV4FullHashesFindHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleSecuritySafebrowsingV4FindFullHashesRequestSchema,
  response: GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema,
})

export const postV4ThreatHitsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleSecuritySafebrowsingV4ThreatHitSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV4ThreatListUpdatesFetchHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestSchema,
  response: GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema,
})

export const getV4ThreatListsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema,
})

export const postV4ThreatMatchesFindHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleSecuritySafebrowsingV4FindThreatMatchesRequestSchema,
  response: GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema,
})
