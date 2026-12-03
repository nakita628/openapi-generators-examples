import { Hono } from 'hono'
import {
  postActionTargetsHandler,
  deleteActionTargetsActionTargetArnHandler,
  patchActionTargetsActionTargetArnHandler,
  postActionTargetsGetHandler,
} from '../routes'

export const actionTargetsHandler = new Hono()
  .post(
    '/actionTargets',
    postActionTargetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/actionTargets/:ActionTargetArn',
    deleteActionTargetsActionTargetArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/actionTargets/:ActionTargetArn',
    patchActionTargetsActionTargetArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/actionTargets/get',
    postActionTargetsGetHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
