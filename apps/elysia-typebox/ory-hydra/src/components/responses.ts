import { t } from 'elysia'
import { ErrorOAuth2Schema, OAuth2ClientSchema } from './schemas'

export const EmptyResponseResponseSchema = t.Void()

export const ErrorOAuth2BadRequestResponseSchema = ErrorOAuth2Schema

export const ErrorOAuth2DefaultResponseSchema = ErrorOAuth2Schema

export const ErrorOAuth2NotFoundResponseSchema = ErrorOAuth2Schema

export const ListOAuth2ClientsResponseSchema = t.Array(OAuth2ClientSchema)
