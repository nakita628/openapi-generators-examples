import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const mocksHandler = new Hono()
  .get('/mocks', (c) => { throw new Error('Not implemented') })
  .post(
    '/mocks',
    sValidator(
      'json',
      v.partial(
        v.object({
          mock: v.partial(
            v.object({
              collection: v.pipe(
                v.string(),
                v.metadata({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] }),
              ),
              environment: v.pipe(
                v.string(),
                v.metadata({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mocks/:mock_uid', sValidator('param', v.object({ mock_uid: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/mocks/:mock_uid',
    sValidator('param', v.object({ mock_uid: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          mock: v.partial(
            v.object({
              description: v.pipe(
                v.string(),
                v.metadata({ examples: ['example describing update mock description'] }),
              ),
              environment: v.pipe(
                v.string(),
                v.metadata({ examples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['My Mock Server'] })),
              private: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
              versionTag: v.pipe(
                v.string(),
                v.metadata({ examples: ['abf07d3d-f8ec-47d4-8015-9fe83078b4ec'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/mocks/:mock_uid', sValidator('param', v.object({ mock_uid: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/mocks/:mock_uid/publish',
    sValidator('param', v.object({ mock_uid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mocks/:mock_uid/unpublish',
    sValidator('param', v.object({ mock_uid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
