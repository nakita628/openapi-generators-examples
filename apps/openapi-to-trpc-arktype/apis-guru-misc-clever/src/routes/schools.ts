import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DistrictResponseSchema,
  SchoolResponseSchema,
  SchoolsResponseSchema,
  SectionsResponseSchema,
  StudentsResponseSchema,
  TeachersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const schoolsRouter = t.router({
  getSchools: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'starting_after?': 'string',
        'ending_before?': 'string',
        'where?': 'string',
      }),
    )
    .output(SchoolsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchoolsId: t.procedure
    .input(type({ id: 'string' }))
    .output(SchoolResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchoolsIdDistrict: t.procedure
    .input(type({ id: 'string' }))
    .output(DistrictResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchoolsIdSections: t.procedure
    .input(
      type({
        id: 'string',
        'limit?': 'number.integer',
        'starting_after?': 'string',
        'ending_before?': 'string',
        'where?': 'string',
      }),
    )
    .output(SectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchoolsIdStudents: t.procedure
    .input(
      type({
        id: 'string',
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
  getSchoolsIdTeachers: t.procedure
    .input(
      type({
        id: 'string',
        'limit?': 'number.integer',
        'starting_after?': 'string',
        'ending_before?': 'string',
        'where?': 'string',
      }),
    )
    .output(TeachersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
