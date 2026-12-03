import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const workspacesHandler = new Hono()
  .get('/workspaces', (c) => { throw new Error('Not implemented') })
  .post(
    '/workspaces',
    tbValidator(
      'json',
      Type.Object({
        workspace: Type.Optional(
          Type.Object({
            collections: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.Optional(
                    Type.String({ examples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] }),
                  ),
                  name: Type.Optional(Type.String({ examples: ['Straw hats'] })),
                  uid: Type.Optional(
                    Type.String({ examples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] }),
                  ),
                }),
              ),
            ),
            description: Type.Optional(Type.String({ examples: ['Some description'] })),
            environments: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.Optional(
                    Type.String({ examples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'] }),
                  ),
                  name: Type.Optional(Type.String({ examples: ['env'] })),
                  uid: Type.Optional(
                    Type.String({ examples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'] }),
                  ),
                }),
              ),
            ),
            mocks: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.Optional(
                    Type.String({ examples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'] }),
                  ),
                }),
              ),
            ),
            monitors: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.Optional(
                    Type.String({ examples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'] }),
                  ),
                }),
              ),
            ),
            name: Type.Optional(Type.String({ examples: ['New Workspace'] })),
            type: Type.Optional(Type.String({ examples: ['personal'] })),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_id',
    tbValidator('param', Type.Object({ workspace_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace_id',
    tbValidator('param', Type.Object({ workspace_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        workspace: Type.Optional(
          Type.Object({
            collections: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.Optional(
                    Type.String({ examples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] }),
                  ),
                  name: Type.Optional(Type.String({ examples: ['Straw hats'] })),
                  uid: Type.Optional(
                    Type.String({ examples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] }),
                  ),
                }),
              ),
            ),
            description: Type.Optional(Type.String({ examples: ['Some description'] })),
            environments: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.Optional(
                    Type.String({ examples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'] }),
                  ),
                  name: Type.Optional(Type.String({ examples: ['env'] })),
                  uid: Type.Optional(
                    Type.String({ examples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'] }),
                  ),
                }),
              ),
            ),
            mocks: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.Optional(
                    Type.String({ examples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'] }),
                  ),
                }),
              ),
            ),
            monitors: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.Optional(
                    Type.String({ examples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'] }),
                  ),
                }),
              ),
            ),
            name: Type.Optional(Type.String({ examples: ['New Workspace updated'] })),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace_id',
    tbValidator('param', Type.Object({ workspace_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
