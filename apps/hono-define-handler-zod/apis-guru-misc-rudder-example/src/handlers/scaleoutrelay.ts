import { Hono } from 'hono'
import {
  postScaleoutrelayDemoteNodeIdHandler,
  postScaleoutrelayPromoteNodeIdHandler,
} from '../routes'

export const scaleoutrelayHandler = new Hono()
  .post(
    '/scaleoutrelay/demote/:nodeId',
    postScaleoutrelayDemoteNodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scaleoutrelay/promote/:nodeId',
    postScaleoutrelayPromoteNodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
