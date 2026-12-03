import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EnvVarSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1SitesSiteIdEnv: t.procedure
    .input(
      type({
        'context_name?':
          "'all' | 'dev' | 'dev-server' | 'branch-deploy' | 'deploy-preview' | 'production'",
        'scope?': "'builds' | 'functions' | 'runtime' | 'post_processing'",
        site_id: 'string',
      }),
    )
    .output(type(EnvVarSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
