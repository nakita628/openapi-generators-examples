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
  StudentContactSchema,
  StudentContactsForStudentResponseSchema,
  StudentResponseSchema,
  StudentsResponseSchema,
  TeacherSchema,
  TeacherResponseSchema,
  TeachersResponseSchema,
  TermSchema,
} from '../../components/schemas'
import { StudentsModel } from './model'

export const students = new Elysia()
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
    StudentContact: StudentContactSchema,
    StudentContactsForStudentResponse: StudentContactsForStudentResponseSchema,
    StudentResponse: StudentResponseSchema,
    StudentsResponse: StudentsResponseSchema,
    Teacher: TeacherSchema,
    TeacherResponse: TeacherResponseSchema,
    TeachersResponse: TeachersResponseSchema,
    Term: TermSchema,
  })
  .get('/students', ({ query }) => { throw new Error('Not implemented') }, {
    query: StudentsModel.getStudentsQuery,
    response: { 200: 'StudentsResponse' },
    detail: {
      tags: ['Students'],
      description: 'Returns a list of students',
      operationId: 'getStudents',
    },
  })
  .get('/students/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StudentsModel.getStudentParams,
    query: StudentsModel.getStudentQuery,
    response: { 200: 'StudentResponse', 404: 'NotFound' },
    detail: {
      tags: ['Students'],
      description: 'Returns a specific student',
      operationId: 'getStudent',
    },
  })
  .get('/students/:id/contacts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StudentsModel.getContactsForStudentParams,
    query: StudentsModel.getContactsForStudentQuery,
    response: { 200: 'StudentContactsForStudentResponse', 404: 'NotFound' },
    detail: {
      tags: ['Students'],
      description: 'Returns the contacts for a student',
      operationId: 'getContactsForStudent',
    },
  })
  .get('/students/:id/district', ({ params }) => { throw new Error('Not implemented') }, {
    params: StudentsModel.getDistrictForStudentParams,
    response: { 200: 'DistrictResponse', 404: 'NotFound' },
    detail: {
      tags: ['Students'],
      description: 'Returns the district for a student',
      operationId: 'getDistrictForStudent',
    },
  })
  .get('/students/:id/school', ({ params }) => { throw new Error('Not implemented') }, {
    params: StudentsModel.getSchoolForStudentParams,
    response: { 200: 'SchoolResponse', 404: 'NotFound' },
    detail: {
      tags: ['Students'],
      description: 'Returns the primary school for a student',
      operationId: 'getSchoolForStudent',
    },
  })
  .get('/students/:id/sections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StudentsModel.getSectionsForStudentParams,
    query: StudentsModel.getSectionsForStudentQuery,
    response: { 200: 'SectionsResponse', 404: 'NotFound' },
    detail: {
      tags: ['Students'],
      description: 'Returns the sections for a student',
      operationId: 'getSectionsForStudent',
    },
  })
  .get('/students/:id/teachers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StudentsModel.getTeachersForStudentParams,
    query: StudentsModel.getTeachersForStudentQuery,
    response: { 200: 'TeachersResponse', 404: 'NotFound' },
    detail: {
      tags: ['Students'],
      description: 'Returns the teachers for a student',
      operationId: 'getTeachersForStudent',
    },
  })
