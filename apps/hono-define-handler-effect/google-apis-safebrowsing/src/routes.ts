import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

export const GoogleSecuritySafebrowsingV4ChecksumSchema = Schema.Struct({
  sha256: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The SHA256 hash of the client state; that is, of the sorted list of all hashes present in the database.',
    }),
  ),
}).annotate({ description: "The expected state of a client's local database." })

export type GoogleSecuritySafebrowsingV4Checksum = Schema.Schema.Type<
  typeof GoogleSecuritySafebrowsingV4ChecksumSchema
>

export const GoogleSecuritySafebrowsingV4ClientInfoSchema = Schema.Struct({
  clientId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A client ID that (hopefully) uniquely identifies the client implementation of the Safe Browsing API.',
    }),
  ),
  clientVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version of the client implementation.' }),
  ),
}).annotate({ description: 'The client metadata associated with Safe Browsing API requests.' })

export type GoogleSecuritySafebrowsingV4ClientInfo = Schema.Schema.Type<
  typeof GoogleSecuritySafebrowsingV4ClientInfoSchema
>

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraintsSchema =
  Schema.Struct({
    deviceLocation: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A client's physical location, expressed as a ISO 31166-1 alpha-2 region code.",
      }),
    ),
    language: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Requests the lists for a specific language. Expects ISO 639 alpha-2 format.',
      }),
    ),
    maxDatabaseEntries: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Sets the maximum number of entries that the client is willing to have in the local database for the specified list. This should be a power of 2 between 2**10 and 2**20. If zero, no database size limit is set.',
      }),
    ),
    maxUpdateEntries: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The maximum size in number of entries. The update will not contain more entries than this value. This should be a power of 2 between 2**10 and 2**20. If zero, no update size limit is set.',
      }),
    ),
    region: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Requests the list for a specific geographic location. If not set the server may pick that value based on the user's IP address. Expects ISO 3166-1 alpha-2 format.",
      }),
    ),
    supportedCompressions: Schema.optionalKey(
      Schema.Array(Schema.Literals(['COMPRESSION_TYPE_UNSPECIFIED', 'RAW', 'RICE'])).annotate({
        description: 'The compression types supported by the client.',
      }),
    ),
  }).annotate({ description: 'The constraints for this update.' })

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraints =
  Schema.Schema.Type<
    typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraintsSchema
  >

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema =
  Schema.Struct({
    constraints: Schema.optionalKey(
      GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraintsSchema.annotate(
        { description: 'The constraints associated with this request.' },
      ),
    ),
    platformType: Schema.optionalKey(
      Schema.Literals([
        'PLATFORM_TYPE_UNSPECIFIED',
        'WINDOWS',
        'LINUX',
        'ANDROID',
        'OSX',
        'IOS',
        'ANY_PLATFORM',
        'ALL_PLATFORMS',
        'CHROME',
      ]).annotate({ description: 'The type of platform at risk by entries present in the list.' }),
    ),
    state: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The current state of the client for the requested list (the encrypted client state that was received from the last successful list update).',
      }),
    ),
    threatEntryType: Schema.optionalKey(
      Schema.Literals([
        'THREAT_ENTRY_TYPE_UNSPECIFIED',
        'URL',
        'EXECUTABLE',
        'IP_RANGE',
        'CHROME_EXTENSION',
        'FILENAME',
        'CERT',
      ]).annotate({ description: 'The types of entries present in the list.' }),
    ),
    threatType: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: 'The type of threat posed by entries present in the list.' }),
    ),
  }).annotate({ description: 'A single list update request.' })

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequest =
  Schema.Schema.Type<
    typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema
  >

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestSchema = Schema.Struct({
  client: Schema.optionalKey(
    GoogleSecuritySafebrowsingV4ClientInfoSchema.annotate({ description: 'The client metadata.' }),
  ),
  listUpdateRequests: Schema.optionalKey(
    Schema.Array(
      GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema,
    ).annotate({ description: 'The requested threat list updates.' }),
  ),
}).annotate({
  description:
    'Describes a Safe Browsing API update request. Clients can request updates for multiple lists in a single request. The server may not respond to all requests, if the server has no updates for that list. NOTE: Field index 2 is unused. NEXT: 5',
})

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequest = Schema.Schema.Type<
  typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestSchema
