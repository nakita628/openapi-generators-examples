import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const mocksHandler = new Hono()
  .get('/mocks', (c) => { throw new Error('Not implemented') })
  .post(
    '/mocks',
    sValidator(
      'json',
      z.object({
        mock: z
          .object({
            collection: z
              .string()
              .meta({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] })
              .exactOptional(),
            environment: z
              .string()
              .meta({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mocks/:mock_uid', sValidator('param', z.object({ mock_uid: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/mocks/:mock_uid',
    sValidator('param', z.object({ mock_uid: z.string() })),
    sValidator(
      'json',
      z.object({
        mock: z
          .object({
            description: z
              .string()
              .meta({ examples: ['example describing update mock description'] })
              .exactOptional(),
            environment: z
              .string()
              .meta({ examples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['My Mock Server'] })
              .exactOptional(),
            private: z
              .boolean()
              .meta({ examples: [false] })
              .exactOptional(),
            versionTag: z
              .string()
              .meta({ examples: ['abf07d3d-f8ec-47d4-8015-9fe83078b4ec'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/mocks/:mock_uid', sValidator('param', z.object({ mock_uid: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/mocks/:mock_uid/publish',
    sValidator('param', z.object({ mock_uid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mocks/:mock_uid/unpublish',
    sValidator('param', z.object({ mock_uid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
