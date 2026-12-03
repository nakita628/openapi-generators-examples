import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { MediaEncoderPathDtoSchema, ServerConfigurationSchema } from '../components'

export const systemHandler = new Hono()
  .get(
    '/System/ActivityLog/Entries',
    tbValidator(
      'query',
      Type.Object({
        startIndex: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        minDate: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'Optional. The minimum date. Format = ISO.',
            }),
            Type.Null(),
          ]),
        ),
        hasUserId: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/System/Configuration', (c) => { throw new Error('Not implemented') })
  .post('/System/Configuration', tbValidator('json', ServerConfigurationSchema), (c) => { throw new Error('Not implemented') })
  .get('/System/Configuration/MetadataOptions/Default', (c) => { throw new Error('Not implemented') })
  .get(
    '/System/Configuration/:key',
    tbValidator('param', Type.Object({ key: Type.String({ description: 'Configuration key.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/System/Configuration/:key',
    tbValidator('param', Type.Object({ key: Type.String({ description: 'Configuration key.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/System/Endpoint', (c) => { throw new Error('Not implemented') })
  .get('/System/Info', (c) => { throw new Error('Not implemented') })
  .get('/System/Info/Public', (c) => { throw new Error('Not implemented') })
  .get('/System/Logs', (c) => { throw new Error('Not implemented') })
  .get(
    '/System/Logs/Log',
    tbValidator(
      'query',
      Type.Object({ name: Type.String({ description: 'The name of the log file to get.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/System/MediaEncoder/Path', tbValidator('json', MediaEncoderPathDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/System/Ping', (c) => { throw new Error('Not implemented') })
  .post('/System/Ping', (c) => { throw new Error('Not implemented') })
  .post('/System/Restart', (c) => { throw new Error('Not implemented') })
  .post('/System/Shutdown', (c) => { throw new Error('Not implemented') })
  .get('/System/WakeOnLanInfo', (c) => { throw new Error('Not implemented') })