>

export const GoogleSecuritySafebrowsingV4RawHashesSchema = Schema.Struct({
  prefixSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of bytes for each prefix encoded below. This field can be anywhere from 4 (shortest prefix) to 32 (full SHA256 hash).',
    }),
  ),
  rawHashes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hashes, in binary format, concatenated into one long string. Hashes are sorted in lexicographic order. For JSON API users, hashes are base64-encoded.',
    }),
  ),
}).annotate({
  description:
    'The uncompressed threat entries in hash format of a particular prefix length. Hashes can be anywhere from 4 to 32 bytes in size. A large majority are 4 bytes, but some hashes are lengthened if they collide with the hash of a popular URL. Used for sending ThreatEntrySet to clients that do not support compression, or when sending non-4-byte hashes to clients that do support compression.',
})

export type GoogleSecuritySafebrowsingV4RawHashes = Schema.Schema.Type<
  typeof GoogleSecuritySafebrowsingV4RawHashesSchema
>

export const GoogleSecuritySafebrowsingV4RawIndicesSchema = Schema.Struct({
  indices: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'The indices to remove from a lexicographically-sorted local list.',
    }),
  ),
}).annotate({ description: 'A set of raw indices to remove from a local list.' })

export type GoogleSecuritySafebrowsingV4RawIndices = Schema.Schema.Type<
  typeof GoogleSecuritySafebrowsingV4RawIndicesSchema
>

export const GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema = Schema.Struct({
  encodedData: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The encoded deltas that are encoded using the Golomb-Rice coder.',
    }),
  ),
  firstValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The offset of the first entry in the encoded data, or, if only a single integer was encoded, that single integer's value. If the field is empty or missing, assume zero.",
    }),
  ),
  numEntries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of entries that are delta encoded in the encoded data. If only a single integer was encoded, this will be zero and the single value will be stored in `first_value`.',
    }),
  ),
  riceParameter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The Golomb-Rice parameter, which is a number between 2 and 28. This field is missing (that is, zero) if `num_entries` is zero.',
    }),
  ),
}).annotate({
  description:
    'The Rice-Golomb encoded data. Used for sending compressed 4-byte hashes or compressed removal indices.',
})

export type GoogleSecuritySafebrowsingV4RiceDeltaEncoding = Schema.Schema.Type<
  typeof GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema
>

export const GoogleSecuritySafebrowsingV4ThreatEntrySetSchema = Schema.Struct({
  compressionType: Schema.optionalKey(
    Schema.Literals(['COMPRESSION_TYPE_UNSPECIFIED', 'RAW', 'RICE']).annotate({
      description: 'The compression type for the entries in this set.',
    }),
  ),
  rawHashes: Schema.optionalKey(
    GoogleSecuritySafebrowsingV4RawHashesSchema.annotate({
      description: 'The raw SHA256-formatted entries.',
    }),
  ),
  rawIndices: Schema.optionalKey(
    GoogleSecuritySafebrowsingV4RawIndicesSchema.annotate({
      description: 'The raw removal indices for a local list.',
    }),
  ),
  riceHashes: Schema.optionalKey(
    GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema.annotate({
      description:
        'The encoded 4-byte prefixes of SHA256-formatted entries, using a Golomb-Rice encoding. The hashes are converted to uint32, sorted in ascending order, then delta encoded and stored as encoded_data.',
    }),
  ),
  riceIndices: Schema.optionalKey(
    GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema.annotate({
      description:
        'The encoded local, lexicographically-sorted list indices, using a Golomb-Rice encoding. Used for sending compressed removal indices. The removal indices (uint32) are sorted in ascending order, then delta encoded and stored as encoded_data.',
    }),
  ),
}).annotate({
  description: "A set of threats that should be added or removed from a client's local database.",
})

