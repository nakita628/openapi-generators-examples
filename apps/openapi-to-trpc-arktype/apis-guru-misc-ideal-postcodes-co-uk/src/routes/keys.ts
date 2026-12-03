import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiKeyDetailsResponseSchema,
  ApiKeyParamSchema,
  ApiKeyResponseSchema,
  ApiKeyUsageResponseSchema,
  ConfigParamSchema,
  ConfigResponseSchema,
  ConfigsResponseSchema,
  EndParamSchema,
  LicenseeParamSchema,
  LicenseeResponseSchema,
  LicenseesResponseSchema,
  LimitParamSchema,
  StartParamSchema,
  TagsParamSchema,
  UserTokenParamSchema,
} from '../components'

const t = initTRPC.create()

export const keysRouter = t.router({
  getKeysKey: t.procedure
    .input(type({ key: ApiKeyParamSchema }))
    .output(ApiKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyConfigs: t.procedure
    .input(type({ key: ApiKeyParamSchema, 'user_token?': UserTokenParamSchema }))
    .output(ConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeysKeyConfigs: t.procedure
    .input(
      type({
        key: ApiKeyParamSchema,
        'user_token?': UserTokenParamSchema,
        name: type('string').describe('A unique name to identify the configuration payload'),
        payload: type('string').describe('A serialised payload of up to `4096` characters'),
      }),
    )
    .output(ConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyConfigsConfig: t.procedure
    .input(type({ key: ApiKeyParamSchema, config: ConfigParamSchema }))
    .output(ConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeysKeyConfigsConfig: t.procedure
    .input(
      type({
        key: ApiKeyParamSchema,
        config: ConfigParamSchema,
        'user_token?': UserTokenParamSchema,
        'payload?': type('string').describe('A serialised payload of up to `4096` characters'),
      }),
    )
    .output(ConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKeysKeyConfigsConfig: t.procedure
    .input(
      type({
        key: ApiKeyParamSchema,
        config: ConfigParamSchema,
        'user_token?': UserTokenParamSchema,
      }),
    )
    .output(type({ code: '2000', message: "'Success'", result: type({ deleted: 'number >= 0' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyDetails: t.procedure
    .input(type({ key: ApiKeyParamSchema, 'user_token?': UserTokenParamSchema }))
    .output(ApiKeyDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyLicensees: t.procedure
    .input(
      type({
        key: ApiKeyParamSchema,
        'starting_after?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'user_token?': UserTokenParamSchema,
        'limit?': LimitParamSchema,
        'query?': 'string',
      }),
    )
    .output(LicenseesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeysKeyLicensees: t.procedure
    .input(
      type({
        key: ApiKeyParamSchema,
        'user_token?': UserTokenParamSchema,
        'address?': type('string').describe(
          "Licensee's first, second and third line address as well as post town concatenated by commas",
        ),
        'daily?': type({
          'limit?': type('number >= 0').describe(
            'The maximum number of lookups this licensee can perform in a day. `null` indicates the limit is not active',
          ),
        }),
        'name?': type('string').describe('Licensee individual or organisation name'),
        'postcode?': type('string').describe("Licensee's postcode"),
        'whitelist?': type('string[]').describe(
          'A list of allowed URLs. An empty list means that whitelisting is disabled',
        ),
      }),
    )
    .output(LicenseeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyLicenseesLicensee: t.procedure
    .input(
      type({
        key: ApiKeyParamSchema,
        licensee: LicenseeParamSchema,
        'user_token?': UserTokenParamSchema,
      }),
    )
    .output(LicenseeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKeysKeyLicenseesLicensee: t.procedure
    .input(
      type({
        key: ApiKeyParamSchema,
        licensee: LicenseeParamSchema,
        'user_token?': UserTokenParamSchema,
        'address?': type('string').describe(
          "Licensee's first, second and third line address as well as post town concatenated by commas",
        ),
        'daily?': type({
          'limit?': type('number >= 0').describe(
            'The maximum number of lookups this licensee can perform in a day. `null` indicates the limit is not active',
          ),
        }),
        'name?': type('string').describe('Licensee individual or organisation name'),
        'postcode?': type('string').describe("Licensee's postcode"),
        'whitelist?': type('string[]').describe(
          'A list of allowed URLs. An empty list means that whitelisting is disabled',
        ),
      }),
    )
    .output(LicenseeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKeysKeyLicenseesLicensee: t.procedure
    .input(
      type({
        key: ApiKeyParamSchema,
        licensee: LicenseeParamSchema,
        'user_token?': UserTokenParamSchema,
      }),
    )
    .output(type({ code: '2000', message: "'Success'", result: type({ deleted: 'number >= 0' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyLookups: t.procedure
    .input(
      type({
        key: ApiKeyParamSchema,
        'start?': StartParamSchema,
        'end?': EndParamSchema,
        'licensee?': LicenseeParamSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyUsage: t.procedure
    .input(
      type({
        key: ApiKeyParamSchema,
        'start?': StartParamSchema,
        'end?': EndParamSchema,
        'tags?': TagsParamSchema,
        'licensee?': LicenseeParamSchema,
      }),
    )
    .output(ApiKeyUsageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
