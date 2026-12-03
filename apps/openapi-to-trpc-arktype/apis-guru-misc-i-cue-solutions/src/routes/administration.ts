import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EntityResponseSchema,
  JsonForecastResponseSchema,
  MethodDtoSchema,
  NewEntityRequestSchema,
  NewModelRequestSchema,
  NewTokenRequestSchema,
  NewUserRequestSchema,
  ToggleRequestSchema,
  ToggleUserRequestSchema,
} from '../components'

const t = initTRPC.create()

export const administrationRouter = t.router({
  getAdministrationEntity: t.procedure.output(type(EntityResponseSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAdministrationEntity: t.procedure.input(ToggleRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdministrationEntity: t.procedure
    .input(NewEntityRequestSchema)
    .output(type('string.uuid'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdministrationEntityId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministrationFileToJson: t.procedure.output(JsonForecastResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdministrationModel: t.procedure.output(type(MethodDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdministrationModel: t.procedure
    .input(NewModelRequestSchema)
    .output(MethodDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministrationModelEntityId: t.procedure
    .input(type({ entityId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(MethodDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministrationModelEntityId: t.procedure
    .input(
      type({
        entityId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'key?': 'string | null',
        'name?': 'string | null',
      }),
    )
    .output(MethodDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministrationPlanningLevelLock: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAdministrationPlanningLevelEntityIdId: t.procedure
    .input(
      type({
        entityId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministrationToken: t.procedure
    .input(NewTokenRequestSchema)
    .output(type('string.uuid'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdministrationUser: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdministrationUser: t.procedure
    .input(NewUserRequestSchema)
    .output(type('string.uuid'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdministrationUserLock: t.procedure.input(ToggleUserRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdministrationUserEntityId: t.procedure
    .input(type({ entityId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdministrationUserEntityIdId: t.procedure
    .input(
      type({
        entityId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
