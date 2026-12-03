import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { FormOnChangeRequestSchema } from '../components'

export const onChangeCallbackPathPlaceholderHandler = new Hono().post(
  '/on_change_callback_path_placeholder',
  tbValidator('json', FormOnChangeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
