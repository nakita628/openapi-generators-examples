import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getEmployeesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'id?': 'string', 'username?': 'string', 'managerId?': 'string' })[
      '~standard'
    ],
  },
})
