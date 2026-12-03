import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphContractCollectionResponseSchema,
  MicrosoftGraphContractSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphExtensionPropertySchema,
} from '../components'

const t = initTRPC.create()

export const contractsRouter = t.router({
  getContracts: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc' | 'contractType' | 'contractType desc' | 'customerId' | 'customerId desc' | 'defaultDomainName' | 'defaultDomainName desc' | 'displayName' | 'displayName desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'deletedDateTime' | 'contractType' | 'customerId' | 'defaultDomainName' | 'displayName'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphContractCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContracts: t.procedure
    .input(MicrosoftGraphContractSchema)
    .output(MicrosoftGraphContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContractsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContractsMicrosoftGraphGetAvailableExtensionProperties: t.procedure
    .input(type({ 'isSyncedFromOnPremises?': 'boolean | null' }))
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({ 'value?': type(MicrosoftGraphExtensionPropertySchema).array() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContractsMicrosoftGraphGetByIds: t.procedure
    .input(type({ 'ids?': 'string[]', 'types?': type('string | null').array() }))
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({ 'value?': type(MicrosoftGraphDirectoryObjectSchema).array() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContractsMicrosoftGraphValidateProperties: t.procedure
    .input(
      type({
        'displayName?': 'string | null',
        'entityType?': 'string | null',
        'mailNickname?': 'string | null',
        'onBehalfOfUserId?': type(
          type('string.uuid').and(
            /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
          ),
        ).or('null'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContractsContractId: t.procedure
    .input(
      type({
        'contract-id': 'string',
        '$select?': type(
          "'id' | 'deletedDateTime' | 'contractType' | 'customerId' | 'defaultDomainName' | 'displayName'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContractsContractId: t.procedure.input(type({ 'contract-id': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchContractsContractId: t.procedure
    .input(type({ 'contract-id': 'string', body: MicrosoftGraphContractSchema }))
    .output(MicrosoftGraphContractSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContractsContractIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(type({ 'contract-id': 'string', 'groupIds?': 'string[]' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContractsContractIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(type({ 'contract-id': 'string', 'ids?': 'string[]' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContractsContractIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(type({ 'contract-id': 'string', 'securityEnabledOnly?': 'boolean | null' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContractsContractIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(type({ 'contract-id': 'string', 'securityEnabledOnly?': 'boolean | null' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContractsContractIdMicrosoftGraphRestore: t.procedure
    .input(type({ 'contract-id': 'string' }))
    .output(type(MicrosoftGraphDirectoryObjectSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
