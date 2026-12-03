import { Hono } from 'hono'
import {
  getCallsBigbluebuttonCreateHandler,
  postCallsNextcloudTalkCreateHandler,
  postCallsWebexCreateHandler,
  postCallsGoogleMeetCreateHandler,
  postCallsConstructorgroupsCreateHandler,
} from '../routes'

export const callsHandler = new Hono()
  .get(
    '/calls/bigbluebutton/create',
    getCallsBigbluebuttonCreateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/nextcloud_talk/create',
    postCallsNextcloudTalkCreateHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/webex/create',
    postCallsWebexCreateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/google_meet/create',
    postCallsGoogleMeetCreateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calls/constructorgroups/create',
    postCallsConstructorgroupsCreateHandler(async (c) => { throw new Error('Not implemented') }),
  )
