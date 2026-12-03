import { t } from 'elysia'

export const AssignmentParamsSchema = t.String()

export const ClassParamsSchema = t.String()

export const CommentParamsSchema = t.String()

export const GroupParamsSchema = t.String()

export const GroupIdsParamsSchema = t.Array(t.String())

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 1000, default: 50 })

export const NextParamsSchema = t.String()

export const NoActiveLicenseParamsSchema = t.Boolean()

export const PostParamsSchema = t.String()

export const PreviousParamsSchema = t.String()

export const RoleParamsSchema = t.Array(
  t.UnionEnum(['user', 'teacher', 'admin'], { default: undefined }),
)

export const SearchInputQueryParamsSchema = t.String()

export const SortDirectionParamsSchema = t.UnionEnum(['asc', 'desc'], { default: undefined })

export const SubmissionParamsSchema = t.String()
