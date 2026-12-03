import { Hono } from 'hono'
import { getGetAvailableLocalesIndexHandler } from '../routes'

export const getAvailableLocalesHandler = new Hono().get(
  '/GetAvailableLocales/',
  getGetAvailableLocalesIndexHandler(async (c) => { throw new Error('Not implemented') }),
)
