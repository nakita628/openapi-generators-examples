import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const workspacesHandler = new Hono()
  .get('/workspaces', (c) => { throw new Error('Not implemented') })
  .post(
    '/workspaces',
    sValidator(
      'json',
      z.object({
        workspace: z
          .object({
            collections: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['Straw hats'] })
                    .exactOptional(),
                  uid: z
                    .string()
                    .meta({ examples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            description: z
              .string()
              .meta({ examples: ['Some description'] })
              .exactOptional(),
            environments: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['env'] })
                    .exactOptional(),
                  uid: z
                    .string()
                    .meta({ examples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            mocks: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            monitors: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['New Workspace'] })
              .exactOptional(),
            type: z
              .string()
              .meta({ examples: ['personal'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_id',
    sValidator('param', z.object({ workspace_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace_id',
    sValidator('param', z.object({ workspace_id: z.string() })),
    sValidator(
      'json',
      z.object({
        workspace: z
          .object({
            collections: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['Straw hats'] })
                    .exactOptional(),
                  uid: z
                    .string()
                    .meta({ examples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            description: z
              .string()
              .meta({ examples: ['Some description'] })
              .exactOptional(),
            environments: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['env'] })
                    .exactOptional(),
                  uid: z
                    .string()
                    .meta({ examples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            mocks: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            monitors: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['New Workspace updated'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace_id',
    sValidator('param', z.object({ workspace_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
