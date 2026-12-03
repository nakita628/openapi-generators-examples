import { Elysia } from 'elysia'
import {
  DistrictAdminSchema,
  DistrictAdminResponseSchema,
  DistrictAdminsResponseSchema,
  NameSchema,
  NotFoundSchema,
} from '../../components/schemas'
import { DistrictAdminsModel } from './model'

export const districtAdmins = new Elysia()
  .model({
    DistrictAdmin: DistrictAdminSchema,
    DistrictAdminResponse: DistrictAdminResponseSchema,
    DistrictAdminsResponse: DistrictAdminsResponseSchema,
    Name: NameSchema,
    NotFound: NotFoundSchema,
  })
  .get('/district_admins', ({ query }) => { throw new Error('Not implemented') }, {
    query: DistrictAdminsModel.getDistrictAdminsQuery,
    response: { 200: 'DistrictAdminsResponse' },
    detail: {
      tags: ['District Admins'],
      description: 'Returns a list of district admins',
      operationId: 'getDistrictAdmins',
    },
  })
  .get('/district_admins/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DistrictAdminsModel.getDistrictAdminParams,
    response: { 200: 'DistrictAdminResponse', 404: 'NotFound' },
    detail: {
      tags: ['District Admins'],
      description: 'Returns a specific district admin',
      operationId: 'getDistrictAdmin',
    },
  })
