import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GoogleProtobufEmptySchema,
  GoogleSecuritySafebrowsingV4ClientInfoSchema,
  GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema,
  GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema,
  GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema,
  GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema,
  GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema,
  GoogleSecuritySafebrowsingV4ThreatEntrySchema,
  GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema,
  GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema,
  GoogleSecuritySafebrowsingV4ThreatInfoSchema,
} from '../components'

const t = initTRPC.create()

export const v4Router = t.router({
  getV4EncodedFullHashesEncodedRequest: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        encodedRequest: 'string',
        'clientId?': 'string',
        'clientVersion?': 'string',
      }),
    )
    .output(GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4EncodedUpdatesEncodedRequest: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        encodedRequest: 'string',
        'clientId?': 'string',
        'clientVersion?': 'string',
      }),
    )
    .output(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4FullHashesFind: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
      }),
    )
    .output(GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ThreatHits: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ThreatListUpdatesFetch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'client?': GoogleSecuritySafebrowsingV4ClientInfoSchema.describe('The client metadata.'),
        'listUpdateRequests?': type(
          GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema,
        )
          .array()
          .describe('The requested threat list updates.'),
      }),
    )
    .output(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ThreatLists: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    )
    .output(GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ThreatMatchesFind: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'client?': GoogleSecuritySafebrowsingV4ClientInfoSchema.describe('The client metadata.'),
        'threatInfo?': GoogleSecuritySafebrowsingV4ThreatInfoSchema.describe(
          'The lists and entries to be checked for matches.',
        ),
      }),
    )
    .output(GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
