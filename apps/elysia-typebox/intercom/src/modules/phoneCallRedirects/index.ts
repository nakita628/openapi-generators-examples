import { Elysia, t } from 'elysia'
import {
  CreatePhoneSwitchRequestSchema,
  ErrorSchema,
  PhoneSwitchSchema,
} from '../../components/schemas'
import { PhoneCallRedirectsModel } from './model'

export const phoneCallRedirects = new Elysia()
  .model({
    CreatePhoneSwitchRequest: CreatePhoneSwitchRequestSchema,
    Error: ErrorSchema,
    PhoneSwitch: PhoneSwitchSchema,
  })
  .post('/phone_call_redirects', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PhoneCallRedirectsModel.createPhoneSwitchHeaders,
    body: 'CreatePhoneSwitchRequest',
    response: { 200: 'PhoneSwitch', 400: t.Void(), 401: 'Error', 422: t.Void() },
    detail: {
      tags: ['Switch'],
      summary: 'Create a phone Switch',
      description:
        "You can use the API to deflect phone calls to the Intercom Messenger.\nCalling this endpoint will send an SMS with a link to the Messenger to the phone number specified.\n\nIf custom attributes are specified, they will be added to the user or lead's custom data attributes.\n",
      operationId: 'createPhoneSwitch',
    },
  })
