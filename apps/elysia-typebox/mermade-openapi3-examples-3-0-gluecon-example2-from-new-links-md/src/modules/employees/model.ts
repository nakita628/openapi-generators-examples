import { t, type UnwrapSchema } from 'elysia'

export const EmployeesModel = {
  getEmployeeByIdParams: t.Object({ id: t.String() }),
  getEmployeeByIdResponse200: t.Object({
    id: t.Optional(t.String()),
    username: t.Optional(t.String()),
    managerId: t.Optional(t.String()),
  }),
} as const

export type EmployeesModel = {
  [k in keyof typeof EmployeesModel]: UnwrapSchema<(typeof EmployeesModel)[k]>
}
