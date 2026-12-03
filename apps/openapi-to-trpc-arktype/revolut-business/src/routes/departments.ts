import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DepartmentSchema, PageTokenSchema } from '../components'

const t = initTRPC.create()

export const departmentsRouter = t.router({
  getDepartments: t.procedure
    .input(type({ 'limit?': 'number >= 1 & number <= 500', 'page_token?': PageTokenSchema }))
    .output(
      type({
        departments: type(DepartmentSchema).array(),
        'next_page_token?': type('string').describe(
          'Token to fetch the next page.\n\nOmitted when there are no more results.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDepartments: t.procedure
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the department.'),
      }),
    )
    .output(type({ id: type('string.uuid').describe('The ID of the created department.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDepartmentsDepartmentId: t.procedure
    .input(type({ department_id: 'string.uuid' }))
    .output(DepartmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDepartmentsDepartmentId: t.procedure
    .input(type({ department_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDepartmentsDepartmentId: t.procedure
    .input(
      type({
        department_id: 'string.uuid',
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The new name for the department.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
