import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PlayMediaRequestSchema, UpdateActivityRequestSchema } from '../components'

export const queuesHandler = new Hono()
  .post(
    '/queues/playMedia',
    tbValidator(
      'header',
      Type.Object({
        'x-applecloudextension-session-id': Type.String({ minLength: 1, maxLength: 128 }),
        'x-applecloudextension-retry-count': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'user-agent': Type.String({
          pattern: 'AppleCloudExtension/([0-9]+\\.[0-9]+\\.[0-9]+) *.*',
          maxLength: 250,
        }),
        'accept-language': Type.String(),
      }),
    ),
    tbValidator('json', PlayMediaRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queues/updateActivity',
    tbValidator(
      'header',
      Type.Object({
        'x-applecloudextension-session-id': Type.String({ minLength: 1, maxLength: 128 }),
        'x-applecloudextension-retry-count': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'user-agent': Type.String({
          pattern: 'AppleCloudExtension/([0-9]+\\.[0-9]+\\.[0-9]+) *.*',
          maxLength: 250,
        }),
        'accept-language': Type.String(),
      }),
    ),
    tbValidator('json', UpdateActivityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
