import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatetrafficmirrorsessionModel } from './model'

export const actionCreatetrafficmirrorsession = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateTrafficMirrorSession', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetrafficmirrorsessionModel.GET_CreateTrafficMirrorSessionQuery,
    headers: ActionCreatetrafficmirrorsessionModel.GET_CreateTrafficMirrorSessionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a Traffic Mirror session.</p> <p>A Traffic Mirror session actively copies packets from a Traffic Mirror source to a Traffic Mirror target. Create a filter, and then assign it to the session to define a subset of the traffic to mirror, for example all TCP traffic.</p> <p>The Traffic Mirror source and the Traffic Mirror target (monitoring appliances) can be in the same VPC, or in a different VPC connected via VPC peering or a transit gateway. </p> <p>By default, no traffic is mirrored. Use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateTrafficMirrorFilter.htm">CreateTrafficMirrorFilter</a> to create filter rules that specify the traffic to mirror.</p>',
      operationId: 'GET_CreateTrafficMirrorSession',
    },
  })
  .post('/#Action=CreateTrafficMirrorSession', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetrafficmirrorsessionModel.POST_CreateTrafficMirrorSessionQuery,
    headers: ActionCreatetrafficmirrorsessionModel.POST_CreateTrafficMirrorSessionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a Traffic Mirror session.</p> <p>A Traffic Mirror session actively copies packets from a Traffic Mirror source to a Traffic Mirror target. Create a filter, and then assign it to the session to define a subset of the traffic to mirror, for example all TCP traffic.</p> <p>The Traffic Mirror source and the Traffic Mirror target (monitoring appliances) can be in the same VPC, or in a different VPC connected via VPC peering or a transit gateway. </p> <p>By default, no traffic is mirrored. Use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateTrafficMirrorFilter.htm">CreateTrafficMirrorFilter</a> to create filter rules that specify the traffic to mirror.</p>',
      operationId: 'POST_CreateTrafficMirrorSession',
    },
  })
