import { Elysia } from 'elysia'
import {
  GoogleHomeEnterpriseSdmV1DeviceSchema,
  GoogleHomeEnterpriseSdmV1ListDevicesResponseSchema,
  GoogleHomeEnterpriseSdmV1ListRoomsResponseSchema,
  GoogleHomeEnterpriseSdmV1ListStructuresResponseSchema,
  GoogleHomeEnterpriseSdmV1ParentRelationSchema,
  GoogleHomeEnterpriseSdmV1RoomSchema,
  GoogleHomeEnterpriseSdmV1StructureSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    GoogleHomeEnterpriseSdmV1Device: GoogleHomeEnterpriseSdmV1DeviceSchema,
    GoogleHomeEnterpriseSdmV1ListDevicesResponse:
      GoogleHomeEnterpriseSdmV1ListDevicesResponseSchema,
    GoogleHomeEnterpriseSdmV1ListRoomsResponse: GoogleHomeEnterpriseSdmV1ListRoomsResponseSchema,
    GoogleHomeEnterpriseSdmV1ListStructuresResponse:
      GoogleHomeEnterpriseSdmV1ListStructuresResponseSchema,
    GoogleHomeEnterpriseSdmV1ParentRelation: GoogleHomeEnterpriseSdmV1ParentRelationSchema,
    GoogleHomeEnterpriseSdmV1Room: GoogleHomeEnterpriseSdmV1RoomSchema,
    GoogleHomeEnterpriseSdmV1Structure: GoogleHomeEnterpriseSdmV1StructureSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.smartdevicemanagementEnterprisesStructuresRoomsGetParams,
    query: V1Model.smartdevicemanagementEnterprisesStructuresRoomsGetQuery,
    response: { 200: 'GoogleHomeEnterpriseSdmV1Room' },
    detail: {
      tags: ['enterprises'],
      description: 'Gets a room managed by the enterprise.',
      operationId: 'smartdevicemanagement.enterprises.structures.rooms.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/sdm.service'],
          Oauth2c: ['https://www.googleapis.com/auth/sdm.service'],
        },
      ],
    },
  })
  .get('/v1/:parent/devices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.smartdevicemanagementEnterprisesDevicesListParams,
    query: V1Model.smartdevicemanagementEnterprisesDevicesListQuery,
    response: { 200: 'GoogleHomeEnterpriseSdmV1ListDevicesResponse' },
    detail: {
      tags: ['enterprises'],
      description: 'Lists devices managed by the enterprise.',
      operationId: 'smartdevicemanagement.enterprises.devices.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/sdm.service'],
          Oauth2c: ['https://www.googleapis.com/auth/sdm.service'],
        },
      ],
    },
  })
  .get('/v1/:parent/rooms', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.smartdevicemanagementEnterprisesStructuresRoomsListParams,
    query: V1Model.smartdevicemanagementEnterprisesStructuresRoomsListQuery,
    response: { 200: 'GoogleHomeEnterpriseSdmV1ListRoomsResponse' },
    detail: {
      tags: ['enterprises'],
      description: 'Lists rooms managed by the enterprise.',
      operationId: 'smartdevicemanagement.enterprises.structures.rooms.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/sdm.service'],
          Oauth2c: ['https://www.googleapis.com/auth/sdm.service'],
        },
      ],
    },
  })
  .get('/v1/:parent/structures', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.smartdevicemanagementEnterprisesStructuresListParams,
    query: V1Model.smartdevicemanagementEnterprisesStructuresListQuery,
    response: { 200: 'GoogleHomeEnterpriseSdmV1ListStructuresResponse' },
    detail: {
      tags: ['enterprises'],
      description: 'Lists structures managed by the enterprise.',
      operationId: 'smartdevicemanagement.enterprises.structures.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/sdm.service'],
          Oauth2c: ['https://www.googleapis.com/auth/sdm.service'],
        },
      ],
    },
  })
