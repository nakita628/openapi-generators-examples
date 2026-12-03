import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ActionFormSubmissionRequestSchema } from '../components'

export const actionOnSubmitCallbackPathPlaceholderHandler = new Hono().post(
  '/action.on_submit_callback_path_placeholder',
  sValidator('json', Schema.toStandardSchemaV1(ActionFormSubmissionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
