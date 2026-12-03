import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  DevicePinnerSchema,
  DevicePinnersSchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../../components/schemas'
import { EnterprisesModel } from './model'

export const enterprises = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    DevicePinner: DevicePinnerSchema,
    DevicePinners: DevicePinnersSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
  })
  .get('/enterprises/:enterprise_id/device_pinners', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnterprisesModel.get_enterprises_id_device_pinnersParams,
    query: EnterprisesModel.get_enterprises_id_device_pinnersQuery,
    response: { 200: 'DevicePinners', default: 'ClientError' },
    detail: {
      tags: ['Device pinners'],
      summary: 'List enterprise device pins',
      description:
        'Retrieves all the device pins within an enterprise.\n\nThe user must have admin privileges, and the application\nneeds the "manage enterprise" scope to make this call.',
      operationId: 'get_enterprises_id_device_pinners',
    },
  })
