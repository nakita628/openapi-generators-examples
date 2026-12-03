import { t } from 'elysia'
import { ErrorSchema } from './schemas'

export const AuthorizationErrorResponseSchema = t.Object({
  code: t.ReadonlyOptional(
    t.Literal('unauthorized', {
      description: 'The HTTP status code description. Default is `unauthorized`.\n',
      readOnly: true,
    }),
  ),
  message: t.ReadonlyOptional(
    t.String({
      description: 'A human-readable message that may contain detail about the error.',
      readOnly: true,
    }),
  ),
})

export const BadRequestErrorResponseSchema = ErrorSchema

export const GeneralServerErrorResponseSchema = ErrorSchema

export const InternalServerErrorResponseSchema = ErrorSchema

export const ResourceNotFoundErrorResponseSchema = ErrorSchema
