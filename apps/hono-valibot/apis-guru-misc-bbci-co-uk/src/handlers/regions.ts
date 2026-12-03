import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const regionsHandler = new Hono().get(
  '/regions',
  sValidator('query', v.object({ lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']) })),
  (c) => { throw new Error('Not implemented') },
)
