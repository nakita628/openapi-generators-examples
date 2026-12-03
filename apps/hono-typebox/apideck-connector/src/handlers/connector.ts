import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ApisFilterSchema, ConnectorsFilterSchema, UnifiedApiIdSchema } from '../components'

export const connectorHandler = new Hono()
  .get(
    '/connector/apis',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(ApisFilterSchema),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-apideck-app-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/apis/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-apideck-app-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/apis/:id/resources/:resource_id',
    tbValidator('param', Type.Object({ id: Type.String(), resource_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-apideck-app-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/apis/:id/resources/:resource_id/coverage',
    tbValidator('param', Type.Object({ id: Type.String(), resource_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-apideck-app-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/connectors',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(ConnectorsFilterSchema),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-apideck-app-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/connectors/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-apideck-app-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/connectors/:id/docs/:doc_id',
    tbValidator('param', Type.Object({ id: Type.String(), doc_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-apideck-app-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/connectors/:id/resources/:resource_id',
    tbValidator('param', Type.Object({ id: Type.String(), resource_id: Type.String() })),
    tbValidator('query', Type.Object({ unified_api: Type.Optional(UnifiedApiIdSchema) })),
    tbValidator('header', Type.Object({ 'x-apideck-app-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
