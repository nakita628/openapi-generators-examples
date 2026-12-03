import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SettingsBatchRequestSchema } from '../components'

export const settingsHandler = new Hono()
  .post(
    '/settings/batch-requests',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    tbValidator('json', SettingsBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/listing',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        accept: Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
