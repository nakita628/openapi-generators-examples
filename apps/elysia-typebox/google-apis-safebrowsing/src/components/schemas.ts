import { t } from 'elysia'

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const GoogleSecuritySafebrowsingV4ChecksumSchema = t.Object(
  {
    sha256: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The SHA256 hash of the client state; that is, of the sorted list of all hashes present in the database.',
      }),
    ),
  },
  { description: "The expected state of a client's local database." },
)

export const GoogleSecuritySafebrowsingV4ClientInfoSchema = t.Object(
  {
    clientId: t.Optional(
      t.String({
        description:
          'A client ID that (hopefully) uniquely identifies the client implementation of the Safe Browsing API.',
      }),
    ),
    clientVersion: t.Optional(
      t.String({ description: 'The version of the client implementation.' }),
    ),
  },
  { description: 'The client metadata associated with Safe Browsing API requests.' },
)

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraintsSchema =
  t.Object(
    {
      deviceLocation: t.Optional(
        t.String({
          description:
            "A client's physical location, expressed as a ISO 31166-1 alpha-2 region code.",
        }),
      ),
      language: t.Optional(
        t.String({
          description:
            'Requests the lists for a specific language. Expects ISO 639 alpha-2 format.',
        }),
      ),
      maxDatabaseEntries: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Sets the maximum number of entries that the client is willing to have in the local database for the specified list. This should be a power of 2 between 2**10 and 2**20. If zero, no database size limit is set.',
        }),
      ),
      maxUpdateEntries: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The maximum size in number of entries. The update will not contain more entries than this value. This should be a power of 2 between 2**10 and 2**20. If zero, no update size limit is set.',
        }),
      ),
      region: t.Optional(
        t.String({
          description:
            "Requests the list for a specific geographic location. If not set the server may pick that value based on the user's IP address. Expects ISO 3166-1 alpha-2 format.",
        }),
      ),
      supportedCompressions: t.Optional(
        t.Array(
          t.UnionEnum(['COMPRESSION_TYPE_UNSPECIFIED', 'RAW', 'RICE'], { default: undefined }),
          { description: 'The compression types supported by the client.' },
        ),
      ),
    },
    { description: 'The constraints for this update.' },
  )

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema =
  t.Object(
    {
      constraints: t.Optional(
        GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraintsSchema,
      ),
      platformType: t.Optional(
        t.UnionEnum(
          [
            'PLATFORM_TYPE_UNSPECIFIED',
            'WINDOWS',
            'LINUX',
            'ANDROID',
            'OSX',
            'IOS',
            'ANY_PLATFORM',
            'ALL_PLATFORMS',
            'CHROME',
          ],
          {
            description: 'The type of platform at risk by entries present in the list.',
            default: undefined,
          },
        ),
      ),
      state: t.Optional(
        t.String({
          format: 'byte',
          description:
            'The current state of the client for the requested list (the encrypted client state that was received from the last successful list update).',
        }),
      ),
      threatEntryType: t.Optional(
        t.UnionEnum(
          [
            'THREAT_ENTRY_TYPE_UNSPECIFIED',
            'URL',
            'EXECUTABLE',
            'IP_RANGE',
            'CHROME_EXTENSION',
            'FILENAME',
            'CERT',
          ],
          { description: 'The types of entries present in the list.', default: undefined },
        ),
      ),
      threatType: t.Optional(
        t.UnionEnum(
          [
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
          ],
          {
            description: 'The type of threat posed by entries present in the list.',
            default: undefined,
          },
        ),
      ),
    },
    { description: 'A single list update request.' },
  )

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestSchema = t.Object(
  {
    client: t.Optional(GoogleSecuritySafebrowsingV4ClientInfoSchema),
    listUpdateRequests: t.Optional(
      t.Array(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema, {
        description: 'The requested threat list updates.',
      }),
    ),
  },
  {
    description:
      'Describes a Safe Browsing API update request. Clients can request updates for multiple lists in a single request. The server may not respond to all requests, if the server has no updates for that list. NOTE: Field index 2 is unused. NEXT: 5',
  },
)

export const GoogleSecuritySafebrowsingV4RawHashesSchema = t.Object(
  {
    prefixSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of bytes for each prefix encoded below. This field can be anywhere from 4 (shortest prefix) to 32 (full SHA256 hash).',
      }),
    ),
    rawHashes: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The hashes, in binary format, concatenated into one long string. Hashes are sorted in lexicographic order. For JSON API users, hashes are base64-encoded.',
      }),
    ),
  },
  {
    description:
      'The uncompressed threat entries in hash format of a particular prefix length. Hashes can be anywhere from 4 to 32 bytes in size. A large majority are 4 bytes, but some hashes are lengthened if they collide with the hash of a popular URL. Used for sending ThreatEntrySet to clients that do not support compression, or when sending non-4-byte hashes to clients that do support compression.',
  },
)

