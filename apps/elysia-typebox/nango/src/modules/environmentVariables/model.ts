import { t, type UnwrapSchema } from 'elysia'

export const EnvironmentVariablesModel = {
  getEnvironmentVariablesResponse200: t.Array(
    t.Object({
      name: t.Optional(
        t.String({ example: 'MY_SECRET_KEY', description: 'The name of the environment variable' }),
      ),
      value: t.Optional(
        t.String({
          example: 'SK_373892NSHFNCOWFO...',
          description: 'The value of the environment variable',
        }),
      ),
    }),
  ),
} as const

export type EnvironmentVariablesModel = {
  [k in keyof typeof EnvironmentVariablesModel]: UnwrapSchema<(typeof EnvironmentVariablesModel)[k]>
}
