import { Hono } from 'hono'

export const socialplatformsHandler = new Hono().get('/socialplatforms', (c) => { throw new Error('Not implemented') })
