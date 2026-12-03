import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AquiferDemandSchema,
  AquiferMaterialSchema,
  AquiferProductivitySchema,
  AquiferSubtypeSchema,
  AquiferVulnerabilitySchema,
  QualityConcernSchema,
  WaterUseSchema,
} from '../components'

const t = initTRPC.create()

export const aquiferCodesRouter = t.router({
  getAquiferCodesDemand: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer' }))
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url',
        'previous?': 'string.url',
        results: type(AquiferDemandSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquiferCodesMaterials: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer' }))
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url',
        'previous?': 'string.url',
        results: type(AquiferMaterialSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquiferCodesProductivity: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer' }))
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url',
        'previous?': 'string.url',
        results: type(AquiferProductivitySchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquiferCodesQualityConcerns: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer' }))
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url',
        'previous?': 'string.url',
        results: type(QualityConcernSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquiferCodesSubtypes: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer' }))
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url',
        'previous?': 'string.url',
        results: type(AquiferSubtypeSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquiferCodesVulnerability: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer' }))
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url',
        'previous?': 'string.url',
        results: type(AquiferVulnerabilitySchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAquiferCodesWaterUse: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer' }))
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url',
        'previous?': 'string.url',
        results: type(WaterUseSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
