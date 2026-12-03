import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const workspacesHandler = new Hono()
  .get('/workspaces', (c) => { throw new Error('Not implemented') })
  .post(
    '/workspaces',
    sValidator(
      'json',
      v.partial(
        v.object({
          workspace: v.partial(
            v.object({
              collections: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['Straw hats'] })),
                    uid: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] }),
                    ),
                  }),
                ),
              ),
              description: v.pipe(v.string(), v.metadata({ examples: ['Some description'] })),
              environments: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['env'] })),
                    uid: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'] }),
                    ),
                  }),
                ),
              ),
              mocks: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'] }),
                    ),
                  }),
                ),
              ),
              monitors: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'] }),
                    ),
                  }),
                ),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['New Workspace'] })),
              type: v.pipe(v.string(), v.metadata({ examples: ['personal'] })),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_id',
    sValidator('param', v.object({ workspace_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace_id',
    sValidator('param', v.object({ workspace_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          workspace: v.partial(
            v.object({
              collections: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['Straw hats'] })),
                    uid: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] }),
                    ),
                  }),
                ),
              ),
              description: v.pipe(v.string(), v.metadata({ examples: ['Some description'] })),
              environments: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['env'] })),
                    uid: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'] }),
                    ),
                  }),
                ),
              ),
              mocks: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'] }),
                    ),
                  }),
                ),
              ),
              monitors: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'] }),
                    ),
                  }),
                ),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['New Workspace updated'] })),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace_id',
    sValidator('param', v.object({ workspace_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
