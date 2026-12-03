import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TransformDefinitionSchema } from '../components'

export const transformHandler = new Hono()
  .get(
    '/Transform/:TransformDefinitionId',
    tbValidator('param', Type.Object({ TransformDefinitionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Transform/:TransformDefinitionId',
    tbValidator('param', Type.Object({ TransformDefinitionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    tbValidator('json', TransformDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Transform/:TransformDefinitionId',
    tbValidator('param', Type.Object({ TransformDefinitionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
