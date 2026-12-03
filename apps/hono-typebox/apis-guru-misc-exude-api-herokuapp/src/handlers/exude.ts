import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ExudeBeanSchema } from '../components'

export const exudeHandler = new Hono()
  .post(
    '/exude/:type/data',
    tbValidator('param', Type.Object({ type: Type.String() })),
    tbValidator('form', ExudeBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exude/:type/file',
    tbValidator('param', Type.Object({ type: Type.String() })),
    tbValidator('form', Type.Object({ file: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
