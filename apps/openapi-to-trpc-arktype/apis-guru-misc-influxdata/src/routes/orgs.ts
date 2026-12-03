import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  OrganizationSchema,
  OrganizationsSchema,
  PostOrganizationRequestSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  SecretKeysResponseSchema,
  SecretsSchema,
} from '../components'

const t = initTRPC.create()

export const orgsRouter = t.router({
  getOrgs: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'descending?': 'boolean',
        'org?': 'string',
        'orgID?': 'string',
        'userID?': 'string',
      }),
    )
    .output(OrganizationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgs: t.procedure
    .input(PostOrganizationRequestSchema)
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgID: t.procedure
    .input(type({ orgID: 'string' }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgID: t.procedure.input(type({ orgID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchOrgsOrgID: t.procedure
    .input(
      type({
        orgID: 'string',
        'description?': type('string').describe('New description to set on the organization'),
        'name?': type('string').describe('New name to set on the organization'),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgIDMembers: t.procedure
    .input(type({ orgID: 'string' }))
    .output(ResourceMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgIDMembers: t.procedure
    .input(type({ orgID: 'string', id: 'string', 'name?': 'string' }))
    .output(ResourceMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgIDMembersUserID: t.procedure
    .input(type({ userID: 'string', orgID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgIDOwners: t.procedure
    .input(type({ orgID: 'string' }))
    .output(ResourceOwnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgIDOwners: t.procedure
    .input(type({ orgID: 'string', id: 'string', 'name?': 'string' }))
    .output(ResourceOwnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgIDOwnersUserID: t.procedure
    .input(type({ userID: 'string', orgID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgIDSecrets: t.procedure
    .input(type({ orgID: 'string' }))
    .output(SecretKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgIDSecrets: t.procedure
    .input(type({ orgID: 'string', body: SecretsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgIDSecretsDelete: t.procedure
    .input(type({ orgID: 'string', 'secrets?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
