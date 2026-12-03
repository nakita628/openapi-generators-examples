import { Elysia } from 'elysia'
import { EmployeesModel } from './model'

export const employees = new Elysia().get('/employees/:id', ({ params }) => { throw new Error('Not implemented') }, {
  params: EmployeesModel.getEmployeeByIdParams,
  response: { 200: EmployeesModel.getEmployeeByIdResponse200 },
  detail: { tags: [], operationId: 'getEmployeeById' },
})
