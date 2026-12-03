import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const environmentsHandler = new Hono()
  .get('/environments', (c) => { throw new Error('Not implemented') })
  .post(
    '/environments',
    sValidator(
      'json',
      v.partial(
        v.object({
          environment: v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.metadata({ examples: ['Sample Environment Name (required)'] }),
              ),
              values: v.array(
                v.partial(
                  v.object({
                    key: v.pipe(v.string(), v.metadata({ examples: ['variable_name_1'] })),
                    value: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['The value of the variable'] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments/:environment_uid',
    sValidator('param', v.object({ environment_uid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/environments/:environment_uid',
    sValidator('param', v.object({ environment_uid: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          environment: v.partial(
            v.object({
              name: v.pipe(v.string(), v.metadata({ examples: ['New Name'] })),
              values: v.array(
                v.partial(
                  v.object({
                    key: v.pipe(v.string(), v.metadata({ examples: ['name'] })),
                    value: v.pipe(v.string(), v.metadata({ examples: ['Bruce Wayne'] })),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:environment_uid',
    sValidator('param', v.object({ environment_uid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
