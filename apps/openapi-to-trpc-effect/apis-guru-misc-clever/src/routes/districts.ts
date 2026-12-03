import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  getDistricts: t.procedure.output(Schema.toStandardSchemaV1(DistrictsResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDistrictsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, include: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DistrictResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictsIdAdmins: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DistrictAdminsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictsIdSchools: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          starting_after: Schema.optionalKey(Schema.String),
          ending_before: Schema.optionalKey(Schema.String),
          where: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SchoolsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictsIdSections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          starting_after: Schema.optionalKey(Schema.String),
          ending_before: Schema.optionalKey(Schema.String),
          where: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SectionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictsIdStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DistrictStatusResponsesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictsIdStudents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          starting_after: Schema.optionalKey(Schema.String),
          ending_before: Schema.optionalKey(Schema.String),
          where: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StudentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictsIdTeachers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          starting_after: Schema.optionalKey(Schema.String),
          ending_before: Schema.optionalKey(Schema.String),
          where: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeachersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
