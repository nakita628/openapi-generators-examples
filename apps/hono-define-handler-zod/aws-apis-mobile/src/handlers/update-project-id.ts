import { Hono } from 'hono'
import { postUpdateProjectIdHandler } from '../routes'

export const updateProjectIdHandler = new Hono().post(
  '/update#projectId',
  postUpdateProjectIdHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
