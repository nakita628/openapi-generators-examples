import { Hono } from 'hono'
import {
  getAntiAffinityGroupHandler,
  postAntiAffinityGroupHandler,
  getAntiAffinityGroupIdHandler,
  deleteAntiAffinityGroupIdHandler,
} from '../routes'

export const antiAffinityGroupHandler = new Hono()
  .get(
    '/anti-affinity-group',
    getAntiAffinityGroupHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anti-affinity-group',
    postAntiAffinityGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/anti-affinity-group/:id',
    getAntiAffinityGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/anti-affinity-group/:id',
    deleteAntiAffinityGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
