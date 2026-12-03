import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OnSubmitCallbackRequestSchema } from '../components'

export const onSubmitCallbackPathPlaceholderHandler = new Hono().post(
  '/on_submit_callback_path_placeholder',
  sValidator('json', Schema.toStandardSchemaV1(OnSubmitCallbackRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
