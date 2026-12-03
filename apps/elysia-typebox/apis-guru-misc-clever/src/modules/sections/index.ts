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
import { SectionsModel } from './model'

export const sections = new Elysia()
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
  .get('/sections', ({ query }) => { throw new Error('Not implemented') }, {
    query: SectionsModel.getSectionsQuery,
    response: { 200: 'SectionsResponse' },
    detail: {
      tags: ['Sections'],
      description: 'Returns a list of sections',
      operationId: 'getSections',
    },
  })
  .get('/sections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SectionsModel.getSectionParams,
    response: { 200: 'SectionResponse', 404: 'NotFound' },
    detail: {
      tags: ['Sections'],
      description: 'Returns a specific section',
      operationId: 'getSection',
    },
  })
  .get('/sections/:id/district', ({ params }) => { throw new Error('Not implemented') }, {
    params: SectionsModel.getDistrictForSectionParams,
    response: { 200: 'DistrictResponse', 404: 'NotFound' },
    detail: {
      tags: ['Sections'],
      description: 'Returns the district for a section',
      operationId: 'getDistrictForSection',
    },
  })
  .get('/sections/:id/school', ({ params }) => { throw new Error('Not implemented') }, {
    params: SectionsModel.getSchoolForSectionParams,
    response: { 200: 'SchoolResponse', 404: 'NotFound' },
    detail: {
      tags: ['Sections'],
      description: 'Returns the school for a section',
      operationId: 'getSchoolForSection',
    },
  })
  .get('/sections/:id/students', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SectionsModel.getStudentsForSectionParams,
    query: SectionsModel.getStudentsForSectionQuery,
    response: { 200: 'StudentsResponse', 404: 'NotFound' },
    detail: {
      tags: ['Sections'],
      description: 'Returns the students for a section',
      operationId: 'getStudentsForSection',
    },
  })
  .get('/sections/:id/teacher', ({ params }) => { throw new Error('Not implemented') }, {
    params: SectionsModel.getTeacherForSectionParams,
    response: { 200: 'TeacherResponse', 404: 'NotFound' },
    detail: {
      tags: ['Sections'],
      description: 'Returns the primary teacher for a section',
      operationId: 'getTeacherForSection',
    },
  })
  .get('/sections/:id/teachers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SectionsModel.getTeachersForSectionParams,
    query: SectionsModel.getTeachersForSectionQuery,
    response: { 200: 'TeachersResponse', 404: 'NotFound' },
    detail: {
      tags: ['Sections'],
      description: 'Returns the teachers for a section',
      operationId: 'getTeachersForSection',
    },
  })
