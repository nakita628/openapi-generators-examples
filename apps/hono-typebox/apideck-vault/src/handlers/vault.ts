import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ConnectionSchema,
  ConnectionImportDataSchema,
  ConsumerSchema,
  SessionSchema,
  UpdateConsumerRequestSchema,
} from '../components'

export const vaultHandler = new Hono()
  .get(
    '/vault/authorize/:service_id/:application_id',
    tbValidator('param', Type.Object({ service_id: Type.String(), application_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        state: Type.String(),
        redirect_uri: Type.String(),
        scope: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/callback',
    tbValidator('query', Type.Object({ state: Type.String(), code: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/connections',
    tbValidator(
      'query',
      Type.Object({
        api: Type.Optional(Type.String()),
        configured: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-apideck-consumer-id': Type.String(), 'x-apideck-app-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/connections/:unified_api/:service_id',
    tbValidator('param', Type.Object({ service_id: Type.String(), unified_api: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-apideck-consumer-id': Type.String(), 'x-apideck-app-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/connections/:unified_api/:service_id',
    tbValidator('param', Type.Object({ service_id: Type.String(), unified_api: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-apideck-consumer-id': Type.String(), 'x-apideck-app-id': Type.String() }),
    ),
    tbValidator('json', ConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vault/connections/:unified_api/:service_id',
    tbValidator('param', Type.Object({ service_id: Type.String(), unified_api: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-apideck-consumer-id': Type.String(), 'x-apideck-app-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vault/connections/:unified_api/:service_id',
    tbValidator('param', Type.Object({ service_id: Type.String(), unified_api: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-apideck-consumer-id': Type.String(), 'x-apideck-app-id': Type.String() }),
    ),
    tbValidator('json', ConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/connections/:unified_api/:service_id/import',
    tbValidator('param', Type.Object({ service_id: Type.String(), unified_api: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-apideck-consumer-id': Type.String(), 'x-apideck-app-id': Type.String() }),
    ),
    tbValidator('json', ConnectionImportDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/connections/:unified_api/:service_id/token',
    tbValidator('param', Type.Object({ service_id: Type.String(), unified_api: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-apideck-consumer-id': Type.String(), 'x-apideck-app-id': Type.String() }),
    ),
    tbValidator('json', Type.Object({}, { additionalProperties: false })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/connections/:unified_api/:service_id/:resource/config',
    tbValidator(
      'param',
      Type.Object({
        unified_api: Type.String(),
        service_id: Type.String(),
        resource: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-apideck-consumer-id': Type.String(), 'x-apideck-app-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vault/connections/:unified_api/:service_id/:resource/config',
    tbValidator(
      'param',
      Type.Object({
        service_id: Type.String(),
        unified_api: Type.String(),
        resource: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-apideck-consumer-id': Type.String(), 'x-apideck-app-id': Type.String() }),
    ),
    tbValidator('json', ConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/consumers',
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
      }),
    ),
    tbValidator('header', Type.Object({ 'x-apideck-app-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/consumers',
    tbValidator('header', Type.Object({ 'x-apideck-app-id': Type.String() })),
    tbValidator('json', ConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/consumers/:consumer_id',
    tbValidator('param', Type.Object({ consumer_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-apideck-app-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vault/consumers/:consumer_id',
    tbValidator('param', Type.Object({ consumer_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-apideck-app-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vault/consumers/:consumer_id',
    tbValidator('param', Type.Object({ consumer_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-apideck-app-id': Type.String() })),
    tbValidator('json', UpdateConsumerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/consumers/:consumer_id/stats',
    tbValidator('param', Type.Object({ consumer_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ start_datetime: Type.String(), end_datetime: Type.String() }),
    ),
    tbValidator('header', Type.Object({ 'x-apideck-app-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/logs',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.Object({
            connector_id: Type.Optional(
              Type.Union([Type.String({ examples: ['crm+salesforce'] }), Type.Null()]),
            ),
            exclude_unified_apis: Type.Optional(
              Type.Union([Type.String({ examples: ['vault,proxy'] }), Type.Null()]),
            ),
            status_code: Type.Optional(
              Type.Union([
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Null(),
              ]),
            ),
          }),
        ),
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
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-apideck-app-id': Type.String(), 'x-apideck-consumer-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/revoke/:service_id/:application_id',
    tbValidator('param', Type.Object({ service_id: Type.String(), application_id: Type.String() })),
    tbValidator('query', Type.Object({ state: Type.String(), redirect_uri: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/sessions',
    tbValidator(
      'header',
      Type.Object({ 'x-apideck-consumer-id': Type.String(), 'x-apideck-app-id': Type.String() }),
    ),
    tbValidator('json', SessionSchema),
    (c) => { throw new Error('Not implemented') },
  )
