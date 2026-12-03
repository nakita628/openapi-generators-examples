import { Elysia, t } from 'elysia'
import { ActionReplacerouteModel } from './model'

export const actionReplaceroute = new Elysia()
  .get('/#Action=ReplaceRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionReplacerouteModel.GET_ReplaceRouteQuery,
    headers: ActionReplacerouteModel.GET_ReplaceRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Replaces an existing route within a route table in a VPC.</p> <p>You must specify either a destination CIDR block or a prefix list ID. You must also specify exactly one of the resources from the parameter list, or reset the local route to its default target.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'GET_ReplaceRoute',
    },
  })
  .post('/#Action=ReplaceRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionReplacerouteModel.POST_ReplaceRouteQuery,
    headers: ActionReplacerouteModel.POST_ReplaceRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Replaces an existing route within a route table in a VPC.</p> <p>You must specify either a destination CIDR block or a prefix list ID. You must also specify exactly one of the resources from the parameter list, or reset the local route to its default target.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'POST_ReplaceRoute',
    },
  })
