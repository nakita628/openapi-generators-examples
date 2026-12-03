import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getUsersUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'id?': 'number.integer', 'firstname?': 'string', 'lastname?': 'string' })[
      '~standard'
    ],
  },
})

export const getUsersUseridPhotoHandler = defineHandler({
  param: {
    '~standard': type({
      userid: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})
