import { Hono } from 'hono'
import {
  getPhoneNumberBlocksJobsHandler,
  postPhoneNumberBlocksJobsDeletePhoneNumberBlockHandler,
  getPhoneNumberBlocksJobsIdHandler,
} from '../routes'

export const phoneNumberBlocksHandler = new Hono()
  .get(
    '/phone_number_blocks/jobs',
    getPhoneNumberBlocksJobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone_number_blocks/jobs/delete_phone_number_block',
    postPhoneNumberBlocksJobsDeletePhoneNumberBlockHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone_number_blocks/jobs/:id',
    getPhoneNumberBlocksJobsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
