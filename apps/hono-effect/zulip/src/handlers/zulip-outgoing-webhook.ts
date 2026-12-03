import { Hono } from 'hono'

export const zulipOutgoingWebhookHandler = new Hono().post('/zulip-outgoing-webhook', (c) => { throw new Error('Not implemented') })
