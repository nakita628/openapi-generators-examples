import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { BackupDataSchema } from '../components'

export const loaddataHandler = new Hono()
  .get(
    '/loaddata',
    tbValidator(
      'query',
      Type.Object({
        'scan-quota': Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)]),
        ),
        mode: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)])),
        'input-file': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loaddata',
    tbValidator(
      'query',
      Type.Object({
        'scan-quota': Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)]),
        ),
        mode: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)])),
      }),
    ),
    tbValidator('json', BackupDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
