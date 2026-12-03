import { t, type UnwrapSchema } from 'elysia'

export const WorkspacesModel = {
  allWorkspacesResponse200: t.Object({
    workspaces: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ example: '4e6d34c2-cfdb-4b33-8868-12a875bebda3' })),
          name: t.Optional(t.String({ example: 'My Workspace' })),
          type: t.Optional(t.String({ example: 'personal' })),
        }),
      ),
    ),
  }),
  createWorkspaceBody: t.Object({
    workspace: t.Optional(
      t.Object({
        collections: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(t.String({ example: 'e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d' })),
              name: t.Optional(t.String({ example: 'Straw hats' })),
              uid: t.Optional(t.String({ example: '8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d' })),
            }),
          ),
        ),
        description: t.Optional(t.String({ example: 'Some description' })),
        environments: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(t.String({ example: '83a1aaa2-a204-4bd8-9b92-4d486918906b' })),
              name: t.Optional(t.String({ example: 'env' })),
              uid: t.Optional(t.String({ example: '8154-83a1aaa2-a204-4bd8-9b92-4d486918906b' })),
            }),
          ),
        ),
        mocks: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(t.String({ example: 'cda672ef-1375-40e9-baee-e20ece8d7b65' })),
            }),
          ),
        ),
        monitors: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(t.String({ example: '1e889bd2-3862-4be0-b2c2-9b1fe9673aec' })),
            }),
          ),
        ),
        name: t.Optional(t.String({ example: 'New Workspace' })),
        type: t.Optional(t.String({ example: 'personal' })),
      }),
    ),
  }),
  createWorkspaceResponse200: t.Object({
    workspace: t.Optional(
      t.Object({
        id: t.Optional(t.String({ example: 'cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f' })),
        name: t.Optional(t.String({ example: 'New Workspace' })),
      }),
    ),
  }),
  createWorkspaceResponse400: t.Object({
    error: t.Optional(
      t.Object({
        message: t.Optional(t.String({ example: 'Instance not found in the database.' })),
        name: t.Optional(t.String({ example: 'instanceNotFoundError' })),
      }),
    ),
  }),
  singleWorkspaceParams: t.Object({ workspace_id: t.String() }),
  singleWorkspaceResponse200: t.Object({
    workspace: t.Optional(
      t.Object({
        collections: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(t.String({ example: '7c31b469-bd43-4411-9283-6d397855ee0e' })),
              name: t.Optional(t.String({ example: 'Mock demo - collection' })),
              uid: t.Optional(t.String({ example: '1234-7c31b469-bd43-4411-9283-6d397855ee0e' })),
            }),
          ),
        ),
        description: t.Optional(t.String({ example: 'Demos.' })),
        environments: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(t.String({ example: '423fd955-a9c8-47cd-9ab0-09a6a575c4be' })),
              name: t.Optional(t.String({ example: 'Mock demo - CNX' })),
              uid: t.Optional(t.String({ example: '1234-423fd955-a9c8-47cd-9ab0-09a6a575c4be' })),
            }),
          ),
        ),
        id: t.Optional(t.String({ example: 'f8801e9e-03a4-4c7b-b31e-5db5cd771696' })),
        name: t.Optional(t.String({ example: 'Demo workspace' })),
        type: t.Optional(t.String({ example: 'personal' })),
      }),
    ),
  }),
  singleWorkspaceResponse404: t.Object({
    error: t.Optional(
      t.Object({
        message: t.Optional(t.String({ example: 'Instance not found in the database.' })),
        name: t.Optional(t.String({ example: 'instanceNotFoundError' })),
      }),
    ),
  }),
  updateWorkspaceParams: t.Object({ workspace_id: t.String() }),
  updateWorkspaceBody: t.Object({
    workspace: t.Optional(
      t.Object({
        collections: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(t.String({ example: 'e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d' })),
              name: t.Optional(t.String({ example: 'Straw hats' })),
              uid: t.Optional(t.String({ example: '8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d' })),
            }),
          ),
        ),
        description: t.Optional(t.String({ example: 'Some description' })),
        environments: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(t.String({ example: '83a1aaa2-a204-4bd8-9b92-4d486918906b' })),
              name: t.Optional(t.String({ example: 'env' })),
              uid: t.Optional(t.String({ example: '8154-83a1aaa2-a204-4bd8-9b92-4d486918906b' })),
            }),
          ),
        ),
        mocks: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(t.String({ example: 'cda672ef-1375-40e9-baee-e20ece8d7b65' })),
            }),
          ),
        ),
        monitors: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(t.String({ example: '1e889bd2-3862-4be0-b2c2-9b1fe9673aec' })),
            }),
          ),
        ),
        name: t.Optional(t.String({ example: 'New Workspace updated' })),
      }),
    ),
  }),
  updateWorkspaceResponse200: t.Object({
    workspace: t.Optional(
      t.Object({
        id: t.Optional(t.String({ example: 'cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f' })),
        name: t.Optional(t.String({ example: 'New Workspace' })),
      }),
    ),
  }),
  updateWorkspaceResponse403: t.Object({
    error: t.Optional(
      t.Object({
        message: t.Optional(
          t.String({ example: 'You do not have access to update this workspace.' }),
        ),
        name: t.Optional(t.String({ example: 'forbiddenError' })),
      }),
    ),
  }),
  updateWorkspaceResponse404: t.Object({
    error: t.Optional(
      t.Object({
        message: t.Optional(t.String({ example: 'The specified workspace does not exist.' })),
        name: t.Optional(t.String({ example: 'instanceNotFoundError' })),
      }),
    ),
  }),
  deleteWorkspaceParams: t.Object({ workspace_id: t.String() }),
  deleteWorkspaceResponse200: t.Object({
    workspace: t.Optional(t.Object({ id: t.Optional(t.String({ example: '{{workspace_id}}' })) })),
  }),
} as const

export type WorkspacesModel = {
  [k in keyof typeof WorkspacesModel]: UnwrapSchema<(typeof WorkspacesModel)[k]>
}
