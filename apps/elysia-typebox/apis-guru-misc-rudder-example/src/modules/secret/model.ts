import { t, type UnwrapSchema } from 'elysia'

export const SecretModel = {
  getAllSecretsResponse200: t.Object({
    action: t.Literal('getAllSecrets', { description: 'The id of the action' }),
    data: t.Object({
      secrets: t.Array(
        t.Object({
          description: t.String({
            example: 'Password of my super secret user account',
            description: 'The description of the secret to identify it more easily',
          }),
          name: t.String({
            example: 'secret-password',
            description: 'The name of the secret used as a reference on the value',
          }),
        }),
        { description: 'List of API version and status' },
      ),
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  addSecretResponse200: t.Object({
    action: t.Literal('addSecret', { description: 'The id of the action' }),
    data: t.Object({
      secrets: t.Array(
        t.Object({
          description: t.String({
            example: 'Password of my super secret user account',
            description: 'The description of the secret to identify it more easily',
          }),
          name: t.String({
            example: 'secret-password',
            description: 'The name of the secret used as a reference on the value',
          }),
        }),
        { description: 'List of API version and status' },
      ),
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  updateSecretResponse200: t.Object({
    action: t.Literal('updateSecret', { description: 'The id of the action' }),
    data: t.Object({
      secrets: t.Array(
        t.Object({
          description: t.String({
            example: 'Password of my super secret user account',
            description: 'The description of the secret to identify it more easily',
          }),
          name: t.String({
            example: 'secret-password',
            description: 'The name of the secret used as a reference on the value',
          }),
        }),
        { description: 'List of API version and status' },
      ),
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  getSecretParams: t.Object({ name: t.String() }),
  getSecretResponse200: t.Object({
    action: t.Literal('getSecret', { description: 'The id of the action' }),
    data: t.Object({
      secrets: t.Array(
        t.Object({
          description: t.String({
            example: 'Password of my super secret user account',
            description: 'The description of the secret to identify it more easily',
          }),
          name: t.String({
            example: 'secret-password',
            description: 'The name of the secret used as a reference on the value',
          }),
        }),
        { description: 'List of API version and status' },
      ),
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  deleteSecretParams: t.Object({ name: t.String() }),
  deleteSecretResponse200: t.Object({
    action: t.Literal('deleteSecret', { description: 'The id of the action' }),
    data: t.Object({
      secrets: t.Array(
        t.Object({
          description: t.String({
            example: 'Password of my super secret user account',
            description: 'The description of the secret to identify it more easily',
          }),
          name: t.String({
            example: 'secret-password',
            description: 'The name of the secret used as a reference on the value',
          }),
        }),
        { description: 'List of API version and status' },
      ),
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
} as const

export type SecretModel = { [k in keyof typeof SecretModel]: UnwrapSchema<(typeof SecretModel)[k]> }
