import { t, type UnwrapSchema } from 'elysia'
import { EnvVarSchema } from '../../components/schemas'

export const ApiModel = {
  getSiteEnvVarsParams: t.Object({ site_id: t.String() }),
  getSiteEnvVarsQuery: t.Object({
    context_name: t.Optional(
      t.UnionEnum(['all', 'dev', 'dev-server', 'branch-deploy', 'deploy-preview', 'production'], {
        default: undefined,
      }),
    ),
    scope: t.Optional(
      t.UnionEnum(['builds', 'functions', 'runtime', 'post_processing'], { default: undefined }),
    ),
  }),
  getSiteEnvVarsResponse200: t.Array(EnvVarSchema),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
