import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DistrictResponseSchema,
  SchoolResponseSchema,
  SectionsResponseSchema,
  StudentContactsForStudentResponseSchema,
  StudentResponseSchema,
  StudentsResponseSchema,
  TeachersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const studentsRouter = t.router({
  getStudents: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'starting_after?': 'string',
        'ending_before?': 'string',
        'where?': 'string',
      }),
    )
    .output(StudentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStudentsId: t.procedure
    .input(type({ id: 'string', 'include?': 'string' }))
    .output(StudentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStudentsIdContacts: t.procedure
    .input(type({ id: 'string', 'limit?': 'number.integer' }))
    .output(StudentContactsForStudentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStudentsIdDistrict: t.procedure
    .input(type({ id: 'string' }))
    .output(DistrictResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStudentsIdSchool: t.procedure
    .input(type({ id: 'string' }))
    .output(SchoolResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStudentsIdSections: t.procedure
    .input(
      type({
        id: 'string',
        'limit?': 'number.integer',
        'starting_after?': 'string',
        'ending_before?': 'string',
      }),
    )
    .output(SectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStudentsIdTeachers: t.procedure
    .input(
      type({
        id: 'string',
        'limit?': 'number.integer',
        'starting_after?': 'string',
        'ending_before?': 'string',
      }),
    )
    .output(TeachersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
