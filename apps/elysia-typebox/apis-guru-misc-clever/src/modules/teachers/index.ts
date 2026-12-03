import { Elysia } from 'elysia'
import {
  CredentialsSchema,
  DistrictSchema,
  DistrictResponseSchema,
  GradeLevelsResponseSchema,
  LocationSchema,
  NameSchema,
  NotFoundSchema,
  PrincipalSchema,
  SchoolSchema,
  SchoolResponseSchema,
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
import { TeachersModel } from './model'

export const teachers = new Elysia()
  .model({
    Credentials: CredentialsSchema,
    District: DistrictSchema,
    DistrictResponse: DistrictResponseSchema,
    GradeLevelsResponse: GradeLevelsResponseSchema,
    Location: LocationSchema,
    Name: NameSchema,
    NotFound: NotFoundSchema,
    Principal: PrincipalSchema,
    School: SchoolSchema,
    SchoolResponse: SchoolResponseSchema,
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
  .get('/teachers', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeachersModel.getTeachersQuery,
    response: { 200: 'TeachersResponse' },
    detail: {
      tags: ['Teachers'],
      description: 'Returns a list of teachers',
      operationId: 'getTeachers',
    },
  })
  .get('/teachers/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeachersModel.getTeacherParams,
    query: TeachersModel.getTeacherQuery,
    response: { 200: 'TeacherResponse', 404: 'NotFound' },
    detail: {
      tags: ['Teachers'],
      description: 'Returns a specific teacher',
      operationId: 'getTeacher',
    },
  })
  .get('/teachers/:id/district', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeachersModel.getDistrictForTeacherParams,
    response: { 200: 'DistrictResponse', 404: 'NotFound' },
    detail: {
      tags: ['Teachers'],
      description: 'Returns the district for a teacher',
      operationId: 'getDistrictForTeacher',
    },
  })
  .get('/teachers/:id/grade_levels', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeachersModel.getGradeLevelsForTeacherParams,
    response: { 200: 'GradeLevelsResponse', 404: 'NotFound' },
    detail: {
      tags: ['Teachers'],
      description: 'Returns the grade levels for sections a teacher teaches',
      operationId: 'getGradeLevelsForTeacher',
    },
  })
  .get('/teachers/:id/school', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeachersModel.getSchoolForTeacherParams,
    response: { 200: 'SchoolResponse', 404: 'NotFound' },
    detail: {
      tags: ['Teachers'],
      description: 'Retrieves school info for a teacher.',
      operationId: 'getSchoolForTeacher',
    },
  })
  .get('/teachers/:id/sections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeachersModel.getSectionsForTeacherParams,
    query: TeachersModel.getSectionsForTeacherQuery,
    response: { 200: 'SectionsResponse', 404: 'NotFound' },
    detail: {
      tags: ['Teachers'],
      description: 'Returns the sections for a teacher',
      operationId: 'getSectionsForTeacher',
    },
  })
  .get('/teachers/:id/students', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeachersModel.getStudentsForTeacherParams,
    query: TeachersModel.getStudentsForTeacherQuery,
    response: { 200: 'StudentsResponse', 404: 'NotFound' },
    detail: {
      tags: ['Teachers'],
      description: 'Returns the students for a teacher',
      operationId: 'getStudentsForTeacher',
    },
  })
