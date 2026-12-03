import { Elysia, t } from 'elysia'
import { TrafficSourceIdentifierSchema, XmlStringMaxLen511Schema } from '../../components/schemas'
import { ActionDetachtrafficsourcesModel } from './model'

export const actionDetachtrafficsources = new Elysia()
  .model({
    TrafficSourceIdentifier: TrafficSourceIdentifierSchema,
    XmlStringMaxLen511: XmlStringMaxLen511Schema,
  })
  .get('/#Action=DetachTrafficSources', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetachtrafficsourcesModel.GET_DetachTrafficSourcesQuery,
    headers: ActionDetachtrafficsourcesModel.GET_DetachTrafficSourcesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Detaches one or more traffic sources from the specified Auto Scaling group.</p> <p>When you detach a traffic source, it enters the <code>Removing</code> state while deregistering the instances in the group. When all instances are deregistered, then you can no longer describe the traffic source using the <a>DescribeTrafficSources</a> API call. The instances continue to run.</p>',
      operationId: 'GET_DetachTrafficSources',
    },
  })
  .post('/#Action=DetachTrafficSources', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetachtrafficsourcesModel.POST_DetachTrafficSourcesQuery,
    headers: ActionDetachtrafficsourcesModel.POST_DetachTrafficSourcesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Detaches one or more traffic sources from the specified Auto Scaling group.</p> <p>When you detach a traffic source, it enters the <code>Removing</code> state while deregistering the instances in the group. When all instances are deregistered, then you can no longer describe the traffic source using the <a>DescribeTrafficSources</a> API call. The instances continue to run.</p>',
      operationId: 'POST_DetachTrafficSources',
    },
  })
