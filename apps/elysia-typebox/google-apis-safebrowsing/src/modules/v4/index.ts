import { Elysia } from 'elysia'
import {
  GoogleProtobufEmptySchema,
  GoogleSecuritySafebrowsingV4ChecksumSchema,
  GoogleSecuritySafebrowsingV4ClientInfoSchema,
  GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestSchema,
  GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema,
  GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraintsSchema,
  GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema,
  GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponseSchema,
  GoogleSecuritySafebrowsingV4FindFullHashesRequestSchema,
  GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema,
  GoogleSecuritySafebrowsingV4FindThreatMatchesRequestSchema,
  GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema,
  GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema,
  GoogleSecuritySafebrowsingV4RawHashesSchema,
  GoogleSecuritySafebrowsingV4RawIndicesSchema,
  GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema,
  GoogleSecuritySafebrowsingV4ThreatEntrySchema,
  GoogleSecuritySafebrowsingV4ThreatEntryMetadataSchema,
  GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntrySchema,
  GoogleSecuritySafebrowsingV4ThreatEntrySetSchema,
  GoogleSecuritySafebrowsingV4ThreatHitSchema,
  GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema,
  GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema,
  GoogleSecuritySafebrowsingV4ThreatInfoSchema,
  GoogleSecuritySafebrowsingV4ThreatListDescriptorSchema,
  GoogleSecuritySafebrowsingV4ThreatMatchSchema,
} from '../../components/schemas'
import { V4Model } from './model'

export const v4 = new Elysia()
  .model({
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
    GoogleSecuritySafebrowsingV4Checksum: GoogleSecuritySafebrowsingV4ChecksumSchema,
    GoogleSecuritySafebrowsingV4ClientInfo: GoogleSecuritySafebrowsingV4ClientInfoSchema,
    GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequest:
      GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestSchema,
    GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequest:
      GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema,
    GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraints:
      GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestConstraintsSchema,
    GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponse:
      GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema,
    GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponse:
      GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseListUpdateResponseSchema,
    GoogleSecuritySafebrowsingV4FindFullHashesRequest:
      GoogleSecuritySafebrowsingV4FindFullHashesRequestSchema,
    GoogleSecuritySafebrowsingV4FindFullHashesResponse:
      GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema,
    GoogleSecuritySafebrowsingV4FindThreatMatchesRequest:
      GoogleSecuritySafebrowsingV4FindThreatMatchesRequestSchema,
    GoogleSecuritySafebrowsingV4FindThreatMatchesResponse:
      GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema,
    GoogleSecuritySafebrowsingV4ListThreatListsResponse:
      GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema,
    GoogleSecuritySafebrowsingV4RawHashes: GoogleSecuritySafebrowsingV4RawHashesSchema,
    GoogleSecuritySafebrowsingV4RawIndices: GoogleSecuritySafebrowsingV4RawIndicesSchema,
    GoogleSecuritySafebrowsingV4RiceDeltaEncoding:
      GoogleSecuritySafebrowsingV4RiceDeltaEncodingSchema,
    GoogleSecuritySafebrowsingV4ThreatEntry: GoogleSecuritySafebrowsingV4ThreatEntrySchema,
    GoogleSecuritySafebrowsingV4ThreatEntryMetadata:
      GoogleSecuritySafebrowsingV4ThreatEntryMetadataSchema,
    GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntry:
      GoogleSecuritySafebrowsingV4ThreatEntryMetadataMetadataEntrySchema,
    GoogleSecuritySafebrowsingV4ThreatEntrySet: GoogleSecuritySafebrowsingV4ThreatEntrySetSchema,
    GoogleSecuritySafebrowsingV4ThreatHit: GoogleSecuritySafebrowsingV4ThreatHitSchema,
    GoogleSecuritySafebrowsingV4ThreatHitThreatSource:
      GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema,
    GoogleSecuritySafebrowsingV4ThreatHitUserInfo:
      GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema,
    GoogleSecuritySafebrowsingV4ThreatInfo: GoogleSecuritySafebrowsingV4ThreatInfoSchema,
    GoogleSecuritySafebrowsingV4ThreatListDescriptor:
      GoogleSecuritySafebrowsingV4ThreatListDescriptorSchema,
    GoogleSecuritySafebrowsingV4ThreatMatch: GoogleSecuritySafebrowsingV4ThreatMatchSchema,
  })
  .get('/v4/encodedFullHashes/:encodedRequest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V4Model.safebrowsingEncodedFullHashesGetParams,
    query: V4Model.safebrowsingEncodedFullHashesGetQuery,
    response: { 200: 'GoogleSecuritySafebrowsingV4FindFullHashesResponse' },
    detail: { tags: ['encodedFullHashes'], operationId: 'safebrowsing.encodedFullHashes.get' },
  })
  .get('/v4/encodedUpdates/:encodedRequest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V4Model.safebrowsingEncodedUpdatesGetParams,
    query: V4Model.safebrowsingEncodedUpdatesGetQuery,
    response: { 200: 'GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponse' },
    detail: { tags: ['encodedUpdates'], operationId: 'safebrowsing.encodedUpdates.get' },
  })
  .post('/v4/fullHashes:find', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V4Model.safebrowsingFullHashesFindQuery,
    body: 'GoogleSecuritySafebrowsingV4FindFullHashesRequest',
    response: { 200: 'GoogleSecuritySafebrowsingV4FindFullHashesResponse' },
    detail: {
      tags: ['fullHashes'],
      description: 'Finds the full hashes that match the requested hash prefixes.',
      operationId: 'safebrowsing.fullHashes.find',
    },
  })
  .post('/v4/threatHits', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V4Model.safebrowsingThreatHitsCreateQuery,
    body: 'GoogleSecuritySafebrowsingV4ThreatHit',
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['threatHits'],
      description:
        'Reports a Safe Browsing threat list hit to Google. Only projects with TRUSTED_REPORTER visibility can use this method.',
      operationId: 'safebrowsing.threatHits.create',
    },
  })
  .post('/v4/threatListUpdates:fetch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V4Model.safebrowsingThreatListUpdatesFetchQuery,
    body: 'GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequest',
    response: { 200: 'GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponse' },
    detail: {
      tags: ['threatListUpdates'],
      description:
        'Fetches the most recent threat list updates. A client can request updates for multiple lists at once.',
      operationId: 'safebrowsing.threatListUpdates.fetch',
    },
  })
  .get('/v4/threatLists', ({ query }) => { throw new Error('Not implemented') }, {
    query: V4Model.safebrowsingThreatListsListQuery,
    response: { 200: 'GoogleSecuritySafebrowsingV4ListThreatListsResponse' },
    detail: {
      tags: ['threatLists'],
      description: 'Lists the Safe Browsing threat lists available for download.',
      operationId: 'safebrowsing.threatLists.list',
    },
  })
  .post('/v4/threatMatches:find', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V4Model.safebrowsingThreatMatchesFindQuery,
    body: 'GoogleSecuritySafebrowsingV4FindThreatMatchesRequest',
    response: { 200: 'GoogleSecuritySafebrowsingV4FindThreatMatchesResponse' },
    detail: {
      tags: ['threatMatches'],
      description: 'Finds the threat entries that match the Safe Browsing lists.',
      operationId: 'safebrowsing.threatMatches.find',
    },
  })
