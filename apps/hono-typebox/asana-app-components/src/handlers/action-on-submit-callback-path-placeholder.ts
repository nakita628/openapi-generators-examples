import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ActionFormSubmissionRequestSchema } from '../components'

export const actionOnSubmitCallbackPathPlaceholderHandler = new Hono().post(
  '/action.on_submit_callback_path_placeholder',
  tbValidator('json', ActionFormSubmissionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
