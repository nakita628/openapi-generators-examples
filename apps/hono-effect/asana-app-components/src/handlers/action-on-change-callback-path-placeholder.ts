import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ActionFormOnChangeRequestSchema } from '../components'

export const actionOnChangeCallbackPathPlaceholderHandler = new Hono().post(
  '/action.on_change_callback_path_placeholder',
  sValidator('json', Schema.toStandardSchemaV1(ActionFormOnChangeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
