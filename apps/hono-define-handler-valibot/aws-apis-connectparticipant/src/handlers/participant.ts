import { Hono } from 'hono'
import {
  postParticipantCompleteAttachmentUploadXAmzBearerHandler,
  postParticipantConnectionXAmzBearerHandler,
  postParticipantDisconnectXAmzBearerHandler,
  postParticipantAttachmentXAmzBearerHandler,
  postParticipantTranscriptXAmzBearerHandler,
  postParticipantEventXAmzBearerHandler,
  postParticipantMessageXAmzBearerHandler,
  postParticipantStartAttachmentUploadXAmzBearerHandler,
} from '../routes'

export const participantHandler = new Hono()
  .post(
    '/participant/complete-attachment-upload#X-Amz-Bearer',
    postParticipantCompleteAttachmentUploadXAmzBearerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/participant/connection#X-Amz-Bearer',
    postParticipantConnectionXAmzBearerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/participant/disconnect#X-Amz-Bearer',
    postParticipantDisconnectXAmzBearerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/participant/attachment#X-Amz-Bearer',
    postParticipantAttachmentXAmzBearerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/participant/transcript#X-Amz-Bearer',
    postParticipantTranscriptXAmzBearerHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/participant/event#X-Amz-Bearer',
    postParticipantEventXAmzBearerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/participant/message#X-Amz-Bearer',
    postParticipantMessageXAmzBearerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/participant/start-attachment-upload#X-Amz-Bearer',
    postParticipantStartAttachmentUploadXAmzBearerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
