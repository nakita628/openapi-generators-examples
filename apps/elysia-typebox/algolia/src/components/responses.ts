import { t } from 'elysia'
import {
  CreatedAtSchema,
  DeletedAtSchema,
  ErrorBaseSchema,
  ObjectIDSchema,
  TaskIDSchema,
  UpdatedAtSchema,
} from './schemas'

export const BadRequestResponseSchema = ErrorBaseSchema

export const FeatureNotEnabledResponseSchema = ErrorBaseSchema

export const MethodNotAllowedResponseSchema = ErrorBaseSchema

export const IndexNotFoundResponseSchema = ErrorBaseSchema

export const DeletedAtResponseSchema = t.Object(
  { taskID: TaskIDSchema, deletedAt: DeletedAtSchema },
  {
    additionalProperties: false,
    title: 'deletedAtResponse',
    description: 'Response, taskID, and deletion timestamp.',
  },
)

export const UpdatedAtWithObjectIdResponseSchema = t.Object(
  {
    taskID: t.Optional(TaskIDSchema),
    updatedAt: t.Optional(UpdatedAtSchema),
    objectID: t.Optional(ObjectIDSchema),
  },
  {
    additionalProperties: false,
    title: 'updatedAtWithObjectIdResponse',
    description: 'Response, taskID, unique object identifier, and an update timestamp.',
  },
)

export const UpdatedAtResponseSchema = UpdatedAtResponseSchema

export const CreatedAtResponseSchema = t.Object(
  { createdAt: CreatedAtSchema },
  {
    additionalProperties: false,
    title: 'createdAtResponse',
    description: 'Response and creation timestamp.',
  },
)

export const IndexInSameAppResponseSchema = ErrorBaseSchema

export const IndexAlreadyExistsResponseSchema = ErrorBaseSchema
