import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UserSchema } from '../components'

export const parameterExamplesHandler = new Hono()
  .get(
    '/parameterExamples/:param1/:param2',
    tbValidator('param', Type.Object({ param1: Type.String(), param2: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/parameterExamples/:param1/:param2',
    tbValidator('param', Type.Object({ param1: Type.String(), param2: Type.String() })),
    tbValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/parameterExamples/:param1/:param2',
    tbValidator('param', Type.Object({ param1: Type.String(), param2: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ param3: Type.Optional(Type.String()), param4: Type.Optional(Type.String()) }),
    ),
    tbValidator(
      'header',
      Type.Object({ param5: Type.String(), param6: Type.Optional(Type.String()) }),
    ),
    tbValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
