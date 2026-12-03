import { Elysia } from 'elysia'
import {
  CredentialsSchema,
  LocationSchema,
  NameSchema,
  NotFoundSchema,
  PrincipalSchema,
  SchoolSchema,
  SchoolAdminSchema,
  SchoolAdminResponseSchema,
  SchoolAdminsResponseSchema,
  SchoolResponseSchema,
  SchoolsResponseSchema,
} from '../../components/schemas'
import { SchoolAdminsModel } from './model'

export const schoolAdmins = new Elysia()
  .model({
    Credentials: CredentialsSchema,
    Location: LocationSchema,
    Name: NameSchema,
    NotFound: NotFoundSchema,
    Principal: PrincipalSchema,
    School: SchoolSchema,
    SchoolAdmin: SchoolAdminSchema,
    SchoolAdminResponse: SchoolAdminResponseSchema,
    SchoolAdminsResponse: SchoolAdminsResponseSchema,
    SchoolResponse: SchoolResponseSchema,
    SchoolsResponse: SchoolsResponseSchema,
  })
  .get('/school_admins', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchoolAdminsModel.getSchoolAdminsQuery,
    response: { 200: 'SchoolAdminsResponse' },
    detail: {
      tags: ['School Admins'],
      description: 'Returns a list of school admins',
      operationId: 'getSchoolAdmins',
    },
  })
  .get('/school_admins/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SchoolAdminsModel.getSchoolAdminParams,
    query: SchoolAdminsModel.getSchoolAdminQuery,
    response: { 200: 'SchoolAdminResponse', 404: 'NotFound' },
    detail: {
      tags: ['School Admins'],
      description: 'Returns a specific school admin',
      operationId: 'getSchoolAdmin',
    },
  })
  .get('/school_admins/:id/schools', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SchoolAdminsModel.getSchoolsForSchoolAdminParams,
    query: SchoolAdminsModel.getSchoolsForSchoolAdminQuery,
    response: { 200: 'SchoolsResponse', 404: 'NotFound' },
    detail: {
      tags: ['School Admins'],
      description: 'Returns the schools for a school admin',
      operationId: 'getSchoolsForSchoolAdmin',
    },
  })
