import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UserOrganizationCreateRequestBodySchema,
  UserOrganizationCreateResponseSchema,
  UserOrganizationsListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizations: t.procedure
    .output(Schema.toStandardSchemaV1(UserOrganizationsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizations: t.procedure
    .input(Schema.toStandardSchemaV1(UserOrganizationCreateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(UserOrganizationCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
