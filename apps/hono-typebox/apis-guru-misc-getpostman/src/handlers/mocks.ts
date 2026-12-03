import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const mocksHandler = new Hono()
  .get('/mocks', (c) => { throw new Error('Not implemented') })
  .post(
    '/mocks',
    tbValidator(
      'json',
      Type.Object({
        mock: Type.Optional(
          Type.Object({
            collection: Type.Optional(
              Type.String({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] }),
            ),
            environment: Type.Optional(
              Type.String({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mocks/:mock_uid',
    tbValidator('param', Type.Object({ mock_uid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mocks/:mock_uid',
    tbValidator('param', Type.Object({ mock_uid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        mock: Type.Optional(
          Type.Object({
            description: Type.Optional(
              Type.String({ examples: ['example describing update mock description'] }),
            ),
            environment: Type.Optional(
              Type.String({ examples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'] }),
            ),
            name: Type.Optional(Type.String({ examples: ['My Mock Server'] })),
            private: Type.Optional(Type.Boolean({ examples: [false] })),
            versionTag: Type.Optional(
              Type.String({ examples: ['abf07d3d-f8ec-47d4-8015-9fe83078b4ec'] }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mocks/:mock_uid',
    tbValidator('param', Type.Object({ mock_uid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mocks/:mock_uid/publish',
    tbValidator('param', Type.Object({ mock_uid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mocks/:mock_uid/unpublish',
    tbValidator('param', Type.Object({ mock_uid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
