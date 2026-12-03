import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  EnterpriseBaseSchema,
  ShieldInformationBarrierSchema,
  ShieldInformationBarriersSchema,
  UserBaseSchema,
} from '../../components/schemas'
import { ShieldInformationBarriersModel } from './model'

export const shieldInformationBarriers = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    EnterpriseBase: EnterpriseBaseSchema,
    ShieldInformationBarrier: ShieldInformationBarrierSchema,
    ShieldInformationBarriers: ShieldInformationBarriersSchema,
    UserBase: UserBaseSchema,
  })
  .get('/shield_information_barriers/:shield_information_barrier_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ShieldInformationBarriersModel.get_shield_information_barriers_idParams,
    response: { 200: 'ShieldInformationBarrier', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Shield information barriers'],
      summary: 'Get shield information barrier with specified ID',
      description: 'Get shield information barrier based on provided ID.',
      operationId: 'get_shield_information_barriers_id',
    },
  })
  .post('/shield_information_barriers/change_status', ({ body }) => { throw new Error('Not implemented') }, {
    body: ShieldInformationBarriersModel.post_shield_information_barriers_change_statusBody,
    response: {
      200: 'ShieldInformationBarrier',
      404: 'ClientError',
      409: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shield information barriers'],
      summary: 'Add changed status of shield information barrier with specified ID',
      description: 'Change status of shield information barrier with the specified ID.',
      operationId: 'post_shield_information_barriers_change_status',
    },
  })
  .get('/shield_information_barriers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ShieldInformationBarriersModel.get_shield_information_barriersQuery,
    response: { 200: 'ShieldInformationBarriers', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Shield information barriers'],
      summary: 'List shield information barriers',
      description:
        'Retrieves a list of shield information barrier objects\nfor the enterprise of JWT.',
      operationId: 'get_shield_information_barriers',
    },
  })
  .post('/shield_information_barriers', ({ body }) => { throw new Error('Not implemented') }, {
    body: ShieldInformationBarriersModel.post_shield_information_barriersBody,
    response: {
      201: 'ShieldInformationBarrier',
      400: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shield information barriers'],
      summary: 'Create shield information barrier',
      description:
        'Creates a shield information barrier to\nseparate individuals/groups within the same\nfirm and prevents confidential information passing between them.',
      operationId: 'post_shield_information_barriers',
    },
  })
