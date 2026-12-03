import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ShieldListsCreateSchema, ShieldListsUpdateSchema } from '../components'

export const shieldListsHandler = new Hono()
  .get(
    '/shield_lists',
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_lists',
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    tbValidator('json', ShieldListsCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_lists/:shield_list_id',
    tbValidator('param', Type.Object({ shield_list_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shield_lists/:shield_list_id',
    tbValidator('param', Type.Object({ shield_list_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    tbValidator('json', ShieldListsUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_lists/:shield_list_id',
    tbValidator('param', Type.Object({ shield_list_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
