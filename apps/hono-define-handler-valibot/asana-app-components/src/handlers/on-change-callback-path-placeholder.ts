import { Hono } from 'hono'
import { postOnChangeCallbackPathPlaceholderHandler } from '../routes'

export const onChangeCallbackPathPlaceholderHandler = new Hono().post(
  '/on_change_callback_path_placeholder',
  postOnChangeCallbackPathPlaceholderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
