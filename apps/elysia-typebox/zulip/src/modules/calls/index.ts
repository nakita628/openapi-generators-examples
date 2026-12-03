import { Elysia } from 'elysia'
import {
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'
import { CallsModel } from './model'

export const calls = new Elysia()
  .model({
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
  })
  .get('/calls/bigbluebutton/create', ({ query }) => { throw new Error('Not implemented') }, {
    query: CallsModel.createBigBlueButtonVideoCallQuery,
    response: { 200: CallsModel.createBigBlueButtonVideoCallResponse200 },
    detail: {
      tags: ['channels'],
      summary: 'Create BigBlueButton video call',
      description:
        "Create a video call URL for a BigBlueButton video call.\nRequires [BigBlueButton 2.4+](/integrations/big-blue-button)\nto be configured on the Zulip server.\n\nThe acting user will be given the moderator role on the call.\n\nReturns an error if BigBlueButton isn't the organization's\n[configured call provider](/help/configure-call-provider).\n\n**Changes**: Prior to Zulip 14.0 (feature level 528),\nthis endpoint did not verify that the organization had\nconfigured BigBlueButton as its video call provider.\n\nPrior to Zulip 10.0 (feature level 337), every\nuser was given the moderator role on BigBlueButton calls, via\nencoding a moderator password in the generated URLs.\n",
      operationId: 'create-big-blue-button-video-call',
    },
  })
  .post('/calls/nextcloud_talk/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: CallsModel.createNextcloudTalkVideoCallBody,
    response: { 200: CallsModel.createNextcloudTalkVideoCallResponse200 },
    detail: {
      tags: ['channels'],
      summary: 'Create Nextcloud Talk video call',
      description:
        "Create a video call URL for a Nextcloud Talk video call. Requires\n[Nextcloud Talk](/integrations/nextcloud-talk) to be configured on the\nZulip server.\n\nReturns an error if Nextcloud Talk isn't the organization's\n[configured call provider](/help/configure-call-provider).\n\n**Changes**: Prior to Zulip 14.0 (feature level 528),\nthis endpoint did not verify that the organization had\nconfigured Nextcloud Talk as its video call provider.\n\nNew in Zulip 12.0 (feature level 465).\n",
      operationId: 'create-nextcloud-talk-video-call',
    },
  })
  .post('/calls/webex/create', () => { throw new Error('Not implemented') }, {
    response: { 200: CallsModel.createWebexVideoCallResponse200 },
    detail: {
      tags: ['channels'],
      summary: 'Create Webex video call',
      description:
        "Create a video call URL for a Webex video call.\n\nRequires [Webex integration](/integrations/webex) to be configured\non the Zulip server.\n\nClients should confirm that the user has completed the OAuth process\nwith Webex and has a Webex token before attempting to create a video\ncall URL. See the `has_webex_token` field in the [`POST /register`\nresponse](/api/register-queue), as well as the [`has_webex_token`\nevent type](/api/get-events#has_webex_token).\n\nReturns an error if Webex isn't the organization's\n[configured call provider](/help/configure-call-provider).\n\n**Changes**: Prior to Zulip 14.0 (feature level 528),\nthis endpoint did not verify that the organization had\nconfigured Webex as its video call provider.\n\nNew in Zulip 12.0 (feature level 493).\n",
      operationId: 'create-webex-video-call',
    },
  })
  .post('/calls/google_meet/create', () => { throw new Error('Not implemented') }, {
    response: { 200: CallsModel.createGoogleMeetVideoCallResponse200 },
    detail: {
      tags: ['channels'],
      summary: 'Create Google Meet video call',
      description:
        "Create a video call URL for a Google Meet video call.\n\nRequires the [Google Meet integration](/integrations/google-meet) to be\nconfigured on the Zulip server.\n\nClients should confirm that the user has completed the OAuth process\nwith Google and has a Google Meet token before attempting to create a\nvideo call URL. See the `has_google_meet_token` field in the [`POST\n/register` response](/api/register-queue), as well as the\n[`has_google_meet_token` event type](/api/get-events#has_google_meet_token).\n\nReturns an error if Google Meet isn't the organization's\n[configured call provider](/help/configure-call-provider).\n\n**Changes**: Prior to Zulip 14.0 (feature level 528),\nthis endpoint did not verify that the organization had\nconfigured Google Meet as its video call provider.\n\nNew in Zulip 13.0 (feature level 514).\n",
      operationId: 'create-google-meet-video-call',
    },
  })
  .post('/calls/constructorgroups/create', () => { throw new Error('Not implemented') }, {
    response: { 200: CallsModel.createConstructorGroupsVideoCallResponse200 },
    detail: {
      tags: ['channels'],
      summary: 'Create Constructor Groups video call',
      description:
        "Create a video call URL for a Constructor Groups video call.\nRequires [Constructor Groups](/integrations/constructor-groups)\nto be configured on the Zulip server.\n\nReturns an error if Constructor Groups isn't the organization's\n[configured call provider](/help/configure-call-provider).\n\n**Changes**: Prior to Zulip 14.0 (feature level 528),\nthis endpoint did not verify that the organization had\nconfigured Constructor Groups as its video call provider.\n\nNew in Zulip 12.0 (feature level 460).\n",
      operationId: 'create-constructor-groups-video-call',
    },
  })