export const GoogleSecuritySafebrowsingV4RawIndicesSchema = t.Object(
  {
    indices: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description: 'The indices to remove from a lexicographically-sorted local list.',
      }),
    ),
  },
  { description: 'A set of raw indices to remove from a local list.' },
)

export const GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema = t.Object(
  {
    encodedData: t.Optional(
      t.String({
        format: 'byte',
        description: 'The encoded deltas that are encoded using the Golomb-Rice coder.',
      }),
    ),
    firstValue: t.Optional(
      t.String({
        description:
          "The offset of the first entry in the encoded data, or, if only a single integer was encoded, that single integer's value. If the field is empty or missing, assume zero.",
      }),
    ),
    numEntries: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of entries that are delta encoded in the encoded data. If only a single integer was encoded, this will be zero and the single value will be stored in `first_value`.',
      }),
    ),
    riceParameter: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The Golomb-Rice parameter, which is a number between 2 and 28. This field is missing (that is, zero) if `num_entries` is zero.',
      }),
    ),
  },
  {
    description:
      'The Rice-Golomb encoded data. Used for sending compressed 4-byte hashes or compressed removal indices.',
  },
)

export const GoogleSecuritySafebrowsingV4ThreatEntrySetSchema = t.Object(
  {
    compressionType: t.Optional(
      t.UnionEnum(['COMPRESSION_TYPE_UNSPECIFIED', 'RAW', 'RICE'], {
        description: 'The compression type for the entries in this set.',
        default: undefined,
      }),
    ),
    rawHashes: t.Optional(GoogleSecuritySafebrowsingV4RawHashesSchema),
    rawIndices: t.Optional(GoogleSecuritySafebrowsingV4RawIndicesSchema),
    riceHashes: t.Optional(GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema),
    riceIndices: t.Optional(GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema),
  },
  {
    description: "A set of threats that should be added or removed from a client's local database.",
  },
)

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponseSchema =
  t.Object(
    {
      additions: t.Optional(
        t.Array(GoogleSecuritySafebrowsingV4ThreatEntrySetSchema, {
          description:
            "A set of entries to add to a local threat type's list. Repeated to allow for a combination of compressed and raw data to be sent in a single response.",
        }),
      ),
      checksum: t.Optional(GoogleSecuritySafebrowsingV4ChecksumSchema),
      newClientState: t.Optional(
        t.String({
          format: 'byte',
          description: 'The new client state, in encrypted format. Opaque to clients.',
        }),
      ),
      platformType: t.Optional(
        t.UnionEnum(
          [
            'PLATFORM_TYPE_UNSPECIFIED',
            'WINDOWS',
            'LINUX',
            'ANDROID',
            'OSX',
            'IOS',
            'ANY_PLATFORM',
            'ALL_PLATFORMS',
            'CHROME',
          ],
          { description: 'The platform type for which data is returned.', default: undefined },
        ),
      ),
      removals: t.Optional(
        t.Array(GoogleSecuritySafebrowsingV4ThreatEntrySetSchema, {
          description:
            "A set of entries to remove from a local threat type's list. In practice, this field is empty or contains exactly one ThreatEntrySet.",
        }),
      ),
      responseType: t.Optional(
        t.UnionEnum(['RESPONSE_TYPE_UNSPECIFIED', 'PARTIAL_UPDATE', 'FULL_UPDATE'], {
          description:
            'The type of response. This may indicate that an action is required by the client when the response is received.',
          default: undefined,
        }),
      ),
      threatEntryType: t.Optional(
        t.UnionEnum(
          [
            'THREAT_ENTRY_TYPE_UNSPECIFIED',
            'URL',
            'EXECUTABLE',
            'IP_RANGE',
            'CHROME_EXTENSION',
            'FILENAME',
            'CERT',
          ],
          { description: 'The format of the threats.', default: undefined },
        ),
      ),
      threatType: t.Optional(
        t.UnionEnum(
          [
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
          ],
          { description: 'The threat type for which data is returned.', default: undefined },
        ),
      ),
    },
    { description: 'An update to an individual list.' },
  )

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema = t.Object({
  listUpdateResponses: t.Optional(
    t.Array(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponseSchema, {
      description:
        'The list updates requested by the clients. The number of responses here may be less than the number of requests sent by clients. This is the case, for example, if the server has no updates for a particular list.',
    }),
  ),
  minimumWaitDuration: t.Optional(
    t.String({
      description:
        'The minimum duration the client must wait before issuing any update request. If this field is not set clients may update as soon as they want.',
    }),
  ),
})

