import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { OnSubmitCallbackRequestSchema } from '../components'

export const onSubmitCallbackPathPlaceholderHandler = new Hono().post(
  '/on_submit_callback_path_placeholder',
  tbValidator('json', OnSubmitCallbackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
