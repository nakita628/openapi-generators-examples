import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ActionFormOnChangeRequestSchema } from '../components'

export const actionOnChangeCallbackPathPlaceholderHandler = new Hono().post(
  '/action.on_change_callback_path_placeholder',
  tbValidator('json', ActionFormOnChangeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