export const GoogleSecuritySafebrowsingV4ThreatEntrySchema = t.Object(
  {
    digest: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The digest of an executable in SHA256 format. The API supports both binary and hex digests. For JSON requests, digests are base64-encoded.',
      }),
    ),
    hash: t.Optional(
      t.String({
        format: 'byte',
        description:
          'A hash prefix, consisting of the most significant 4-32 bytes of a SHA256 hash. This field is in binary format. For JSON requests, hashes are base64-encoded.',
      }),
    ),
    url: t.Optional(t.String({ description: 'A URL.' })),
  },
  {
    description:
      'An individual threat; for example, a malicious URL or its hash representation. Only one of these fields should be set.',
  },
)

export const GoogleSecuritySafebrowsingV4ThreatInfoSchema = t.Object(
  {
    platformTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'PLATFORM_TYPE_UNSPECIFIED',
            'WINDOWS',
            'LINUX',
            'ANDROID',
            'OSX',
            'IOS',
            'ANY_PLATFORM',
            'ALL_PLATFORMS',
            'CHROME',
          ],
          { default: undefined },
        ),
        { description: 'The platform types to be checked.' },
      ),
    ),
    threatEntries: t.Optional(
      t.Array(GoogleSecuritySafebrowsingV4ThreatEntrySchema, {
        description: 'The threat entries to be checked.',
      }),
    ),
    threatEntryTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'THREAT_ENTRY_TYPE_UNSPECIFIED',
            'URL',
            'EXECUTABLE',
            'IP_RANGE',
            'CHROME_EXTENSION',
            'FILENAME',
            'CERT',
          ],
          { default: undefined },
        ),
        { description: 'The entry types to be checked.' },
      ),
    ),
    threatTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        { description: 'The threat types to be checked.' },
      ),
    ),
  },
  {
    description:
      'The information regarding one or more threats that a client submits when checking for matches in threat lists.',
  },
)

export const GoogleSecuritySafebrowsingV4FindFullHashesRequestSchema = t.Object(
  {
    apiClient: t.Optional(GoogleSecuritySafebrowsingV4ClientInfoSchema),
    client: t.Optional(GoogleSecuritySafebrowsingV4ClientInfoSchema),
    clientStates: t.Optional(
      t.Array(t.String({ format: 'byte' }), {
        description: "The current client states for each of the client's local threat lists.",
      }),
    ),
    threatInfo: t.Optional(GoogleSecuritySafebrowsingV4ThreatInfoSchema),
  },
  { description: 'Request to return full hashes matched by the provided hash prefixes.' },
)

export const GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntrySchema = t.Object(
  {
    key: t.Optional(
      t.String({
        format: 'byte',
        description: 'The metadata entry key. For JSON requests, the key is base64-encoded.',
      }),
    ),
    value: t.Optional(
      t.String({
        format: 'byte',
        description: 'The metadata entry value. For JSON requests, the value is base64-encoded.',
      }),
    ),
  },
  { description: 'A single metadata entry.' },
)

export const GoogleSecuritySafebrowsingV4ThreatEntryMetadataSchema = t.Object(
  {
    entries: t.Optional(
      t.Array(GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntrySchema, {
        description: 'The metadata entries.',
      }),
    ),
  },
  {
    description:
      'The metadata associated with a specific threat entry. The client is expected to know the metadata key/value pairs associated with each threat type.',
  },
)

export const GoogleSecuritySafebrowsingV4ThreatMatchSchema = t.Object(
  {
    cacheDuration: t.Optional(
      t.String({
        description:
          'The cache lifetime for the returned match. Clients must not cache this response for more than this duration to avoid false positives.',
      }),
    ),
    platformType: t.Optional(
      t.UnionEnum(
        [
          'PLATFORM_TYPE_UNSPECIFIED',
          'WINDOWS',
          'LINUX',
          'ANDROID',
          'OSX',
          'IOS',
          'ANY_PLATFORM',
          'ALL_PLATFORMS',
          'CHROME',
        ],
        { description: 'The platform type matching this threat.', default: undefined },
      ),
    ),
    threat: t.Optional(GoogleSecuritySafebrowsingV4ThreatEntrySchema),
    threatEntryMetadata: t.Optional(GoogleSecuritySafebrowsingV4ThreatEntryMetadataSchema),
    threatEntryType: t.Optional(
      t.UnionEnum(
        [
          'THREAT_ENTRY_TYPE_UNSPECIFIED',
          'URL',
          'EXECUTABLE',
          'IP_RANGE',
          'CHROME_EXTENSION',
          'FILENAME',
          'CERT',
        ],
        { description: 'The threat entry type matching this threat.', default: undefined },
      ),
    ),
    threatType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The threat type matching this threat.', default: undefined },
      ),
    ),
  },
  { description: 'A match when checking a threat entry in the Safe Browsing threat lists.' },
)

