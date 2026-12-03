import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FeatureSchema } from '../components'

export const clutterHandler = new Hono().post(
  '/clutter/add',
  sValidator(
    'json',
    type({ 'features?': type(FeatureSchema).array(), 'name?': 'string', 'type?': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
