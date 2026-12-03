import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BearerAuthSecurityScheme = { bearerFormat: 'Token', scheme: 'bearer', type: 'http' }

export const postCheckCodeHandler = defineHandler({
  json: { '~standard': type({ 'code?': 'string', 'email?': 'string' })['~standard'] },
  response: { '~standard': type({ 'message?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const postSendCodeHandler = defineHandler({
  json: { '~standard': type({ 'email?': 'string' })['~standard'] },
  response: { '~standard': type({ 'message?': 'boolean', 'success?': 'boolean' })['~standard'] },
})