export const GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema = t.Object({
  matches: t.Optional(
    t.Array(GoogleSecuritySafebrowsingV4ThreatMatchSchema, {
      description: 'The full hashes that matched the requested prefixes.',
    }),
  ),
  minimumWaitDuration: t.Optional(
    t.String({
      description:
        'The minimum duration the client must wait before issuing any find hashes request. If this field is not set, clients can issue a request as soon as they want.',
    }),
  ),
  negativeCacheDuration: t.Optional(
    t.String({
      description:
        'For requested entities that did not match the threat list, how long to cache the response.',
    }),
  ),
})

export const GoogleSecuritySafebrowsingV4FindThreatMatchesRequestSchema = t.Object(
  {
    client: t.Optional(GoogleSecuritySafebrowsingV4ClientInfoSchema),
    threatInfo: t.Optional(GoogleSecuritySafebrowsingV4ThreatInfoSchema),
  },
  { description: 'Request to check entries against lists.' },
)

export const GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema = t.Object({
  matches: t.Optional(
    t.Array(GoogleSecuritySafebrowsingV4ThreatMatchSchema, {
      description: 'The threat list matches.',
    }),
  ),
})

export const GoogleSecuritySafebrowsingV4ThreatListDescriptorSchema = t.Object(
  {
    platformType: t.Optional(
      t.UnionEnum(
        [
          'PLATFORM_TYPE_UNSPECIFIED',
          'WINDOWS',
          'LINUX',
          'ANDROID',
          'OSX',
          'IOS',
          'ANY_PLATFORM',
          'ALL_PLATFORMS',
          'CHROME',
        ],
        { description: "The platform type targeted by the list's entries.", default: undefined },
      ),
    ),
    threatEntryType: t.Optional(
      t.UnionEnum(
        [
          'THREAT_ENTRY_TYPE_UNSPECIFIED',
          'URL',
          'EXECUTABLE',
          'IP_RANGE',
          'CHROME_EXTENSION',
          'FILENAME',
          'CERT',
        ],
        { description: 'The entry types contained in the list.', default: undefined },
      ),
    ),
    threatType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: "The threat type posed by the list's entries.", default: undefined },
      ),
    ),
  },
  {
    description:
      'Describes an individual threat list. A list is defined by three parameters: the type of threat posed, the type of platform targeted by the threat, and the type of entries in the list.',
  },
)

export const GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema = t.Object({
  threatLists: t.Optional(
    t.Array(GoogleSecuritySafebrowsingV4ThreatListDescriptorSchema, {
      description: 'The lists available for download by the client.',
    }),
  ),
})

export const GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema = t.Object(
  {
    referrer: t.Optional(
      t.String({ description: 'Referrer of the resource. Only set if the referrer is available.' }),
    ),
    remoteIp: t.Optional(
      t.String({
        description: 'The remote IP of the resource in ASCII format. Either IPv4 or IPv6.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'THREAT_SOURCE_TYPE_UNSPECIFIED',
          'MATCHING_URL',
          'TAB_URL',
          'TAB_REDIRECT',
          'TAB_RESOURCE',
        ],
        { description: 'The type of source reported.', default: undefined },
      ),
    ),
    url: t.Optional(t.String({ description: 'The URL of the resource.' })),
  },
  { description: 'A single resource related to a threat hit.' },
)

export const GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema = t.Object(
  {
    regionCode: t.Optional(
      t.String({ description: "The UN M.49 region code associated with the user's location." }),
    ),
    userId: t.Optional(
      t.String({ format: 'byte', description: 'Unique user identifier defined by the client.' }),
    ),
  },
  { description: 'Details about the user that encountered the threat.' },
)

export const GoogleSecuritySafebrowsingV4ThreatHitSchema = t.Object({
  clientInfo: t.Optional(GoogleSecuritySafebrowsingV4ClientInfoSchema),
  entry: t.Optional(GoogleSecuritySafebrowsingV4ThreatEntrySchema),
  platformType: t.Optional(
    t.UnionEnum(
      [
        'PLATFORM_TYPE_UNSPECIFIED',
        'WINDOWS',
        'LINUX',
        'ANDROID',
        'OSX',
        'IOS',
        'ANY_PLATFORM',
        'ALL_PLATFORMS',
        'CHROME',
      ],
      { description: 'The platform type reported.', default: undefined },
    ),
  ),
  resources: t.Optional(
    t.Array(GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema, {
      description: 'The resources related to the threat hit.',
    }),
  ),
  threatType: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { description: 'The threat type reported.', default: undefined },
    ),
  ),
  userInfo: t.Optional(GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema),
})
