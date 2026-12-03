import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  GoogleProtobufEmptySchema,
  GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestSchema,
  GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema,
  GoogleSecuritySafebrowsingV4FindFullHashesRequestSchema,
  GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema,
  GoogleSecuritySafebrowsingV4FindThreatMatchesRequestSchema,
  GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema,
  GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema,
  GoogleSecuritySafebrowsingV4ThreatHitSchema,
} from '../components'

export const v4Handler = new Hono()
  .get(
    '/v4/encodedFullHashes/:encodedRequest',
    describeRoute({
      description: '',
      operationId: 'safebrowsing.encodedFullHashes.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['encodedFullHashes'],
    }),
    validator('param', v.object({ encodedRequest: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/encodedUpdates/:encodedRequest',
    describeRoute({
      description: '',
      operationId: 'safebrowsing.encodedUpdates.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['encodedUpdates'],
    }),
    validator('param', v.object({ encodedRequest: v.string() })),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/fullHashes:find',
    describeRoute({
      description: 'Finds the full hashes that match the requested hash prefixes.',
      operationId: 'safebrowsing.fullHashes.find',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['fullHashes'],
    }),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', GoogleSecuritySafebrowsingV4FindFullHashesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/threatHits',
    describeRoute({
      description:
        'Reports a Safe Browsing threat list hit to Google. Only projects with TRUSTED_REPORTER visibility can use this method.',
      operationId: 'safebrowsing.threatHits.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GoogleProtobufEmptySchema) } },
          description: 'Successful response',
        },
      },
      tags: ['threatHits'],
    }),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', GoogleSecuritySafebrowsingV4ThreatHitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/threatListUpdates:fetch',
    describeRoute({
      description:
        'Fetches the most recent threat list updates. A client can request updates for multiple lists at once.',
      operationId: 'safebrowsing.threatListUpdates.fetch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['threatListUpdates'],
    }),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/threatLists',
    describeRoute({
      description: 'Lists the Safe Browsing threat lists available for download.',
      operationId: 'safebrowsing.threatLists.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['threatLists'],
    }),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/threatMatches:find',
    describeRoute({
      description: 'Finds the threat entries that match the Safe Browsing lists.',
      operationId: 'safebrowsing.threatMatches.find',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['threatMatches'],
    }),
    validator(
      'query',
      v.partial(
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
    ),
    validator('json', GoogleSecuritySafebrowsingV4FindThreatMatchesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
