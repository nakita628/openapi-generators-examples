import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ActivityLogSortBySchema,
  BrandingOptionsDtoSchema,
  LogLevelSchema,
  ServerConfigurationSchema,
  SortOrderSchema,
} from '../components'

export const systemHandler = new Hono()
  .get(
    '/System/ActivityLog/Entries',
    tbValidator(
      'query',
      Type.Object({
        startIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        minDate: Type.Optional(Type.String({ format: 'date-time' })),
        maxDate: Type.Optional(Type.String({ format: 'date-time' })),
        hasUserId: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        name: Type.Optional(Type.String()),
        overview: Type.Optional(Type.String()),
        shortOverview: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        itemId: Type.Optional(Type.String({ format: 'uuid' })),
        username: Type.Optional(Type.String()),
        severity: Type.Optional(LogLevelSchema),
        sortBy: Type.Optional(Type.Array(ActivityLogSortBySchema)),
        sortOrder: Type.Optional(Type.Array(SortOrderSchema)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/System/Configuration', (c) => { throw new Error('Not implemented') })
  .post('/System/Configuration', tbValidator('json', ServerConfigurationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/System/Configuration/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/System/Configuration/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/System/Configuration/Branding', tbValidator('json', BrandingOptionsDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/System/Configuration/MetadataOptions/Default', (c) => { throw new Error('Not implemented') })
  .get('/System/Endpoint', (c) => { throw new Error('Not implemented') })
  .get('/System/Info', (c) => { throw new Error('Not implemented') })
  .get('/System/Info/Public', (c) => { throw new Error('Not implemented') })
  .get('/System/Info/Storage', (c) => { throw new Error('Not implemented') })
  .get('/System/Logs', (c) => { throw new Error('Not implemented') })
  .get('/System/Logs/Log', tbValidator('query', Type.Object({ name: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/System/Ping', (c) => { throw new Error('Not implemented') })
  .post('/System/Ping', (c) => { throw new Error('Not implemented') })
  .post('/System/Restart', (c) => { throw new Error('Not implemented') })
  .post('/System/Shutdown', (c) => { throw new Error('Not implemented') })
