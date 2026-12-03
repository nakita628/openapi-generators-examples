import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ActionFormSubmissionRequestSchema } from '../components'

export const actionOnSubmitCallbackPathPlaceholderHandler = new Hono().post(
  '/action.on_submit_callback_path_placeholder',
  sValidator('json', ActionFormSubmissionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
