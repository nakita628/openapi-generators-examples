import { Hono } from 'hono'
import { postActionOnChangeCallbackPathPlaceholderHandler } from '../routes'

export const actionOnChangeCallbackPathPlaceholderHandler = new Hono().post(
  '/action.on_change_callback_path_placeholder',
  postActionOnChangeCallbackPathPlaceholderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
