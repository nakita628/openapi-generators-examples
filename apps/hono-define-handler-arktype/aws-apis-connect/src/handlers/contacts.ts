import { Hono } from 'hono'
import {
  getContactsInstanceIdContactIdHandler,
  postContactsInstanceIdContactIdHandler,
} from '../routes'

export const contactsHandler = new Hono()
  .get(
    '/contacts/:InstanceId/:ContactId',
    getContactsInstanceIdContactIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/contacts/:InstanceId/:ContactId',
    postContactsInstanceIdContactIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
