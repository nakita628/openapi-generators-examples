import { Elysia } from 'elysia'
import {
  CredentialsSchema,
  DistrictSchema,
  DistrictAdminSchema,
  DistrictAdminsResponseSchema,
  DistrictResponseSchema,
  DistrictStatusSchema,
  DistrictStatusResponseSchema,
  DistrictStatusResponsesSchema,
  DistrictsResponseSchema,
  LocationSchema,
  NameSchema,
  NotFoundSchema,
  PrincipalSchema,
  SchoolSchema,
  SchoolResponseSchema,
  SchoolsResponseSchema,
  SectionSchema,
  SectionResponseSchema,
  SectionsResponseSchema,
  StudentSchema,
  StudentResponseSchema,
  StudentsResponseSchema,
  TeacherSchema,
  TeacherResponseSchema,
  TeachersResponseSchema,
  TermSchema,
} from '../../components/schemas'
import { DistrictsModel } from './model'

export const districts = new Elysia()
  .model({
    Credentials: CredentialsSchema,
    District: DistrictSchema,
    DistrictAdmin: DistrictAdminSchema,
    DistrictAdminsResponse: DistrictAdminsResponseSchema,
    DistrictResponse: DistrictResponseSchema,
    DistrictStatus: DistrictStatusSchema,
    DistrictStatusResponse: DistrictStatusResponseSchema,
    DistrictStatusResponses: DistrictStatusResponsesSchema,
    DistrictsResponse: DistrictsResponseSchema,
    Location: LocationSchema,
    Name: NameSchema,
    NotFound: NotFoundSchema,
    Principal: PrincipalSchema,
    School: SchoolSchema,
    SchoolResponse: SchoolResponseSchema,
    SchoolsResponse: SchoolsResponseSchema,
    Section: SectionSchema,
    SectionResponse: SectionResponseSchema,
    SectionsResponse: SectionsResponseSchema,
    Student: StudentSchema,
    StudentResponse: StudentResponseSchema,
    StudentsResponse: StudentsResponseSchema,
    Teacher: TeacherSchema,
    TeacherResponse: TeacherResponseSchema,
    TeachersResponse: TeachersResponseSchema,
    Term: TermSchema,
  })
  .get('/districts', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DistrictsResponse' },
    detail: {
      tags: ['Districts'],
      description:
        'Returns a list of districts. In practice this will only return the one district associated with the bearer token',
      operationId: 'getDistricts',
    },
  })
  .get('/districts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DistrictsModel.getDistrictParams,
    query: DistrictsModel.getDistrictQuery,
    response: { 200: 'DistrictResponse', 404: 'NotFound' },
    detail: {
      tags: ['Districts'],
      description: 'Returns a specific district',
      operationId: 'getDistrict',
    },
  })
  .get('/districts/:id/admins', ({ params }) => { throw new Error('Not implemented') }, {
    params: DistrictsModel.getAdminsForDistrictParams,
    response: { 200: 'DistrictAdminsResponse', 404: 'NotFound' },
    detail: {
      tags: ['Districts'],
      description: 'Returns the admins for a district',
      operationId: 'getAdminsForDistrict',
    },
  })
  .get('/districts/:id/schools', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DistrictsModel.getSchoolsForDistrictParams,
    query: DistrictsModel.getSchoolsForDistrictQuery,
    response: { 200: 'SchoolsResponse', 404: 'NotFound' },
    detail: {
      tags: ['Districts'],
      description: 'Returns the schools for a district',
      operationId: 'getSchoolsForDistrict',
    },
  })
  .get('/districts/:id/sections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DistrictsModel.getSectionsForDistrictParams,
    query: DistrictsModel.getSectionsForDistrictQuery,
    response: { 200: 'SectionsResponse', 404: 'NotFound' },
    detail: {
      tags: ['Districts'],
      description: 'Returns the sections for a district',
      operationId: 'getSectionsForDistrict',
    },
  })
  .get('/districts/:id/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: DistrictsModel.getDistrictStatusParams,
    response: { 200: 'DistrictStatusResponses', 404: 'NotFound' },
    detail: {
      tags: ['Districts'],
      description: 'Returns the status of the district',
      operationId: 'getDistrictStatus',
    },
  })
  .get('/districts/:id/students', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DistrictsModel.getStudentsForDistrictParams,
    query: DistrictsModel.getStudentsForDistrictQuery,
    response: { 200: 'StudentsResponse', 404: 'NotFound' },
    detail: {
      tags: ['Districts'],
      description: 'Returns the students for a district',
      operationId: 'getStudentsForDistrict',
    },
  })
  .get('/districts/:id/teachers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DistrictsModel.getTeachersForDistrictParams,
    query: DistrictsModel.getTeachersForDistrictQuery,
    response: { 200: 'TeachersResponse', 404: 'NotFound' },
    detail: {
      tags: ['Districts'],
      description: 'Returns the teachers for a district',
      operationId: 'getTeachersForDistrict',
    },
  })
