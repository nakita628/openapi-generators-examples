import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RunActionRequestSchema } from '../components'

export const runActionUrlPathPlaceholderHandler = new Hono().post(
  '/run_action_url_path_placeholder',
  sValidator('json', Schema.toStandardSchemaV1(RunActionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
