import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { MediaEncoderPathDtoSchema, ServerConfigurationSchema } from '../components'

export const systemHandler = new Hono()
  .get(
    '/System/ActivityLog/Entries',
    sValidator(
      'query',
      z.object({
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        minDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The minimum date. Format = ISO.' })
          .exactOptional(),
        hasUserId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter log entries if it has user id, or not.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/System/Configuration', (c) => { throw new Error('Not implemented') })
  .post('/System/Configuration', sValidator('json', ServerConfigurationSchema), (c) => { throw new Error('Not implemented') })
  .get('/System/Configuration/MetadataOptions/Default', (c) => { throw new Error('Not implemented') })
  .get(
    '/System/Configuration/:key',
    sValidator('param', z.object({ key: z.string().meta({ description: 'Configuration key.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/System/Configuration/:key',
    sValidator('param', z.object({ key: z.string().meta({ description: 'Configuration key.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/System/Endpoint', (c) => { throw new Error('Not implemented') })
  .get('/System/Info', (c) => { throw new Error('Not implemented') })
  .get('/System/Info/Public', (c) => { throw new Error('Not implemented') })
  .get('/System/Logs', (c) => { throw new Error('Not implemented') })
  .get(
    '/System/Logs/Log',
    sValidator(
      'query',
      z.object({ name: z.string().meta({ description: 'The name of the log file to get.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/System/MediaEncoder/Path', sValidator('json', MediaEncoderPathDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/System/Ping', (c) => { throw new Error('Not implemented') })
  .post('/System/Ping', (c) => { throw new Error('Not implemented') })
  .post('/System/Restart', (c) => { throw new Error('Not implemented') })
  .post('/System/Shutdown', (c) => { throw new Error('Not implemented') })
  .get('/System/WakeOnLanInfo', (c) => { throw new Error('Not implemented') })
