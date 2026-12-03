import { Hono } from 'hono'

export const audioLabelsHandler = new Hono().get('/audio_labels', (c) => { throw new Error('Not implemented') })
