import { Hono } from 'hono'
import { postRunActionUrlPathPlaceholderHandler } from '../routes'

export const runActionUrlPathPlaceholderHandler = new Hono().post(
  '/run_action_url_path_placeholder',
  postRunActionUrlPathPlaceholderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
