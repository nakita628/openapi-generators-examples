import { Hono } from 'hono'
import { postOnSubmitCallbackPathPlaceholderHandler } from '../routes'

export const onSubmitCallbackPathPlaceholderHandler = new Hono().post(
  '/on_submit_callback_path_placeholder',
  postOnSubmitCallbackPathPlaceholderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
