import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const environmentsHandler = new Hono()
  .get('/environments', (c) => { throw new Error('Not implemented') })
  .post(
    '/environments',
    tbValidator(
      'json',
      Type.Object({
        environment: Type.Optional(
          Type.Object({
            name: Type.Optional(Type.String({ examples: ['Sample Environment Name (required)'] })),
            values: Type.Optional(
              Type.Array(
                Type.Object({
                  key: Type.Optional(Type.String({ examples: ['variable_name_1'] })),
                  value: Type.Optional(Type.String({ examples: ['The value of the variable'] })),
                }),
              ),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments/:environment_uid',
    tbValidator('param', Type.Object({ environment_uid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/environments/:environment_uid',
    tbValidator('param', Type.Object({ environment_uid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        environment: Type.Optional(
          Type.Object({
            name: Type.Optional(Type.String({ examples: ['New Name'] })),
            values: Type.Optional(
              Type.Array(
                Type.Object({
                  key: Type.Optional(Type.String({ examples: ['name'] })),
                  value: Type.Optional(Type.String({ examples: ['Bruce Wayne'] })),
                }),
              ),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:environment_uid',
    tbValidator('param', Type.Object({ environment_uid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
