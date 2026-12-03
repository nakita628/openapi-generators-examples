import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeAddonConfigurationResponseSchema,
  DescribeAddonVersionsResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const addonsRouter = t.router({
  getAddonsConfigurationSchemasAddonNameAddonVersion: t.procedure
    .input(type({ addonName: 'string', addonVersion: 'string' }))
    .output(DescribeAddonConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddonsSupportedVersions: t.procedure
    .input(
      type({
        'kubernetesVersion?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
        'addonName?': 'string',
        'types?': type(StringSchema).array(),
        'publishers?': type(StringSchema).array(),
        'owners?': type(StringSchema).array(),
      }),
    )
    .output(DescribeAddonVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
