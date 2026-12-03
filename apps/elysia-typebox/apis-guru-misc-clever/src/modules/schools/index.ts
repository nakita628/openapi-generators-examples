import { Elysia } from 'elysia'
import {
  CredentialsSchema,
  DistrictSchema,
  DistrictResponseSchema,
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
import { SchoolsModel } from './model'

export const schools = new Elysia()
  .model({
    Credentials: CredentialsSchema,
    District: DistrictSchema,
    DistrictResponse: DistrictResponseSchema,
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
  .get('/schools', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchoolsModel.getSchoolsQuery,
    response: { 200: 'SchoolsResponse' },
    detail: {
      tags: ['Schools'],
      description: 'Returns a list of schools',
      operationId: 'getSchools',
    },
  })
  .get('/schools/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SchoolsModel.getSchoolParams,
    response: { 200: 'SchoolResponse', 404: 'NotFound' },
    detail: {
      tags: ['Schools'],
      description: 'Returns a specific school',
      operationId: 'getSchool',
    },
  })
  .get('/schools/:id/district', ({ params }) => { throw new Error('Not implemented') }, {
    params: SchoolsModel.getDistrictForSchoolParams,
    response: { 200: 'DistrictResponse', 404: 'NotFound' },
    detail: {
      tags: ['Schools'],
      description: 'Returns the district for a school',
      operationId: 'getDistrictForSchool',
    },
  })
  .get('/schools/:id/sections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SchoolsModel.getSectionsForSchoolParams,
    query: SchoolsModel.getSectionsForSchoolQuery,
    response: { 200: 'SectionsResponse', 404: 'NotFound' },
    detail: {
      tags: ['Schools'],
      description: 'Returns the sections for a school',
      operationId: 'getSectionsForSchool',
    },
  })
  .get('/schools/:id/students', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SchoolsModel.getStudentsForSchoolParams,
    query: SchoolsModel.getStudentsForSchoolQuery,
    response: { 200: 'StudentsResponse', 404: 'NotFound' },
    detail: {
      tags: ['Schools'],
      description: 'Returns the students for a school',
      operationId: 'getStudentsForSchool',
    },
  })
  .get('/schools/:id/teachers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SchoolsModel.getTeachersForSchoolParams,
    query: SchoolsModel.getTeachersForSchoolQuery,
    response: { 200: 'TeachersResponse', 404: 'NotFound' },
    detail: {
      tags: ['Schools'],
      description: 'Returns the teachers for a school',
      operationId: 'getTeachersForSchool',
    },
  })
