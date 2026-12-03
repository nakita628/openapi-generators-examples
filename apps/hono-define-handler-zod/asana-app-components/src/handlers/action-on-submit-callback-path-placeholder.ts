import { Hono } from 'hono'
import { postActionOnSubmitCallbackPathPlaceholderHandler } from '../routes'

export const actionOnSubmitCallbackPathPlaceholderHandler = new Hono().post(
  '/action.on_submit_callback_path_placeholder',
  postActionOnSubmitCallbackPathPlaceholderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
