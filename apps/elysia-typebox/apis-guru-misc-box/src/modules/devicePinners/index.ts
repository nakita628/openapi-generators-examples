import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  DevicePinnerSchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../../components/schemas'
import { DevicePinnersModel } from './model'

export const devicePinners = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    DevicePinner: DevicePinnerSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
  })
  .get('/device_pinners/:device_pinner_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicePinnersModel.get_device_pinners_idParams,
    response: { 200: 'DevicePinner', default: 'ClientError' },
    detail: {
      tags: ['Device pinners'],
      summary: 'Get device pin',
      description: 'Retrieves information about an individual device pin.',
      operationId: 'get_device_pinners_id',
    },
  })
  .delete('/device_pinners/:device_pinner_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicePinnersModel.delete_device_pinners_idParams,
    response: { 204: t.Void(), default: 'ClientError' },
    detail: {
      tags: ['Device pinners'],
      summary: 'Remove device pin',
      description: 'Deletes an individual device pin.',
      operationId: 'delete_device_pinners_id',
    },
  })
