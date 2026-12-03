import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { FormOnChangeRequestSchema } from '../components'

export const onChangeCallbackPathPlaceholderHandler = new Hono().post(
  '/on_change_callback_path_placeholder',
  sValidator('json', FormOnChangeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
