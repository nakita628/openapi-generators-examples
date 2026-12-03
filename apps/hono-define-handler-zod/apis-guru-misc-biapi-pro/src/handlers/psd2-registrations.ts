import { Hono } from 'hono'
import {
  getPsd2RegistrationsHandler,
  getPsd2RegistrationsIdPsd2RegistrationHandler,
  getPsd2RegistrationsIdPsd2registrationLogsHandler,
} from '../routes'

export const psd2RegistrationsHandler = new Hono()
  .get(
    '/psd2-registrations',
    getPsd2RegistrationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/psd2-registrations/:id_psd2-registration',
    getPsd2RegistrationsIdPsd2RegistrationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/psd2-registrations/:id_psd2registration/logs',
    getPsd2RegistrationsIdPsd2registrationLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
