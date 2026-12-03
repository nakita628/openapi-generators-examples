import { Elysia } from 'elysia'
import {
  ChannelSchema,
  IntervalSchema,
  ListChannelsResponseSchema,
  ListPlatformsResponseSchema,
  ListReleasesResponseSchema,
  ListVersionsResponseSchema,
  PlatformSchema,
  ReleaseSchema,
  VersionSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Channel: ChannelSchema,
    Interval: IntervalSchema,
    ListChannelsResponse: ListChannelsResponseSchema,
    ListPlatformsResponse: ListPlatformsResponseSchema,
    ListReleasesResponse: ListReleasesResponseSchema,
    ListVersionsResponse: ListVersionsResponseSchema,
    Platform: PlatformSchema,
    Release: ReleaseSchema,
    Version: VersionSchema,
  })
  .get('/v1/:parent/channels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.versionhistoryPlatformsChannelsListParams,
    query: V1Model.versionhistoryPlatformsChannelsListQuery,
    response: { 200: 'ListChannelsResponse' },
    detail: {
      tags: ['platforms'],
      description: 'Returns list of channels that are available for a given platform.',
      operationId: 'versionhistory.platforms.channels.list',
    },
  })
  .get('/v1/:parent/platforms', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.versionhistoryPlatformsListParams,
    query: V1Model.versionhistoryPlatformsListQuery,
    response: { 200: 'ListPlatformsResponse' },
    detail: {
      tags: ['platforms'],
      description:
        'Returns list of platforms that are available for a given product. The resource "product" has no resource name in its name.',
      operationId: 'versionhistory.platforms.list',
    },
  })
  .get('/v1/:parent/releases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.versionhistoryPlatformsChannelsVersionsReleasesListParams,
    query: V1Model.versionhistoryPlatformsChannelsVersionsReleasesListQuery,
    response: { 200: 'ListReleasesResponse' },
    detail: {
      tags: ['platforms'],
      description: 'Returns list of releases of the given version.',
      operationId: 'versionhistory.platforms.channels.versions.releases.list',
    },
  })
  .get('/v1/:parent/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.versionhistoryPlatformsChannelsVersionsListParams,
    query: V1Model.versionhistoryPlatformsChannelsVersionsListQuery,
    response: { 200: 'ListVersionsResponse' },
    detail: {
      tags: ['platforms'],
      description: 'Returns list of version for the given platform/channel.',
      operationId: 'versionhistory.platforms.channels.versions.list',
    },
  })
