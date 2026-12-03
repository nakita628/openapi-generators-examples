import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

export const GoogleSecuritySafebrowsingV4ChecksumSchema = z
  .object({
    sha256: z
      .string()
      .meta({
        description:
          'The SHA256 hash of the client state; that is, of the sorted list of all hashes present in the database.',
      })
      .exactOptional(),
  })
  .meta({ description: "The expected state of a client's local database." })

export type GoogleSecuritySafebrowsingV4Checksum = z.infer<
  typeof GoogleSecuritySafebrowsingV4ChecksumSchema
>

export const GoogleSecuritySafebrowsingV4ClientInfoSchema = z
  .object({
    clientId: z
      .string()
      .meta({
        description:
          'A client ID that (hopefully) uniquely identifies the client implementation of the Safe Browsing API.',
      })
      .exactOptional(),
    clientVersion: z
      .string()
      .meta({ description: 'The version of the client implementation.' })
      .exactOptional(),
  })
  .meta({ description: 'The client metadata associated with Safe Browsing API requests.' })

export type GoogleSecuritySafebrowsingV4ClientInfo = z.infer<
  typeof GoogleSecuritySafebrowsingV4ClientInfoSchema
>

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraintsSchema =
  z
    .object({
      deviceLocation: z
        .string()
        .meta({
          description:
            "A client's physical location, expressed as a ISO 31166-1 alpha-2 region code.",
        })
        .exactOptional(),
      language: z
        .string()
        .meta({
          description:
            'Requests the lists for a specific language. Expects ISO 639 alpha-2 format.',
        })
        .exactOptional(),
      maxDatabaseEntries: z
        .int32()
        .meta({
          description:
            'Sets the maximum number of entries that the client is willing to have in the local database for the specified list. This should be a power of 2 between 2**10 and 2**20. If zero, no database size limit is set.',
        })
        .exactOptional(),
      maxUpdateEntries: z
        .int32()
        .meta({
          description:
            'The maximum size in number of entries. The update will not contain more entries than this value. This should be a power of 2 between 2**10 and 2**20. If zero, no update size limit is set.',
        })
        .exactOptional(),
      region: z
        .string()
        .meta({
          description:
            "Requests the list for a specific geographic location. If not set the server may pick that value based on the user's IP address. Expects ISO 3166-1 alpha-2 format.",
        })
        .exactOptional(),
      supportedCompressions: z
        .array(z.enum(['COMPRESSION_TYPE_UNSPECIFIED', 'RAW', 'RICE']))
        .meta({ description: 'The compression types supported by the client.' })
        .exactOptional(),
    })
    .meta({ description: 'The constraints for this update.' })

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraints =
  z.infer<
    typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraintsSchema
  >

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema = z
  .object({
    constraints:
      GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraintsSchema.meta(
        { description: 'The constraints associated with this request.' },
      ).exactOptional(),
    platformType: z
      .enum([
        'PLATFORM_TYPE_UNSPECIFIED',
        'WINDOWS',
        'LINUX',
        'ANDROID',
        'OSX',
        'IOS',
        'ANY_PLATFORM',
        'ALL_PLATFORMS',
        'CHROME',
      ])
      .meta({ description: 'The type of platform at risk by entries present in the list.' })
      .exactOptional(),
    state: z
      .string()
      .meta({
        description:
          'The current state of the client for the requested list (the encrypted client state that was received from the last successful list update).',
      })
      .exactOptional(),
    threatEntryType: z
      .enum([
        'THREAT_ENTRY_TYPE_UNSPECIFIED',
        'URL',
        'EXECUTABLE',
        'IP_RANGE',
        'CHROME_EXTENSION',
        'FILENAME',
        'CERT',
      ])
      .meta({ description: 'The types of entries present in the list.' })
      .exactOptional(),
    threatType: z
      .enum([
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
      ])
      .meta({ description: 'The type of threat posed by entries present in the list.' })
      .exactOptional(),
  })
  .meta({ description: 'A single list update request.' })

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequest = z.infer<
  typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema
