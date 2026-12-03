import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BusinessGroupSchema } from '../components'

const t = initTRPC.create()

export const businessGroupsRouter = t.router({
  getBusinessGroups: t.procedure
    .input(type({ 'Name?': 'string' }))
    .output(type(BusinessGroupSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessGroups: t.procedure
    .input(type({ 'Name?': 'string' }))
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessGroups: t.procedure.input(type({ 'Name?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBusinessGroupsAll: t.procedure
    .input(type({ 'Name?': 'string' }))
    .output(type(BusinessGroupSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessGroupsId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type(type(BusinessGroupSchema).and(type({ 'Id?': 'string' }))).and(
        type({ 'ModificationDate?': 'string' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessGroupsIdSpaces: t.procedure
    .input(
      type({
        id: 'string',
        'Name?': 'string',
        'Type?': "'private' | 'enterprise' | 'company' | 'association'",
        'RegistrationNumber?': 'string',
      }),
    )
    .output(
      type(
        type({
          'Id?': 'string',
          'ModificationDate?': 'string',
          'Name?': 'string',
          'RegistrationNumber?': 'string',
          'Type?': "'private' | 'enterprise' | 'company' | 'association'",
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessGroupsIdSpacesSpaceId: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpace: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        personId: 'string',
        folderId: 'string',
        body: type({
          'Groups?': "'tax' | 'wealth management' | 'legal'",
          'Role?': "'collaborator' | 'manager'",
        }),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpaces: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        personId: 'string',
        folderId: 'string',
        body: type({
          'Logo?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'Name?': 'string',
          'TemplateSpaceId?': 'string',
          'Type?': "'enterprise' | 'company' | 'association'",
        }),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
