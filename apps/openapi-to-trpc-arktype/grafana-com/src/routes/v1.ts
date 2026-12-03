import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccessPoliciesConfigSchema,
  AccessPolicyListResponseSchema,
  AuthAccessPolicySchema,
  AuthTokenSchema,
  AuthTokenWithSecretSchema,
  GetAccessPolicies200ResponseSchema,
  PaginatedResponseStackV1Schema,
  PostAccessPoliciesRequestAttributesSchema,
  PostAccessPoliciesRequestConditionsSchema,
  PostAccessPoliciesRequestRealmsInnerSchema,
  StackCheckReadinessV1Schema,
  StackCheckRequestV1Schema,
  StackCheckV1Schema,
  StackConnectionsV1Schema,
  StackCreateRequestV1Schema,
  StackV1Schema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Accesspolicies: t.procedure
    .input(
      type({
        region: 'string',
        'name?': 'string',
        'orgId?': 'number.integer',
        'pageCursor?': 'string',
        'pageSize?': 'number.integer',
        'realmIdentifier?': 'string',
        'realmType?': 'string',
        'status?': 'string',
      }),
    )
    .output(GetAccessPolicies200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Accesspolicies: t.procedure
    .input(
      type({
        region: 'string',
        'orgId?': 'number.integer',
        'attributes?': PostAccessPoliciesRequestAttributesSchema,
        'conditions?': PostAccessPoliciesRequestConditionsSchema,
        'displayName?': 'string',
        name: 'string',
        realms: type(PostAccessPoliciesRequestRealmsInnerSchema).array(),
        scopes: 'string[]',
      }),
    )
    .output(AuthAccessPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccesspoliciesConfig: t.procedure
    .input(type({ region: 'string', 'includeOrgMetadata?': 'boolean', 'orgId?': 'number.integer' }))
    .output(AccessPoliciesConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccesspoliciesId: t.procedure
    .input(type({ id: 'string', region: 'string', 'orgId?': 'number.integer' }))
    .output(AuthAccessPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccesspoliciesId: t.procedure
    .input(
      type({
        id: 'string',
        region: 'string',
        'orgId?': 'number.integer',
        'attributes?': PostAccessPoliciesRequestAttributesSchema,
        'conditions?': PostAccessPoliciesRequestConditionsSchema,
        'displayName?': 'string',
        'realms?': type(PostAccessPoliciesRequestRealmsInnerSchema).array(),
        'scopes?': 'string[]',
        'status?': 'string',
      }),
    )
    .output(AuthAccessPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccesspoliciesId: t.procedure
    .input(type({ id: 'string', region: 'string', 'orgId?': 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tokens: t.procedure
    .input(
      type({
        region: 'string',
        'accessPolicyId?': 'string',
        'accessPolicyIds?': 'string',
        'accessPolicyName?': 'string',
        'accessPolicyRealmIdentifier?': 'string',
        'accessPolicyRealmType?': 'string',
        'accessPolicyStatus?': 'string',
        'expiresAfter?': 'string',
        'expiresBefore?': 'string',
        'includeExpired?': 'boolean',
        'name?': 'string',
        'orgId?': 'number.integer',
        'pageCursor?': 'string',
        'pageSize?': 'number.integer',
      }),
    )
    .output(AccessPolicyListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Tokens: t.procedure
    .input(
      type({
        region: 'string',
        'orgId?': 'number.integer',
        accessPolicyId: 'string',
        'displayName?': 'string',
        'expiresAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        name: 'string',
      }),
    )
    .output(AuthTokenWithSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TokensId: t.procedure
    .input(type({ id: 'string', region: 'string', 'orgId?': 'number.integer' }))
    .output(AuthTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TokensId: t.procedure
    .input(
      type({
        id: 'string',
        region: 'string',
        'orgId?': 'number.integer',
        'displayName?': 'string',
        'expiresAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    )
    .output(AuthTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TokensId: t.procedure
    .input(type({ id: 'string', region: 'string', 'orgId?': 'number.integer' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Stacks: t.procedure
    .input(
      type({
        org: type('string').describe('slug of the org to restrict the search to'),
        page: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('page to retrieve'),
        pageSize: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('page size to retrieve'),
      }),
    )
    .output(PaginatedResponseStackV1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Stacks: t.procedure
    .input(StackCreateRequestV1Schema)
    .output(StackV1Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StacksCheckUrl: t.procedure
    .input(StackCheckRequestV1Schema)
    .output(StackCheckV1Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StacksIdOrSlug: t.procedure
    .input(type({ idOrSlug: type('string').describe('id of the stack to get') }))
    .output(StackV1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StacksIdOrSlug: t.procedure
    .input(
      type({
        idOrSlug: type('string').describe('id of the stack to update'),
        'deleteProtection?': type('boolean | null').describe(
          'protection active or not for the stack',
        ),
        'description?': type('string | null').describe('description of the stack'),
        'labels?': type({ '[string]': 'string' }).describe('labels to add to the stack'),
        'name?': type('string | null').describe('of the stack'),
        'slug?': type('string | null').describe('slug of the stack'),
        'url?': type('string | null').describe('url for the stack'),
      }),
    )
    .output(StackV1Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1StacksIdOrSlug: t.procedure
    .input(type({ idOrSlug: type('string').describe('id of the stack to delete') }))
    .output(StackV1Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StacksIdOrSlugConnections: t.procedure
    .input(type({ idOrSlug: type('string').describe('id or slug of the stack') }))
    .output(StackConnectionsV1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StacksIdOrSlugReadiness: t.procedure
    .input(type({ idOrSlug: type('string').describe('id of the stack to check readiness') }))
    .output(StackCheckReadinessV1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
