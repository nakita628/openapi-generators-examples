import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { RunActionRequestSchema } from '../components'

export const runActionUrlPathPlaceholderHandler = new Hono().post(
  '/run_action_url_path_placeholder',
  tbValidator('json', RunActionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
