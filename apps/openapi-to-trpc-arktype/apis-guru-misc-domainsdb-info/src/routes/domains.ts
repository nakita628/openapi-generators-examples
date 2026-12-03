import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SearchResultsSchema, UpdateModelSchema } from '../components'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomainsSearch: t.procedure
    .input(
      type({
        'api_key?': 'string',
        'date?': 'string',
        'page?': 'string',
        'limit?': 'number.integer',
        'domain?': 'string',
        'zone?': 'string',
        'country?': 'string',
        'isDead?': 'boolean',
        'A?': 'string',
        'NS?': 'string',
        'CNAME?': 'string',
        'MX?': 'string',
        'TXT?': 'string',
      }),
    )
    .output(SearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsTldZoneId: t.procedure
    .input(
      type({
        zone_id: 'string',
        'api_key?': 'string',
        'date?': 'string',
        'page?': 'string',
        'limit?': 'number.integer',
        'domain?': 'string',
        'country?': 'string',
        'isDead?': 'boolean',
        'A?': 'string',
        'NS?': 'string',
        'CNAME?': 'string',
        'MX?': 'string',
        'TXT?': 'string',
      }),
    )
    .output(SearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsTldZoneIdDownload: t.procedure
    .input(type({ zone_id: 'string', 'api_key?': 'string', 'date?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsTldZoneIdSearch: t.procedure
    .input(
      type({
        zone_id: 'string',
        'api_key?': 'string',
        'date?': 'string',
        'page?': 'string',
        'limit?': 'number.integer',
        'domain?': 'string',
        'country?': 'string',
        'isDead?': 'boolean',
        'A?': 'string',
        'NS?': 'string',
        'CNAME?': 'string',
        'MX?': 'string',
        'TXT?': 'string',
      }),
    )
    .output(SearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsUpdatesAdded: t.procedure
    .input(
      type({
        'api_key?': 'string',
        'date?': 'string',
        'page?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(SearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsUpdatesAddedDownload: t.procedure
    .input(type({ 'api_key?': 'string', 'date?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsUpdatesDeleted: t.procedure
    .input(
      type({
        'api_key?': 'string',
        'date?': 'string',
        'page?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(SearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsUpdatesDeletedDownload: t.procedure
    .input(type({ 'api_key?': 'string', 'date?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsUpdatesList: t.procedure
    .input(type({ 'api_key?': 'string' }))
    .output(UpdateModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
