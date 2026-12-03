import { Hono } from 'hono'
import {
  getJsonEmailYOURAPIKEYHEREUSEREMAILHEREHandler,
  getJsonPhoneYOURAPIKEYHEREUSERPHONEHEREHandler,
  getJsonUrlYOURAPIKEYHEREURLHEREHandler,
} from '../routes'

export const jsonHandler = new Hono()
  .get(
    '/json/email/:YOUR_API_KEY_HERE/:USER_EMAIL_HERE',
    getJsonEmailYOURAPIKEYHEREUSEREMAILHEREHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/json/phone/:YOUR_API_KEY_HERE/:USER_PHONE_HERE',
    getJsonPhoneYOURAPIKEYHEREUSERPHONEHEREHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/json/url/:YOUR_API_KEY_HERE/:URL_HERE',
    getJsonUrlYOURAPIKEYHEREURLHEREHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
