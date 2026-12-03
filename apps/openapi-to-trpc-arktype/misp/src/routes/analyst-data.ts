import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnalystDataIDSchema,
  AnalystDataTypeSchema,
  AnalystNoteSchema,
  AnalystObjectTypeSchema,
  AnalystOpinionSchema,
  AnalystRelationshipSchema,
  MinimalAnalystDataEmptySchema,
  MinimalAnalystDataSchema,
  OrganisationNameSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const analystDataRouter = t.router({
  postAnalystDataAddAnalystTypeAnalystObjectUUIDAnalystObjectType: t.procedure
    .input(
      type({
        analystType: AnalystDataTypeSchema,
        analystObjectUUID: UUIDSchema,
        analystObjectType: AnalystObjectTypeSchema,
        body: type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema),
      }),
    )
    .output(type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalystDataEditAnalystTypeAnalystDataID: t.procedure
    .input(
      type({
        analystType: AnalystDataTypeSchema,
        analystDataID: type(AnalystDataIDSchema).or(UUIDSchema),
        body: type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema),
      }),
    )
    .output(type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalystDataDeleteAnalystTypeAnalystDataID: t.procedure
    .input(
      type({
        analystType: AnalystDataTypeSchema,
        analystDataID: type(AnalystDataIDSchema).or(UUIDSchema),
      }),
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalystDataIndexAnalystType: t.procedure
    .input(type({ analystType: AnalystDataTypeSchema }))
    .output(
      type(
        type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalystDataViewAnalystTypeAnalystDataID: t.procedure
    .input(
      type({
        analystType: AnalystDataTypeSchema,
        analystDataID: type(AnalystDataIDSchema).or(UUIDSchema),
      }),
    )
    .output(type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalystDataIndexMinimal: t.procedure
    .input(
      type({ 'orgc_name?': type(OrganisationNameSchema).or(type(OrganisationNameSchema).array()) }),
    )
    .output(type(MinimalAnalystDataSchema).or(MinimalAnalystDataEmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
