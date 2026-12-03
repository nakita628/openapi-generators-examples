import { t } from 'elysia'

export const AssessmentIdParamsSchema = t.String()

export const BadgeIdParamsSchema = t.String()

export const ChannelIdParamsSchema = t.String()

export const EvaluatorEmailParamsSchema = t.String({ format: 'email' })

export const ExternalCourseIdParamsSchema = t.String()

export const GroupIdParamsSchema = t.String({ pattern: '^[0-9a-fA-F]{24}$' })

export const OfferingIdParamsSchema = t.String()

export const PermissionNameParamsSchema = t.UnionEnum(['builder', 'manager'], {
  default: undefined,
})

export const RootContentIdParamsSchema = t.String()

export const SectionIdParamsSchema = t.String()

export const SubmissionIdParamsSchema = t.String()

export const TaskIdParamsSchema = t.String()

export const UserEmailParamsSchema = t.String({ format: 'email' })
