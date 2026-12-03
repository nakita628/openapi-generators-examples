import { Hono } from 'hono'
import {
  getPhoneNumbersHandler,
  getPhoneNumbersCsvDownloadsHandler,
  postPhoneNumbersCsvDownloadsHandler,
  getPhoneNumbersCsvDownloadsIdHandler,
  getPhoneNumbersInboundChannelsHandler,
  patchPhoneNumbersInboundChannelsHandler,
  getPhoneNumbersJobsHandler,
  postPhoneNumbersJobsDeletePhoneNumbersHandler,
  postPhoneNumbersJobsUpdateEmergencySettingsHandler,
  postPhoneNumbersJobsUpdatePhoneNumbersHandler,
  getPhoneNumbersJobsIdHandler,
  getPhoneNumbersMessagingHandler,
  getPhoneNumbersVoiceHandler,
  getPhoneNumbersIdHandler,
  deletePhoneNumbersIdHandler,
  patchPhoneNumbersIdHandler,
  postPhoneNumbersIdActionsEnableEmergencyHandler,
  getPhoneNumbersIdMessagingHandler,
  patchPhoneNumbersIdMessagingHandler,
  getPhoneNumbersIdVoiceHandler,
  patchPhoneNumbersIdVoiceHandler,
} from '../routes'

export const phoneNumbersHandler = new Hono()
  .get(
    '/phone_numbers',
    getPhoneNumbersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone_numbers/csv_downloads',
    getPhoneNumbersCsvDownloadsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone_numbers/csv_downloads',
    postPhoneNumbersCsvDownloadsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone_numbers/csv_downloads/:id',
    getPhoneNumbersCsvDownloadsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone_numbers/inbound_channels',
    getPhoneNumbersInboundChannelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/phone_numbers/inbound_channels',
    patchPhoneNumbersInboundChannelsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone_numbers/jobs',
    getPhoneNumbersJobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone_numbers/jobs/delete_phone_numbers',
    postPhoneNumbersJobsDeletePhoneNumbersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone_numbers/jobs/update_emergency_settings',
    postPhoneNumbersJobsUpdateEmergencySettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone_numbers/jobs/update_phone_numbers',
    postPhoneNumbersJobsUpdatePhoneNumbersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone_numbers/jobs/:id',
    getPhoneNumbersJobsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone_numbers/messaging',
    getPhoneNumbersMessagingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone_numbers/voice',
    getPhoneNumbersVoiceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone_numbers/:id',
    getPhoneNumbersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone_numbers/:id',
    deletePhoneNumbersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/phone_numbers/:id',
    patchPhoneNumbersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone_numbers/:id/actions/enable_emergency',
    postPhoneNumbersIdActionsEnableEmergencyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone_numbers/:id/messaging',
    getPhoneNumbersIdMessagingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/phone_numbers/:id/messaging',
    patchPhoneNumbersIdMessagingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone_numbers/:id/voice',
    getPhoneNumbersIdVoiceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/phone_numbers/:id/voice',
    patchPhoneNumbersIdVoiceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
