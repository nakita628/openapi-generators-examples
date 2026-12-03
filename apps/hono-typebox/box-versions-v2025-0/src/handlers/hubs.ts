import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  HubCopyRequestSchema,
  HubCreateRequestSchema,
  HubItemsManageRequestSchema,
  HubUpdateRequestSchema,
} from '../components'

export const hubsHandler = new Hono()
  .get(
    '/hubs',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        scope: Type.Optional(Type.String({ default: 'all' })),
        sort: Type.Optional(Type.String({ default: 'relevance' })),
        direction: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hubs',
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    tbValidator('json', HubCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hubs/:hub_id',
    tbValidator('param', Type.Object({ hub_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hubs/:hub_id',
    tbValidator('param', Type.Object({ hub_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    tbValidator('json', HubUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hubs/:hub_id',
    tbValidator('param', Type.Object({ hub_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hubs/:hub_id/copy',
    tbValidator('param', Type.Object({ hub_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    tbValidator('json', HubCopyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hubs/:hub_id/manage_items',
    tbValidator('param', Type.Object({ hub_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    tbValidator('json', HubItemsManageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
