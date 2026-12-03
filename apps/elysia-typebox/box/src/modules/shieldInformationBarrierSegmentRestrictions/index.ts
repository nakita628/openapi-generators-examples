import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentRestrictionSchema,
  ShieldInformationBarrierSegmentRestrictionBaseSchema,
  ShieldInformationBarrierSegmentRestrictionMiniSchema,
  ShieldInformationBarrierSegmentRestrictionsSchema,
  UserBaseSchema,
} from '../../components/schemas'
import { ShieldInformationBarrierSegmentRestrictionsModel } from './model'

export const shieldInformationBarrierSegmentRestrictions = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ShieldInformationBarrierBase: ShieldInformationBarrierBaseSchema,
    ShieldInformationBarrierSegmentRestriction: ShieldInformationBarrierSegmentRestrictionSchema,
    ShieldInformationBarrierSegmentRestrictionBase:
      ShieldInformationBarrierSegmentRestrictionBaseSchema,
    ShieldInformationBarrierSegmentRestrictionMini:
      ShieldInformationBarrierSegmentRestrictionMiniSchema,
    ShieldInformationBarrierSegmentRestrictions: ShieldInformationBarrierSegmentRestrictionsSchema,
    UserBase: UserBaseSchema,
  })
  .get(
    '/shield_information_barrier_segment_restrictions/:shield_information_barrier_segment_restriction_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ShieldInformationBarrierSegmentRestrictionsModel.get_shield_information_barrier_segment_restrictions_idParams,
      response: {
        200: 'ShieldInformationBarrierSegmentRestriction',
        404: 'ClientError',
        default: 'ClientError',
      },
      detail: {
        tags: ['Shield information barrier segment restrictions'],
        summary: 'Get shield information barrier segment restriction by ID',
        description:
          'Retrieves a shield information barrier segment\nrestriction based on provided ID.',
        operationId: 'get_shield_information_barrier_segment_restrictions_id',
      },
    },
  )
  .delete(
    '/shield_information_barrier_segment_restrictions/:shield_information_barrier_segment_restriction_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ShieldInformationBarrierSegmentRestrictionsModel.delete_shield_information_barrier_segment_restrictions_idParams,
      response: { 204: t.Void(), 404: 'ClientError', default: 'ClientError' },
      detail: {
        tags: ['Shield information barrier segment restrictions'],
        summary: 'Delete shield information barrier segment restriction by ID',
        description: 'Delete shield information barrier segment restriction\nbased on provided ID.',
        operationId: 'delete_shield_information_barrier_segment_restrictions_id',
      },
    },
  )
  .get('/shield_information_barrier_segment_restrictions', ({ query }) => { throw new Error('Not implemented') }, {
    query:
      ShieldInformationBarrierSegmentRestrictionsModel.get_shield_information_barrier_segment_restrictionsQuery,
    response: { 200: 'ShieldInformationBarrierSegmentRestrictions', default: 'ClientError' },
    detail: {
      tags: ['Shield information barrier segment restrictions'],
      summary: 'List shield information barrier segment restrictions',
      description:
        'Lists shield information barrier segment restrictions\nbased on provided segment ID.',
      operationId: 'get_shield_information_barrier_segment_restrictions',
    },
  })
  .post('/shield_information_barrier_segment_restrictions', ({ body }) => { throw new Error('Not implemented') }, {
    body: ShieldInformationBarrierSegmentRestrictionsModel.post_shield_information_barrier_segment_restrictionsBody,
    response: {
      201: 'ShieldInformationBarrierSegmentRestriction',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shield information barrier segment restrictions'],
      summary: 'Create shield information barrier segment restriction',
      description: 'Creates a shield information barrier\nsegment restriction object.',
      operationId: 'post_shield_information_barrier_segment_restrictions',
    },
  })
