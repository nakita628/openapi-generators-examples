import { Hono } from 'hono'
import { getGetAllTopicsHandler } from '../routes'

export const getAllTopicsHandler = new Hono().get(
  '/get_all_topics',
  getGetAllTopicsHandler(async (c) => { throw new Error('Not implemented') }),
)