export type GoogleSecuritySafebrowsingV4ThreatEntrySet = Schema.Schema.Type<
  typeof GoogleSecuritySafebrowsingV4ThreatEntrySetSchema
>

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponseSchema =
  Schema.Struct({
    additions: Schema.optionalKey(
      Schema.Array(GoogleSecuritySafebrowsingV4ThreatEntrySetSchema).annotate({
        description:
          "A set of entries to add to a local threat type's list. Repeated to allow for a combination of compressed and raw data to be sent in a single response.",
      }),
    ),
    checksum: Schema.optionalKey(
      GoogleSecuritySafebrowsingV4ChecksumSchema.annotate({
        description:
          "The expected SHA256 hash of the client state; that is, of the sorted list of all hashes present in the database after applying the provided update. If the client state doesn't match the expected state, the client must disregard this update and retry later.",
      }),
    ),
    newClientState: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The new client state, in encrypted format. Opaque to clients.',
      }),
    ),
    platformType: Schema.optionalKey(
      Schema.Literals([
        'PLATFORM_TYPE_UNSPECIFIED',
        'WINDOWS',
        'LINUX',
        'ANDROID',
        'OSX',
        'IOS',
        'ANY_PLATFORM',
        'ALL_PLATFORMS',
        'CHROME',
      ]).annotate({ description: 'The platform type for which data is returned.' }),
    ),
    removals: Schema.optionalKey(
      Schema.Array(GoogleSecuritySafebrowsingV4ThreatEntrySetSchema).annotate({
        description:
          "A set of entries to remove from a local threat type's list. In practice, this field is empty or contains exactly one ThreatEntrySet.",
      }),
    ),
    responseType: Schema.optionalKey(
      Schema.Literals(['RESPONSE_TYPE_UNSPECIFIED', 'PARTIAL_UPDATE', 'FULL_UPDATE']).annotate({
        description:
          'The type of response. This may indicate that an action is required by the client when the response is received.',
      }),
    ),
    threatEntryType: Schema.optionalKey(
      Schema.Literals([
        'THREAT_ENTRY_TYPE_UNSPECIFIED',
        'URL',
        'EXECUTABLE',
        'IP_RANGE',
        'CHROME_EXTENSION',
        'FILENAME',
        'CERT',
      ]).annotate({ description: 'The format of the threats.' }),
    ),
    threatType: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: 'The threat type for which data is returned.' }),
    ),
  }).annotate({ description: 'An update to an individual list.' })

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponse =
  Schema.Schema.Type<
    typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponseSchema
  >

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema = Schema.Struct({
  listUpdateResponses: Schema.optionalKey(
    Schema.Array(
      GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponseSchema,
    ).annotate({
      description:
        'The list updates requested by the clients. The number of responses here may be less than the number of requests sent by clients. This is the case, for example, if the server has no updates for a particular list.',
    }),
  ),
  minimumWaitDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The minimum duration the client must wait before issuing any update request. If this field is not set clients may update as soon as they want.',
    }),
  ),
})

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponse = Schema.Schema.Type<
  typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema
>

export const GoogleSecuritySafebrowsingV4ThreatEntrySchema = Schema.Struct({
  digest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The digest of an executable in SHA256 format. The API supports both binary and hex digests. For JSON requests, digests are base64-encoded.',
    }),
  ),
  hash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A hash prefix, consisting of the most significant 4-32 bytes of a SHA256 hash. This field is in binary format. For JSON requests, hashes are base64-encoded.',
    }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'A URL.' })),
}).annotate({
  description:
    'An individual threat; for example, a malicious URL or its hash representation. Only one of these fields should be set.',
})

