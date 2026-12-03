import { t, type UnwrapSchema } from 'elysia'
import {
  AssignmentSchema,
  AssignmentSubmissionSchema,
  AssignmentSubmissionCommentSchema,
  AssignmentSubmissionHistorySchema,
  ClassDetailsSchema,
} from '../../components/schemas'

export const ClassesModel = {
  listClassesQuery: t.Object({
    state: t.Optional(t.UnionEnum(['active', 'inactive', 'archived'], { default: 'active' })),
  }),
  listClassesResponse200: t.Array(ClassDetailsSchema),
  enrollClassParams: t.Object({ enrollmentCode: t.String() }),
  getClassParams: t.Object({ class: t.String() }),
  updateClassParams: t.Object({ class: t.String() }),
  activateClassParams: t.Object({ class: t.String() }),
  archiveClassParams: t.Object({ class: t.String() }),
  unarchiveClassParams: t.Object({ class: t.String() }),
  listAssignmentsParams: t.Object({ class: t.String() }),
  listAssignmentsResponse200: t.Array(AssignmentSchema),
  createAssignmentParams: t.Object({ class: t.String() }),
  archiveAssignmentParams: t.Object({ class: t.String(), assignment: t.String() }),
  unarchiveAssignmentParams: t.Object({ class: t.String(), assignment: t.String() }),
  copyAssignmentParams: t.Object({ class: t.String(), assignment: t.String() }),
  getSubmissionsParams: t.Object({ class: t.String(), assignment: t.String() }),
  getSubmissionsResponse200: t.Array(AssignmentSubmissionSchema),
  createSubmissionParams: t.Object({ class: t.String(), assignment: t.String() }),
  exportSubmissionsReviewsAsCsvParams: t.Object({ class: t.String(), assignment: t.String() }),
  exportSubmissionsReviewsAsExcelParams: t.Object({ class: t.String(), assignment: t.String() }),
  getSubmissionParams: t.Object({
    class: t.String(),
    assignment: t.String(),
    submission: t.String(),
  }),
  editSubmissionParams: t.Object({
    class: t.String(),
    assignment: t.String(),
    submission: t.String(),
  }),
  deleteSubmissionParams: t.Object({
    class: t.String(),
    assignment: t.String(),
    submission: t.String(),
  }),
  getSubmissionCommentsParams: t.Object({
    class: t.String(),
    assignment: t.String(),
    submission: t.String(),
  }),
  getSubmissionCommentsResponse200: t.Array(AssignmentSubmissionCommentSchema),
  postSubmissionCommentParams: t.Object({
    class: t.String(),
    assignment: t.String(),
    submission: t.String(),
  }),
  updateSubmissionCommentParams: t.Object({
    class: t.String(),
    assignment: t.String(),
    submission: t.String(),
    comment: t.String(),
  }),
  deleteSubmissionCommentParams: t.Object({
    class: t.String(),
    assignment: t.String(),
    submission: t.String(),
    comment: t.String(),
  }),
  getSubmissionHistoryParams: t.Object({
    class: t.String(),
    assignment: t.String(),
    submission: t.String(),
  }),
  getSubmissionHistoryResponse200: t.Array(AssignmentSubmissionHistorySchema),
  listClassStudentSubmissionsParams: t.Object({ class: t.String(), user: t.String() }),
  listClassStudentSubmissionsResponse200: t.Array(AssignmentSubmissionSchema),
  addClassUserParams: t.Object({ class: t.String(), user: t.String() }),
  deleteClassUserParams: t.Object({ class: t.String(), user: t.String() }),
} as const

export type ClassesModel = {
  [k in keyof typeof ClassesModel]: UnwrapSchema<(typeof ClassesModel)[k]>
}
