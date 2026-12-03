import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CatSchema,
  DogSchema,
  Object1Schema,
  Object2Schema,
  String1Schema,
  String2Schema,
} from '../components'

const t = initTRPC.create()

export const anythingRouter = t.router({
  postAnythingAllOfObject: t.procedure
    .input(
      type(type({ 'a?': 'string', 'b?': 'string' })).and(type({ 'c?': 'string', 'd?': 'string' })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingAnyOfObject: t.procedure
    .input(
      type(type({ 'a?': 'string', 'b?': 'string' })).or(type({ 'c?': 'string', 'd?': 'string' })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingAnyOfPrimitive: t.procedure.input(type('string | number.integer')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnythingOneOfObject: t.procedure
    .input(
      type(type({ 'a?': 'string', 'b?': 'string' })).or(type({ 'c?': 'string', 'd?': 'string' })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingOneOfPrimitive: t.procedure.input(type('string | number.integer')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnythingOneOfObjectRef: t.procedure
    .input(type(Object1Schema).or(Object2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingNestedOneOfObjectRef: t.procedure
    .input(type({ 'config?': type(Object1Schema).or(Object2Schema), '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingNestedOneOfRef: t.procedure
    .input(type({ 'config?': type(String1Schema).or(String2Schema), '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingNestedOneOfObjectWithNestedOneOf: t.procedure
    .input(
      type({
        'config?': type(type(Object1Schema).or(Object2Schema)).or(
          type(type(CatSchema).and({ pet_type: "'Cat'" })).or(
            type(DogSchema).and({ pet_type: "'Dog'" }),
          ),
        ),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
