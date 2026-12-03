import { Hono } from 'hono'
import {
  postContactCreateParticipantHandler,
  getContactAttributesInstanceIdInitialContactIdHandler,
  getContactReferencesInstanceIdContactIdReferenceTypesHandler,
  postContactMonitorHandler,
  postContactResumeRecordingHandler,
  putContactChatHandler,
  postContactStartRecordingHandler,
  postContactStartStreamingHandler,
  putContactOutboundVoiceHandler,
  putContactTaskHandler,
  postContactStopHandler,
  postContactStopRecordingHandler,
  postContactStopStreamingHandler,
  postContactSuspendRecordingHandler,
  postContactTransferHandler,
  postContactAttributesHandler,
  postContactScheduleHandler,
  putContactParticipantRoleConfigInstanceIdContactIdHandler,
} from '../routes'

export const contactHandler = new Hono()
  .post(
    '/contact/create-participant',
    postContactCreateParticipantHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contact/attributes/:InstanceId/:InitialContactId',
    getContactAttributesInstanceIdInitialContactIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/contact/references/:InstanceId/:ContactId#referenceTypes',
    getContactReferencesInstanceIdContactIdReferenceTypesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/contact/monitor',
    postContactMonitorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contact/resume-recording',
    postContactResumeRecordingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/contact/chat',
    putContactChatHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contact/start-recording',
    postContactStartRecordingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contact/start-streaming',
    postContactStartStreamingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/contact/outbound-voice',
    putContactOutboundVoiceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/contact/task',
    putContactTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contact/stop',
    postContactStopHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contact/stop-recording',
    postContactStopRecordingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contact/stop-streaming',
    postContactStopStreamingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contact/suspend-recording',
    postContactSuspendRecordingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contact/transfer',
    postContactTransferHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contact/attributes',
    postContactAttributesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contact/schedule',
    postContactScheduleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/contact/participant-role-config/:InstanceId/:ContactId',
    putContactParticipantRoleConfigInstanceIdContactIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
