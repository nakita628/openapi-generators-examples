import { t, type UnwrapSchema } from 'elysia'

export const DeployModel = {
  listEnvironmentsQuery: t.Object({
    'org-id': t.String({ format: 'uuid' }),
    'page-size': t.Integer({ maximum: 9007199254740991 }),
    'page-token': t.Optional(t.String()),
  }),
  listEnvironmentsResponse400: t.Object(
    { message: t.Optional(t.String({ default: 'Unexpected request body provided.' })) },
    { additionalProperties: false },
  ),
  listEnvironmentsResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  listEnvironmentsResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  getEnvironmentParams: t.Object({ environment_id: t.String({ format: 'uuid' }) }),
  getEnvironmentResponse400: t.Object(
    { message: t.Optional(t.String({ default: 'Unexpected request body provided.' })) },
    { additionalProperties: false },
  ),
  getEnvironmentResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  getEnvironmentResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  listComponentsQuery: t.Object({
    'org-id': t.String({ format: 'uuid' }),
    'project-id': t.Optional(t.String({ format: 'uuid' })),
    'page-size': t.Integer({ maximum: 9007199254740991 }),
    'page-token': t.Optional(t.String()),
  }),
  listComponentsResponse400: t.Object(
    { message: t.Optional(t.String({ default: 'Unexpected request body provided.' })) },
    { additionalProperties: false },
  ),
  listComponentsResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  listComponentsResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  getComponentParams: t.Object({ component_id: t.String() }),
  getComponentResponse400: t.Object(
    { message: t.Optional(t.String({ default: 'Unexpected request body provided.' })) },
    { additionalProperties: false },
  ),
  getComponentResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  getComponentResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  listComponentVersionsParams: t.Object({ component_id: t.String() }),
  listComponentVersionsQuery: t.Object({
    'environment-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  listComponentVersionsResponse400: t.Object(
    { message: t.Optional(t.String({ default: 'Unexpected request body provided.' })) },
    { additionalProperties: false },
  ),
  listComponentVersionsResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  listComponentVersionsResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
} as const

export type DeployModel = { [k in keyof typeof DeployModel]: UnwrapSchema<(typeof DeployModel)[k]> }
