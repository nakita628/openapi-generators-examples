import { Hono } from 'hono'
import {
  getV1SmsVoiceConfigurationSetsHandler,
  postV1SmsVoiceConfigurationSetsHandler,
  getV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsHandler,
  postV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsHandler,
  deleteV1SmsVoiceConfigurationSetsConfigurationSetNameHandler,
  putV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler,
  deleteV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler,
  postV1SmsVoiceVoiceMessageHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/sms-voice/configuration-sets',
    getV1SmsVoiceConfigurationSetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sms-voice/configuration-sets',
    postV1SmsVoiceConfigurationSetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations',
    getV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations',
    postV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName',
    deleteV1SmsVoiceConfigurationSetsConfigurationSetNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    putV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/sms-voice/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    deleteV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/sms-voice/voice/message',
    postV1SmsVoiceVoiceMessageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
