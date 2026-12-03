import { type } from 'arktype'

export const UserResponseSchema = type('unknown')

export type UserResponseSchema = typeof UserResponseSchema.infer
