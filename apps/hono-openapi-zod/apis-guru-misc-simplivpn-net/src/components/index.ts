import * as z from 'zod'

export const DisableUserSchema = z
  .strictObject({ username: z.string().min(1) })
  .meta({ ref: 'DisableUser' })

export type DisableUser = z.infer<typeof DisableUserSchema>

export const EnableUserSchema = z
  .strictObject({ username: z.string().min(1) })
  .meta({ ref: 'EnableUser' })

export type EnableUser = z.infer<typeof EnableUserSchema>

export const RegisterSchema = z
  .strictObject({
    await: z.boolean().exactOptional(),
    password: z.string().min(1),
    username: z.string().min(1),
  })
  .meta({ ref: 'Register' })

export type Register = z.infer<typeof RegisterSchema>

export const UserLoginSchema = z
  .strictObject({ password: z.string().min(1), username: z.string().min(1) })
  .meta({ ref: 'UserLogin' })

export type UserLogin = z.infer<typeof UserLoginSchema>

export const BearerSecurityScheme = {
  description: 'JWT Authorization header using the bearer scheme',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
