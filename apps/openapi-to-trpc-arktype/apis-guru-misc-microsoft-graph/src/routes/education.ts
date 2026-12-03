import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphAdministrativeUnitSchema,
  MicrosoftGraphEducationAssignmentCollectionResponseSchema,
  MicrosoftGraphEducationAssignmentDefaultsSchema,
  MicrosoftGraphEducationAssignmentResourceCollectionResponseSchema,
  MicrosoftGraphEducationAssignmentResourceSchema,
  MicrosoftGraphEducationAssignmentSchema,
  MicrosoftGraphEducationAssignmentSettingsSchema,
  MicrosoftGraphEducationCategoryCollectionResponseSchema,
  MicrosoftGraphEducationCategorySchema,
  MicrosoftGraphEducationClassCollectionResponseSchema,
  MicrosoftGraphEducationClassSchema,
  MicrosoftGraphEducationOutcomeCollectionResponseSchema,
  MicrosoftGraphEducationOutcomeSchema,
  MicrosoftGraphEducationRootSchema,
  MicrosoftGraphEducationRubricCollectionResponseSchema,
  MicrosoftGraphEducationRubricSchema,
  MicrosoftGraphEducationSchoolCollectionResponseSchema,
  MicrosoftGraphEducationSchoolSchema,
  MicrosoftGraphEducationSubmissionCollectionResponseSchema,
  MicrosoftGraphEducationSubmissionResourceCollectionResponseSchema,
  MicrosoftGraphEducationSubmissionResourceSchema,
  MicrosoftGraphEducationSubmissionSchema,
  MicrosoftGraphEducationUserCollectionResponseSchema,
  MicrosoftGraphEducationUserSchema,
  MicrosoftGraphGroupSchema,
  MicrosoftGraphUserSchema,
  StringCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const educationRouter = t.router({
  getEducation: t.procedure
    .input(
      type({
        '$select?': type("'classes' | 'me' | 'schools' | 'users'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'classes' | 'me' | 'schools' | 'users'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationRootSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducation: t.procedure
    .input(MicrosoftGraphEducationRootSchema)
    .output(MicrosoftGraphEducationRootSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClasses: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'classCode',
            'classCode desc',
            'course',
            'course desc',
            'createdBy',
            'createdBy desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'externalId',
            'externalId desc',
            'externalName',
            'externalName desc',
            'externalSource',
            'externalSource desc',
            'externalSourceDetail',
            'externalSourceDetail desc',
            'grade',
            'grade desc',
            'mailNickname',
            'mailNickname desc',
            'term',
            'term desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'classCode',
            'course',
            'createdBy',
            'description',
            'displayName',
            'externalId',
            'externalName',
            'externalSource',
            'externalSourceDetail',
            'grade',
            'mailNickname',
            'term',
            'assignmentCategories',
            'assignmentDefaults',
            'assignments',
            'assignmentSettings',
            'group',
            'members',
            'schools',
            'teachers',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignmentCategories' | 'assignmentDefaults' | 'assignments' | 'assignmentSettings' | 'group' | 'members' | 'schools' | 'teachers'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationClassCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClasses: t.procedure
    .input(MicrosoftGraphEducationClassSchema)
    .output(MicrosoftGraphEducationClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesMicrosoftGraphDelta: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$select?': type(
          type.enumerated(
            'id',
            'classCode',
            'course',
            'createdBy',
            'description',
            'displayName',
            'externalId',
            'externalName',
            'externalSource',
            'externalSourceDetail',
            'grade',
            'mailNickname',
            'term',
            'assignmentCategories',
            'assignmentDefaults',
            'assignments',
            'assignmentSettings',
            'group',
            'members',
            'schools',
            'teachers',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'classCode',
            'classCode desc',
            'course',
            'course desc',
            'createdBy',
            'createdBy desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'externalId',
            'externalId desc',
            'externalName',
            'externalName desc',
            'externalSource',
            'externalSource desc',
            'externalSourceDetail',
            'externalSourceDetail desc',
            'grade',
            'grade desc',
            'mailNickname',
            'mailNickname desc',
            'term',
            'term desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type(BaseDeltaFunctionResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphEducationClassSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassId: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'classCode',
            'course',
            'createdBy',
            'description',
            'displayName',
            'externalId',
            'externalName',
            'externalSource',
            'externalSourceDetail',
            'grade',
            'mailNickname',
            'term',
            'assignmentCategories',
            'assignmentDefaults',
            'assignments',
            'assignmentSettings',
            'group',
            'members',
            'schools',
            'teachers',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignmentCategories' | 'assignmentDefaults' | 'assignments' | 'assignmentSettings' | 'group' | 'members' | 'schools' | 'teachers'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassId: t.procedure
    .input(type({ 'educationClass-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationClassesEducationClassId: t.procedure
    .input(type({ 'educationClass-id': 'string', body: MicrosoftGraphEducationClassSchema }))
    .output(MicrosoftGraphEducationClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentCategories: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'displayName' | 'displayName desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'displayName'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEducationCategoryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdAssignmentCategories: t.procedure
    .input(type({ 'educationClass-id': 'string', body: MicrosoftGraphEducationCategorySchema }))
    .output(MicrosoftGraphEducationCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentCategoriesCount: t.procedure
    .input(type({ 'educationClass-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentCategoriesMicrosoftGraphDelta: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$select?': type("'id' | 'displayName'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$orderby?': type("'id' | 'id desc' | 'displayName' | 'displayName desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type(BaseDeltaFunctionResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphEducationCategorySchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentCategoriesEducationCategoryId: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        'educationCategory-id': 'string',
        '$select?': type("'id' | 'displayName'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEducationCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdAssignmentCategoriesEducationCategoryId: t.procedure
    .input(type({ 'educationClass-id': 'string', 'educationCategory-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationClassesEducationClassIdAssignmentCategoriesEducationCategoryId: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        'educationCategory-id': 'string',
        body: MicrosoftGraphEducationCategorySchema,
      }),
    )
    .output(MicrosoftGraphEducationCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentDefaults: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        '$select?': type(
          "'id' | 'addedStudentAction' | 'addToCalendarAction' | 'dueTime' | 'notificationChannelUrl'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentDefaultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdAssignmentDefaults: t.procedure
    .input(type({ 'educationClass-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationClassesEducationClassIdAssignmentDefaults: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        body: MicrosoftGraphEducationAssignmentDefaultsSchema,
      }),
    )
    .output(MicrosoftGraphEducationAssignmentDefaultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentSettings: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        '$select?': type("'id' | 'submissionAnimationDisabled'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdAssignmentSettings: t.procedure
    .input(type({ 'educationClass-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationClassesEducationClassIdAssignmentSettings: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        body: MicrosoftGraphEducationAssignmentSettingsSchema,
      }),
    )
    .output(MicrosoftGraphEducationAssignmentSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignments: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'addedStudentAction',
            'addedStudentAction desc',
            'addToCalendarAction',
            'addToCalendarAction desc',
            'allowLateSubmissions',
            'allowLateSubmissions desc',
            'allowStudentsToAddResourcesToSubmission',
            'allowStudentsToAddResourcesToSubmission desc',
            'assignDateTime',
            'assignDateTime desc',
            'assignedDateTime',
            'assignedDateTime desc',
            'assignTo',
            'assignTo desc',
            'classId',
            'classId desc',
            'closeDateTime',
            'closeDateTime desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'displayName',
            'displayName desc',
            'dueDateTime',
            'dueDateTime desc',
            'feedbackResourcesFolderUrl',
            'feedbackResourcesFolderUrl desc',
            'grading',
            'grading desc',
            'instructions',
            'instructions desc',
            'lastModifiedBy',
            'lastModifiedBy desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'notificationChannelUrl',
            'notificationChannelUrl desc',
            'resourcesFolderUrl',
            'resourcesFolderUrl desc',
            'status',
            'status desc',
            'webUrl',
            'webUrl desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'addedStudentAction',
            'addToCalendarAction',
            'allowLateSubmissions',
            'allowStudentsToAddResourcesToSubmission',
            'assignDateTime',
            'assignedDateTime',
            'assignTo',
            'classId',
            'closeDateTime',
            'createdBy',
            'createdDateTime',
            'displayName',
            'dueDateTime',
            'feedbackResourcesFolderUrl',
            'grading',
            'instructions',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'notificationChannelUrl',
            'resourcesFolderUrl',
            'status',
            'webUrl',
            'categories',
            'resources',
            'rubric',
            'submissions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'categories' | 'resources' | 'rubric' | 'submissions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdAssignments: t.procedure
    .input(type({ 'educationClass-id': 'string', body: MicrosoftGraphEducationAssignmentSchema }))
    .output(MicrosoftGraphEducationAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsCount: t.procedure
    .input(type({ 'educationClass-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsMicrosoftGraphDelta: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$select?': type(
          type.enumerated(
            'id',
            'addedStudentAction',
            'addToCalendarAction',
            'allowLateSubmissions',
            'allowStudentsToAddResourcesToSubmission',
            'assignDateTime',
            'assignedDateTime',
            'assignTo',
            'classId',
            'closeDateTime',
            'createdBy',
            'createdDateTime',
            'displayName',
            'dueDateTime',
            'feedbackResourcesFolderUrl',
            'grading',
            'instructions',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'notificationChannelUrl',
            'resourcesFolderUrl',
            'status',
            'webUrl',
            'categories',
            'resources',
            'rubric',
            'submissions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'addedStudentAction',
            'addedStudentAction desc',
            'addToCalendarAction',
            'addToCalendarAction desc',
            'allowLateSubmissions',
            'allowLateSubmissions desc',
            'allowStudentsToAddResourcesToSubmission',
            'allowStudentsToAddResourcesToSubmission desc',
            'assignDateTime',
            'assignDateTime desc',
            'assignedDateTime',
            'assignedDateTime desc',
            'assignTo',
            'assignTo desc',
            'classId',
            'classId desc',
            'closeDateTime',
            'closeDateTime desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'displayName',
            'displayName desc',
            'dueDateTime',
            'dueDateTime desc',
            'feedbackResourcesFolderUrl',
            'feedbackResourcesFolderUrl desc',
            'grading',
            'grading desc',
            'instructions',
            'instructions desc',
            'lastModifiedBy',
            'lastModifiedBy desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'notificationChannelUrl',
            'notificationChannelUrl desc',
            'resourcesFolderUrl',
            'resourcesFolderUrl desc',
            'status',
            'status desc',
            'webUrl',
            'webUrl desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type(BaseDeltaFunctionResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphEducationAssignmentSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentId: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        'educationAssignment-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'addedStudentAction',
            'addToCalendarAction',
            'allowLateSubmissions',
            'allowStudentsToAddResourcesToSubmission',
            'assignDateTime',
            'assignedDateTime',
            'assignTo',
            'classId',
            'closeDateTime',
            'createdBy',
            'createdDateTime',
            'displayName',
            'dueDateTime',
            'feedbackResourcesFolderUrl',
            'grading',
            'instructions',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'notificationChannelUrl',
            'resourcesFolderUrl',
            'status',
            'webUrl',
            'categories',
            'resources',
            'rubric',
            'submissions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'categories' | 'resources' | 'rubric' | 'submissions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentId: t.procedure
    .input(type({ 'educationClass-id': 'string', 'educationAssignment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationClassesEducationClassIdAssignmentsEducationAssignmentId: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        'educationAssignment-id': 'string',
        body: MicrosoftGraphEducationAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphEducationAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategories: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        'educationAssignment-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'displayName' | 'displayName desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'displayName'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEducationCategoryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategories: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        'educationAssignment-id': 'string',
        body: MicrosoftGraphEducationCategorySchema,
      }),
    )
    .output(MicrosoftGraphEducationCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategoriesCount: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        'educationAssignment-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategoriesRef: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        'educationAssignment-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'displayName' | 'displayName desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategoriesRef: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        'educationAssignment-id': 'string',
        '@odata.id?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategoriesMicrosoftGraphDelta:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type("'id' | 'displayName'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type("'id' | 'id desc' | 'displayName' | 'displayName desc'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseDeltaFunctionResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphEducationCategorySchema).or(type(type({})).or('null')),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategoriesEducationCategoryIdRef:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationCategory-id': 'string',
          '@id?': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdMicrosoftGraphPublish:
    t.procedure
      .input(type({ 'educationClass-id': 'string', 'educationAssignment-id': 'string' }))
      .output(type(MicrosoftGraphEducationAssignmentSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdMicrosoftGraphSetUpFeedbackResourcesFolder:
    t.procedure
      .input(type({ 'educationClass-id': 'string', 'educationAssignment-id': 'string' }))
      .output(type(MicrosoftGraphEducationAssignmentSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdMicrosoftGraphSetUpResourcesFolder:
    t.procedure
      .input(type({ 'educationClass-id': 'string', 'educationAssignment-id': 'string' }))
      .output(type(MicrosoftGraphEducationAssignmentSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResources: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        'educationAssignment-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'distributeForStudentWork' | 'distributeForStudentWork desc' | 'resource' | 'resource desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'distributeForStudentWork' | 'resource'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentResourceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResources: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        'educationAssignment-id': 'string',
        body: MicrosoftGraphEducationAssignmentResourceSchema,
      }),
    )
    .output(MicrosoftGraphEducationAssignmentResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResourcesCount: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        'educationAssignment-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationAssignmentResource-id': 'string',
          '$select?': type("'id' | 'distributeForStudentWork' | 'resource'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEducationAssignmentResourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationAssignmentResource-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationAssignmentResource-id': 'string',
          body: MicrosoftGraphEducationAssignmentResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationAssignmentResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        'educationAssignment-id': 'string',
        '$select?': type(
          "'id' | 'createdBy' | 'createdDateTime' | 'description' | 'displayName' | 'grading' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'levels' | 'qualities'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEducationRubricSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(type({ 'educationClass-id': 'string', 'educationAssignment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        'educationAssignment-id': 'string',
        body: MicrosoftGraphEducationRubricSchema,
      }),
    )
    .output(MicrosoftGraphEducationRubricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(type({ 'educationClass-id': 'string', 'educationAssignment-id': 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        'educationAssignment-id': 'string',
        '@odata.id?': 'string',
        '@odata.type?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(type({ 'educationClass-id': 'string', 'educationAssignment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissions: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        'educationAssignment-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'reassignedBy',
            'reassignedBy desc',
            'reassignedDateTime',
            'reassignedDateTime desc',
            'recipient',
            'recipient desc',
            'resourcesFolderUrl',
            'resourcesFolderUrl desc',
            'returnedBy',
            'returnedBy desc',
            'returnedDateTime',
            'returnedDateTime desc',
            'status',
            'status desc',
            'submittedBy',
            'submittedBy desc',
            'submittedDateTime',
            'submittedDateTime desc',
            'unsubmittedBy',
            'unsubmittedBy desc',
            'unsubmittedDateTime',
            'unsubmittedDateTime desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'reassignedBy' | 'reassignedDateTime' | 'recipient' | 'resourcesFolderUrl' | 'returnedBy' | 'returnedDateTime' | 'status' | 'submittedBy' | 'submittedDateTime' | 'unsubmittedBy' | 'unsubmittedDateTime' | 'outcomes' | 'resources' | 'submittedResources'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'outcomes' | 'resources' | 'submittedResources'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationSubmissionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissions: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        'educationAssignment-id': 'string',
        body: MicrosoftGraphEducationSubmissionSchema,
      }),
    )
    .output(MicrosoftGraphEducationSubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsCount: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        'educationAssignment-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          '$select?': type(
            "'id' | 'reassignedBy' | 'reassignedDateTime' | 'recipient' | 'resourcesFolderUrl' | 'returnedBy' | 'returnedDateTime' | 'status' | 'submittedBy' | 'submittedDateTime' | 'unsubmittedBy' | 'unsubmittedDateTime' | 'outcomes' | 'resources' | 'submittedResources'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'outcomes' | 'resources' | 'submittedResources'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          body: MicrosoftGraphEducationSubmissionSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReassign:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphEducationSubmissionSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReturn:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphEducationSubmissionSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSetUpResourcesFolder:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphEducationSubmissionSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSubmit:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphEducationSubmissionSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphUnsubmit:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphEducationSubmissionSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'lastModifiedBy' | 'lastModifiedBy desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id' | 'lastModifiedBy' | 'lastModifiedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEducationOutcomeCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          body: MicrosoftGraphEducationOutcomeSchema,
        }),
      )
      .output(MicrosoftGraphEducationOutcomeSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesCount:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationOutcome-id': 'string',
          '$select?': type("'id' | 'lastModifiedBy' | 'lastModifiedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEducationOutcomeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationOutcome-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationOutcome-id': 'string',
          body: MicrosoftGraphEducationOutcomeSchema,
        }),
      )
      .output(MicrosoftGraphEducationOutcomeSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'assignmentResourceUrl' | 'assignmentResourceUrl desc' | 'resource' | 'resource desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id' | 'assignmentResourceUrl' | 'resource'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesCount:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationSubmissionResource-id': 'string',
          '$select?': type("'id' | 'assignmentResourceUrl' | 'resource'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationSubmissionResource-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationSubmissionResource-id': 'string',
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'assignmentResourceUrl' | 'assignmentResourceUrl desc' | 'resource' | 'resource desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id' | 'assignmentResourceUrl' | 'resource'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesCount:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationSubmissionResource-id': 'string',
          '$select?': type("'id' | 'assignmentResourceUrl' | 'resource'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationSubmissionResource-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        type({
          'educationClass-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationSubmissionResource-id': 'string',
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdGroup: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'deletedDateTime',
            'assignedLabels',
            'assignedLicenses',
            'classification',
            'createdDateTime',
            'description',
            'displayName',
            'expirationDateTime',
            'groupTypes',
            'hasMembersWithLicenseErrors',
            'isAssignableToRole',
            'licenseProcessingState',
            'mail',
            'mailEnabled',
            'mailNickname',
            'membershipRule',
            'membershipRuleProcessingState',
            'onPremisesDomainName',
            'onPremisesLastSyncDateTime',
            'onPremisesNetBiosName',
            'onPremisesProvisioningErrors',
            'onPremisesSamAccountName',
            'onPremisesSecurityIdentifier',
            'onPremisesSyncEnabled',
            'preferredDataLocation',
            'preferredLanguage',
            'proxyAddresses',
            'renewedDateTime',
            'securityEnabled',
            'securityIdentifier',
            'theme',
            'visibility',
            'allowExternalSenders',
            'autoSubscribeNewMembers',
            'hideFromAddressLists',
            'hideFromOutlookClients',
            'isSubscribedByMail',
            'unseenCount',
            'isArchived',
            'appRoleAssignments',
            'createdOnBehalfOf',
            'memberOf',
            'members',
            'membersWithLicenseErrors',
            'owners',
            'permissionGrants',
            'settings',
            'transitiveMemberOf',
            'transitiveMembers',
            'acceptedSenders',
            'calendar',
            'calendarView',
            'conversations',
            'events',
            'rejectedSenders',
            'threads',
            'drive',
            'drives',
            'sites',
            'extensions',
            'groupLifecyclePolicies',
            'planner',
            'onenote',
            'photo',
            'photos',
            'team',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          type.enumerated(
            '*',
            'appRoleAssignments',
            'createdOnBehalfOf',
            'memberOf',
            'members',
            'membersWithLicenseErrors',
            'owners',
            'permissionGrants',
            'settings',
            'transitiveMemberOf',
            'transitiveMembers',
            'acceptedSenders',
            'calendar',
            'calendarView',
            'conversations',
            'events',
            'rejectedSenders',
            'threads',
            'drive',
            'drives',
            'sites',
            'extensions',
            'groupLifecyclePolicies',
            'planner',
            'onenote',
            'photo',
            'photos',
            'team',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdMembers: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'relatedContacts',
            'relatedContacts desc',
            'accountEnabled',
            'accountEnabled desc',
            'assignedLicenses',
            'assignedLicenses desc',
            'assignedPlans',
            'assignedPlans desc',
            'businessPhones',
            'businessPhones desc',
            'createdBy',
            'createdBy desc',
            'department',
            'department desc',
            'displayName',
            'displayName desc',
            'externalSource',
            'externalSource desc',
            'externalSourceDetail',
            'externalSourceDetail desc',
            'givenName',
            'givenName desc',
            'mail',
            'mail desc',
            'mailingAddress',
            'mailingAddress desc',
            'mailNickname',
            'mailNickname desc',
            'middleName',
            'middleName desc',
            'mobilePhone',
            'mobilePhone desc',
            'officeLocation',
            'officeLocation desc',
            'onPremisesInfo',
            'onPremisesInfo desc',
            'passwordPolicies',
            'passwordPolicies desc',
            'passwordProfile',
            'passwordProfile desc',
            'preferredLanguage',
            'preferredLanguage desc',
            'primaryRole',
            'primaryRole desc',
            'provisionedPlans',
            'provisionedPlans desc',
            'refreshTokensValidFromDateTime',
            'refreshTokensValidFromDateTime desc',
            'residenceAddress',
            'residenceAddress desc',
            'showInAddressList',
            'showInAddressList desc',
            'student',
            'student desc',
            'surname',
            'surname desc',
            'teacher',
            'teacher desc',
            'usageLocation',
            'usageLocation desc',
            'userPrincipalName',
            'userPrincipalName desc',
            'userType',
            'userType desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'relatedContacts',
            'accountEnabled',
            'assignedLicenses',
            'assignedPlans',
            'businessPhones',
            'createdBy',
            'department',
            'displayName',
            'externalSource',
            'externalSourceDetail',
            'givenName',
            'mail',
            'mailingAddress',
            'mailNickname',
            'middleName',
            'mobilePhone',
            'officeLocation',
            'onPremisesInfo',
            'passwordPolicies',
            'passwordProfile',
            'preferredLanguage',
            'primaryRole',
            'provisionedPlans',
            'refreshTokensValidFromDateTime',
            'residenceAddress',
            'showInAddressList',
            'student',
            'surname',
            'teacher',
            'usageLocation',
            'userPrincipalName',
            'userType',
            'assignments',
            'rubrics',
            'classes',
            'schools',
            'taughtClasses',
            'user',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignments' | 'rubrics' | 'classes' | 'schools' | 'taughtClasses' | 'user'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdMembersCount: t.procedure
    .input(type({ 'educationClass-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdMembersRef: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'relatedContacts',
            'relatedContacts desc',
            'accountEnabled',
            'accountEnabled desc',
            'assignedLicenses',
            'assignedLicenses desc',
            'assignedPlans',
            'assignedPlans desc',
            'businessPhones',
            'businessPhones desc',
            'createdBy',
            'createdBy desc',
            'department',
            'department desc',
            'displayName',
            'displayName desc',
            'externalSource',
            'externalSource desc',
            'externalSourceDetail',
            'externalSourceDetail desc',
            'givenName',
            'givenName desc',
            'mail',
            'mail desc',
            'mailingAddress',
            'mailingAddress desc',
            'mailNickname',
            'mailNickname desc',
            'middleName',
            'middleName desc',
            'mobilePhone',
            'mobilePhone desc',
            'officeLocation',
            'officeLocation desc',
            'onPremisesInfo',
            'onPremisesInfo desc',
            'passwordPolicies',
            'passwordPolicies desc',
            'passwordProfile',
            'passwordProfile desc',
            'preferredLanguage',
            'preferredLanguage desc',
            'primaryRole',
            'primaryRole desc',
            'provisionedPlans',
            'provisionedPlans desc',
            'refreshTokensValidFromDateTime',
            'refreshTokensValidFromDateTime desc',
            'residenceAddress',
            'residenceAddress desc',
            'showInAddressList',
            'showInAddressList desc',
            'student',
            'student desc',
            'surname',
            'surname desc',
            'teacher',
            'teacher desc',
            'usageLocation',
            'usageLocation desc',
            'userPrincipalName',
            'userPrincipalName desc',
            'userType',
            'userType desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdMembersRef: t.procedure
    .input(type({ 'educationClass-id': 'string', '@odata.id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdMembersEducationUserIdRef: t.procedure
    .input(type({ 'educationClass-id': 'string', 'educationUser-id': 'string', '@id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdSchools: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'externalSource',
            'externalSource desc',
            'externalSourceDetail',
            'externalSourceDetail desc',
            'address',
            'address desc',
            'createdBy',
            'createdBy desc',
            'externalId',
            'externalId desc',
            'externalPrincipalId',
            'externalPrincipalId desc',
            'fax',
            'fax desc',
            'highestGrade',
            'highestGrade desc',
            'lowestGrade',
            'lowestGrade desc',
            'phone',
            'phone desc',
            'principalEmail',
            'principalEmail desc',
            'principalName',
            'principalName desc',
            'schoolNumber',
            'schoolNumber desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'description',
            'displayName',
            'externalSource',
            'externalSourceDetail',
            'address',
            'createdBy',
            'externalId',
            'externalPrincipalId',
            'fax',
            'highestGrade',
            'lowestGrade',
            'phone',
            'principalEmail',
            'principalName',
            'schoolNumber',
            'administrativeUnit',
            'classes',
            'users',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'administrativeUnit' | 'classes' | 'users'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationSchoolCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdSchoolsCount: t.procedure
    .input(type({ 'educationClass-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdSchoolsEducationSchoolId: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        'educationSchool-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'description',
            'displayName',
            'externalSource',
            'externalSourceDetail',
            'address',
            'createdBy',
            'externalId',
            'externalPrincipalId',
            'fax',
            'highestGrade',
            'lowestGrade',
            'phone',
            'principalEmail',
            'principalName',
            'schoolNumber',
            'administrativeUnit',
            'classes',
            'users',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'administrativeUnit' | 'classes' | 'users'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationSchoolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdTeachers: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'relatedContacts',
            'relatedContacts desc',
            'accountEnabled',
            'accountEnabled desc',
            'assignedLicenses',
            'assignedLicenses desc',
            'assignedPlans',
            'assignedPlans desc',
            'businessPhones',
            'businessPhones desc',
            'createdBy',
            'createdBy desc',
            'department',
            'department desc',
            'displayName',
            'displayName desc',
            'externalSource',
            'externalSource desc',
            'externalSourceDetail',
            'externalSourceDetail desc',
            'givenName',
            'givenName desc',
            'mail',
            'mail desc',
            'mailingAddress',
            'mailingAddress desc',
            'mailNickname',
            'mailNickname desc',
            'middleName',
            'middleName desc',
            'mobilePhone',
            'mobilePhone desc',
            'officeLocation',
            'officeLocation desc',
            'onPremisesInfo',
            'onPremisesInfo desc',
            'passwordPolicies',
            'passwordPolicies desc',
            'passwordProfile',
            'passwordProfile desc',
            'preferredLanguage',
            'preferredLanguage desc',
            'primaryRole',
            'primaryRole desc',
            'provisionedPlans',
            'provisionedPlans desc',
            'refreshTokensValidFromDateTime',
            'refreshTokensValidFromDateTime desc',
            'residenceAddress',
            'residenceAddress desc',
            'showInAddressList',
            'showInAddressList desc',
            'student',
            'student desc',
            'surname',
            'surname desc',
            'teacher',
            'teacher desc',
            'usageLocation',
            'usageLocation desc',
            'userPrincipalName',
            'userPrincipalName desc',
            'userType',
            'userType desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'relatedContacts',
            'accountEnabled',
            'assignedLicenses',
            'assignedPlans',
            'businessPhones',
            'createdBy',
            'department',
            'displayName',
            'externalSource',
            'externalSourceDetail',
            'givenName',
            'mail',
            'mailingAddress',
            'mailNickname',
            'middleName',
            'mobilePhone',
            'officeLocation',
            'onPremisesInfo',
            'passwordPolicies',
            'passwordProfile',
            'preferredLanguage',
            'primaryRole',
            'provisionedPlans',
            'refreshTokensValidFromDateTime',
            'residenceAddress',
            'showInAddressList',
            'student',
            'surname',
            'teacher',
            'usageLocation',
            'userPrincipalName',
            'userType',
            'assignments',
            'rubrics',
            'classes',
            'schools',
            'taughtClasses',
            'user',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignments' | 'rubrics' | 'classes' | 'schools' | 'taughtClasses' | 'user'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdTeachersCount: t.procedure
    .input(type({ 'educationClass-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdTeachersRef: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'relatedContacts',
            'relatedContacts desc',
            'accountEnabled',
            'accountEnabled desc',
            'assignedLicenses',
            'assignedLicenses desc',
            'assignedPlans',
            'assignedPlans desc',
            'businessPhones',
            'businessPhones desc',
            'createdBy',
            'createdBy desc',
            'department',
            'department desc',
            'displayName',
            'displayName desc',
            'externalSource',
            'externalSource desc',
            'externalSourceDetail',
            'externalSourceDetail desc',
            'givenName',
            'givenName desc',
            'mail',
            'mail desc',
            'mailingAddress',
            'mailingAddress desc',
            'mailNickname',
            'mailNickname desc',
            'middleName',
            'middleName desc',
            'mobilePhone',
            'mobilePhone desc',
            'officeLocation',
            'officeLocation desc',
            'onPremisesInfo',
            'onPremisesInfo desc',
            'passwordPolicies',
            'passwordPolicies desc',
            'passwordProfile',
            'passwordProfile desc',
            'preferredLanguage',
            'preferredLanguage desc',
            'primaryRole',
            'primaryRole desc',
            'provisionedPlans',
            'provisionedPlans desc',
            'refreshTokensValidFromDateTime',
            'refreshTokensValidFromDateTime desc',
            'residenceAddress',
            'residenceAddress desc',
            'showInAddressList',
            'showInAddressList desc',
            'student',
            'student desc',
            'surname',
            'surname desc',
            'teacher',
            'teacher desc',
            'usageLocation',
            'usageLocation desc',
            'userPrincipalName',
            'userPrincipalName desc',
            'userType',
            'userType desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdTeachersRef: t.procedure
    .input(type({ 'educationClass-id': 'string', '@odata.id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdTeachersEducationUserIdRef: t.procedure
    .input(type({ 'educationClass-id': 'string', 'educationUser-id': 'string', '@id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMe: t.procedure
    .input(
      type({
        '$select?': type(
          type.enumerated(
            'id',
            'relatedContacts',
            'accountEnabled',
            'assignedLicenses',
            'assignedPlans',
            'businessPhones',
            'createdBy',
            'department',
            'displayName',
            'externalSource',
            'externalSourceDetail',
            'givenName',
            'mail',
            'mailingAddress',
            'mailNickname',
            'middleName',
            'mobilePhone',
            'officeLocation',
            'onPremisesInfo',
            'passwordPolicies',
            'passwordProfile',
            'preferredLanguage',
            'primaryRole',
            'provisionedPlans',
            'refreshTokensValidFromDateTime',
            'residenceAddress',
            'showInAddressList',
            'student',
            'surname',
            'teacher',
            'usageLocation',
            'userPrincipalName',
            'userType',
            'assignments',
            'rubrics',
            'classes',
            'schools',
            'taughtClasses',
            'user',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignments' | 'rubrics' | 'classes' | 'schools' | 'taughtClasses' | 'user'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMe: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchEducationMe: t.procedure
    .input(MicrosoftGraphEducationUserSchema)
    .output(MicrosoftGraphEducationUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignments: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'addedStudentAction',
            'addedStudentAction desc',
            'addToCalendarAction',
            'addToCalendarAction desc',
            'allowLateSubmissions',
            'allowLateSubmissions desc',
            'allowStudentsToAddResourcesToSubmission',
            'allowStudentsToAddResourcesToSubmission desc',
            'assignDateTime',
            'assignDateTime desc',
            'assignedDateTime',
            'assignedDateTime desc',
            'assignTo',
            'assignTo desc',
            'classId',
            'classId desc',
            'closeDateTime',
            'closeDateTime desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'displayName',
            'displayName desc',
            'dueDateTime',
            'dueDateTime desc',
            'feedbackResourcesFolderUrl',
            'feedbackResourcesFolderUrl desc',
            'grading',
            'grading desc',
            'instructions',
            'instructions desc',
            'lastModifiedBy',
            'lastModifiedBy desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'notificationChannelUrl',
            'notificationChannelUrl desc',
            'resourcesFolderUrl',
            'resourcesFolderUrl desc',
            'status',
            'status desc',
            'webUrl',
            'webUrl desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'addedStudentAction',
            'addToCalendarAction',
            'allowLateSubmissions',
            'allowStudentsToAddResourcesToSubmission',
            'assignDateTime',
            'assignedDateTime',
            'assignTo',
            'classId',
            'closeDateTime',
            'createdBy',
            'createdDateTime',
            'displayName',
            'dueDateTime',
            'feedbackResourcesFolderUrl',
            'grading',
            'instructions',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'notificationChannelUrl',
            'resourcesFolderUrl',
            'status',
            'webUrl',
            'categories',
            'resources',
            'rubric',
            'submissions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'categories' | 'resources' | 'rubric' | 'submissions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignments: t.procedure
    .input(MicrosoftGraphEducationAssignmentSchema)
    .output(MicrosoftGraphEducationAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsMicrosoftGraphDelta: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$select?': type(
          type.enumerated(
            'id',
            'addedStudentAction',
            'addToCalendarAction',
            'allowLateSubmissions',
            'allowStudentsToAddResourcesToSubmission',
            'assignDateTime',
            'assignedDateTime',
            'assignTo',
            'classId',
            'closeDateTime',
            'createdBy',
            'createdDateTime',
            'displayName',
            'dueDateTime',
            'feedbackResourcesFolderUrl',
            'grading',
            'instructions',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'notificationChannelUrl',
            'resourcesFolderUrl',
            'status',
            'webUrl',
            'categories',
            'resources',
            'rubric',
            'submissions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'addedStudentAction',
            'addedStudentAction desc',
            'addToCalendarAction',
            'addToCalendarAction desc',
            'allowLateSubmissions',
            'allowLateSubmissions desc',
            'allowStudentsToAddResourcesToSubmission',
            'allowStudentsToAddResourcesToSubmission desc',
            'assignDateTime',
            'assignDateTime desc',
            'assignedDateTime',
            'assignedDateTime desc',
            'assignTo',
            'assignTo desc',
            'classId',
            'classId desc',
            'closeDateTime',
            'closeDateTime desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'displayName',
            'displayName desc',
            'dueDateTime',
            'dueDateTime desc',
            'feedbackResourcesFolderUrl',
            'feedbackResourcesFolderUrl desc',
            'grading',
            'grading desc',
            'instructions',
            'instructions desc',
            'lastModifiedBy',
            'lastModifiedBy desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'notificationChannelUrl',
            'notificationChannelUrl desc',
            'resourcesFolderUrl',
            'resourcesFolderUrl desc',
            'status',
            'status desc',
            'webUrl',
            'webUrl desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type(BaseDeltaFunctionResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphEducationAssignmentSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentId: t.procedure
    .input(
      type({
        'educationAssignment-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'addedStudentAction',
            'addToCalendarAction',
            'allowLateSubmissions',
            'allowStudentsToAddResourcesToSubmission',
            'assignDateTime',
            'assignedDateTime',
            'assignTo',
            'classId',
            'closeDateTime',
            'createdBy',
            'createdDateTime',
            'displayName',
            'dueDateTime',
            'feedbackResourcesFolderUrl',
            'grading',
            'instructions',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'notificationChannelUrl',
            'resourcesFolderUrl',
            'status',
            'webUrl',
            'categories',
            'resources',
            'rubric',
            'submissions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'categories' | 'resources' | 'rubric' | 'submissions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMeAssignmentsEducationAssignmentId: t.procedure
    .input(type({ 'educationAssignment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationMeAssignmentsEducationAssignmentId: t.procedure
    .input(
      type({ 'educationAssignment-id': 'string', body: MicrosoftGraphEducationAssignmentSchema }),
    )
    .output(MicrosoftGraphEducationAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdCategories: t.procedure
    .input(
      type({
        'educationAssignment-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'displayName' | 'displayName desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'displayName'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEducationCategoryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignmentsEducationAssignmentIdCategories: t.procedure
    .input(
      type({ 'educationAssignment-id': 'string', body: MicrosoftGraphEducationCategorySchema }),
    )
    .output(MicrosoftGraphEducationCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdCategoriesCount: t.procedure
    .input(type({ 'educationAssignment-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdCategoriesRef: t.procedure
    .input(
      type({
        'educationAssignment-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'displayName' | 'displayName desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignmentsEducationAssignmentIdCategoriesRef: t.procedure
    .input(type({ 'educationAssignment-id': 'string', '@odata.id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdCategoriesMicrosoftGraphDelta: t.procedure
    .input(
      type({
        'educationAssignment-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$select?': type("'id' | 'displayName'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$orderby?': type("'id' | 'id desc' | 'displayName' | 'displayName desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type(BaseDeltaFunctionResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphEducationCategorySchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMeAssignmentsEducationAssignmentIdCategoriesEducationCategoryIdRef: t.procedure
    .input(
      type({
        'educationAssignment-id': 'string',
        'educationCategory-id': 'string',
        '@id?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignmentsEducationAssignmentIdMicrosoftGraphPublish: t.procedure
    .input(type({ 'educationAssignment-id': 'string' }))
    .output(type(MicrosoftGraphEducationAssignmentSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignmentsEducationAssignmentIdMicrosoftGraphSetUpFeedbackResourcesFolder:
    t.procedure
      .input(type({ 'educationAssignment-id': 'string' }))
      .output(type(MicrosoftGraphEducationAssignmentSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdMicrosoftGraphSetUpResourcesFolder: t.procedure
    .input(type({ 'educationAssignment-id': 'string' }))
    .output(type(MicrosoftGraphEducationAssignmentSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdResources: t.procedure
    .input(
      type({
        'educationAssignment-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'distributeForStudentWork' | 'distributeForStudentWork desc' | 'resource' | 'resource desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'distributeForStudentWork' | 'resource'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentResourceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignmentsEducationAssignmentIdResources: t.procedure
    .input(
      type({
        'educationAssignment-id': 'string',
        body: MicrosoftGraphEducationAssignmentResourceSchema,
      }),
    )
    .output(MicrosoftGraphEducationAssignmentResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdResourcesCount: t.procedure
    .input(type({ 'educationAssignment-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId: t.procedure
    .input(
      type({
        'educationAssignment-id': 'string',
        'educationAssignmentResource-id': 'string',
        '$select?': type("'id' | 'distributeForStudentWork' | 'resource'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMeAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        type({ 'educationAssignment-id': 'string', 'educationAssignmentResource-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationMeAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        type({
          'educationAssignment-id': 'string',
          'educationAssignmentResource-id': 'string',
          body: MicrosoftGraphEducationAssignmentResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationAssignmentResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(
      type({
        'educationAssignment-id': 'string',
        '$select?': type(
          "'id' | 'createdBy' | 'createdDateTime' | 'description' | 'displayName' | 'grading' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'levels' | 'qualities'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEducationRubricSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMeAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(type({ 'educationAssignment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationMeAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(type({ 'educationAssignment-id': 'string', body: MicrosoftGraphEducationRubricSchema }))
    .output(MicrosoftGraphEducationRubricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(type({ 'educationAssignment-id': 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEducationMeAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(
      type({
        'educationAssignment-id': 'string',
        '@odata.id?': 'string',
        '@odata.type?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMeAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(type({ 'educationAssignment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissions: t.procedure
    .input(
      type({
        'educationAssignment-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'reassignedBy',
            'reassignedBy desc',
            'reassignedDateTime',
            'reassignedDateTime desc',
            'recipient',
            'recipient desc',
            'resourcesFolderUrl',
            'resourcesFolderUrl desc',
            'returnedBy',
            'returnedBy desc',
            'returnedDateTime',
            'returnedDateTime desc',
            'status',
            'status desc',
            'submittedBy',
            'submittedBy desc',
            'submittedDateTime',
            'submittedDateTime desc',
            'unsubmittedBy',
            'unsubmittedBy desc',
            'unsubmittedDateTime',
            'unsubmittedDateTime desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'reassignedBy' | 'reassignedDateTime' | 'recipient' | 'resourcesFolderUrl' | 'returnedBy' | 'returnedDateTime' | 'status' | 'submittedBy' | 'submittedDateTime' | 'unsubmittedBy' | 'unsubmittedDateTime' | 'outcomes' | 'resources' | 'submittedResources'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'outcomes' | 'resources' | 'submittedResources'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationSubmissionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissions: t.procedure
    .input(
      type({ 'educationAssignment-id': 'string', body: MicrosoftGraphEducationSubmissionSchema }),
    )
    .output(MicrosoftGraphEducationSubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsCount: t.procedure
    .input(type({ 'educationAssignment-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId: t.procedure
    .input(
      type({
        'educationAssignment-id': 'string',
        'educationSubmission-id': 'string',
        '$select?': type(
          "'id' | 'reassignedBy' | 'reassignedDateTime' | 'recipient' | 'resourcesFolderUrl' | 'returnedBy' | 'returnedDateTime' | 'status' | 'submittedBy' | 'submittedDateTime' | 'unsubmittedBy' | 'unsubmittedDateTime' | 'outcomes' | 'resources' | 'submittedResources'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'outcomes' | 'resources' | 'submittedResources'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationSubmissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId: t.procedure
    .input(type({ 'educationAssignment-id': 'string', 'educationSubmission-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId: t.procedure
    .input(
      type({
        'educationAssignment-id': 'string',
        'educationSubmission-id': 'string',
        body: MicrosoftGraphEducationSubmissionSchema,
      }),
    )
    .output(MicrosoftGraphEducationSubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReassign:
    t.procedure
      .input(type({ 'educationAssignment-id': 'string', 'educationSubmission-id': 'string' }))
      .output(type(MicrosoftGraphEducationSubmissionSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReturn:
    t.procedure
      .input(type({ 'educationAssignment-id': 'string', 'educationSubmission-id': 'string' }))
      .output(type(MicrosoftGraphEducationSubmissionSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSetUpResourcesFolder:
    t.procedure
      .input(type({ 'educationAssignment-id': 'string', 'educationSubmission-id': 'string' }))
      .output(type(MicrosoftGraphEducationSubmissionSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSubmit:
    t.procedure
      .input(type({ 'educationAssignment-id': 'string', 'educationSubmission-id': 'string' }))
      .output(type(MicrosoftGraphEducationSubmissionSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphUnsubmit:
    t.procedure
      .input(type({ 'educationAssignment-id': 'string', 'educationSubmission-id': 'string' }))
      .output(type(MicrosoftGraphEducationSubmissionSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes:
    t.procedure
      .input(
        type({
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'lastModifiedBy' | 'lastModifiedBy desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id' | 'lastModifiedBy' | 'lastModifiedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEducationOutcomeCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes:
    t.procedure
      .input(
        type({
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          body: MicrosoftGraphEducationOutcomeSchema,
        }),
      )
      .output(MicrosoftGraphEducationOutcomeSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesCount:
    t.procedure
      .input(
        type({
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        type({
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationOutcome-id': 'string',
          '$select?': type("'id' | 'lastModifiedBy' | 'lastModifiedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEducationOutcomeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        type({
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationOutcome-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        type({
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationOutcome-id': 'string',
          body: MicrosoftGraphEducationOutcomeSchema,
        }),
      )
      .output(MicrosoftGraphEducationOutcomeSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources:
    t.procedure
      .input(
        type({
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'assignmentResourceUrl' | 'assignmentResourceUrl desc' | 'resource' | 'resource desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id' | 'assignmentResourceUrl' | 'resource'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources:
    t.procedure
      .input(
        type({
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesCount:
    t.procedure
      .input(
        type({
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        type({
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationSubmissionResource-id': 'string',
          '$select?': type("'id' | 'assignmentResourceUrl' | 'resource'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        type({
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationSubmissionResource-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        type({
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationSubmissionResource-id': 'string',
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources:
    t.procedure
      .input(
        type({
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'assignmentResourceUrl' | 'assignmentResourceUrl desc' | 'resource' | 'resource desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id' | 'assignmentResourceUrl' | 'resource'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources:
    t.procedure
      .input(
        type({
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesCount:
    t.procedure
      .input(
        type({
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        type({
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationSubmissionResource-id': 'string',
          '$select?': type("'id' | 'assignmentResourceUrl' | 'resource'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        type({
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationSubmissionResource-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        type({
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationSubmissionResource-id': 'string',
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeClasses: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'classCode',
            'classCode desc',
            'course',
            'course desc',
            'createdBy',
            'createdBy desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'externalId',
            'externalId desc',
            'externalName',
            'externalName desc',
            'externalSource',
            'externalSource desc',
            'externalSourceDetail',
            'externalSourceDetail desc',
            'grade',
            'grade desc',
            'mailNickname',
            'mailNickname desc',
            'term',
            'term desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'classCode',
            'course',
            'createdBy',
            'description',
            'displayName',
            'externalId',
            'externalName',
            'externalSource',
            'externalSourceDetail',
            'grade',
            'mailNickname',
            'term',
            'assignmentCategories',
            'assignmentDefaults',
            'assignments',
            'assignmentSettings',
            'group',
            'members',
            'schools',
            'teachers',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignmentCategories' | 'assignmentDefaults' | 'assignments' | 'assignmentSettings' | 'group' | 'members' | 'schools' | 'teachers'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationClassCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeClassesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeClassesEducationClassId: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'classCode',
            'course',
            'createdBy',
            'description',
            'displayName',
            'externalId',
            'externalName',
            'externalSource',
            'externalSourceDetail',
            'grade',
            'mailNickname',
            'term',
            'assignmentCategories',
            'assignmentDefaults',
            'assignments',
            'assignmentSettings',
            'group',
            'members',
            'schools',
            'teachers',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignmentCategories' | 'assignmentDefaults' | 'assignments' | 'assignmentSettings' | 'group' | 'members' | 'schools' | 'teachers'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeRubrics: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'grading',
            'grading desc',
            'lastModifiedBy',
            'lastModifiedBy desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'levels',
            'levels desc',
            'qualities',
            'qualities desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdBy' | 'createdDateTime' | 'description' | 'displayName' | 'grading' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'levels' | 'qualities'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEducationRubricCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeRubrics: t.procedure
    .input(MicrosoftGraphEducationRubricSchema)
    .output(MicrosoftGraphEducationRubricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeRubricsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeRubricsEducationRubricId: t.procedure
    .input(
      type({
        'educationRubric-id': 'string',
        '$select?': type(
          "'id' | 'createdBy' | 'createdDateTime' | 'description' | 'displayName' | 'grading' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'levels' | 'qualities'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEducationRubricSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMeRubricsEducationRubricId: t.procedure
    .input(type({ 'educationRubric-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationMeRubricsEducationRubricId: t.procedure
    .input(type({ 'educationRubric-id': 'string', body: MicrosoftGraphEducationRubricSchema }))
    .output(MicrosoftGraphEducationRubricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeSchools: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'externalSource',
            'externalSource desc',
            'externalSourceDetail',
            'externalSourceDetail desc',
            'address',
            'address desc',
            'createdBy',
            'createdBy desc',
            'externalId',
            'externalId desc',
            'externalPrincipalId',
            'externalPrincipalId desc',
            'fax',
            'fax desc',
            'highestGrade',
            'highestGrade desc',
            'lowestGrade',
            'lowestGrade desc',
            'phone',
            'phone desc',
            'principalEmail',
            'principalEmail desc',
            'principalName',
            'principalName desc',
            'schoolNumber',
            'schoolNumber desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'description',
            'displayName',
            'externalSource',
            'externalSourceDetail',
            'address',
            'createdBy',
            'externalId',
            'externalPrincipalId',
            'fax',
            'highestGrade',
            'lowestGrade',
            'phone',
            'principalEmail',
            'principalName',
            'schoolNumber',
            'administrativeUnit',
            'classes',
            'users',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'administrativeUnit' | 'classes' | 'users'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationSchoolCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeSchoolsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeSchoolsEducationSchoolId: t.procedure
    .input(
      type({
        'educationSchool-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'description',
            'displayName',
            'externalSource',
            'externalSourceDetail',
            'address',
            'createdBy',
            'externalId',
            'externalPrincipalId',
            'fax',
            'highestGrade',
            'lowestGrade',
            'phone',
            'principalEmail',
            'principalName',
            'schoolNumber',
            'administrativeUnit',
            'classes',
            'users',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'administrativeUnit' | 'classes' | 'users'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationSchoolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeTaughtClasses: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'classCode',
            'classCode desc',
            'course',
            'course desc',
            'createdBy',
            'createdBy desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'externalId',
            'externalId desc',
            'externalName',
            'externalName desc',
            'externalSource',
            'externalSource desc',
            'externalSourceDetail',
            'externalSourceDetail desc',
            'grade',
            'grade desc',
            'mailNickname',
            'mailNickname desc',
            'term',
            'term desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'classCode',
            'course',
            'createdBy',
            'description',
            'displayName',
            'externalId',
            'externalName',
            'externalSource',
            'externalSourceDetail',
            'grade',
            'mailNickname',
            'term',
            'assignmentCategories',
            'assignmentDefaults',
            'assignments',
            'assignmentSettings',
            'group',
            'members',
            'schools',
            'teachers',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignmentCategories' | 'assignmentDefaults' | 'assignments' | 'assignmentSettings' | 'group' | 'members' | 'schools' | 'teachers'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationClassCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeTaughtClassesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeTaughtClassesEducationClassId: t.procedure
    .input(
      type({
        'educationClass-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'classCode',
            'course',
            'createdBy',
            'description',
            'displayName',
            'externalId',
            'externalName',
            'externalSource',
            'externalSourceDetail',
            'grade',
            'mailNickname',
            'term',
            'assignmentCategories',
            'assignmentDefaults',
            'assignments',
            'assignmentSettings',
            'group',
            'members',
            'schools',
            'teachers',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignmentCategories' | 'assignmentDefaults' | 'assignments' | 'assignmentSettings' | 'group' | 'members' | 'schools' | 'teachers'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeUser: t.procedure
    .input(
      type({
        '$select?': type(
          type.enumerated(
            'id',
            'deletedDateTime',
            'accountEnabled',
            'ageGroup',
            'assignedLicenses',
            'assignedPlans',
            'authorizationInfo',
            'businessPhones',
            'city',
            'companyName',
            'consentProvidedForMinor',
            'country',
            'createdDateTime',
            'creationType',
            'department',
            'displayName',
            'employeeHireDate',
            'employeeId',
            'employeeLeaveDateTime',
            'employeeOrgData',
            'employeeType',
            'externalUserState',
            'externalUserStateChangeDateTime',
            'faxNumber',
            'givenName',
            'identities',
            'imAddresses',
            'isResourceAccount',
            'jobTitle',
            'lastPasswordChangeDateTime',
            'legalAgeGroupClassification',
            'licenseAssignmentStates',
            'mail',
            'mailNickname',
            'mobilePhone',
            'officeLocation',
            'onPremisesDistinguishedName',
            'onPremisesDomainName',
            'onPremisesExtensionAttributes',
            'onPremisesImmutableId',
            'onPremisesLastSyncDateTime',
            'onPremisesProvisioningErrors',
            'onPremisesSamAccountName',
            'onPremisesSecurityIdentifier',
            'onPremisesSyncEnabled',
            'onPremisesUserPrincipalName',
            'otherMails',
            'passwordPolicies',
            'passwordProfile',
            'postalCode',
            'preferredDataLocation',
            'preferredLanguage',
            'provisionedPlans',
            'proxyAddresses',
            'securityIdentifier',
            'showInAddressList',
            'signInSessionsValidFromDateTime',
            'state',
            'streetAddress',
            'surname',
            'usageLocation',
            'userPrincipalName',
            'userType',
            'mailboxSettings',
            'deviceEnrollmentLimit',
            'aboutMe',
            'birthday',
            'hireDate',
            'interests',
            'mySite',
            'pastProjects',
            'preferredName',
            'responsibilities',
            'schools',
            'skills',
            'appRoleAssignments',
            'createdObjects',
            'directReports',
            'licenseDetails',
            'manager',
            'memberOf',
            'oauth2PermissionGrants',
            'ownedDevices',
            'ownedObjects',
            'registeredDevices',
            'scopedRoleMemberOf',
            'transitiveMemberOf',
            'calendar',
            'calendarGroups',
            'calendars',
            'calendarView',
            'contactFolders',
            'contacts',
            'events',
            'inferenceClassification',
            'mailFolders',
            'messages',
            'outlook',
            'people',
            'drive',
            'drives',
            'followedSites',
            'extensions',
            'agreementAcceptances',
            'managedDevices',
            'managedAppRegistrations',
            'deviceManagementTroubleshootingEvents',
            'planner',
            'insights',
            'settings',
            'onenote',
            'photo',
            'photos',
            'activities',
            'onlineMeetings',
            'presence',
            'authentication',
            'chats',
            'joinedTeams',
            'teamwork',
            'todo',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          type.enumerated(
            '*',
            'appRoleAssignments',
            'createdObjects',
            'directReports',
            'licenseDetails',
            'manager',
            'memberOf',
            'oauth2PermissionGrants',
            'ownedDevices',
            'ownedObjects',
            'registeredDevices',
            'scopedRoleMemberOf',
            'transitiveMemberOf',
            'calendar',
            'calendarGroups',
            'calendars',
            'calendarView',
            'contactFolders',
            'contacts',
            'events',
            'inferenceClassification',
            'mailFolders',
            'messages',
            'outlook',
            'people',
            'drive',
            'drives',
            'followedSites',
            'extensions',
            'agreementAcceptances',
            'managedDevices',
            'managedAppRegistrations',
            'deviceManagementTroubleshootingEvents',
            'planner',
            'insights',
            'settings',
            'onenote',
            'photo',
            'photos',
            'activities',
            'onlineMeetings',
            'presence',
            'authentication',
            'chats',
            'joinedTeams',
            'teamwork',
            'todo',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchools: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'externalSource',
            'externalSource desc',
            'externalSourceDetail',
            'externalSourceDetail desc',
            'address',
            'address desc',
            'createdBy',
            'createdBy desc',
            'externalId',
            'externalId desc',
            'externalPrincipalId',
            'externalPrincipalId desc',
            'fax',
            'fax desc',
            'highestGrade',
            'highestGrade desc',
            'lowestGrade',
            'lowestGrade desc',
            'phone',
            'phone desc',
            'principalEmail',
            'principalEmail desc',
            'principalName',
            'principalName desc',
            'schoolNumber',
            'schoolNumber desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'description',
            'displayName',
            'externalSource',
            'externalSourceDetail',
            'address',
            'createdBy',
            'externalId',
            'externalPrincipalId',
            'fax',
            'highestGrade',
            'lowestGrade',
            'phone',
            'principalEmail',
            'principalName',
            'schoolNumber',
            'administrativeUnit',
            'classes',
            'users',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'administrativeUnit' | 'classes' | 'users'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationSchoolCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationSchools: t.procedure
    .input(MicrosoftGraphEducationSchoolSchema)
    .output(MicrosoftGraphEducationSchoolSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsMicrosoftGraphDelta: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$select?': type(
          type.enumerated(
            'id',
            'description',
            'displayName',
            'externalSource',
            'externalSourceDetail',
            'address',
            'createdBy',
            'externalId',
            'externalPrincipalId',
            'fax',
            'highestGrade',
            'lowestGrade',
            'phone',
            'principalEmail',
            'principalName',
            'schoolNumber',
            'administrativeUnit',
            'classes',
            'users',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'externalSource',
            'externalSource desc',
            'externalSourceDetail',
            'externalSourceDetail desc',
            'address',
            'address desc',
            'createdBy',
            'createdBy desc',
            'externalId',
            'externalId desc',
            'externalPrincipalId',
            'externalPrincipalId desc',
            'fax',
            'fax desc',
            'highestGrade',
            'highestGrade desc',
            'lowestGrade',
            'lowestGrade desc',
            'phone',
            'phone desc',
            'principalEmail',
            'principalEmail desc',
            'principalName',
            'principalName desc',
            'schoolNumber',
            'schoolNumber desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type(BaseDeltaFunctionResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphEducationSchoolSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolId: t.procedure
    .input(
      type({
        'educationSchool-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'description',
            'displayName',
            'externalSource',
            'externalSourceDetail',
            'address',
            'createdBy',
            'externalId',
            'externalPrincipalId',
            'fax',
            'highestGrade',
            'lowestGrade',
            'phone',
            'principalEmail',
            'principalName',
            'schoolNumber',
            'administrativeUnit',
            'classes',
            'users',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'administrativeUnit' | 'classes' | 'users'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationSchoolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationSchoolsEducationSchoolId: t.procedure
    .input(type({ 'educationSchool-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationSchoolsEducationSchoolId: t.procedure
    .input(type({ 'educationSchool-id': 'string', body: MicrosoftGraphEducationSchoolSchema }))
    .output(MicrosoftGraphEducationSchoolSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolIdAdministrativeUnit: t.procedure
    .input(
      type({
        'educationSchool-id': 'string',
        '$select?': type(
          "'id' | 'deletedDateTime' | 'description' | 'displayName' | 'visibility' | 'members' | 'scopedRoleMembers' | 'extensions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'members' | 'scopedRoleMembers' | 'extensions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAdministrativeUnitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationSchoolsEducationSchoolIdAdministrativeUnit: t.procedure
    .input(type({ 'educationSchool-id': 'string', body: MicrosoftGraphAdministrativeUnitSchema }))
    .output(MicrosoftGraphAdministrativeUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolIdClasses: t.procedure
    .input(
      type({
        'educationSchool-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'classCode',
            'classCode desc',
            'course',
            'course desc',
            'createdBy',
            'createdBy desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'externalId',
            'externalId desc',
            'externalName',
            'externalName desc',
            'externalSource',
            'externalSource desc',
            'externalSourceDetail',
            'externalSourceDetail desc',
            'grade',
            'grade desc',
            'mailNickname',
            'mailNickname desc',
            'term',
            'term desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'classCode',
            'course',
            'createdBy',
            'description',
            'displayName',
            'externalId',
            'externalName',
            'externalSource',
            'externalSourceDetail',
            'grade',
            'mailNickname',
            'term',
            'assignmentCategories',
            'assignmentDefaults',
            'assignments',
            'assignmentSettings',
            'group',
            'members',
            'schools',
            'teachers',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignmentCategories' | 'assignmentDefaults' | 'assignments' | 'assignmentSettings' | 'group' | 'members' | 'schools' | 'teachers'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationClassCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolIdClassesCount: t.procedure
    .input(type({ 'educationSchool-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolIdClassesRef: t.procedure
    .input(
      type({
        'educationSchool-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'classCode',
            'classCode desc',
            'course',
            'course desc',
            'createdBy',
            'createdBy desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'externalId',
            'externalId desc',
            'externalName',
            'externalName desc',
            'externalSource',
            'externalSource desc',
            'externalSourceDetail',
            'externalSourceDetail desc',
            'grade',
            'grade desc',
            'mailNickname',
            'mailNickname desc',
            'term',
            'term desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationSchoolsEducationSchoolIdClassesRef: t.procedure
    .input(type({ 'educationSchool-id': 'string', '@odata.id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationSchoolsEducationSchoolIdClassesEducationClassIdRef: t.procedure
    .input(
      type({ 'educationSchool-id': 'string', 'educationClass-id': 'string', '@id?': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolIdUsers: t.procedure
    .input(
      type({
        'educationSchool-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'relatedContacts',
            'relatedContacts desc',
            'accountEnabled',
            'accountEnabled desc',
            'assignedLicenses',
            'assignedLicenses desc',
            'assignedPlans',
            'assignedPlans desc',
            'businessPhones',
            'businessPhones desc',
            'createdBy',
            'createdBy desc',
            'department',
            'department desc',
            'displayName',
            'displayName desc',
            'externalSource',
            'externalSource desc',
            'externalSourceDetail',
            'externalSourceDetail desc',
            'givenName',
            'givenName desc',
            'mail',
            'mail desc',
            'mailingAddress',
            'mailingAddress desc',
            'mailNickname',
            'mailNickname desc',
            'middleName',
            'middleName desc',
            'mobilePhone',
            'mobilePhone desc',
            'officeLocation',
            'officeLocation desc',
            'onPremisesInfo',
            'onPremisesInfo desc',
            'passwordPolicies',
            'passwordPolicies desc',
            'passwordProfile',
            'passwordProfile desc',
            'preferredLanguage',
            'preferredLanguage desc',
            'primaryRole',
            'primaryRole desc',
            'provisionedPlans',
            'provisionedPlans desc',
            'refreshTokensValidFromDateTime',
            'refreshTokensValidFromDateTime desc',
            'residenceAddress',
            'residenceAddress desc',
            'showInAddressList',
            'showInAddressList desc',
            'student',
            'student desc',
            'surname',
            'surname desc',
            'teacher',
            'teacher desc',
            'usageLocation',
            'usageLocation desc',
            'userPrincipalName',
            'userPrincipalName desc',
            'userType',
            'userType desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'relatedContacts',
            'accountEnabled',
            'assignedLicenses',
            'assignedPlans',
            'businessPhones',
            'createdBy',
            'department',
            'displayName',
            'externalSource',
            'externalSourceDetail',
            'givenName',
            'mail',
            'mailingAddress',
            'mailNickname',
            'middleName',
            'mobilePhone',
            'officeLocation',
            'onPremisesInfo',
            'passwordPolicies',
            'passwordProfile',
            'preferredLanguage',
            'primaryRole',
            'provisionedPlans',
            'refreshTokensValidFromDateTime',
            'residenceAddress',
            'showInAddressList',
            'student',
            'surname',
            'teacher',
            'usageLocation',
            'userPrincipalName',
            'userType',
            'assignments',
            'rubrics',
            'classes',
            'schools',
            'taughtClasses',
            'user',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignments' | 'rubrics' | 'classes' | 'schools' | 'taughtClasses' | 'user'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolIdUsersCount: t.procedure
    .input(type({ 'educationSchool-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolIdUsersRef: t.procedure
    .input(
      type({
        'educationSchool-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'relatedContacts',
            'relatedContacts desc',
            'accountEnabled',
            'accountEnabled desc',
            'assignedLicenses',
            'assignedLicenses desc',
            'assignedPlans',
            'assignedPlans desc',
            'businessPhones',
            'businessPhones desc',
            'createdBy',
            'createdBy desc',
            'department',
            'department desc',
            'displayName',
            'displayName desc',
            'externalSource',
            'externalSource desc',
            'externalSourceDetail',
            'externalSourceDetail desc',
            'givenName',
            'givenName desc',
            'mail',
            'mail desc',
            'mailingAddress',
            'mailingAddress desc',
            'mailNickname',
            'mailNickname desc',
            'middleName',
            'middleName desc',
            'mobilePhone',
            'mobilePhone desc',
            'officeLocation',
            'officeLocation desc',
            'onPremisesInfo',
            'onPremisesInfo desc',
            'passwordPolicies',
            'passwordPolicies desc',
            'passwordProfile',
            'passwordProfile desc',
            'preferredLanguage',
            'preferredLanguage desc',
            'primaryRole',
            'primaryRole desc',
            'provisionedPlans',
            'provisionedPlans desc',
            'refreshTokensValidFromDateTime',
            'refreshTokensValidFromDateTime desc',
            'residenceAddress',
            'residenceAddress desc',
            'showInAddressList',
            'showInAddressList desc',
            'student',
            'student desc',
            'surname',
            'surname desc',
            'teacher',
            'teacher desc',
            'usageLocation',
            'usageLocation desc',
            'userPrincipalName',
            'userPrincipalName desc',
            'userType',
            'userType desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationSchoolsEducationSchoolIdUsersRef: t.procedure
    .input(type({ 'educationSchool-id': 'string', '@odata.id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationSchoolsEducationSchoolIdUsersEducationUserIdRef: t.procedure
    .input(type({ 'educationSchool-id': 'string', 'educationUser-id': 'string', '@id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsers: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'relatedContacts',
            'relatedContacts desc',
            'accountEnabled',
            'accountEnabled desc',
            'assignedLicenses',
            'assignedLicenses desc',
            'assignedPlans',
            'assignedPlans desc',
            'businessPhones',
            'businessPhones desc',
            'createdBy',
            'createdBy desc',
            'department',
            'department desc',
            'displayName',
            'displayName desc',
            'externalSource',
            'externalSource desc',
            'externalSourceDetail',
            'externalSourceDetail desc',
            'givenName',
            'givenName desc',
            'mail',
            'mail desc',
            'mailingAddress',
            'mailingAddress desc',
            'mailNickname',
            'mailNickname desc',
            'middleName',
            'middleName desc',
            'mobilePhone',
            'mobilePhone desc',
            'officeLocation',
            'officeLocation desc',
            'onPremisesInfo',
            'onPremisesInfo desc',
            'passwordPolicies',
            'passwordPolicies desc',
            'passwordProfile',
            'passwordProfile desc',
            'preferredLanguage',
            'preferredLanguage desc',
            'primaryRole',
            'primaryRole desc',
            'provisionedPlans',
            'provisionedPlans desc',
            'refreshTokensValidFromDateTime',
            'refreshTokensValidFromDateTime desc',
            'residenceAddress',
            'residenceAddress desc',
            'showInAddressList',
            'showInAddressList desc',
            'student',
            'student desc',
            'surname',
            'surname desc',
            'teacher',
            'teacher desc',
            'usageLocation',
            'usageLocation desc',
            'userPrincipalName',
            'userPrincipalName desc',
            'userType',
            'userType desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'relatedContacts',
            'accountEnabled',
            'assignedLicenses',
            'assignedPlans',
            'businessPhones',
            'createdBy',
            'department',
            'displayName',
            'externalSource',
            'externalSourceDetail',
            'givenName',
            'mail',
            'mailingAddress',
            'mailNickname',
            'middleName',
            'mobilePhone',
            'officeLocation',
            'onPremisesInfo',
            'passwordPolicies',
            'passwordProfile',
            'preferredLanguage',
            'primaryRole',
            'provisionedPlans',
            'refreshTokensValidFromDateTime',
            'residenceAddress',
            'showInAddressList',
            'student',
            'surname',
            'teacher',
            'usageLocation',
            'userPrincipalName',
            'userType',
            'assignments',
            'rubrics',
            'classes',
            'schools',
            'taughtClasses',
            'user',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignments' | 'rubrics' | 'classes' | 'schools' | 'taughtClasses' | 'user'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationUsers: t.procedure
    .input(MicrosoftGraphEducationUserSchema)
    .output(MicrosoftGraphEducationUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersMicrosoftGraphDelta: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$select?': type(
          type.enumerated(
            'id',
            'relatedContacts',
            'accountEnabled',
            'assignedLicenses',
            'assignedPlans',
            'businessPhones',
            'createdBy',
            'department',
            'displayName',
            'externalSource',
            'externalSourceDetail',
            'givenName',
            'mail',
            'mailingAddress',
            'mailNickname',
            'middleName',
            'mobilePhone',
            'officeLocation',
            'onPremisesInfo',
            'passwordPolicies',
            'passwordProfile',
            'preferredLanguage',
            'primaryRole',
            'provisionedPlans',
            'refreshTokensValidFromDateTime',
            'residenceAddress',
            'showInAddressList',
            'student',
            'surname',
            'teacher',
            'usageLocation',
            'userPrincipalName',
            'userType',
            'assignments',
            'rubrics',
            'classes',
            'schools',
            'taughtClasses',
            'user',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'relatedContacts',
            'relatedContacts desc',
            'accountEnabled',
            'accountEnabled desc',
            'assignedLicenses',
            'assignedLicenses desc',
            'assignedPlans',
            'assignedPlans desc',
            'businessPhones',
            'businessPhones desc',
            'createdBy',
            'createdBy desc',
            'department',
            'department desc',
            'displayName',
            'displayName desc',
            'externalSource',
            'externalSource desc',
            'externalSourceDetail',
            'externalSourceDetail desc',
            'givenName',
            'givenName desc',
            'mail',
            'mail desc',
            'mailingAddress',
            'mailingAddress desc',
            'mailNickname',
            'mailNickname desc',
            'middleName',
            'middleName desc',
            'mobilePhone',
            'mobilePhone desc',
            'officeLocation',
            'officeLocation desc',
            'onPremisesInfo',
            'onPremisesInfo desc',
            'passwordPolicies',
            'passwordPolicies desc',
            'passwordProfile',
            'passwordProfile desc',
            'preferredLanguage',
            'preferredLanguage desc',
            'primaryRole',
            'primaryRole desc',
            'provisionedPlans',
            'provisionedPlans desc',
            'refreshTokensValidFromDateTime',
            'refreshTokensValidFromDateTime desc',
            'residenceAddress',
            'residenceAddress desc',
            'showInAddressList',
            'showInAddressList desc',
            'student',
            'student desc',
            'surname',
            'surname desc',
            'teacher',
            'teacher desc',
            'usageLocation',
            'usageLocation desc',
            'userPrincipalName',
            'userPrincipalName desc',
            'userType',
            'userType desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type(BaseDeltaFunctionResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphEducationUserSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserId: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'relatedContacts',
            'accountEnabled',
            'assignedLicenses',
            'assignedPlans',
            'businessPhones',
            'createdBy',
            'department',
            'displayName',
            'externalSource',
            'externalSourceDetail',
            'givenName',
            'mail',
            'mailingAddress',
            'mailNickname',
            'middleName',
            'mobilePhone',
            'officeLocation',
            'onPremisesInfo',
            'passwordPolicies',
            'passwordProfile',
            'preferredLanguage',
            'primaryRole',
            'provisionedPlans',
            'refreshTokensValidFromDateTime',
            'residenceAddress',
            'showInAddressList',
            'student',
            'surname',
            'teacher',
            'usageLocation',
            'userPrincipalName',
            'userType',
            'assignments',
            'rubrics',
            'classes',
            'schools',
            'taughtClasses',
            'user',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignments' | 'rubrics' | 'classes' | 'schools' | 'taughtClasses' | 'user'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationUsersEducationUserId: t.procedure
    .input(type({ 'educationUser-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationUsersEducationUserId: t.procedure
    .input(type({ 'educationUser-id': 'string', body: MicrosoftGraphEducationUserSchema }))
    .output(MicrosoftGraphEducationUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignments: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'addedStudentAction',
            'addedStudentAction desc',
            'addToCalendarAction',
            'addToCalendarAction desc',
            'allowLateSubmissions',
            'allowLateSubmissions desc',
            'allowStudentsToAddResourcesToSubmission',
            'allowStudentsToAddResourcesToSubmission desc',
            'assignDateTime',
            'assignDateTime desc',
            'assignedDateTime',
            'assignedDateTime desc',
            'assignTo',
            'assignTo desc',
            'classId',
            'classId desc',
            'closeDateTime',
            'closeDateTime desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'displayName',
            'displayName desc',
            'dueDateTime',
            'dueDateTime desc',
            'feedbackResourcesFolderUrl',
            'feedbackResourcesFolderUrl desc',
            'grading',
            'grading desc',
            'instructions',
            'instructions desc',
            'lastModifiedBy',
            'lastModifiedBy desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'notificationChannelUrl',
            'notificationChannelUrl desc',
            'resourcesFolderUrl',
            'resourcesFolderUrl desc',
            'status',
            'status desc',
            'webUrl',
            'webUrl desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'addedStudentAction',
            'addToCalendarAction',
            'allowLateSubmissions',
            'allowStudentsToAddResourcesToSubmission',
            'assignDateTime',
            'assignedDateTime',
            'assignTo',
            'classId',
            'closeDateTime',
            'createdBy',
            'createdDateTime',
            'displayName',
            'dueDateTime',
            'feedbackResourcesFolderUrl',
            'grading',
            'instructions',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'notificationChannelUrl',
            'resourcesFolderUrl',
            'status',
            'webUrl',
            'categories',
            'resources',
            'rubric',
            'submissions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'categories' | 'resources' | 'rubric' | 'submissions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationUsersEducationUserIdAssignments: t.procedure
    .input(type({ 'educationUser-id': 'string', body: MicrosoftGraphEducationAssignmentSchema }))
    .output(MicrosoftGraphEducationAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsCount: t.procedure
    .input(type({ 'educationUser-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsMicrosoftGraphDelta: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$select?': type(
          type.enumerated(
            'id',
            'addedStudentAction',
            'addToCalendarAction',
            'allowLateSubmissions',
            'allowStudentsToAddResourcesToSubmission',
            'assignDateTime',
            'assignedDateTime',
            'assignTo',
            'classId',
            'closeDateTime',
            'createdBy',
            'createdDateTime',
            'displayName',
            'dueDateTime',
            'feedbackResourcesFolderUrl',
            'grading',
            'instructions',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'notificationChannelUrl',
            'resourcesFolderUrl',
            'status',
            'webUrl',
            'categories',
            'resources',
            'rubric',
            'submissions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'addedStudentAction',
            'addedStudentAction desc',
            'addToCalendarAction',
            'addToCalendarAction desc',
            'allowLateSubmissions',
            'allowLateSubmissions desc',
            'allowStudentsToAddResourcesToSubmission',
            'allowStudentsToAddResourcesToSubmission desc',
            'assignDateTime',
            'assignDateTime desc',
            'assignedDateTime',
            'assignedDateTime desc',
            'assignTo',
            'assignTo desc',
            'classId',
            'classId desc',
            'closeDateTime',
            'closeDateTime desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'displayName',
            'displayName desc',
            'dueDateTime',
            'dueDateTime desc',
            'feedbackResourcesFolderUrl',
            'feedbackResourcesFolderUrl desc',
            'grading',
            'grading desc',
            'instructions',
            'instructions desc',
            'lastModifiedBy',
            'lastModifiedBy desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'notificationChannelUrl',
            'notificationChannelUrl desc',
            'resourcesFolderUrl',
            'resourcesFolderUrl desc',
            'status',
            'status desc',
            'webUrl',
            'webUrl desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type(BaseDeltaFunctionResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphEducationAssignmentSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentId: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        'educationAssignment-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'addedStudentAction',
            'addToCalendarAction',
            'allowLateSubmissions',
            'allowStudentsToAddResourcesToSubmission',
            'assignDateTime',
            'assignedDateTime',
            'assignTo',
            'classId',
            'closeDateTime',
            'createdBy',
            'createdDateTime',
            'displayName',
            'dueDateTime',
            'feedbackResourcesFolderUrl',
            'grading',
            'instructions',
            'lastModifiedBy',
            'lastModifiedDateTime',
            'notificationChannelUrl',
            'resourcesFolderUrl',
            'status',
            'webUrl',
            'categories',
            'resources',
            'rubric',
            'submissions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'categories' | 'resources' | 'rubric' | 'submissions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentId: t.procedure
    .input(type({ 'educationUser-id': 'string', 'educationAssignment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationUsersEducationUserIdAssignmentsEducationAssignmentId: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        'educationAssignment-id': 'string',
        body: MicrosoftGraphEducationAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphEducationAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategories: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        'educationAssignment-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'displayName' | 'displayName desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'displayName'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEducationCategoryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategories: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        'educationAssignment-id': 'string',
        body: MicrosoftGraphEducationCategorySchema,
      }),
    )
    .output(MicrosoftGraphEducationCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategoriesCount: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        'educationAssignment-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategoriesRef: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        'educationAssignment-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'displayName' | 'displayName desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategoriesRef: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        'educationAssignment-id': 'string',
        '@odata.id?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategoriesMicrosoftGraphDelta:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type("'id' | 'displayName'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type("'id' | 'id desc' | 'displayName' | 'displayName desc'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseDeltaFunctionResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphEducationCategorySchema).or(type(type({})).or('null')),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategoriesEducationCategoryIdRef:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationCategory-id': 'string',
          '@id?': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdMicrosoftGraphPublish:
    t.procedure
      .input(type({ 'educationUser-id': 'string', 'educationAssignment-id': 'string' }))
      .output(type(MicrosoftGraphEducationAssignmentSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdMicrosoftGraphSetUpFeedbackResourcesFolder:
    t.procedure
      .input(type({ 'educationUser-id': 'string', 'educationAssignment-id': 'string' }))
      .output(type(MicrosoftGraphEducationAssignmentSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdMicrosoftGraphSetUpResourcesFolder:
    t.procedure
      .input(type({ 'educationUser-id': 'string', 'educationAssignment-id': 'string' }))
      .output(type(MicrosoftGraphEducationAssignmentSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResources: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        'educationAssignment-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'distributeForStudentWork' | 'distributeForStudentWork desc' | 'resource' | 'resource desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'distributeForStudentWork' | 'resource'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentResourceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResources: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        'educationAssignment-id': 'string',
        body: MicrosoftGraphEducationAssignmentResourceSchema,
      }),
    )
    .output(MicrosoftGraphEducationAssignmentResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResourcesCount: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        'educationAssignment-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationAssignmentResource-id': 'string',
          '$select?': type("'id' | 'distributeForStudentWork' | 'resource'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEducationAssignmentResourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationAssignmentResource-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationAssignmentResource-id': 'string',
          body: MicrosoftGraphEducationAssignmentResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationAssignmentResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        'educationAssignment-id': 'string',
        '$select?': type(
          "'id' | 'createdBy' | 'createdDateTime' | 'description' | 'displayName' | 'grading' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'levels' | 'qualities'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEducationRubricSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(type({ 'educationUser-id': 'string', 'educationAssignment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        'educationAssignment-id': 'string',
        body: MicrosoftGraphEducationRubricSchema,
      }),
    )
    .output(MicrosoftGraphEducationRubricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(type({ 'educationUser-id': 'string', 'educationAssignment-id': 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        'educationAssignment-id': 'string',
        '@odata.id?': 'string',
        '@odata.type?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(type({ 'educationUser-id': 'string', 'educationAssignment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissions: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        'educationAssignment-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'reassignedBy',
            'reassignedBy desc',
            'reassignedDateTime',
            'reassignedDateTime desc',
            'recipient',
            'recipient desc',
            'resourcesFolderUrl',
            'resourcesFolderUrl desc',
            'returnedBy',
            'returnedBy desc',
            'returnedDateTime',
            'returnedDateTime desc',
            'status',
            'status desc',
            'submittedBy',
            'submittedBy desc',
            'submittedDateTime',
            'submittedDateTime desc',
            'unsubmittedBy',
            'unsubmittedBy desc',
            'unsubmittedDateTime',
            'unsubmittedDateTime desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'reassignedBy' | 'reassignedDateTime' | 'recipient' | 'resourcesFolderUrl' | 'returnedBy' | 'returnedDateTime' | 'status' | 'submittedBy' | 'submittedDateTime' | 'unsubmittedBy' | 'unsubmittedDateTime' | 'outcomes' | 'resources' | 'submittedResources'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'outcomes' | 'resources' | 'submittedResources'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationSubmissionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissions: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        'educationAssignment-id': 'string',
        body: MicrosoftGraphEducationSubmissionSchema,
      }),
    )
    .output(MicrosoftGraphEducationSubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsCount: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        'educationAssignment-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          '$select?': type(
            "'id' | 'reassignedBy' | 'reassignedDateTime' | 'recipient' | 'resourcesFolderUrl' | 'returnedBy' | 'returnedDateTime' | 'status' | 'submittedBy' | 'submittedDateTime' | 'unsubmittedBy' | 'unsubmittedDateTime' | 'outcomes' | 'resources' | 'submittedResources'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'outcomes' | 'resources' | 'submittedResources'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          body: MicrosoftGraphEducationSubmissionSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReassign:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphEducationSubmissionSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReturn:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphEducationSubmissionSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSetUpResourcesFolder:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphEducationSubmissionSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSubmit:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphEducationSubmissionSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphUnsubmit:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphEducationSubmissionSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'lastModifiedBy' | 'lastModifiedBy desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id' | 'lastModifiedBy' | 'lastModifiedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEducationOutcomeCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          body: MicrosoftGraphEducationOutcomeSchema,
        }),
      )
      .output(MicrosoftGraphEducationOutcomeSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesCount:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationOutcome-id': 'string',
          '$select?': type("'id' | 'lastModifiedBy' | 'lastModifiedDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEducationOutcomeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationOutcome-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationOutcome-id': 'string',
          body: MicrosoftGraphEducationOutcomeSchema,
        }),
      )
      .output(MicrosoftGraphEducationOutcomeSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'assignmentResourceUrl' | 'assignmentResourceUrl desc' | 'resource' | 'resource desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id' | 'assignmentResourceUrl' | 'resource'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesCount:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationSubmissionResource-id': 'string',
          '$select?': type("'id' | 'assignmentResourceUrl' | 'resource'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationSubmissionResource-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationSubmissionResource-id': 'string',
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'assignmentResourceUrl' | 'assignmentResourceUrl desc' | 'resource' | 'resource desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id' | 'assignmentResourceUrl' | 'resource'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesCount:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationSubmissionResource-id': 'string',
          '$select?': type("'id' | 'assignmentResourceUrl' | 'resource'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationSubmissionResource-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        type({
          'educationUser-id': 'string',
          'educationAssignment-id': 'string',
          'educationSubmission-id': 'string',
          'educationSubmissionResource-id': 'string',
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdClasses: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'classCode',
            'classCode desc',
            'course',
            'course desc',
            'createdBy',
            'createdBy desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'externalId',
            'externalId desc',
            'externalName',
            'externalName desc',
            'externalSource',
            'externalSource desc',
            'externalSourceDetail',
            'externalSourceDetail desc',
            'grade',
            'grade desc',
            'mailNickname',
            'mailNickname desc',
            'term',
            'term desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'classCode',
            'course',
            'createdBy',
            'description',
            'displayName',
            'externalId',
            'externalName',
            'externalSource',
            'externalSourceDetail',
            'grade',
            'mailNickname',
            'term',
            'assignmentCategories',
            'assignmentDefaults',
            'assignments',
            'assignmentSettings',
            'group',
            'members',
            'schools',
            'teachers',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignmentCategories' | 'assignmentDefaults' | 'assignments' | 'assignmentSettings' | 'group' | 'members' | 'schools' | 'teachers'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationClassCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdClassesCount: t.procedure
    .input(type({ 'educationUser-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdClassesEducationClassId: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        'educationClass-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'classCode',
            'course',
            'createdBy',
            'description',
            'displayName',
            'externalId',
            'externalName',
            'externalSource',
            'externalSourceDetail',
            'grade',
            'mailNickname',
            'term',
            'assignmentCategories',
            'assignmentDefaults',
            'assignments',
            'assignmentSettings',
            'group',
            'members',
            'schools',
            'teachers',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignmentCategories' | 'assignmentDefaults' | 'assignments' | 'assignmentSettings' | 'group' | 'members' | 'schools' | 'teachers'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdRubrics: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'grading',
            'grading desc',
            'lastModifiedBy',
            'lastModifiedBy desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'levels',
            'levels desc',
            'qualities',
            'qualities desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdBy' | 'createdDateTime' | 'description' | 'displayName' | 'grading' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'levels' | 'qualities'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEducationRubricCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationUsersEducationUserIdRubrics: t.procedure
    .input(type({ 'educationUser-id': 'string', body: MicrosoftGraphEducationRubricSchema }))
    .output(MicrosoftGraphEducationRubricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdRubricsCount: t.procedure
    .input(type({ 'educationUser-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdRubricsEducationRubricId: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        'educationRubric-id': 'string',
        '$select?': type(
          "'id' | 'createdBy' | 'createdDateTime' | 'description' | 'displayName' | 'grading' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'levels' | 'qualities'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEducationRubricSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationUsersEducationUserIdRubricsEducationRubricId: t.procedure
    .input(type({ 'educationUser-id': 'string', 'educationRubric-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationUsersEducationUserIdRubricsEducationRubricId: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        'educationRubric-id': 'string',
        body: MicrosoftGraphEducationRubricSchema,
      }),
    )
    .output(MicrosoftGraphEducationRubricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdSchools: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'externalSource',
            'externalSource desc',
            'externalSourceDetail',
            'externalSourceDetail desc',
            'address',
            'address desc',
            'createdBy',
            'createdBy desc',
            'externalId',
            'externalId desc',
            'externalPrincipalId',
            'externalPrincipalId desc',
            'fax',
            'fax desc',
            'highestGrade',
            'highestGrade desc',
            'lowestGrade',
            'lowestGrade desc',
            'phone',
            'phone desc',
            'principalEmail',
            'principalEmail desc',
            'principalName',
            'principalName desc',
            'schoolNumber',
            'schoolNumber desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'description',
            'displayName',
            'externalSource',
            'externalSourceDetail',
            'address',
            'createdBy',
            'externalId',
            'externalPrincipalId',
            'fax',
            'highestGrade',
            'lowestGrade',
            'phone',
            'principalEmail',
            'principalName',
            'schoolNumber',
            'administrativeUnit',
            'classes',
            'users',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'administrativeUnit' | 'classes' | 'users'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationSchoolCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdSchoolsCount: t.procedure
    .input(type({ 'educationUser-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdSchoolsEducationSchoolId: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        'educationSchool-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'description',
            'displayName',
            'externalSource',
            'externalSourceDetail',
            'address',
            'createdBy',
            'externalId',
            'externalPrincipalId',
            'fax',
            'highestGrade',
            'lowestGrade',
            'phone',
            'principalEmail',
            'principalName',
            'schoolNumber',
            'administrativeUnit',
            'classes',
            'users',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'administrativeUnit' | 'classes' | 'users'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationSchoolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdTaughtClasses: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'classCode',
            'classCode desc',
            'course',
            'course desc',
            'createdBy',
            'createdBy desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'externalId',
            'externalId desc',
            'externalName',
            'externalName desc',
            'externalSource',
            'externalSource desc',
            'externalSourceDetail',
            'externalSourceDetail desc',
            'grade',
            'grade desc',
            'mailNickname',
            'mailNickname desc',
            'term',
            'term desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'classCode',
            'course',
            'createdBy',
            'description',
            'displayName',
            'externalId',
            'externalName',
            'externalSource',
            'externalSourceDetail',
            'grade',
            'mailNickname',
            'term',
            'assignmentCategories',
            'assignmentDefaults',
            'assignments',
            'assignmentSettings',
            'group',
            'members',
            'schools',
            'teachers',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignmentCategories' | 'assignmentDefaults' | 'assignments' | 'assignmentSettings' | 'group' | 'members' | 'schools' | 'teachers'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationClassCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdTaughtClassesCount: t.procedure
    .input(type({ 'educationUser-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdTaughtClassesEducationClassId: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        'educationClass-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'classCode',
            'course',
            'createdBy',
            'description',
            'displayName',
            'externalId',
            'externalName',
            'externalSource',
            'externalSourceDetail',
            'grade',
            'mailNickname',
            'term',
            'assignmentCategories',
            'assignmentDefaults',
            'assignments',
            'assignmentSettings',
            'group',
            'members',
            'schools',
            'teachers',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'assignmentCategories' | 'assignmentDefaults' | 'assignments' | 'assignmentSettings' | 'group' | 'members' | 'schools' | 'teachers'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEducationClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdUser: t.procedure
    .input(
      type({
        'educationUser-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'deletedDateTime',
            'accountEnabled',
            'ageGroup',
            'assignedLicenses',
            'assignedPlans',
            'authorizationInfo',
            'businessPhones',
            'city',
            'companyName',
            'consentProvidedForMinor',
            'country',
            'createdDateTime',
            'creationType',
            'department',
            'displayName',
            'employeeHireDate',
            'employeeId',
            'employeeLeaveDateTime',
            'employeeOrgData',
            'employeeType',
            'externalUserState',
            'externalUserStateChangeDateTime',
            'faxNumber',
            'givenName',
            'identities',
            'imAddresses',
            'isResourceAccount',
            'jobTitle',
            'lastPasswordChangeDateTime',
            'legalAgeGroupClassification',
            'licenseAssignmentStates',
            'mail',
            'mailNickname',
            'mobilePhone',
            'officeLocation',
            'onPremisesDistinguishedName',
            'onPremisesDomainName',
            'onPremisesExtensionAttributes',
            'onPremisesImmutableId',
            'onPremisesLastSyncDateTime',
            'onPremisesProvisioningErrors',
            'onPremisesSamAccountName',
            'onPremisesSecurityIdentifier',
            'onPremisesSyncEnabled',
            'onPremisesUserPrincipalName',
            'otherMails',
            'passwordPolicies',
            'passwordProfile',
            'postalCode',
            'preferredDataLocation',
            'preferredLanguage',
            'provisionedPlans',
            'proxyAddresses',
            'securityIdentifier',
            'showInAddressList',
            'signInSessionsValidFromDateTime',
            'state',
            'streetAddress',
            'surname',
            'usageLocation',
            'userPrincipalName',
            'userType',
            'mailboxSettings',
            'deviceEnrollmentLimit',
            'aboutMe',
            'birthday',
            'hireDate',
            'interests',
            'mySite',
            'pastProjects',
            'preferredName',
            'responsibilities',
            'schools',
            'skills',
            'appRoleAssignments',
            'createdObjects',
            'directReports',
            'licenseDetails',
            'manager',
            'memberOf',
            'oauth2PermissionGrants',
            'ownedDevices',
            'ownedObjects',
            'registeredDevices',
            'scopedRoleMemberOf',
            'transitiveMemberOf',
            'calendar',
            'calendarGroups',
            'calendars',
            'calendarView',
            'contactFolders',
            'contacts',
            'events',
            'inferenceClassification',
            'mailFolders',
            'messages',
            'outlook',
            'people',
            'drive',
            'drives',
            'followedSites',
            'extensions',
            'agreementAcceptances',
            'managedDevices',
            'managedAppRegistrations',
            'deviceManagementTroubleshootingEvents',
            'planner',
            'insights',
            'settings',
            'onenote',
            'photo',
            'photos',
            'activities',
            'onlineMeetings',
            'presence',
            'authentication',
            'chats',
            'joinedTeams',
            'teamwork',
            'todo',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          type.enumerated(
            '*',
            'appRoleAssignments',
            'createdObjects',
            'directReports',
            'licenseDetails',
            'manager',
            'memberOf',
            'oauth2PermissionGrants',
            'ownedDevices',
            'ownedObjects',
            'registeredDevices',
            'scopedRoleMemberOf',
            'transitiveMemberOf',
            'calendar',
            'calendarGroups',
            'calendars',
            'calendarView',
            'contactFolders',
            'contacts',
            'events',
            'inferenceClassification',
            'mailFolders',
            'messages',
            'outlook',
            'people',
            'drive',
            'drives',
            'followedSites',
            'extensions',
            'agreementAcceptances',
            'managedDevices',
            'managedAppRegistrations',
            'deviceManagementTroubleshootingEvents',
            'planner',
            'insights',
            'settings',
            'onenote',
            'photo',
            'photos',
            'activities',
            'onlineMeetings',
            'presence',
            'authentication',
            'chats',
            'joinedTeams',
            'teamwork',
            'todo',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