>

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestSchema = z
  .object({
    client: GoogleSecuritySafebrowsingV4ClientInfoSchema.meta({
      description: 'The client metadata.',
    }).exactOptional(),
    listUpdateRequests: z
      .array(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema)
      .meta({ description: 'The requested threat list updates.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a Safe Browsing API update request. Clients can request updates for multiple lists in a single request. The server may not respond to all requests, if the server has no updates for that list. NOTE: Field index 2 is unused. NEXT: 5',
  })

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequest = z.infer<
  typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestSchema
>

export const GoogleSecuritySafebrowsingV4RawHashesSchema = z
  .object({
    prefixSize: z
      .int32()
      .meta({
        description:
          'The number of bytes for each prefix encoded below. This field can be anywhere from 4 (shortest prefix) to 32 (full SHA256 hash).',
      })
      .exactOptional(),
    rawHashes: z
      .string()
      .meta({
        description:
          'The hashes, in binary format, concatenated into one long string. Hashes are sorted in lexicographic order. For JSON API users, hashes are base64-encoded.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The uncompressed threat entries in hash format of a particular prefix length. Hashes can be anywhere from 4 to 32 bytes in size. A large majority are 4 bytes, but some hashes are lengthened if they collide with the hash of a popular URL. Used for sending ThreatEntrySet to clients that do not support compression, or when sending non-4-byte hashes to clients that do support compression.',
  })

export type GoogleSecuritySafebrowsingV4RawHashes = z.infer<
  typeof GoogleSecuritySafebrowsingV4RawHashesSchema
>

export const GoogleSecuritySafebrowsingV4RawIndicesSchema = z
  .object({
    indices: z
      .array(z.int32())
      .meta({ description: 'The indices to remove from a lexicographically-sorted local list.' })
      .exactOptional(),
  })
  .meta({ description: 'A set of raw indices to remove from a local list.' })

export type GoogleSecuritySafebrowsingV4RawIndices = z.infer<
  typeof GoogleSecuritySafebrowsingV4RawIndicesSchema
>

export const GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema = z
  .object({
    encodedData: z
      .string()
      .meta({ description: 'The encoded deltas that are encoded using the Golomb-Rice coder.' })
      .exactOptional(),
    firstValue: z
      .string()
      .meta({
        description:
          "The offset of the first entry in the encoded data, or, if only a single integer was encoded, that single integer's value. If the field is empty or missing, assume zero.",
      })
      .exactOptional(),
    numEntries: z
      .int32()
      .meta({
        description:
          'The number of entries that are delta encoded in the encoded data. If only a single integer was encoded, this will be zero and the single value will be stored in `first_value`.',
      })
      .exactOptional(),
    riceParameter: z
      .int32()
      .meta({
        description:
          'The Golomb-Rice parameter, which is a number between 2 and 28. This field is missing (that is, zero) if `num_entries` is zero.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The Rice-Golomb encoded data. Used for sending compressed 4-byte hashes or compressed removal indices.',
  })

export type GoogleSecuritySafebrowsingV4RiceDeltaEncoding = z.infer<
  typeof GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema
>

export const GoogleSecuritySafebrowsingV4ThreatEntrySetSchema = z
  .object({
    compressionType: z
      .enum(['COMPRESSION_TYPE_UNSPECIFIED', 'RAW', 'RICE'])
      .meta({ description: 'The compression type for the entries in this set.' })
      .exactOptional(),
    rawHashes: GoogleSecuritySafebrowsingV4RawHashesSchema.meta({
      description: 'The raw SHA256-formatted entries.',
    }).exactOptional(),
    rawIndices: GoogleSecuritySafebrowsingV4RawIndicesSchema.meta({
      description: 'The raw removal indices for a local list.',
    }).exactOptional(),
    riceHashes: GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema.meta({
      description:
        'The encoded 4-byte prefixes of SHA256-formatted entries, using a Golomb-Rice encoding. The hashes are converted to uint32, sorted in ascending order, then delta encoded and stored as encoded_data.',
    }).exactOptional(),
    riceIndices: GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema.meta({
      description:
        'The encoded local, lexicographically-sorted list indices, using a Golomb-Rice encoding. Used for sending compressed removal indices. The removal indices (uint32) are sorted in ascending order, then delta encoded and stored as encoded_data.',
    }).exactOptional(),
  })
  .meta({
    description: "A set of threats that should be added or removed from a client's local database.",
  })

export type GoogleSecuritySafebrowsingV4ThreatEntrySet = z.infer<
  typeof GoogleSecuritySafebrowsingV4ThreatEntrySetSchema
>

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponseSchema = z
  .object({
    additions: z
      .array(GoogleSecuritySafebrowsingV4ThreatEntrySetSchema)
      .meta({
        description:
          "A set of entries to add to a local threat type's list. Repeated to allow for a combination of compressed and raw data to be sent in a single response.",
      })
      .exactOptional(),
    checksum: GoogleSecuritySafebrowsingV4ChecksumSchema.meta({
      description:
        "The expected SHA256 hash of the client state; that is, of the sorted list of all hashes present in the database after applying the provided update. If the client state doesn't match the expected state, the client must disregard this update and retry later.",
    }).exactOptional(),
    newClientState: z
      .string()
      .meta({ description: 'The new client state, in encrypted format. Opaque to clients.' })
      .exactOptional(),
    platformType: z
      .enum([
        'PLATFORM_TYPE_UNSPECIFIED',
        'WINDOWS',
        'LINUX',
        'ANDROID',
        'OSX',
        'IOS',
        'ANY_PLATFORM',
        'ALL_PLATFORMS',
        'CHROME',
      ])
      .meta({ description: 'The platform type for which data is returned.' })
      .exactOptional(),
    removals: z
      .array(GoogleSecuritySafebrowsingV4ThreatEntrySetSchema)
      .meta({
        description:
          "A set of entries to remove from a local threat type's list. In practice, this field is empty or contains exactly one ThreatEntrySet.",
      })
      .exactOptional(),
    responseType: z
      .enum(['RESPONSE_TYPE_UNSPECIFIED', 'PARTIAL_UPDATE', 'FULL_UPDATE'])
      .meta({
        description:
          'The type of response. This may indicate that an action is required by the client when the response is received.',
      })
      .exactOptional(),
    threatEntryType: z
      .enum([
        'THREAT_ENTRY_TYPE_UNSPECIFIED',
        'URL',
        'EXECUTABLE',
        'IP_RANGE',
        'CHROME_EXTENSION',
        'FILENAME',
        'CERT',
      ])
      .meta({ description: 'The format of the threats.' })
      .exactOptional(),
    threatType: z
      .enum([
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
      ])
      .meta({ description: 'The threat type for which data is returned.' })
      .exactOptional(),
  })
  .meta({ description: 'An update to an individual list.' })

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponse = z.infer<
  typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponseSchema
>

export const GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema = z.object({
  listUpdateResponses: z
    .array(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponseSchema)
    .meta({
      description:
        'The list updates requested by the clients. The number of responses here may be less than the number of requests sent by clients. This is the case, for example, if the server has no updates for a particular list.',
    })
    .exactOptional(),
  minimumWaitDuration: z
    .string()
    .meta({
      description:
        'The minimum duration the client must wait before issuing any update request. If this field is not set clients may update as soon as they want.',
    })
    .exactOptional(),
})

export type GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponse = z.infer<
  typeof GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema
>

export const GoogleSecuritySafebrowsingV4ThreatEntrySchema = z
  .object({
    digest: z
      .string()
      .meta({
        description:
          'The digest of an executable in SHA256 format. The API supports both binary and hex digests. For JSON requests, digests are base64-encoded.',
      })
      .exactOptional(),
    hash: z
      .string()
      .meta({
        description:
          'A hash prefix, consisting of the most significant 4-32 bytes of a SHA256 hash. This field is in binary format. For JSON requests, hashes are base64-encoded.',
      })
      .exactOptional(),
    url: z.string().meta({ description: 'A URL.' }).exactOptional(),
  })
  .meta({
    description:
      'An individual threat; for example, a malicious URL or its hash representation. Only one of these fields should be set.',
  })

export type GoogleSecuritySafebrowsingV4ThreatEntry = z.infer<
  typeof GoogleSecuritySafebrowsingV4ThreatEntrySchema
>

export const GoogleSecuritySafebrowsingV4ThreatInfoSchema = z
  .object({
    platformTypes: z
      .array(
        z.enum([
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
      )
      .meta({ description: 'The platform types to be checked.' })
      .exactOptional(),
    threatEntries: z
      .array(GoogleSecuritySafebrowsingV4ThreatEntrySchema)
      .meta({ description: 'The threat entries to be checked.' })
      .exactOptional(),
    threatEntryTypes: z
      .array(
        z.enum([
          'THREAT_ENTRY_TYPE_UNSPECIFIED',
          'URL',
          'EXECUTABLE',
          'IP_RANGE',
          'CHROME_EXTENSION',
          'FILENAME',
          'CERT',
        ]),
      )
      .meta({ description: 'The entry types to be checked.' })
      .exactOptional(),
    threatTypes: z
      .array(
        z.enum([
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
      )
      .meta({ description: 'The threat types to be checked.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The information regarding one or more threats that a client submits when checking for matches in threat lists.',
  })

export type GoogleSecuritySafebrowsingV4ThreatInfo = z.infer<
  typeof GoogleSecuritySafebrowsingV4ThreatInfoSchema
>

export const GoogleSecuritySafebrowsingV4FindFullHashesRequestSchema = z
  .object({
    apiClient: GoogleSecuritySafebrowsingV4ClientInfoSchema.meta({
      description:
        "Client metadata associated with callers of higher-level APIs built on top of the client's implementation.",
    }).exactOptional(),
    client: GoogleSecuritySafebrowsingV4ClientInfoSchema.meta({
      description: 'The client metadata.',
    }).exactOptional(),
    clientStates: z
      .array(z.string())
      .meta({
        description: "The current client states for each of the client's local threat lists.",
      })
      .exactOptional(),
    threatInfo: GoogleSecuritySafebrowsingV4ThreatInfoSchema.meta({
      description: 'The lists and hashes to be checked.',
    }).exactOptional(),
  })
  .meta({ description: 'Request to return full hashes matched by the provided hash prefixes.' })

export type GoogleSecuritySafebrowsingV4FindFullHashesRequest = z.infer<
  typeof GoogleSecuritySafebrowsingV4FindFullHashesRequestSchema
>

export const GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntrySchema = z
  .object({
    key: z
      .string()
      .meta({
        description: 'The metadata entry key. For JSON requests, the key is base64-encoded.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description: 'The metadata entry value. For JSON requests, the value is base64-encoded.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single metadata entry.' })

export type GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntry = z.infer<
  typeof GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntrySchema
>

export const GoogleSecuritySafebrowsingV4ThreatEntryMetadataSchema = z
  .object({
    entries: z
      .array(GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntrySchema)
      .meta({ description: 'The metadata entries.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The metadata associated with a specific threat entry. The client is expected to know the metadata key/value pairs associated with each threat type.',
  })

export type GoogleSecuritySafebrowsingV4ThreatEntryMetadata = z.infer<
  typeof GoogleSecuritySafebrowsingV4ThreatEntryMetadataSchema
>

export const GoogleSecuritySafebrowsingV4ThreatMatchSchema = z
  .object({
    cacheDuration: z
      .string()
      .meta({
        description:
          'The cache lifetime for the returned match. Clients must not cache this response for more than this duration to avoid false positives.',
      })
      .exactOptional(),
    platformType: z
      .enum([
        'PLATFORM_TYPE_UNSPECIFIED',
        'WINDOWS',
        'LINUX',
        'ANDROID',
        'OSX',
        'IOS',
        'ANY_PLATFORM',
        'ALL_PLATFORMS',
        'CHROME',
      ])
      .meta({ description: 'The platform type matching this threat.' })
      .exactOptional(),
    threat: GoogleSecuritySafebrowsingV4ThreatEntrySchema.meta({
      description: 'The threat matching this threat.',
    }).exactOptional(),
    threatEntryMetadata: GoogleSecuritySafebrowsingV4ThreatEntryMetadataSchema.meta({
      description: 'Optional metadata associated with this threat.',
    }).exactOptional(),
    threatEntryType: z
      .enum([
        'THREAT_ENTRY_TYPE_UNSPECIFIED',
        'URL',
        'EXECUTABLE',
        'IP_RANGE',
        'CHROME_EXTENSION',
        'FILENAME',
        'CERT',
      ])
      .meta({ description: 'The threat entry type matching this threat.' })
      .exactOptional(),
    threatType: z
      .enum([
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
      ])
      .meta({ description: 'The threat type matching this threat.' })
      .exactOptional(),
  })
  .meta({ description: 'A match when checking a threat entry in the Safe Browsing threat lists.' })

export type GoogleSecuritySafebrowsingV4ThreatMatch = z.infer<
  typeof GoogleSecuritySafebrowsingV4ThreatMatchSchema
>

export const GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema = z.object({
  matches: z
    .array(GoogleSecuritySafebrowsingV4ThreatMatchSchema)
    .meta({ description: 'The full hashes that matched the requested prefixes.' })
    .exactOptional(),
  minimumWaitDuration: z
    .string()
    .meta({
      description:
        'The minimum duration the client must wait before issuing any find hashes request. If this field is not set, clients can issue a request as soon as they want.',
    })
    .exactOptional(),
  negativeCacheDuration: z
    .string()
    .meta({
      description:
        'For requested entities that did not match the threat list, how long to cache the response.',
    })
    .exactOptional(),
})

export type GoogleSecuritySafebrowsingV4FindFullHashesResponse = z.infer<
  typeof GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema
>

export const GoogleSecuritySafebrowsingV4FindThreatMatchesRequestSchema = z
  .object({
    client: GoogleSecuritySafebrowsingV4ClientInfoSchema.meta({
      description: 'The client metadata.',
    }).exactOptional(),
    threatInfo: GoogleSecuritySafebrowsingV4ThreatInfoSchema.meta({
      description: 'The lists and entries to be checked for matches.',
    }).exactOptional(),
  })
  .meta({ description: 'Request to check entries against lists.' })

export type GoogleSecuritySafebrowsingV4FindThreatMatchesRequest = z.infer<
  typeof GoogleSecuritySafebrowsingV4FindThreatMatchesRequestSchema
>

export const GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema = z.object({
  matches: z
    .array(GoogleSecuritySafebrowsingV4ThreatMatchSchema)
    .meta({ description: 'The threat list matches.' })
    .exactOptional(),
})

export type GoogleSecuritySafebrowsingV4FindThreatMatchesResponse = z.infer<
  typeof GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema
>

export const GoogleSecuritySafebrowsingV4ThreatListDescriptorSchema = z
  .object({
    platformType: z
      .enum([
        'PLATFORM_TYPE_UNSPECIFIED',
        'WINDOWS',
        'LINUX',
        'ANDROID',
        'OSX',
        'IOS',
        'ANY_PLATFORM',
        'ALL_PLATFORMS',
        'CHROME',
      ])
      .meta({ description: "The platform type targeted by the list's entries." })
      .exactOptional(),
    threatEntryType: z
      .enum([
        'THREAT_ENTRY_TYPE_UNSPECIFIED',
        'URL',
        'EXECUTABLE',
        'IP_RANGE',
        'CHROME_EXTENSION',
        'FILENAME',
        'CERT',
      ])
      .meta({ description: 'The entry types contained in the list.' })
      .exactOptional(),
    threatType: z
      .enum([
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
      ])
      .meta({ description: "The threat type posed by the list's entries." })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an individual threat list. A list is defined by three parameters: the type of threat posed, the type of platform targeted by the threat, and the type of entries in the list.',
  })

export type GoogleSecuritySafebrowsingV4ThreatListDescriptor = z.infer<
  typeof GoogleSecuritySafebrowsingV4ThreatListDescriptorSchema
>

export const GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema = z.object({
  threatLists: z
    .array(GoogleSecuritySafebrowsingV4ThreatListDescriptorSchema)
    .meta({ description: 'The lists available for download by the client.' })
    .exactOptional(),
})

export type GoogleSecuritySafebrowsingV4ListThreatListsResponse = z.infer<
  typeof GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema
>

export const GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema = z
  .object({
    referrer: z
      .string()
      .meta({ description: 'Referrer of the resource. Only set if the referrer is available.' })
      .exactOptional(),
    remoteIp: z
      .string()
      .meta({ description: 'The remote IP of the resource in ASCII format. Either IPv4 or IPv6.' })
      .exactOptional(),
    type: z
      .enum([
        'THREAT_SOURCE_TYPE_UNSPECIFIED',
        'MATCHING_URL',
        'TAB_URL',
        'TAB_REDIRECT',
        'TAB_RESOURCE',
      ])
      .meta({ description: 'The type of source reported.' })
      .exactOptional(),
    url: z.string().meta({ description: 'The URL of the resource.' }).exactOptional(),
  })
  .meta({ description: 'A single resource related to a threat hit.' })

export type GoogleSecuritySafebrowsingV4ThreatHitThreatSource = z.infer<
  typeof GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema
>

export const GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema = z
  .object({
    regionCode: z
      .string()
      .meta({ description: "The UN M.49 region code associated with the user's location." })
      .exactOptional(),
    userId: z
      .string()
      .meta({ description: 'Unique user identifier defined by the client.' })
      .exactOptional(),
  })
  .meta({ description: 'Details about the user that encountered the threat.' })

export type GoogleSecuritySafebrowsingV4ThreatHitUserInfo = z.infer<
  typeof GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema
>

export const GoogleSecuritySafebrowsingV4ThreatHitSchema = z.object({
  clientInfo: GoogleSecuritySafebrowsingV4ClientInfoSchema.meta({
    description: 'Client-reported identification.',
  }).exactOptional(),
  entry: GoogleSecuritySafebrowsingV4ThreatEntrySchema.meta({
    description:
      'The threat entry responsible for the hit. Full hash should be reported for hash-based hits.',
  }).exactOptional(),
  platformType: z
    .enum([
      'PLATFORM_TYPE_UNSPECIFIED',
      'WINDOWS',
      'LINUX',
      'ANDROID',
      'OSX',
      'IOS',
      'ANY_PLATFORM',
      'ALL_PLATFORMS',
      'CHROME',
    ])
    .meta({ description: 'The platform type reported.' })
    .exactOptional(),
  resources: z
    .array(GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema)
    .meta({ description: 'The resources related to the threat hit.' })
    .exactOptional(),
  threatType: z
    .enum([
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
    ])
    .meta({ description: 'The threat type reported.' })
    .exactOptional(),
  userInfo: GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema.meta({
    description: 'Details about the user that encountered the threat.',
  }).exactOptional(),
})

export type GoogleSecuritySafebrowsingV4ThreatHit = z.infer<
  typeof GoogleSecuritySafebrowsingV4ThreatHitSchema
>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const getV4EncodedFullHashesEncodedRequestHandler = defineHandler({
  param: z.object({ encodedRequest: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    clientId: z.string().exactOptional(),
    clientVersion: z.string().exactOptional(),
  }),
  response: GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema,
})

export const getV4EncodedUpdatesEncodedRequestHandler = defineHandler({
  param: z.object({ encodedRequest: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    clientId: z.string().exactOptional(),
    clientVersion: z.string().exactOptional(),
  }),
  response: GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema,
})

export const postV4FullHashesFindHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleSecuritySafebrowsingV4FindFullHashesRequestSchema,
  response: GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema,
})

export const postV4ThreatHitsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleSecuritySafebrowsingV4ThreatHitSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV4ThreatListUpdatesFetchHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestSchema,
  response: GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema,
})

export const getV4ThreatListsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema,
})

export const postV4ThreatMatchesFindHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleSecuritySafebrowsingV4FindThreatMatchesRequestSchema,
  response: GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema,
})
