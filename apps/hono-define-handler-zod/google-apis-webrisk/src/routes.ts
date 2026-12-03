import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleCloudWebriskV1RawHashesSchema = z
  .object({
    prefixSize: z
      .int32()
      .meta({
        description:
          'The number of bytes for each prefix encoded below. This field can be anywhere from 4 (shortest prefix) to 32 (full SHA256 hash). In practice this is almost always 4, except in exceptional circumstances.',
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
      'The uncompressed threat entries in hash format. Hashes can be anywhere from 4 to 32 bytes in size. A large majority are 4 bytes, but some hashes are lengthened if they collide with the hash of a popular URI. Used for sending ThreatEntryAdditons to clients that do not support compression, or when sending non-4-byte hashes to clients that do support compression.',
  })

export type GoogleCloudWebriskV1RawHashes = z.infer<typeof GoogleCloudWebriskV1RawHashesSchema>

export const GoogleCloudWebriskV1RiceDeltaEncodingSchema = z
  .object({
    encodedData: z
      .string()
      .meta({ description: 'The encoded deltas that are encoded using the Golomb-Rice coder.' })
      .exactOptional(),
    entryCount: z
      .int32()
      .meta({
        description:
          'The number of entries that are delta encoded in the encoded data. If only a single integer was encoded, this will be zero and the single value will be stored in `first_value`.',
      })
      .exactOptional(),
    firstValue: z
      .string()
      .meta({
        description:
          "The offset of the first entry in the encoded data, or, if only a single integer was encoded, that single integer's value. If the field is empty or missing, assume zero.",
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

export type GoogleCloudWebriskV1RiceDeltaEncoding = z.infer<
  typeof GoogleCloudWebriskV1RiceDeltaEncodingSchema
>

export const GoogleCloudWebriskV1ThreatEntryAdditionsSchema = z
  .object({
    rawHashes: z
      .array(GoogleCloudWebriskV1RawHashesSchema)
      .meta({
        description:
          'The raw SHA256-formatted entries. Repeated to allow returning sets of hashes with different prefix sizes.',
      })
      .exactOptional(),
    riceHashes: GoogleCloudWebriskV1RiceDeltaEncodingSchema.meta({
      description:
        'The encoded 4-byte prefixes of SHA256-formatted entries, using a Golomb-Rice encoding. The hashes are converted to uint32, sorted in ascending order, then delta encoded and stored as encoded_data.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Contains the set of entries to add to a local database. May contain a combination of compressed and raw data in a single response.',
  })

export type GoogleCloudWebriskV1ThreatEntryAdditions = z.infer<
  typeof GoogleCloudWebriskV1ThreatEntryAdditionsSchema
>

export const GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksumSchema = z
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

export type GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksum = z.infer<
  typeof GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksumSchema
>

export const GoogleCloudWebriskV1RawIndicesSchema = z
  .object({
    indices: z
      .array(z.int32())
      .meta({ description: 'The indices to remove from a lexicographically-sorted local list.' })
      .exactOptional(),
  })
  .meta({ description: 'A set of raw indices to remove from a local list.' })

export type GoogleCloudWebriskV1RawIndices = z.infer<typeof GoogleCloudWebriskV1RawIndicesSchema>

export const GoogleCloudWebriskV1ThreatEntryRemovalsSchema = z
  .object({
    rawIndices: GoogleCloudWebriskV1RawIndicesSchema.meta({
      description: 'The raw removal indices for a local list.',
    }).exactOptional(),
    riceIndices: GoogleCloudWebriskV1RiceDeltaEncodingSchema.meta({
      description:
        'The encoded local, lexicographically-sorted list indices, using a Golomb-Rice encoding. Used for sending compressed removal indices. The removal indices (uint32) are sorted in ascending order, then delta encoded and stored as encoded_data.',
    }).exactOptional(),
  })
  .meta({ description: 'Contains the set of entries to remove from a local database.' })

export type GoogleCloudWebriskV1ThreatEntryRemovals = z.infer<
  typeof GoogleCloudWebriskV1ThreatEntryRemovalsSchema
>

export const GoogleCloudWebriskV1ComputeThreatListDiffResponseSchema = z.object({
  additions: GoogleCloudWebriskV1ThreatEntryAdditionsSchema.meta({
    description: "A set of entries to add to a local threat type's list.",
  }).exactOptional(),
  checksum: GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksumSchema.meta({
    description:
      "The expected SHA256 hash of the client state; that is, of the sorted list of all hashes present in the database after applying the provided diff. If the client state doesn't match the expected state, the client must discard this diff and retry later.",
  }).exactOptional(),
  newVersionToken: z
    .string()
    .meta({
      description:
        "The new opaque client version token. This should be retained by the client and passed into the next call of ComputeThreatListDiff as 'version_token'. A separate version token should be stored and used for each threatList.",
    })
    .exactOptional(),
  recommendedNextDiff: z
    .string()
    .meta({
      description:
        'The soonest the client should wait before issuing any diff request. Querying sooner is unlikely to produce a meaningful diff. Waiting longer is acceptable considering the use case. If this field is not set clients may update as soon as they want.',
    })
    .exactOptional(),
  removals: GoogleCloudWebriskV1ThreatEntryRemovalsSchema.meta({
    description:
      "A set of entries to remove from a local threat type's list. This field may be empty.",
  }).exactOptional(),
  responseType: z
    .enum(['RESPONSE_TYPE_UNSPECIFIED', 'DIFF', 'RESET'])
    .meta({
      description:
        'The type of response. This may indicate that an action must be taken by the client when the response is received.',
    })
    .exactOptional(),
})

export type GoogleCloudWebriskV1ComputeThreatListDiffResponse = z.infer<
  typeof GoogleCloudWebriskV1ComputeThreatListDiffResponseSchema
>

export const GoogleCloudWebriskV1SearchHashesResponseThreatHashSchema = z
  .object({
    expireTime: z
      .string()
      .meta({
        description:
          'The cache lifetime for the returned match. Clients must not cache this response past this timestamp to avoid false positives.',
      })
      .exactOptional(),
    hash: z
      .string()
      .meta({
        description:
          'A 32 byte SHA256 hash. This field is in binary format. For JSON requests, hashes are base64-encoded.',
      })
      .exactOptional(),
    threatTypes: z
      .array(
        z.enum([
          'THREAT_TYPE_UNSPECIFIED',
          'MALWARE',
          'SOCIAL_ENGINEERING',
          'UNWANTED_SOFTWARE',
          'SOCIAL_ENGINEERING_EXTENDED_COVERAGE',
        ]),
      )
      .meta({
        description: 'The ThreatList this threat belongs to. This must contain at least one entry.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains threat information on a matching hash.' })

export type GoogleCloudWebriskV1SearchHashesResponseThreatHash = z.infer<
  typeof GoogleCloudWebriskV1SearchHashesResponseThreatHashSchema
>

export const GoogleCloudWebriskV1SearchHashesResponseSchema = z.object({
  negativeExpireTime: z
    .string()
    .meta({
      description:
        'For requested entities that did not match the threat list, how long to cache the response until.',
    })
    .exactOptional(),
  threats: z
    .array(GoogleCloudWebriskV1SearchHashesResponseThreatHashSchema)
    .meta({
      description:
        'The full hashes that matched the requested prefixes. The hash will be populated in the key.',
    })
    .exactOptional(),
})

export type GoogleCloudWebriskV1SearchHashesResponse = z.infer<
  typeof GoogleCloudWebriskV1SearchHashesResponseSchema
>

export const GoogleCloudWebriskV1SearchUrisResponseThreatUriSchema = z
  .object({
    expireTime: z
      .string()
      .meta({
        description:
          'The cache lifetime for the returned match. Clients must not cache this response past this timestamp to avoid false positives.',
      })
      .exactOptional(),
    threatTypes: z
      .array(
        z.enum([
          'THREAT_TYPE_UNSPECIFIED',
          'MALWARE',
          'SOCIAL_ENGINEERING',
          'UNWANTED_SOFTWARE',
          'SOCIAL_ENGINEERING_EXTENDED_COVERAGE',
        ]),
      )
      .meta({ description: 'The ThreatList this threat belongs to.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains threat information on a matching uri.' })

export type GoogleCloudWebriskV1SearchUrisResponseThreatUri = z.infer<
  typeof GoogleCloudWebriskV1SearchUrisResponseThreatUriSchema
>

export const GoogleCloudWebriskV1SearchUrisResponseSchema = z.object({
  threat: GoogleCloudWebriskV1SearchUrisResponseThreatUriSchema.meta({
    description: 'The threat list matches. This might be empty if the URI is on no list.',
  }).exactOptional(),
})

export type GoogleCloudWebriskV1SearchUrisResponse = z.infer<
  typeof GoogleCloudWebriskV1SearchUrisResponseSchema
>

export const GoogleCloudWebriskV1SubmissionSchema = z
  .object({
    uri: z
      .string()
      .meta({
        description:
          'Required. The URI that is being reported for malicious content to be analyzed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Wraps a URI that might be displaying malicious content.' })

export type GoogleCloudWebriskV1Submission = z.infer<typeof GoogleCloudWebriskV1SubmissionSchema>

export const GoogleLongrunningCancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type GoogleLongrunningCancelOperationRequest = z.infer<
  typeof GoogleLongrunningCancelOperationRequestSchema
>

export const GoogleRpcStatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type GoogleRpcStatus = z.infer<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: GoogleRpcStatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({ description: 'Contains a `SubmitUriMetadata` object.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Matches the `/v1/{project-name}/operations/{operation-id}` pattern.' })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type GoogleLongrunningOperation = z.infer<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(GoogleLongrunningOperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = z.infer<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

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

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1HashesSearchHandler = defineHandler({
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
    hashPrefix: z.string().exactOptional(),
    threatTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'THREAT_TYPE_UNSPECIFIED',
            'MALWARE',
            'SOCIAL_ENGINEERING',
            'UNWANTED_SOFTWARE',
            'SOCIAL_ENGINEERING_EXTENDED_COVERAGE',
          ]),
        ),
      )
      .exactOptional(),
  }),
  response: GoogleCloudWebriskV1SearchHashesResponseSchema,
})

export const getV1ThreatListsComputeDiffHandler = defineHandler({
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
    'constraints.maxDatabaseEntries': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'constraints.maxDiffEntries': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'constraints.supportedCompressions': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['COMPRESSION_TYPE_UNSPECIFIED', 'RAW', 'RICE'])),
      )
      .exactOptional(),
    threatType: z
      .enum([
        'THREAT_TYPE_UNSPECIFIED',
        'MALWARE',
        'SOCIAL_ENGINEERING',
        'UNWANTED_SOFTWARE',
        'SOCIAL_ENGINEERING_EXTENDED_COVERAGE',
      ])
      .exactOptional(),
    versionToken: z.string().exactOptional(),
  }),
  response: GoogleCloudWebriskV1ComputeThreatListDiffResponseSchema,
})

export const getV1UrisSearchHandler = defineHandler({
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
    threatTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'THREAT_TYPE_UNSPECIFIED',
            'MALWARE',
            'SOCIAL_ENGINEERING',
            'UNWANTED_SOFTWARE',
            'SOCIAL_ENGINEERING_EXTENDED_COVERAGE',
          ]),
        ),
      )
      .exactOptional(),
    uri: z.string().exactOptional(),
  }),
  response: GoogleCloudWebriskV1SearchUrisResponseSchema,
})

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  response: GoogleLongrunningOperationSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  response: GoogleProtobufEmptySchema,
})

export const getV1NameOperationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const postV1NameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  json: GoogleLongrunningCancelOperationRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1ParentSubmissionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  json: GoogleCloudWebriskV1SubmissionSchema,
  response: GoogleCloudWebriskV1SubmissionSchema,
})
