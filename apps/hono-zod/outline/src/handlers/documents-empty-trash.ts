import { Hono } from 'hono'

export const documentsEmptyTrashHandler = new Hono().post('/documents.empty_trash', (c) => { throw new Error('Not implemented') })