export type GoogleSecuritySafebrowsingV4ThreatEntry = Schema.Schema.Type<
  typeof GoogleSecuritySafebrowsingV4ThreatEntrySchema
>

export const GoogleSecuritySafebrowsingV4ThreatInfoSchema = Schema.Struct({
  platformTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({ description: 'The platform types to be checked.' }),
  ),
  threatEntries: Schema.optionalKey(
    Schema.Array(GoogleSecuritySafebrowsingV4ThreatEntrySchema).annotate({
      description: 'The threat entries to be checked.',
    }),
  ),
  threatEntryTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'THREAT_ENTRY_TYPE_UNSPECIFIED',
        'URL',
        'EXECUTABLE',
        'IP_RANGE',
        'CHROME_EXTENSION',
        'FILENAME',
        'CERT',
      ]),
    ).annotate({ description: 'The entry types to be checked.' }),
  ),
  threatTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({ description: 'The threat types to be checked.' }),
  ),
}).annotate({
  description:
    'The information regarding one or more threats that a client submits when checking for matches in threat lists.',
})

export type GoogleSecuritySafebrowsingV4ThreatInfo = Schema.Schema.Type<
  typeof GoogleSecuritySafebrowsingV4ThreatInfoSchema
>

export const GoogleSecuritySafebrowsingV4FindFullHashesRequestSchema = Schema.Struct({
  apiClient: Schema.optionalKey(
    GoogleSecuritySafebrowsingV4ClientInfoSchema.annotate({
      description:
        "Client metadata associated with callers of higher-level APIs built on top of the client's implementation.",
    }),
  ),
  client: Schema.optionalKey(
    GoogleSecuritySafebrowsingV4ClientInfoSchema.annotate({ description: 'The client metadata.' }),
  ),
  clientStates: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The current client states for each of the client's local threat lists.",
    }),
  ),
  threatInfo: Schema.optionalKey(
    GoogleSecuritySafebrowsingV4ThreatInfoSchema.annotate({
      description: 'The lists and hashes to be checked.',
    }),
  ),
}).annotate({ description: 'Request to return full hashes matched by the provided hash prefixes.' })

export type GoogleSecuritySafebrowsingV4FindFullHashesRequest = Schema.Schema.Type<
  typeof GoogleSecuritySafebrowsingV4FindFullHashesRequestSchema
>

export const GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntrySchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The metadata entry key. For JSON requests, the key is base64-encoded.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The metadata entry value. For JSON requests, the value is base64-encoded.',
    }),
  ),
}).annotate({ description: 'A single metadata entry.' })

export type GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntry = Schema.Schema.Type<
  typeof GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntrySchema
>

export const GoogleSecuritySafebrowsingV4ThreatEntryMetadataSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntrySchema).annotate({
      description: 'The metadata entries.',
    }),
  ),
}).annotate({
  description:
    'The metadata associated with a specific threat entry. The client is expected to know the metadata key/value pairs associated with each threat type.',
})

export type GoogleSecuritySafebrowsingV4ThreatEntryMetadata = Schema.Schema.Type<
  typeof GoogleSecuritySafebrowsingV4ThreatEntryMetadataSchema
>

