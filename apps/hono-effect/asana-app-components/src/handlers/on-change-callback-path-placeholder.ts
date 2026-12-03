import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { FormOnChangeRequestSchema } from '../components'

export const onChangeCallbackPathPlaceholderHandler = new Hono().post(
  '/on_change_callback_path_placeholder',
  sValidator('json', Schema.toStandardSchemaV1(FormOnChangeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
