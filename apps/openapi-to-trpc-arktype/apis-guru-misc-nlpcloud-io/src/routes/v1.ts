import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DependenciesOutSchema,
  EntitiesOutSchema,
  SentenceDependenciesOutSchema,
  UserRequestInSchema,
  VersionOutSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1EnCoreWebSm: t.procedure.output(type('unknown')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1EnCoreWebSmDependencies: t.procedure
    .input(UserRequestInSchema)
    .output(DependenciesOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EnCoreWebSmEntities: t.procedure
    .input(UserRequestInSchema)
    .output(EntitiesOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EnCoreWebSmSentenceDependencies: t.procedure
    .input(UserRequestInSchema)
    .output(SentenceDependenciesOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EnCoreWebSmVersion: t.procedure.output(VersionOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
