import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ListPlaybackKeyPairsResponseSchema,
  PaginationTokenSchema,
  PlaybackKeyPairArnSchema,
  PlaybackKeyPairListSchema,
  PlaybackKeyPairNameSchema,
  PlaybackKeyPairSummarySchema,
  TagValueSchema,
  TagsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListplaybackkeypairsModel } from './model'

export const listplaybackkeypairs = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ListPlaybackKeyPairsResponse: ListPlaybackKeyPairsResponseSchema,
    PaginationToken: PaginationTokenSchema,
    PlaybackKeyPairArn: PlaybackKeyPairArnSchema,
    PlaybackKeyPairList: PlaybackKeyPairListSchema,
    PlaybackKeyPairName: PlaybackKeyPairNameSchema,
    PlaybackKeyPairSummary: PlaybackKeyPairSummarySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/ListPlaybackKeyPairs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListplaybackkeypairsModel.ListPlaybackKeyPairsQuery,
    headers: ListplaybackkeypairsModel.ListPlaybackKeyPairsHeaders,
    body: ListplaybackkeypairsModel.ListPlaybackKeyPairsBody,
    response: {
      200: 'ListPlaybackKeyPairsResponse',
      480: 'AccessDeniedException',
      481: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Gets summary information about playback key pairs. For more information, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/private-channels.html">Setting Up Private Channels</a> in the <i>Amazon IVS User Guide</i>.',
      operationId: 'ListPlaybackKeyPairs',
    },
  })
