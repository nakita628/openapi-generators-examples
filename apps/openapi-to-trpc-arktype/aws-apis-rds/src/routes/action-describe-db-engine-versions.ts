import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeDBEngineVersionsRouter = t.router({
  getActionDescribeDBEngineVersions: t.procedure
    .input(
      type({
        'Engine?': 'string',
        'EngineVersion?': 'string',
        'DBParameterGroupFamily?': 'string',
        'Filters?': type(type(FilterSchema).and('unknown')).array(),
        'MaxRecords?': 'number.integer',
        'Marker?': 'string',
        'DefaultOnly?': 'boolean',
        'ListSupportedCharacterSets?': 'boolean',
        'ListSupportedTimezones?': 'boolean',
        'IncludeAll?': 'boolean',
        Action: "'DescribeDBEngineVersions'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDBEngineVersions: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeDBEngineVersions'",
        Version: "'2014-10-31'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
