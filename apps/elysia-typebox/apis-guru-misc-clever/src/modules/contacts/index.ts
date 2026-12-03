import { Elysia } from 'elysia'
import {
  CredentialsSchema,
  DistrictSchema,
  DistrictResponseSchema,
  LocationSchema,
  NameSchema,
  NotFoundSchema,
  StudentSchema,
  StudentContactSchema,
  StudentContactResponseSchema,
  StudentContactsResponseSchema,
  StudentResponseSchema,
} from '../../components/schemas'
import { ContactsModel } from './model'

export const contacts = new Elysia()
  .model({
    Credentials: CredentialsSchema,
    District: DistrictSchema,
    DistrictResponse: DistrictResponseSchema,
    Location: LocationSchema,
    Name: NameSchema,
    NotFound: NotFoundSchema,
    Student: StudentSchema,
    StudentContact: StudentContactSchema,
    StudentContactResponse: StudentContactResponseSchema,
    StudentContactsResponse: StudentContactsResponseSchema,
    StudentResponse: StudentResponseSchema,
  })
  .get('/contacts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ContactsModel.getContactsQuery,
    response: { 200: 'StudentContactsResponse' },
    detail: {
      tags: ['Contacts'],
      description: 'Returns a list of student contacts',
      operationId: 'getContacts',
    },
  })
  .get('/contacts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.getContactParams,
    response: { 200: 'StudentContactResponse', 404: 'NotFound' },
    detail: {
      tags: ['Contacts'],
      description: 'Returns a specific student contact',
      operationId: 'getContact',
    },
  })
  .get('/contacts/:id/district', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.getDistrictForStudentContactParams,
    response: { 200: 'DistrictResponse', 404: 'NotFound' },
    detail: {
      tags: ['Contacts'],
      description: 'Returns the district for a student contact',
      operationId: 'getDistrictForStudentContact',
    },
  })
  .get('/contacts/:id/student', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.getStudentForContactParams,
    response: { 200: 'StudentResponse', 404: 'NotFound' },
    detail: {
      tags: ['Contacts'],
      description: 'Returns the student for a student contact',
      operationId: 'getStudentForContact',
    },
  })
