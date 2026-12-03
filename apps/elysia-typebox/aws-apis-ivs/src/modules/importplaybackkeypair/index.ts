import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  ImportPlaybackKeyPairResponseSchema,
  PendingVerificationSchema,
  PlaybackKeyPairSchema,
  PlaybackKeyPairArnSchema,
  PlaybackKeyPairFingerprintSchema,
  PlaybackKeyPairNameSchema,
  ServiceQuotaExceededExceptionSchema,
  TagValueSchema,
  TagsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ImportplaybackkeypairModel } from './model'

export const importplaybackkeypair = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    ImportPlaybackKeyPairResponse: ImportPlaybackKeyPairResponseSchema,
    PendingVerification: PendingVerificationSchema,
    PlaybackKeyPair: PlaybackKeyPairSchema,
    PlaybackKeyPairArn: PlaybackKeyPairArnSchema,
    PlaybackKeyPairFingerprint: PlaybackKeyPairFingerprintSchema,
    PlaybackKeyPairName: PlaybackKeyPairNameSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/ImportPlaybackKeyPair', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ImportplaybackkeypairModel.ImportPlaybackKeyPairHeaders,
    body: ImportplaybackkeypairModel.ImportPlaybackKeyPairBody,
    response: {
      200: 'ImportPlaybackKeyPairResponse',
      480: 'AccessDeniedException',
      481: 'ValidationException',
      482: 'PendingVerification',
      483: 'ConflictException',
      484: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description:
        'Imports the public portion of a new key pair and returns its <code>arn</code> and <code>fingerprint</code>. The <code>privateKey</code> can then be used to generate viewer authorization tokens, to grant viewers access to private channels. For more information, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/private-channels.html">Setting Up Private Channels</a> in the <i>Amazon IVS User Guide</i>.',
      operationId: 'ImportPlaybackKeyPair',
    },
  })
