import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ActionFormOnChangeRequestSchema } from '../components'

export const actionOnChangeCallbackPathPlaceholderHandler = new Hono().post(
  '/action.on_change_callback_path_placeholder',
  sValidator('json', ActionFormOnChangeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
