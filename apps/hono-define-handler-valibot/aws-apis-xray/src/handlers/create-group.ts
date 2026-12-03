import { Hono } from 'hono'
import { postCreateGroupHandler } from '../routes'

export const createGroupHandler = new Hono().post(
  '/CreateGroup',
  postCreateGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
