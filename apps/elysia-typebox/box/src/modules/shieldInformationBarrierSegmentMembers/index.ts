import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentMemberSchema,
  ShieldInformationBarrierSegmentMemberBaseSchema,
  ShieldInformationBarrierSegmentMemberMiniSchema,
  ShieldInformationBarrierSegmentMembersSchema,
  UserBaseSchema,
} from '../../components/schemas'
import { ShieldInformationBarrierSegmentMembersModel } from './model'

export const shieldInformationBarrierSegmentMembers = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ShieldInformationBarrierBase: ShieldInformationBarrierBaseSchema,
    ShieldInformationBarrierSegmentMember: ShieldInformationBarrierSegmentMemberSchema,
    ShieldInformationBarrierSegmentMemberBase: ShieldInformationBarrierSegmentMemberBaseSchema,
    ShieldInformationBarrierSegmentMemberMini: ShieldInformationBarrierSegmentMemberMiniSchema,
    ShieldInformationBarrierSegmentMembers: ShieldInformationBarrierSegmentMembersSchema,
    UserBase: UserBaseSchema,
  })
  .get(
    '/shield_information_barrier_segment_members/:shield_information_barrier_segment_member_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ShieldInformationBarrierSegmentMembersModel.get_shield_information_barrier_segment_members_idParams,
      response: {
        200: 'ShieldInformationBarrierSegmentMember',
        404: 'ClientError',
        default: 'ClientError',
      },
      detail: {
        tags: ['Shield information barrier segment members'],
        summary: 'Get shield information barrier segment member by ID',
        description: 'Retrieves a shield information barrier\nsegment member by its ID.',
        operationId: 'get_shield_information_barrier_segment_members_id',
      },
    },
  )
  .delete(
    '/shield_information_barrier_segment_members/:shield_information_barrier_segment_member_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ShieldInformationBarrierSegmentMembersModel.delete_shield_information_barrier_segment_members_idParams,
      response: { 204: t.Void(), 404: 'ClientError', default: 'ClientError' },
      detail: {
        tags: ['Shield information barrier segment members'],
        summary: 'Delete shield information barrier segment member by ID',
        description: 'Deletes a shield information barrier\nsegment member based on provided ID.',
        operationId: 'delete_shield_information_barrier_segment_members_id',
      },
    },
  )
  .get('/shield_information_barrier_segment_members', ({ query }) => { throw new Error('Not implemented') }, {
    query:
      ShieldInformationBarrierSegmentMembersModel.get_shield_information_barrier_segment_membersQuery,
    response: { 200: 'ShieldInformationBarrierSegmentMembers', default: 'ClientError' },
    detail: {
      tags: ['Shield information barrier segment members'],
      summary: 'List shield information barrier segment members',
      description:
        'Lists shield information barrier segment members\nbased on provided segment IDs.',
      operationId: 'get_shield_information_barrier_segment_members',
    },
  })
  .post('/shield_information_barrier_segment_members', ({ body }) => { throw new Error('Not implemented') }, {
    body: ShieldInformationBarrierSegmentMembersModel.post_shield_information_barrier_segment_membersBody,
    response: {
      201: 'ShieldInformationBarrierSegmentMember',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shield information barrier segment members'],
      summary: 'Create shield information barrier segment member',
      description: 'Creates a new shield information barrier segment member.',
      operationId: 'post_shield_information_barrier_segment_members',
    },
  })
