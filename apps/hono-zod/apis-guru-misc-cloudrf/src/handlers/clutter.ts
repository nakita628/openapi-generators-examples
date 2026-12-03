import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FeatureSchema } from '../components'

export const clutterHandler = new Hono().post(
  '/clutter/add',
  sValidator(
    'json',
    z.object({
      features: z.array(FeatureSchema).exactOptional(),
      name: z.string().default('Clutter').exactOptional(),
      type: z.string().default('FeatureCollection').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