export const GoogleSecuritySafebrowsingV4ThreatMatchSchema = Schema.Struct({
  cacheDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The cache lifetime for the returned match. Clients must not cache this response for more than this duration to avoid false positives.',
    }),
  ),
  platformType: Schema.optionalKey(
    Schema.Literals([
      'PLATFORM_TYPE_UNSPECIFIED',
      'WINDOWS',
      'LINUX',
      'ANDROID',
      'OSX',
      'IOS',
      'ANY_PLATFORM',
      'ALL_PLATFORMS',
      'CHROME',
    ]).annotate({ description: 'The platform type matching this threat.' }),
  ),
  threat: Schema.optionalKey(
    GoogleSecuritySafebrowsingV4ThreatEntrySchema.annotate({
      description: 'The threat matching this threat.',
    }),
  ),
  threatEntryMetadata: Schema.optionalKey(
    GoogleSecuritySafebrowsingV4ThreatEntryMetadataSchema.annotate({
      description: 'Optional metadata associated with this threat.',
    }),
  ),
  threatEntryType: Schema.optionalKey(
    Schema.Literals([
      'THREAT_ENTRY_TYPE_UNSPECIFIED',
      'URL',
      'EXECUTABLE',
      'IP_RANGE',
      'CHROME_EXTENSION',
      'FILENAME',
      'CERT',
    ]).annotate({ description: 'The threat entry type matching this threat.' }),
  ),
  threatType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The threat type matching this threat.' }),
  ),
}).annotate({
  description: 'A match when checking a threat entry in the Safe Browsing threat lists.',
})

export type GoogleSecuritySafebrowsingV4ThreatMatch = Schema.Schema.Type<
  typeof GoogleSecuritySafebrowsingV4ThreatMatchSchema
>

export const GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema = Schema.Struct({
  matches: Schema.optionalKey(
    Schema.Array(GoogleSecuritySafebrowsingV4ThreatMatchSchema).annotate({
      description: 'The full hashes that matched the requested prefixes.',
    }),
  ),
  minimumWaitDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The minimum duration the client must wait before issuing any find hashes request. If this field is not set, clients can issue a request as soon as they want.',
    }),
  ),
  negativeCacheDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For requested entities that did not match the threat list, how long to cache the response.',
    }),
  ),
})

export type GoogleSecuritySafebrowsingV4FindFullHashesResponse = Schema.Schema.Type<
  typeof GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema
>

export const GoogleSecuritySafebrowsingV4FindThreatMatchesRequestSchema = Schema.Struct({
  client: Schema.optionalKey(
    GoogleSecuritySafebrowsingV4ClientInfoSchema.annotate({ description: 'The client metadata.' }),
  ),
  threatInfo: Schema.optionalKey(
    GoogleSecuritySafebrowsingV4ThreatInfoSchema.annotate({
      description: 'The lists and entries to be checked for matches.',
    }),
  ),
}).annotate({ description: 'Request to check entries against lists.' })

export type GoogleSecuritySafebrowsingV4FindThreatMatchesRequest = Schema.Schema.Type<
  typeof GoogleSecuritySafebrowsingV4FindThreatMatchesRequestSchema
>

export const GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema = Schema.Struct({
  matches: Schema.optionalKey(
    Schema.Array(GoogleSecuritySafebrowsingV4ThreatMatchSchema).annotate({
      description: 'The threat list matches.',
    }),
  ),
})

export type GoogleSecuritySafebrowsingV4FindThreatMatchesResponse = Schema.Schema.Type<
  typeof GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema
>

export const GoogleSecuritySafebrowsingV4ThreatListDescriptorSchema = Schema.Struct({
  platformType: Schema.optionalKey(
    Schema.Literals([
      'PLATFORM_TYPE_UNSPECIFIED',
      'WINDOWS',
      'LINUX',
      'ANDROID',
      'OSX',
      'IOS',
      'ANY_PLATFORM',
      'ALL_PLATFORMS',
      'CHROME',
    ]).annotate({ description: "The platform type targeted by the list's entries." }),
  ),
  threatEntryType: Schema.optionalKey(
    Schema.Literals([
      'THREAT_ENTRY_TYPE_UNSPECIFIED',
      'URL',
      'EXECUTABLE',
      'IP_RANGE',
      'CHROME_EXTENSION',
      'FILENAME',
      'CERT',
    ]).annotate({ description: 'The entry types contained in the list.' }),
  ),
  threatType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: "The threat type posed by the list's entries." }),
  ),
}).annotate({
  description:
    'Describes an individual threat list. A list is defined by three parameters: the type of threat posed, the type of platform targeted by the threat, and the type of entries in the list.',
})

