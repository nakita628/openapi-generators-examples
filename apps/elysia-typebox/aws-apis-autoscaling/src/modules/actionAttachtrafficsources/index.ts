import { Elysia, t } from 'elysia'
import { TrafficSourceIdentifierSchema, XmlStringMaxLen511Schema } from '../../components/schemas'
import { ActionAttachtrafficsourcesModel } from './model'

export const actionAttachtrafficsources = new Elysia()
  .model({
    TrafficSourceIdentifier: TrafficSourceIdentifierSchema,
    XmlStringMaxLen511: XmlStringMaxLen511Schema,
  })
  .get('/#Action=AttachTrafficSources', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAttachtrafficsourcesModel.GET_AttachTrafficSourcesQuery,
    headers: ActionAttachtrafficsourcesModel.GET_AttachTrafficSourcesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Attaches one or more traffic sources to the specified Auto Scaling group.</p> <p>You can use any of the following as traffic sources for an Auto Scaling group:</p> <ul> <li> <p>Application Load Balancer</p> </li> <li> <p>Classic Load Balancer</p> </li> <li> <p>Gateway Load Balancer</p> </li> <li> <p>Network Load Balancer</p> </li> <li> <p>VPC Lattice</p> </li> </ul> <p>This operation is additive and does not detach existing traffic sources from the Auto Scaling group. </p> <p>After the operation completes, use the <a>DescribeTrafficSources</a> API to return details about the state of the attachments between traffic sources and your Auto Scaling group. To detach a traffic source from the Auto Scaling group, call the <a>DetachTrafficSources</a> API.</p>',
      operationId: 'GET_AttachTrafficSources',
    },
  })
  .post('/#Action=AttachTrafficSources', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAttachtrafficsourcesModel.POST_AttachTrafficSourcesQuery,
    headers: ActionAttachtrafficsourcesModel.POST_AttachTrafficSourcesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Attaches one or more traffic sources to the specified Auto Scaling group.</p> <p>You can use any of the following as traffic sources for an Auto Scaling group:</p> <ul> <li> <p>Application Load Balancer</p> </li> <li> <p>Classic Load Balancer</p> </li> <li> <p>Gateway Load Balancer</p> </li> <li> <p>Network Load Balancer</p> </li> <li> <p>VPC Lattice</p> </li> </ul> <p>This operation is additive and does not detach existing traffic sources from the Auto Scaling group. </p> <p>After the operation completes, use the <a>DescribeTrafficSources</a> API to return details about the state of the attachments between traffic sources and your Auto Scaling group. To detach a traffic source from the Auto Scaling group, call the <a>DetachTrafficSources</a> API.</p>',
      operationId: 'POST_AttachTrafficSources',
    },
  })
