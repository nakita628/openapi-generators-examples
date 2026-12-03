import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatetrafficmirrortargetModel } from './model'

export const actionCreatetrafficmirrortarget = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateTrafficMirrorTarget', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetrafficmirrortargetModel.GET_CreateTrafficMirrorTargetQuery,
    headers: ActionCreatetrafficmirrortargetModel.GET_CreateTrafficMirrorTargetHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a target for your Traffic Mirror session.</p> <p>A Traffic Mirror target is the destination for mirrored traffic. The Traffic Mirror source and the Traffic Mirror target (monitoring appliances) can be in the same VPC, or in different VPCs connected via VPC peering or a transit gateway.</p> <p>A Traffic Mirror target can be a network interface, a Network Load Balancer, or a Gateway Load Balancer endpoint.</p> <p>To use the target in a Traffic Mirror session, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateTrafficMirrorSession.htm">CreateTrafficMirrorSession</a>.</p>',
      operationId: 'GET_CreateTrafficMirrorTarget',
    },
  })
  .post('/#Action=CreateTrafficMirrorTarget', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetrafficmirrortargetModel.POST_CreateTrafficMirrorTargetQuery,
    headers: ActionCreatetrafficmirrortargetModel.POST_CreateTrafficMirrorTargetHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a target for your Traffic Mirror session.</p> <p>A Traffic Mirror target is the destination for mirrored traffic. The Traffic Mirror source and the Traffic Mirror target (monitoring appliances) can be in the same VPC, or in different VPCs connected via VPC peering or a transit gateway.</p> <p>A Traffic Mirror target can be a network interface, a Network Load Balancer, or a Gateway Load Balancer endpoint.</p> <p>To use the target in a Traffic Mirror session, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateTrafficMirrorSession.htm">CreateTrafficMirrorSession</a>.</p>',
      operationId: 'POST_CreateTrafficMirrorTarget',
    },
  })
