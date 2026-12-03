import { Hono } from 'hono'
import {
  getWebhooksRegistrationsHandler,
  postWebhooksRegistrationsHandler,
  getWebhooksRegistrationsIdHandler,
  deleteWebhooksRegistrationsIdHandler,
} from '../routes'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks/registrations',
    getWebhooksRegistrationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/registrations',
    postWebhooksRegistrationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webhooks/registrations/:id',
    getWebhooksRegistrationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhooks/registrations/:id',
    deleteWebhooksRegistrationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
