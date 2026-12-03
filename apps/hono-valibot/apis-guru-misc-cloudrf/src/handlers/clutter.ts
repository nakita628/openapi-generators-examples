import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FeatureSchema } from '../components'

export const clutterHandler = new Hono().post(
  '/clutter/add',
  sValidator(
    'json',
    v.object({
      features: v.optional(v.array(FeatureSchema)),
      name: v.optional(v.string(), 'Clutter'),
      type: v.optional(v.string(), 'FeatureCollection'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
