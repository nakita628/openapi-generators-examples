import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetPlaybackKeyPairResponseSchema,
  PlaybackKeyPairSchema,
  PlaybackKeyPairArnSchema,
  PlaybackKeyPairFingerprintSchema,
  PlaybackKeyPairNameSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  TagsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { GetplaybackkeypairModel } from './model'

export const getplaybackkeypair = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetPlaybackKeyPairResponse: GetPlaybackKeyPairResponseSchema,
    PlaybackKeyPair: PlaybackKeyPairSchema,
    PlaybackKeyPairArn: PlaybackKeyPairArnSchema,
    PlaybackKeyPairFingerprint: PlaybackKeyPairFingerprintSchema,
    PlaybackKeyPairName: PlaybackKeyPairNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/GetPlaybackKeyPair', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetplaybackkeypairModel.GetPlaybackKeyPairHeaders,
    body: GetplaybackkeypairModel.GetPlaybackKeyPairBody,
    response: {
      200: 'GetPlaybackKeyPairResponse',
      480: 'ResourceNotFoundException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Gets a specified playback authorization key pair and returns the <code>arn</code> and <code>fingerprint</code>. The <code>privateKey</code> held by the caller can be used to generate viewer authorization tokens, to grant viewers access to private channels. For more information, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/private-channels.html">Setting Up Private Channels</a> in the <i>Amazon IVS User Guide</i>.',
      operationId: 'GetPlaybackKeyPair',
    },
  })