export type GoogleSecuritySafebrowsingV4ThreatListDescriptor = Schema.Schema.Type<
  typeof GoogleSecuritySafebrowsingV4ThreatListDescriptorSchema
>

export const GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema = Schema.Struct({
  threatLists: Schema.optionalKey(
    Schema.Array(GoogleSecuritySafebrowsingV4ThreatListDescriptorSchema).annotate({
      description: 'The lists available for download by the client.',
    }),
  ),
})

export type GoogleSecuritySafebrowsingV4ListThreatListsResponse = Schema.Schema.Type<
  typeof GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema
>

export const GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema = Schema.Struct({
  referrer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Referrer of the resource. Only set if the referrer is available.',
    }),
  ),
  remoteIp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The remote IP of the resource in ASCII format. Either IPv4 or IPv6.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'THREAT_SOURCE_TYPE_UNSPECIFIED',
      'MATCHING_URL',
      'TAB_URL',
      'TAB_REDIRECT',
      'TAB_RESOURCE',
    ]).annotate({ description: 'The type of source reported.' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the resource.' })),
}).annotate({ description: 'A single resource related to a threat hit.' })

export type GoogleSecuritySafebrowsingV4ThreatHitThreatSource = Schema.Schema.Type<
  typeof GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema
>

export const GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema = Schema.Struct({
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description: "The UN M.49 region code associated with the user's location.",
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique user identifier defined by the client.' }),
  ),
}).annotate({ description: 'Details about the user that encountered the threat.' })

export type GoogleSecuritySafebrowsingV4ThreatHitUserInfo = Schema.Schema.Type<
  typeof GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema
>

export const GoogleSecuritySafebrowsingV4ThreatHitSchema = Schema.Struct({
  clientInfo: Schema.optionalKey(
    GoogleSecuritySafebrowsingV4ClientInfoSchema.annotate({
      description: 'Client-reported identification.',
    }),
  ),
  entry: Schema.optionalKey(
    GoogleSecuritySafebrowsingV4ThreatEntrySchema.annotate({
      description:
        'The threat entry responsible for the hit. Full hash should be reported for hash-based hits.',
    }),
  ),
  platformType: Schema.optionalKey(
    Schema.Literals([
      'PLATFORM_TYPE_UNSPECIFIED',
      'WINDOWS',
      'LINUX',
      'ANDROID',
      'OSX',
      'IOS',
      'ANY_PLATFORM',
      'ALL_PLATFORMS',
      'CHROME',
    ]).annotate({ description: 'The platform type reported.' }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema).annotate({
      description: 'The resources related to the threat hit.',
    }),
  ),
  threatType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The threat type reported.' }),
  ),
  userInfo: Schema.optionalKey(
    GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema.annotate({
      description: 'Details about the user that encountered the threat.',
    }),
  ),
})

export type GoogleSecuritySafebrowsingV4ThreatHit = Schema.Schema.Type<
  typeof GoogleSecuritySafebrowsingV4ThreatHitSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const getV4EncodedFullHashesEncodedRequestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ encodedRequest: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      clientId: Schema.optionalKey(Schema.String),
      clientVersion: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema),
})

export const getV4EncodedUpdatesEncodedRequestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ encodedRequest: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      clientId: Schema.optionalKey(Schema.String),
      clientVersion: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema,
  ),
})

export const postV4FullHashesFindHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleSecuritySafebrowsingV4FindFullHashesRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema),
})

export const postV4ThreatHitsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleSecuritySafebrowsingV4ThreatHitSchema),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV4ThreatListUpdatesFetchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestSchema),
  response: Schema.toStandardSchemaV1(
    GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema,
  ),
})

export const getV4ThreatListsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema),
})

export const postV4ThreatMatchesFindHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleSecuritySafebrowsingV4FindThreatMatchesRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema),
})
