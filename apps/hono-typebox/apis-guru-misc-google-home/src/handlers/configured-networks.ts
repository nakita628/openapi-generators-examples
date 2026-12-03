import { Hono } from 'hono'

export const configuredNetworksHandler = new Hono().get('/configured_networks', (c) => { throw new Error('Not implemented') })
