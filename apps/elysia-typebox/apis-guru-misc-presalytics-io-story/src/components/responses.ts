import { t } from 'elysia'
import { OutlineSchema, ProblemDetailSchema, StatusSchema, StorySchema } from './schemas'

export const AcceptedResponseSchema = StatusSchema

export const BadrequestResponseSchema = ProblemDetailSchema

export const ForbiddenResponseSchema = ProblemDetailSchema

export const GoneResponseSchema = t.Void()

export const NotfoundResponseSchema = ProblemDetailSchema

export const OutlineResponseSchema = OutlineSchema

export const StoryResponseSchema = StorySchema

export const SuccessResponseNoContentResponseSchema = t.Void()

export const UnauthorizedResponseSchema = ProblemDetailSchema

export const UnprocessableEntityResponseSchema = ProblemDetailSchema

export const UnsupportedMediaTypeResponseSchema = ProblemDetailSchema
