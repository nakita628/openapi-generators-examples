import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { OnSubmitCallbackRequestSchema } from '../components'

export const onSubmitCallbackPathPlaceholderHandler = new Hono().post(
  '/on_submit_callback_path_placeholder',
  sValidator('json', OnSubmitCallbackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
