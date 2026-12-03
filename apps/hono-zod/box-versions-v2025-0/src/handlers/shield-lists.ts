import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ShieldListsCreateSchema, ShieldListsUpdateSchema } from '../components'

export const shieldListsHandler = new Hono()
  .get(
    '/shield_lists',
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_lists',
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    sValidator('json', ShieldListsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_lists/:shield_list_id',
    sValidator('param', z.object({ shield_list_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shield_lists/:shield_list_id',
    sValidator('param', z.object({ shield_list_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    sValidator('json', ShieldListsUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_lists/:shield_list_id',
    sValidator('param', z.object({ shield_list_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
