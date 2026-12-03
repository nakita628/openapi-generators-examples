import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DistrictAdminsResponseSchema,
  DistrictResponseSchema,
  DistrictStatusResponsesSchema,
  DistrictsResponseSchema,
  SchoolsResponseSchema,
  SectionsResponseSchema,
  StudentsResponseSchema,
  TeachersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const districtsRouter = t.router({
  getDistricts: t.procedure.output(DistrictsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDistrictsId: t.procedure
    .input(type({ id: 'string', 'include?': 'string' }))
    .output(DistrictResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictsIdAdmins: t.procedure
    .input(type({ id: 'string' }))
    .output(DistrictAdminsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictsIdSchools: t.procedure
    .input(
      type({
        id: 'string',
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
  getDistrictsIdSections: t.procedure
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
  getDistrictsIdStatus: t.procedure
    .input(type({ id: 'string' }))
    .output(DistrictStatusResponsesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictsIdStudents: t.procedure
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
  getDistrictsIdTeachers: t.procedure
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
