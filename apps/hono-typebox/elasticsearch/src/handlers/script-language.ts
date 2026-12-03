import { Hono } from 'hono'

export const scriptLanguageHandler = new Hono().get('/_script_language', (c) => { throw new Error('Not implemented') })
