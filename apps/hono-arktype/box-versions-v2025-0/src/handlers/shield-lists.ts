import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ShieldListsCreateSchema, ShieldListsUpdateSchema } from '../components'

export const shieldListsHandler = new Hono()
  .get('/shield_lists', sValidator('header', type({ 'box-version': "'2025.0'" })), (c) => { throw new Error('Not implemented') })
  .post(
    '/shield_lists',
    sValidator('header', type({ 'box-version': "'2025.0'" })),
    sValidator('json', ShieldListsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_lists/:shield_list_id',
    sValidator('param', type({ shield_list_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2025.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shield_lists/:shield_list_id',
    sValidator('param', type({ shield_list_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2025.0'" })),
    sValidator('json', ShieldListsUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_lists/:shield_list_id',
    sValidator('param', type({ shield_list_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2025.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
