import { t, type UnwrapSchema } from 'elysia'

export const EnvironmentsModel = {
  allEnvironmentsResponse200: t.Object({
    environments: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ example: '357668d2-84f1-2264-438b-113095359f80' })),
          name: t.Optional(t.String({ example: 'Postman Cloud API' })),
          owner: t.Optional(t.String({ example: '631643' })),
          uid: t.Optional(t.String({ example: '631643-357668d2-84f1-2264-438b-113095359f80' })),
        }),
      ),
    ),
  }),
  createEnvironmentBody: t.Object({
    environment: t.Optional(
      t.Object({
        name: t.Optional(t.String({ example: 'Sample Environment Name (required)' })),
        values: t.Optional(
          t.Array(
            t.Object({
              key: t.Optional(t.String({ example: 'variable_name_1' })),
              value: t.Optional(t.String({ example: 'The value of the variable' })),
            }),
          ),
        ),
      }),
    ),
  }),
  createEnvironmentResponse200: t.Object({
    environment: t.Optional(
      t.Object({
        id: t.Optional(t.String({ example: 'f158266e-306b-4702-a2b9-e4ede7878b7a' })),
        name: t.Optional(t.String({ example: 'Sample Environment Name (required)' })),
        uid: t.Optional(t.String({ example: '5665-f158266e-306b-4702-a2b9-e4ede7878b7a' })),
      }),
    ),
  }),
  createEnvironmentResponse400: t.Object({
    error: t.Optional(
      t.Object({
        message: t.Optional(t.String({ example: 'Missing required property: environment' })),
        name: t.Optional(t.String({ example: 'malformedRequestError' })),
      }),
    ),
  }),
  singleEnvironmentParams: t.Object({ environment_uid: t.String() }),
  singleEnvironmentResponse200: t.Object({
    environment: t.Optional(
      t.Object({
        id: t.Optional(t.String({ example: '84a119b6-f4b1-9120-5f11-a73b17818d70' })),
        name: t.Optional(t.String({ example: 'Postman Cloud API.template' })),
        values: t.Optional(
          t.Array(
            t.Object({
              enabled: t.Optional(t.Boolean({ example: true })),
              hovered: t.Optional(t.Boolean({ example: false })),
              key: t.Optional(t.String({ example: 'postman_api_key' })),
              type: t.Optional(t.String({ example: 'text' })),
              value: t.Optional(t.String({ example: '' })),
            }),
          ),
        ),
      }),
    ),
  }),
  updateEnvironmentParams: t.Object({ environment_uid: t.String() }),
  updateEnvironmentBody: t.Object({
    environment: t.Optional(
      t.Object({
        name: t.Optional(t.String({ example: 'New Name' })),
        values: t.Optional(
          t.Array(
            t.Object({
              key: t.Optional(t.String({ example: 'name' })),
              value: t.Optional(t.String({ example: 'Bruce Wayne' })),
            }),
          ),
        ),
      }),
    ),
  }),
  updateEnvironmentResponse200: t.Object({
    environment: t.Optional(
      t.Object({
        id: t.Optional(t.String({ example: '357668d2-84f1-2264-438b-113095359f80' })),
        name: t.Optional(t.String({ example: 'New Name' })),
        uid: t.Optional(t.String({ example: '631643-357668d2-84f1-2264-438b-113095359f80' })),
      }),
    ),
  }),
  updateEnvironmentResponse400: t.Object({
    error: t.Optional(
      t.Object({
        message: t.Optional(
          t.String({ example: 'Invalid type: null (expected object) at environment.values.0' }),
        ),
        name: t.Optional(t.String({ example: 'malformedRequestError' })),
      }),
    ),
  }),
  deleteEnvironmentParams: t.Object({ environment_uid: t.String() }),
  deleteEnvironmentResponse200: t.Object({
    environment: t.Optional(
      t.Object({
        id: t.Optional(t.String({ example: '4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce' })),
        uid: t.Optional(t.String({ example: '5852-4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce' })),
      }),
    ),
  }),
  deleteEnvironmentResponse404: t.Object({
    error: t.Optional(
      t.Object({
        message: t.Optional(t.String({ example: 'The specified environment does not exist.' })),
        name: t.Optional(t.String({ example: 'instanceNotFoundError' })),
      }),
    ),
  }),
} as const

export type EnvironmentsModel = {
  [k in keyof typeof EnvironmentsModel]: UnwrapSchema<(typeof EnvironmentsModel)[k]>
}
