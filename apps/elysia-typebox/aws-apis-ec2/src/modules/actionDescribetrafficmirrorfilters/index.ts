import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribetrafficmirrorfiltersModel } from './model'

export const actionDescribetrafficmirrorfilters = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeTrafficMirrorFilters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetrafficmirrorfiltersModel.GET_DescribeTrafficMirrorFiltersQuery,
    headers: ActionDescribetrafficmirrorfiltersModel.GET_DescribeTrafficMirrorFiltersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more Traffic Mirror filters.',
      operationId: 'GET_DescribeTrafficMirrorFilters',
    },
  })
  .post('/#Action=DescribeTrafficMirrorFilters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetrafficmirrorfiltersModel.POST_DescribeTrafficMirrorFiltersQuery,
    headers: ActionDescribetrafficmirrorfiltersModel.POST_DescribeTrafficMirrorFiltersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes one or more Traffic Mirror filters.',
      operationId: 'POST_DescribeTrafficMirrorFilters',
    },
  })
