import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentSchema,
  ShieldInformationBarrierSegmentsSchema,
  UserBaseSchema,
} from '../../components/schemas'
import { ShieldInformationBarrierSegmentsModel } from './model'

export const shieldInformationBarrierSegments = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ShieldInformationBarrierBase: ShieldInformationBarrierBaseSchema,
    ShieldInformationBarrierSegment: ShieldInformationBarrierSegmentSchema,
    ShieldInformationBarrierSegments: ShieldInformationBarrierSegmentsSchema,
    UserBase: UserBaseSchema,
  })
  .get(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ShieldInformationBarrierSegmentsModel.get_shield_information_barrier_segments_idParams,
      response: {
        200: 'ShieldInformationBarrierSegment',
        404: 'ClientError',
        default: 'ClientError',
      },
      detail: {
        tags: ['Shield information barrier segments'],
        summary: 'Get shield information barrier segment with specified ID',
        description: 'Retrieves shield information barrier segment based on provided ID..',
        operationId: 'get_shield_information_barrier_segments_id',
      },
    },
  )
  .put(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ShieldInformationBarrierSegmentsModel.put_shield_information_barrier_segments_idParams,
      body: ShieldInformationBarrierSegmentsModel.put_shield_information_barrier_segments_idBody,
      response: {
        200: 'ShieldInformationBarrierSegment',
        404: 'ClientError',
        409: 'ClientError',
        default: 'ClientError',
      },
      detail: {
        tags: ['Shield information barrier segments'],
        summary: 'Update shield information barrier segment with specified ID',
        description: 'Updates the shield information barrier segment based on provided ID..',
        operationId: 'put_shield_information_barrier_segments_id',
      },
    },
  )
  .delete(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ShieldInformationBarrierSegmentsModel.delete_shield_information_barrier_segments_idParams,
      response: { 204: t.Void(), 404: 'ClientError', default: 'ClientError' },
      detail: {
        tags: ['Shield information barrier segments'],
        summary: 'Delete shield information barrier segment',
        description: 'Deletes the shield information barrier segment\nbased on provided ID.',
        operationId: 'delete_shield_information_barrier_segments_id',
      },
    },
  )
  .get('/shield_information_barrier_segments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ShieldInformationBarrierSegmentsModel.get_shield_information_barrier_segmentsQuery,
    response: {
      200: 'ShieldInformationBarrierSegments',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shield information barrier segments'],
      summary: 'List shield information barrier segments',
      description:
        'Retrieves a list of shield information barrier segment objects\nfor the specified Information Barrier ID.',
      operationId: 'get_shield_information_barrier_segments',
    },
  })
  .post('/shield_information_barrier_segments', ({ body }) => { throw new Error('Not implemented') }, {
    body: ShieldInformationBarrierSegmentsModel.post_shield_information_barrier_segmentsBody,
    response: {
      201: 'ShieldInformationBarrierSegment',
      404: 'ClientError',
      409: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shield information barrier segments'],
      summary: 'Create shield information barrier segment',
      description: 'Creates a shield information barrier segment.',
      operationId: 'post_shield_information_barrier_segments',
    },
  })
