import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ActivationResponseSchema = Type.Object(
  {
    end: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    info: Type.Optional(Type.String()),
    learnersCount: Type.Optional(
      Type.String({
        description: 'number of learners in the offering, excluding facilitators and coaches',
      }),
    ),
    metadata: Type.Optional(Type.Object({ rootContentId: Type.Optional(Type.String()) })),
    name: Type.Optional(Type.String()),
    start: Type.Optional(Type.String()),
  },
  { ref: 'ActivationResponse' },
)

export type ActivationResponse = Static<typeof ActivationResponseSchema>

export const ActivityAttemptOpenResponseFeedbackSchema = Type.Object(
  { facilitatorEmail: Type.Optional(Type.String()), text: Type.Optional(Type.String()) },
  { ref: 'ActivityAttemptOpenResponseFeedback' },
)

export type ActivityAttemptOpenResponseFeedback = Static<
  typeof ActivityAttemptOpenResponseFeedbackSchema
>

export const ActivityAttemptOpenResponseFilesSchema = Type.Object(
  {
    filename: Type.Optional(Type.String()),
    mimetype: Type.Optional(Type.String()),
    size: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'ActivityAttemptOpenResponseFiles' },
)

export type ActivityAttemptOpenResponseFiles = Static<typeof ActivityAttemptOpenResponseFilesSchema>

export const ActivityAttemptOpenResponseSchema = Type.Object(
  {
    activityId: Type.Optional(Type.String()),
    activityType: Type.Optional(Type.String()),
    feedback: Type.Optional(ActivityAttemptOpenResponseFeedbackSchema),
    learnerEmail: Type.Optional(Type.String()),
    offeringId: Type.Optional(Type.String()),
    responseText: Type.Optional(Type.String()),
    uploadedFiles: Type.Optional(ActivityAttemptOpenResponseFilesSchema),
  },
  { ref: 'ActivityAttemptOpenResponse' },
)

export type ActivityAttemptOpenResponse = Static<typeof ActivityAttemptOpenResponseSchema>

export const AssessmentSchema = Type.Object(
  {
    content: Type.Optional(Type.String()),
    dueDate: Type.Optional(Type.String({ format: 'date-time' })),
    markNumber: Type.Optional(Type.String({ minLength: 1 })),
    markType: Type.Optional(Type.String({ minLength: 1 })),
    openDate: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Assessment' },
)

export type Assessment = Static<typeof AssessmentSchema>

export const AssessmentGroupRequiredSchema = Type.Object(
  { title: Type.String({ minLength: 1 }) },
  { ref: 'AssessmentGroupRequired' },
)

export type AssessmentGroupRequired = Static<typeof AssessmentGroupRequiredSchema>

export const AssessmentGroupResponseSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    title: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'AssessmentGroupResponse' },
)

export type AssessmentGroupResponse = Static<typeof AssessmentGroupResponseSchema>

export const DocumentSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    filename: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    mimetype: Type.Optional(Type.String()),
    size: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'Document' },
)

export type Document = Static<typeof DocumentSchema>

export const ThemeResponseSchema = Type.Object(
  { filter: Type.Optional(Type.String()), numberOfQuestions: Type.Optional(Type.String()) },
  { ref: 'ThemeResponse' },
)

export type ThemeResponse = Static<typeof ThemeResponseSchema>

export const UserMetadataSchema = Type.Object(
  { tags: Type.Optional(Type.Array(Type.String())) },
  { ref: 'UserMetadata', additionalProperties: false },
)

export type UserMetadata = Static<typeof UserMetadataSchema>

export const UserProfileRequestSchema = Type.Object(
  { displayName: Type.Optional(Type.String()) },
  { ref: 'UserProfileRequest' },
)

export type UserProfileRequest = Static<typeof UserProfileRequestSchema>

export const UserSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ format: 'email', minLength: 1 })),
    firstName: Type.Optional(Type.String({ minLength: 1 })),
    lastName: Type.Optional(Type.String({ minLength: 1 })),
    metadata: Type.Optional(UserMetadataSchema),
    personId: Type.Optional(Type.String({ minLength: 1 })),
    profile: Type.Optional(UserProfileRequestSchema),
    sendInvite: Type.Optional(Type.Boolean({ default: true })),
  },
  { ref: 'User', additionalProperties: false },
)

export type User = Static<typeof UserSchema>

export const AssessmentPendingSubmissionSchema = Type.Object(
  {
    content: Type.Optional(Type.String()),
    documents: Type.Optional(Type.Array(DocumentSchema)),
    dueDate: Type.Optional(Type.String({ format: 'date-time' })),
    durationMinutes: Type.Optional(Type.Integer()),
    filename: Type.Optional(Type.String()),
    hidden: Type.Optional(Type.Boolean({ default: false })),
    id: Type.Optional(Type.String()),
    markNumber: Type.Optional(Type.String({ minLength: 1 })),
    markType: Type.Optional(Type.String({ minLength: 1 })),
    maxAttempts: Type.Optional(Type.Integer()),
    offeringId: Type.Optional(Type.String()),
    offeringName: Type.Optional(Type.String()),
    openDate: Type.Optional(Type.String({ format: 'date-time' })),
    pid: Type.Optional(Type.String()),
    points: Type.Optional(Type.String()),
    themes: Type.Optional(Type.Array(ThemeResponseSchema)),
    title: Type.Optional(Type.String()),
    totalQuestions: Type.Optional(Type.Integer()),
    totalThemes: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.String()),
    users: Type.Optional(Type.Array(UserSchema)),
  },
  { ref: 'AssessmentPendingSubmission' },
)

export type AssessmentPendingSubmission = Static<typeof AssessmentPendingSubmissionSchema>

export const AssessmentResponseSchema = Type.Object(
  {
    content: Type.Optional(Type.String()),
    documents: Type.Optional(Type.Array(DocumentSchema)),
    dueDate: Type.Optional(Type.String({ format: 'date-time' })),
    durationMinutes: Type.Optional(Type.Integer()),
    filename: Type.Optional(Type.String()),
    hidden: Type.Optional(Type.Boolean({ default: false })),
    id: Type.Optional(Type.String()),
    markNumber: Type.Optional(Type.String({ minLength: 1 })),
    markType: Type.Optional(Type.String({ minLength: 1 })),
    maxAttempts: Type.Optional(Type.Integer()),
    openDate: Type.Optional(Type.String({ format: 'date-time' })),
    pid: Type.Optional(Type.String()),
    points: Type.Optional(Type.String()),
    themes: Type.Optional(Type.Array(ThemeResponseSchema)),
    title: Type.Optional(Type.String()),
    totalQuestions: Type.Optional(Type.Integer()),
    totalThemes: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'AssessmentResponse' },
)

export type AssessmentResponse = Static<typeof AssessmentResponseSchema>

export const AssignmentMarkResponseSchema = Type.Object(
  {
    assessmentId: Type.Optional(Type.String()),
    assessmentItemDetails: Type.Optional(Type.String()),
    assessmentItemName: Type.Optional(Type.String()),
    courseName: Type.Optional(Type.String()),
    learnerEmail: Type.Optional(Type.String()),
    learnerFirstName: Type.Optional(Type.String()),
    learnerLastName: Type.Optional(Type.String()),
    learnerPersonId: Type.Optional(Type.String()),
    mark: Type.Optional(Type.String()),
    markFeedback: Type.Optional(Type.String()),
    markedBy: Type.Optional(Type.String()),
    markedByEvaluator: Type.Optional(Type.Boolean()),
    markedByFacilitator: Type.Optional(Type.Boolean()),
    markedByMarker: Type.Optional(Type.Boolean()),
    markedDateTime: Type.Optional(Type.String({ format: 'date-time' })),
    submissionDateTime: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'AssignmentMarkResponse' },
)

export type AssignmentMarkResponse = Static<typeof AssignmentMarkResponseSchema>

export const MarkFeedbackSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    feedback: Type.Optional(Type.String()),
    feedbackBy: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    mark: Type.Optional(Type.String()),
    markerId: Type.Optional(Type.String()),
  },
  { ref: 'MarkFeedback' },
)

export type MarkFeedback = Static<typeof MarkFeedbackSchema>

export const MarkSchema = Type.Object(
  {
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    feedback: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    mark: Type.Optional(Type.String()),
    markFeedback: Type.Optional(Type.Array(MarkFeedbackSchema)),
    markedBy: Type.Optional(Type.String()),
    markerId: Type.Optional(Type.String()),
  },
  { ref: 'Mark' },
)

export type Mark = Static<typeof MarkSchema>

export const AssignmentsSchema = Type.Object(
  {
    files: Type.Optional(Type.Array(DocumentSchema)),
    marks: Type.Optional(Type.Array(MarkSchema)),
    status: Type.Optional(Type.String()),
    submittedAt: Type.Optional(Type.String({ format: 'date-time' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Assignments' },
)

export type Assignments = Static<typeof AssignmentsSchema>

export const AwardedResponseSchema = Type.Object(
  {
    awarded: Type.Optional(Type.Boolean()),
    badgeId: Type.Optional(Type.String()),
    badgeUrl: Type.Optional(Type.String()),
  },
  { ref: 'AwardedResponse' },
)

export type AwardedResponse = Static<typeof AwardedResponseSchema>

export const BadgeExpirySchema = Type.Object(
  {
    expirationDate: Type.Optional(Type.String({ format: 'date-time' })),
    expires: Type.Optional(Type.Boolean()),
    expiryType: Type.Optional(Type.Union([Type.Literal('date'), Type.Literal('timeframe')])),
    timeframeAmount: Type.Optional(Type.Number()),
    timeframeUnit: Type.Optional(
      Type.Union([Type.Literal('days'), Type.Literal('months'), Type.Literal('years')]),
    ),
  },
  { ref: 'BadgeExpiry' },
)

export type BadgeExpiry = Static<typeof BadgeExpirySchema>

export const CriteriaSchema = Type.Object(
  {
    hasCompletedCourse: Type.Optional(Type.Boolean({ default: true })),
    hasPassedMandatoryAssessedQuizzes: Type.Optional(Type.Boolean({ default: true })),
  },
  { ref: 'Criteria' },
)

export type Criteria = Static<typeof CriteriaSchema>

export const OpenBadgeClassSchema = Type.Object(
  {
    criteria: Type.Optional(
      Type.Object({ narrative: Type.Optional(Type.String()) }, { additionalProperties: false }),
    ),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    image: Type.Optional(Type.String()),
    issuer: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'OpenBadgeClass' },
)

export type OpenBadgeClass = Static<typeof OpenBadgeClassSchema>

export const BadgeSchema = Type.Object(
  {
    badgeExpiry: Type.Optional(BadgeExpirySchema),
    badgeUrl: Type.Optional(Type.String()),
    criterias: Type.Optional(CriteriaSchema),
    description: Type.Optional(Type.String()),
    openBadge: Type.Optional(OpenBadgeClassSchema),
    title: Type.Optional(Type.String()),
  },
  { ref: 'Badge' },
)

export type Badge = Static<typeof BadgeSchema>

export const ChannelSchema = Type.Object(
  {
    group: Type.Optional(Type.Object({ autoAssign: Type.Optional(Type.Boolean()) })),
    groupDiscussion: Type.Optional(Type.Boolean()),
    isBroadcastOnly: Type.Optional(Type.Boolean()),
    privateSupport: Type.Optional(Type.Boolean()),
    title: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'Channel' },
)

export type Channel = Static<typeof ChannelSchema>

export const ChannelRequiredSchema = Type.Object(
  {
    isBroadcastOnly: Type.Optional(Type.Boolean({ default: false })),
    title: Type.String({ minLength: 1 }),
  },
  { ref: 'ChannelRequired' },
)

export type ChannelRequired = Static<typeof ChannelRequiredSchema>

export const ChannelResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    isBroadcastOnly: Type.Optional(Type.Boolean({ default: false })),
    title: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'ChannelResponse' },
)

export type ChannelResponse = Static<typeof ChannelResponseSchema>

export const ModeratorSchema = Type.Object(
  {
    avatarUrl: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
  },
  { ref: 'Moderator' },
)

export type Moderator = Static<typeof ModeratorSchema>

export const ModerationSchema = Type.Object(
  {
    isMuted: Type.Optional(Type.Boolean()),
    moderator: Type.Optional(ModeratorSchema),
    reason: Type.Optional(Type.String()),
  },
  { ref: 'Moderation' },
)

export type Moderation = Static<typeof ModerationSchema>

export const CommentSchema = Type.Object(
  {
    content: Type.Optional(Type.String()),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    email: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    isFacilitatorPost: Type.Optional(Type.Boolean()),
    moderation: Type.Optional(ModerationSchema),
    parentCommentId: Type.Optional(Type.String()),
    postId: Type.Optional(Type.String()),
  },
  { ref: 'Comment' },
)

export type Comment = Static<typeof CommentSchema>

export const LearningOutcomesSchema = Type.Object(
  { description: Type.Optional(Type.String()), id: Type.Optional(Type.String()) },
  { ref: 'LearningOutcomes' },
)

export type LearningOutcomes = Static<typeof LearningOutcomesSchema>

export const CourseMetaResponseSchema = Type.Object(
  {
    coverImageUrl: Type.Optional(Type.String()),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.String()),
    metadata: Type.Optional(
      Type.Object({
        category: Type.Optional(Type.String()),
        learning_outcomes: Type.Optional(Type.Array(LearningOutcomesSchema)),
        level: Type.Optional(Type.String()),
        rootContentId: Type.Optional(Type.String()),
        tags: Type.Optional(Type.Array(Type.String())),
        topic: Type.Optional(Type.String()),
      }),
    ),
    name: Type.Optional(Type.String()),
    tasksEnabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'CourseMetaResponse' },
)

export type CourseMetaResponse = Static<typeof CourseMetaResponseSchema>

export const CourseResponseSchema = Type.Object(
  {
    coverImageUrl: Type.Optional(Type.String()),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.String()),
    metadata: Type.Optional(
      Type.Object({ learning_outcomes: Type.Optional(Type.Array(LearningOutcomesSchema)) }),
    ),
    name: Type.Optional(Type.String()),
  },
  { ref: 'CourseResponse' },
)

export type CourseResponse = Static<typeof CourseResponseSchema>

export const DocumentResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    mimetype: Type.Optional(Type.String()),
    size: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'DocumentResponse' },
)

export type DocumentResponse = Static<typeof DocumentResponseSchema>

export const ErrorSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Object({ details: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
    ),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const InviteSchema = Type.Object(
  { url: Type.Optional(Type.String({ description: 'if sendInvite in request is false' })) },
  { ref: 'Invite' },
)

export type Invite = Static<typeof InviteSchema>

export const LearnerOfferingDatesSchema = Type.Object(
  { start: Type.Optional(Type.String({ format: 'date-time' })) },
  { ref: 'LearnerOfferingDates' },
)

export type LearnerOfferingDates = Static<typeof LearnerOfferingDatesSchema>

export const LearnerProgressResponseSchema = Type.Object(
  {
    completion: Type.Optional(Type.String()),
    courseId: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    lastLoggedInAt: Type.Optional(Type.String({ format: 'date-time' })),
    lastName: Type.Optional(Type.String()),
    personId: Type.Optional(Type.String()),
  },
  { ref: 'LearnerProgressResponse' },
)

export type LearnerProgressResponse = Static<typeof LearnerProgressResponseSchema>

export const OfferingProgressRowSchema = Type.Object(
  { completion: Type.Optional(Type.String()), id: Type.Optional(Type.String()) },
  { ref: 'OfferingProgressRow' },
)

export type OfferingProgressRow = Static<typeof OfferingProgressRowSchema>

export const LearnerResponseSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    offerings: Type.Optional(Type.Array(OfferingProgressRowSchema)),
    personId: Type.Optional(Type.String()),
  },
  { ref: 'LearnerResponse' },
)

export type LearnerResponse = Static<typeof LearnerResponseSchema>

export const OfferingSchema = Type.Object(
  {
    badge: Type.Optional(
      Type.Object(
        {
          badgeExpiry: Type.Optional(BadgeExpirySchema),
          description: Type.Optional(Type.String()),
          requiresApproval: Type.Optional(Type.Boolean()),
          title: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
    contentId: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'The identifier for a specific version of a course',
      }),
    ),
    description: Type.Optional(Type.String({ minLength: 1 })),
    earlyCloseOffDate: Type.Optional(Type.String({ format: 'date-time' })),
    end: Type.Optional(Type.String({ format: 'date-time' })),
    hasEarlyCloseOff: Type.Optional(Type.Boolean()),
    identifier: Type.Optional(Type.String()),
    isReadonly: Type.Optional(Type.Boolean()),
    metadata: Type.Optional(
      Type.Object(
        {
          category: Type.Optional(Type.String()),
          level: Type.Optional(Type.String()),
          tags: Type.Optional(Type.Array(Type.String())),
          topic: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
    name: Type.Optional(Type.String({ minLength: 1 })),
    overview: Type.Optional(Type.String()),
    rootContentId: Type.Optional(
      Type.String({
        description:
          'Every time a course is republished it is assigned a new contentId. rootContentId is the first original contentId associated with a course.',
      }),
    ),
    start: Type.Optional(Type.String({ format: 'date-time' })),
    trailerVideoUrl: Type.Optional(Type.String({ minLength: 1 })),
    useRelativeDates: Type.Optional(Type.Boolean()),
  },
  { ref: 'Offering' },
)

export type Offering = Static<typeof OfferingSchema>

export const OfferingActivitiesResponseSchema = Type.Object(
  {
    activityId: Type.Optional(Type.String()),
    time: Type.Optional(Type.Number({ description: 'expected minutes to complete' })),
    title: Type.Optional(Type.String()),
  },
  { ref: 'OfferingActivitiesResponse' },
)

export type OfferingActivitiesResponse = Static<typeof OfferingActivitiesResponseSchema>

export const OfferingMetadataSchema = Type.Object(
  {
    category: Type.Optional(Type.String()),
    level: Type.Optional(Type.String()),
    rootContentId: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String())),
    topic: Type.Optional(Type.String()),
  },
  { ref: 'OfferingMetadata', additionalProperties: false },
)

export type OfferingMetadata = Static<typeof OfferingMetadataSchema>

export const OfferingMetadataResponseSchema = Type.Object(
  {
    contentId: Type.Optional(Type.String({ minLength: 1 })),
    coverImageUrl: Type.Optional(Type.String({ minLength: 1 })),
    currency: Type.Optional(Type.String()),
    description: Type.Optional(Type.String({ minLength: 1 })),
    earlyCloseOffDate: Type.Optional(Type.String({ format: 'date-time' })),
    end: Type.Optional(Type.String({ format: 'date-time' })),
    enrollmentLimit: Type.Optional(Type.Number()),
    hasEarlyCloseOff: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String()),
    identifier: Type.Optional(Type.String()),
    isReadonly: Type.Optional(Type.Boolean()),
    metadata: Type.Optional(OfferingMetadataSchema),
    name: Type.Optional(Type.String({ minLength: 1 })),
    overview: Type.Optional(Type.String({ minLength: 1, description: 'content can contain html' })),
    price: Type.Optional(Type.Number()),
    start: Type.Optional(Type.String({ format: 'date-time' })),
    tasksEnabled: Type.Optional(Type.Boolean()),
    trailerVideoUrl: Type.Optional(Type.String({ minLength: 1 })),
    useRelativeDates: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'OfferingMetadataResponse' },
)

export type OfferingMetadataResponse = Static<typeof OfferingMetadataResponseSchema>

export const OfferingRequiredSchema = Type.Object(
  {
    badge: Type.Optional(
      Type.Object(
        {
          badgeExpiry: Type.Optional(BadgeExpirySchema),
          description: Type.Optional(Type.String()),
          requiresApproval: Type.Optional(Type.Boolean()),
          title: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
    contentId: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'The identifier for a specific version of a course',
      }),
    ),
    createDefaultChannels: Type.Optional(Type.Boolean({ default: false })),
    description: Type.Optional(Type.String({ minLength: 1 })),
    earlyCloseOffDate: Type.Optional(Type.String({ format: 'date-time' })),
    end: Type.Optional(Type.String({ format: 'date-time' })),
    hasEarlyCloseOff: Type.Optional(Type.Boolean()),
    identifier: Type.Optional(Type.String()),
    isReadonly: Type.Optional(Type.Boolean()),
    metadata: Type.Optional(
      Type.Object(
        {
          category: Type.Optional(Type.String()),
          level: Type.Optional(Type.String()),
          tags: Type.Optional(Type.Array(Type.String())),
          topic: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
    name: Type.Optional(Type.String({ minLength: 1 })),
    rootContentId: Type.Optional(
      Type.String({
        description:
          "Every time a course is republished it's assigned a new contentId. rootContentId is the first original contentId associated with a course.",
      }),
    ),
    start: Type.String({ format: 'date-time' }),
    trailerVideoUrl: Type.Optional(Type.String({ minLength: 1 })),
    useRelativeDates: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'OfferingRequired' },
)

export type OfferingRequired = Static<typeof OfferingRequiredSchema>

export const OfferingResponseSchema = Type.Object(
  {
    contentId: Type.Optional(Type.String({ minLength: 1 })),
    coverImageUrl: Type.Optional(Type.String({ minLength: 1 })),
    currency: Type.Optional(Type.String()),
    description: Type.Optional(Type.String({ minLength: 1 })),
    earlyCloseOffDate: Type.Optional(Type.String({ format: 'date-time' })),
    end: Type.Optional(Type.String({ format: 'date-time' })),
    enrollmentLimit: Type.Optional(Type.Number()),
    hasEarlyCloseOff: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String()),
    identifier: Type.Optional(Type.String()),
    isReadonly: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String({ minLength: 1 })),
    price: Type.Optional(Type.Number()),
    start: Type.Optional(Type.String({ format: 'date-time' })),
    tasksEnabled: Type.Optional(Type.Boolean()),
    trailerVideoUrl: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'OfferingResponse' },
)

export type OfferingResponse = Static<typeof OfferingResponseSchema>

export const OfferingUserSchema = Type.Object(
  {
    email: Type.String({ minLength: 1 }),
    firstName: Type.Optional(Type.String({ minLength: 1 })),
    isFacilitator: Type.Optional(Type.Boolean({ default: false })),
    isMarker: Type.Optional(Type.Boolean({ default: false })),
    isReadonly: Type.Optional(Type.Boolean({ default: false })),
    lastName: Type.Optional(Type.String({ minLength: 1 })),
    metadata: Type.Optional(UserMetadataSchema),
    personId: Type.Optional(Type.String({ minLength: 1 })),
    profile: Type.Optional(UserProfileRequestSchema),
    sendInvite: Type.Optional(Type.Boolean({ default: true })),
    sendNotificationEmail: Type.Optional(Type.Boolean({ default: true })),
  },
  { ref: 'OfferingUser', additionalProperties: false },
)

export type OfferingUser = Static<typeof OfferingUserSchema>

export const OfferingUserAddResponseSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ minLength: 1 })),
    firstName: Type.Optional(Type.String({ minLength: 1 })),
    invite: Type.Optional(InviteSchema),
    isFacilitator: Type.Optional(Type.Boolean({ default: false })),
    isMarker: Type.Optional(Type.Boolean({ default: false })),
    isReadonly: Type.Optional(Type.Boolean({ default: false })),
    lastName: Type.Optional(Type.String({ minLength: 1 })),
    metadata: Type.Optional(UserMetadataSchema),
    personId: Type.Optional(Type.String({ minLength: 1 })),
    profile: Type.Optional(UserProfileRequestSchema),
    sendInvite: Type.Optional(Type.Boolean({ default: true })),
    sendNotificationEmail: Type.Optional(Type.Boolean({ default: true })),
  },
  { ref: 'OfferingUserAddResponse' },
)

export type OfferingUserAddResponse = Static<typeof OfferingUserAddResponseSchema>

export const UserProfileSchema = Type.Object(
  { displayName: Type.Optional(Type.String()), mobile: Type.Optional(Type.String()) },
  { ref: 'UserProfile' },
)

export type UserProfile = Static<typeof UserProfileSchema>

export const OfferingUserResponseSchema = Type.Object(
  {
    avatarUrl: Type.Optional(Type.String()),
    email: Type.Optional(Type.String({ format: 'email', minLength: 1 })),
    evaluatedBy: Type.Optional(Type.Array(Type.String())),
    evaluates: Type.Optional(Type.Array(Type.String())),
    firstName: Type.Optional(Type.String({ minLength: 1 })),
    id: Type.Optional(Type.String()),
    isFacilitator: Type.Optional(Type.Boolean({ default: false })),
    isMarker: Type.Optional(Type.Boolean({ default: false })),
    isReadonly: Type.Optional(Type.Boolean({ default: false })),
    lastName: Type.Optional(Type.String({ minLength: 1 })),
    markedBy: Type.Optional(Type.Array(Type.String())),
    marks: Type.Optional(Type.Array(Type.String())),
    personId: Type.Optional(Type.String({ minLength: 1 })),
    profile: Type.Optional(UserProfileSchema),
  },
  { ref: 'OfferingUserResponse' },
)

export type OfferingUserResponse = Static<typeof OfferingUserResponseSchema>

export const OrgRequestSchema = Type.Object(
  { id: Type.Optional(Type.String()), name: Type.String() },
  { ref: 'OrgRequest' },
)

export type OrgRequest = Static<typeof OrgRequestSchema>

export const OrgResponseSchema = Type.Object(
  { id: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'OrgResponse' },
)

export type OrgResponse = Static<typeof OrgResponseSchema>

export const PortfolioActivationsSchema = Type.Object(
  {
    contentId: Type.Optional(Type.String()),
    end: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.String()),
    info: Type.Optional(Type.String()),
    learnersCount: Type.Optional(
      Type.Number({
        description: 'number of learners in the offering, excluding facilitators and coaches',
      }),
    ),
    metadata: Type.Optional(Type.Object({ rootContentId: Type.Optional(Type.String()) })),
    name: Type.Optional(Type.String()),
    start: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'PortfolioActivations' },
)

export type PortfolioActivations = Static<typeof PortfolioActivationsSchema>

export const PortfolioLicenseResponseSchema = Type.Object(
  { licenses: Type.Optional(Type.Array(Type.String())), owner: Type.Optional(Type.String()) },
  { ref: 'PortfolioLicenseResponse' },
)

export type PortfolioLicenseResponse = Static<typeof PortfolioLicenseResponseSchema>

export const PortfolioMetadataSchema = Type.Object(
  {
    category: Type.Optional(Type.String()),
    level: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Array(Type.String())),
    topic: Type.Optional(Type.String()),
  },
  { ref: 'PortfolioMetadata', additionalProperties: false },
)

export type PortfolioMetadata = Static<typeof PortfolioMetadataSchema>

export const PulseMCQOptionSchema = Type.Object(
  { option: Type.Optional(Type.String()), value: Type.Optional(Type.Boolean()) },
  { ref: 'PulseMCQOption' },
)

export type PulseMCQOption = Static<typeof PulseMCQOptionSchema>

export const PulseSpatialOptionSchema = Type.Object(
  { option: Type.Optional(Type.String()), value: Type.Optional(Type.Number()) },
  { ref: 'PulseSpatialOption' },
)

export type PulseSpatialOption = Static<typeof PulseSpatialOptionSchema>

export const PulseAnswerSchema = Type.Object(
  {
    multiChoiceAnswer: Type.Optional(Type.Array(PulseMCQOptionSchema)),
    spatialAnswer: Type.Optional(Type.Array(PulseSpatialOptionSchema)),
    textAnswer: Type.Optional(Type.String()),
  },
  { ref: 'PulseAnswer' },
)

export type PulseAnswer = Static<typeof PulseAnswerSchema>

export const PulseResponseSchema = Type.Object(
  {
    learnerFirstName: Type.Optional(Type.String()),
    learnerId: Type.Optional(Type.String()),
    learnerLastName: Type.Optional(Type.String()),
    pulseBaseId: Type.Optional(Type.String()),
    pulseInstanceId: Type.Optional(Type.String()),
    pulseQuestion: Type.Optional(Type.String()),
    pulseRunDurationMinutes: Type.Optional(Type.Integer()),
    pulseRunStart: Type.Optional(Type.String({ format: 'date-time' })),
    pulseType: Type.Optional(Type.String()),
    response: Type.Optional(PulseAnswerSchema),
    responseTime: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'PulseResponse' },
)

export type PulseResponse = Static<typeof PulseResponseSchema>

export const QuizMarkResponseSchema = Type.Object(
  {
    attempts: Type.Optional(Type.Integer()),
    lastAttemptAt: Type.Optional(Type.String({ format: 'date-time' })),
    learnerEmail: Type.Optional(Type.String()),
    learnerFullname: Type.Optional(Type.String()),
    learnerPersonId: Type.Optional(Type.String()),
    mark: Type.Optional(Type.String()),
    quizId: Type.Optional(Type.String()),
    quizTitle: Type.Optional(Type.String()),
  },
  { ref: 'QuizMarkResponse' },
)

export type QuizMarkResponse = Static<typeof QuizMarkResponseSchema>

export const RevokedResponseSchema = Type.Object(
  {
    badgeId: Type.Optional(Type.String()),
    badgeUrl: Type.Optional(Type.String()),
    revocationReason: Type.Optional(Type.String()),
    revoked: Type.Optional(Type.Boolean()),
  },
  { ref: 'RevokedResponse' },
)

export type RevokedResponse = Static<typeof RevokedResponseSchema>

export const SocialNotesResponseSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    pageId: Type.Optional(Type.String()),
    personId: Type.Optional(Type.String()),
    'social-note-content': Type.Optional(Type.String()),
    'social-note-paragraphId': Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
  },
  { ref: 'SocialNotesResponse' },
)

export type SocialNotesResponse = Static<typeof SocialNotesResponseSchema>

export const SubmissionMarkResponseSchema = Type.Object(
  {
    assessmentId: Type.Optional(Type.String()),
    assessmentItemDetails: Type.Optional(Type.String()),
    assessmentItemName: Type.Optional(Type.String()),
    courseName: Type.Optional(Type.String()),
    files: Type.Optional(Type.Array(DocumentSchema)),
    html: Type.Optional(Type.String()),
    learnerEmail: Type.Optional(Type.String()),
    learnerFirstName: Type.Optional(Type.String()),
    learnerLastName: Type.Optional(Type.String()),
    learnerPersonId: Type.Optional(Type.String()),
    marks: Type.Optional(Type.Array(MarkSchema)),
    status: Type.Optional(Type.String()),
    submissionDateTime: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'SubmissionMarkResponse' },
)

export type SubmissionMarkResponse = Static<typeof SubmissionMarkResponseSchema>

export const SuspendedRequestSchema = Type.Object(
  { suspended: Type.Optional(Type.Boolean()) },
  { ref: 'SuspendedRequest' },
)

export type SuspendedRequest = Static<typeof SuspendedRequestSchema>

export const TransferRequestSchema = Type.Object(
  {
    fromOfferingId: Type.Optional(Type.String()),
    sendInvite: Type.Optional(Type.Boolean()),
    toOfferingId: Type.Optional(Type.String()),
  },
  { ref: 'TransferRequest' },
)

export type TransferRequest = Static<typeof TransferRequestSchema>

export const UnitReactionsFeedbackSchema = Type.Object(
  { 'thumbs-down': Type.Optional(Type.Number()), 'thumbs-up': Type.Optional(Type.Number()) },
  { ref: 'UnitReactionsFeedback' },
)

export type UnitReactionsFeedback = Static<typeof UnitReactionsFeedbackSchema>

export const UnitReactionsAnalyticsResponseSchema = Type.Object(
  { feedback: Type.Optional(UnitReactionsFeedbackSchema), pageId: Type.Optional(Type.Boolean()) },
  { ref: 'UnitReactionsAnalyticsResponse' },
)

export type UnitReactionsAnalyticsResponse = Static<typeof UnitReactionsAnalyticsResponseSchema>

export const UserBadgeSchema = Type.Object(
  {
    awardedAt: Type.Optional(Type.String({ format: 'date-time' })),
    badgeExpiry: Type.Optional(
      Type.Object({
        expirationDate: Type.Optional(Type.String({ format: 'date-time' })),
        expires: Type.Optional(Type.Boolean()),
      }),
    ),
    badgeUrl: Type.Optional(Type.String()),
    criterias: Type.Optional(CriteriaSchema),
    description: Type.Optional(Type.String()),
    offeringId: Type.Optional(Type.String()),
    openBadge: Type.Optional(OpenBadgeClassSchema),
    title: Type.Optional(Type.String()),
  },
  { ref: 'UserBadge' },
)

export type UserBadge = Static<typeof UserBadgeSchema>

export const UserPermissionSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    isBuilder: Type.Optional(Type.Boolean()),
    isReviewer: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'UserPermission' },
)

export type UserPermission = Static<typeof UserPermissionSchema>

export const UserResponseSchema = Type.Object(
  {
    avatarUrl: Type.Optional(Type.String()),
    email: Type.Optional(Type.String({ format: 'email', minLength: 1 })),
    firstAccessAt: Type.Optional(Type.String({ format: 'date-time' })),
    firstName: Type.Optional(Type.String({ minLength: 1 })),
    id: Type.Optional(Type.String()),
    invite: Type.Optional(InviteSchema),
    lastAccessAt: Type.Optional(Type.String({ format: 'date-time' })),
    lastName: Type.Optional(Type.String({ minLength: 1 })),
    metadata: Type.Optional(UserMetadataSchema),
    personId: Type.Optional(Type.String({ minLength: 1 })),
    profile: Type.Optional(UserProfileSchema),
  },
  { ref: 'UserResponse' },
)

export type UserResponse = Static<typeof UserResponseSchema>

export const HttpPostSchema = Type.Object(
  {
    attachments: Type.Optional(Type.Array(DocumentResponseSchema)),
    content: Type.Optional(Type.String()),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    email: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    isFacilitatorPost: Type.Optional(Type.Boolean()),
    moderation: Type.Optional(ModerationSchema),
    title: Type.Optional(Type.String()),
  },
  { ref: 'httpPost' },
)

export type HttpPost = Static<typeof HttpPostSchema>

export const AssessmentIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const BadgeIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ChannelIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EvaluatorEmailParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'email' })),
)
export const ExternalCourseIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const GroupIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[0-9a-fA-F]{24}$' })),
)
export const OfferingIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PermissionNameParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('builder'), Type.Literal('manager')])),
)
export const RootContentIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SectionIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SubmissionIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TaskIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserEmailParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'email' })))

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const AccessDeniedErrorResponse = {
  content: {
    'application/json': {
      example: {
        details: 'You are not allowed to access this resource',
        name: 'AccessDeniedError',
      },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'You are not allowed to access this resource.',
}
export const InvalidContentErrorResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'You need to specify content_id or rootContentId.',
}
export const NotAuthorizedErrorResponse = {
  content: {
    'application/json': {
      example: { details: 'No authorization token was found.', name: 'NotAuthorizedError' },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'No authorization token was found.',
}
export const NotImplementedErrorResponse = {
  content: {
    'application/json': {
      example: { details: 'The endpoint is not implemented.', name: 'NotImplementedError' },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Endpoint Not Implemented',
}
export const ObjectNotFoundErrorResponse = {
  content: {
    'application/json': {
      example: { details: 'The content badcontentId was not found.', name: 'ObjectNotFoundError' },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Not Found',
}
export const RouteNotFoundErrorResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Invalid path.',
}
export const ServerErrorResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: "We're sorry, but something went wrong.",
}
export const TooManyRequestsErrorResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Request rate is too large.',
}

export const ApiValidationErrorExample = {
  summary: 'API validation error',
  value: { details: 'invalid $filter parameter.', name: 'ApiValidationError' },
}
export const AssessmentNotSubmittedErrorExample = {
  summary: 'the specified user has not submitted an assessment',
  value: {
    details: 'The user alex.doe@test.te has not submitted assessment as1.',
    name: 'AssessmentNotSubmittedError',
  },
}
export const ContentDoNotMatchErrorExample = {
  summary:
    'The specified content needs to be the same in order to perform the requested operation.',
  value: {
    details: 'contentId needs to be the same in order to perform the requested operation.',
    name: 'ContentDoNotMatchError',
  },
}
export const IncompatibleParametersErrorExample = {
  summary: 'Two properties in the request contains incompatible values with each other',
  value: { details: 'A cannot be B when C is D', name: 'IncompatibleParametersError' },
}
export const InvalidChannelPropertiesErrorExample = {
  summary:
    'A channel can only have one of these properties set as true: groupDiscussion, isBroadcastOnly or privateSupport',
  value: {
    details:
      'A channel can only have one of these properties set as true: groupDiscussion, isBroadcastOnly or privateSupport',
    name: 'InvalidChannelPropertiesError',
  },
}
export const InvalidContentErrorExample = {
  summary: 'You need to specify content_id or rootContentId.',
  value: {
    details: 'You need to specify content_id or rootContentId.',
    name: 'InvalidContentError',
  },
}
export const InvalidGroupChannelErrorExample = {
  summary: 'Specified channel is not a group discussion channel.',
  value: {
    details: 'Channel channel1 is not a group discussion channel.',
    name: 'InvalidGroupChannelError',
  },
}
export const InvalidObjectIdErrorExample = {
  summary: 'The user has been suspended.',
  value: {
    details: "The specified task id has an invalid value '1111'.",
    name: 'InvalidObjectIdError',
  },
}
export const InvalidParameterErrorExample = {
  summary: 'the specified source object already exists in the target object',
  value: {
    details:
      "The specified parameter file.mimetype (image mimetype) has an invalid value \\'text/plain\\'.",
    name: 'InvalidParameterError',
  },
}
export const InvalidSourceAndTargetErrorExample = {
  summary: 'Source and target offerings cannot be the same.',
  value: {
    details: 'Source and target offerings cannot be the same.',
    name: 'InvalidSourceAndTargetError',
  },
}
export const MissingInfoErrorExample = {
  summary: 'Specified info is missing.',
  value: { details: "The field 'Offering Badge' is missing or invalid.", name: 'MissingInfoError' },
}
export const MultipleObjectsErrorExample = {
  summary: 'The specified object has multiple properties of which should have only one',
  value: {
    details: 'There are multiple permission with value true (isBuilder | isReviewer).',
    name: 'ObjectIsNotError',
  },
}
export const ObjectAlreadyIsErrorExample = {
  summary: 'The specified object already has a property',
  value: {
    details: 'The user john.doe@test.te is already a manager.',
    name: 'ObjectAlreadyIsError',
  },
}
export const ObjectExistsErrorExample = {
  summary: 'the specified source object already exists in the target object',
  value: {
    details: 'The badge already exists in the offering OFFERING ID.',
    name: 'ObjectExistsError',
  },
}
export const ObjectInvalidPropertyErrorExample = {
  summary: 'the specified source object already exists in the target object',
  value: {
    details: 'The A property B is invalid. Expected value: C',
    name: 'ObjectInvalidPropertyError',
  },
}
export const ObjectIsNotErrorExample = {
  summary: 'the specified object is not of the specified type',
  value: { details: 'The user john.doe@test.te is not a builder.', name: 'ObjectIsNotError' },
}
export const ObjectNotFoundErrorExample = {
  summary: 'a referenced object is not found',
  value: { details: 'The content badcontentId was not found.', name: 'ObjectNotFoundError' },
}
export const OfferingIncompatibleDatesErrorExample = {
  summary: 'The specified offering has relative dates enabled. Absolute task dates can not be set.',
  value: {
    details:
      'The specified offering has relative dates enabled. Absolute task dates can not be set.',
    name: 'OfferingIncompatibleDatesError',
  },
}
export const SchemaAdditionalPropertiesErrorExample = {
  summary: 'The request body should not have extra properties',
  value: { details: 'should NOT have additional properties', name: 'SchemaValidationError' },
}
export const SchemaAllowedValuesErrorExample = {
  summary: 'should be equal to one of the allowed values',
  value: {
    details: '[PARAMETER_NAME] PARAMETER_VALUE should be equal to one of the allowed values a, b',
    name: 'SchemaValidationError',
  },
}
export const SchemaEmailErrorExample = {
  summary: 'Parameter should be a valid e-mail',
  value: {
    details: 'PARAMETER_NAME PARAMETER_VALUE should match format "email".',
    name: 'SchemaValidationError',
  },
}
export const SchemaFormatErrorExample = {
  summary: 'should match specific format',
  value: {
    details: 'PARAMETER_NAME PARAMETER_VALUE should match format "example"',
    name: 'SchemaValidationError',
  },
}
export const SchemaMediaErrorExample = {
  summary: 'unsupported media type in the content-type header',
  value: { details: 'unsupported media type application/json', name: 'SchemaValidationError' },
}
export const SchemaMinLengthErrorExample = {
  summary: 'should be longer than the minimum required',
  value: {
    details: '[PARAMETER_NAME] PARAMETER_VALUE should NOT be shorter than 3 characters',
    name: 'SchemaValidationError',
  },
}
export const SchemaQueryErrorExample = {
  summary: 'Unknown query parameter',
  value: {
    details: "[PARAMETER_NAME] PARAMETER_VALUE Unknown query parameter 'example'",
    name: 'SchemaValidationError',
  },
}
export const SchemaRequiredErrorExample = {
  summary: 'should have a specific required property',
  value: { details: "should have required property 'example'", name: 'SchemaValidationError' },
}
export const SchemaTypeErrorExample = {
  summary: 'should be of a specific type',
  value: {
    details: '[PARAMETER_NAME] PARAMETER_VALUE should be string',
    name: 'SchemaValidationError',
  },
}
export const TextPatternErrorExample = {
  summary: 'Text pattern must be a minimum of n characters in length.',
  value: {
    details: 'Text pattern must be a minimum of 3 characters in length.',
    name: 'TextPatternError',
  },
}
export const UserDoesNotHaveBadgeErrorExample = {
  summary: 'The specified user does not have a badge in the specified offering',
  value: {
    details: 'The user A has not been awarded a badge in the offering B.',
    name: 'UserDoesNotHaveBadgeError',
  },
}
export const UserNotInChannelErrorExample = {
  summary: 'Specified user is not in the channel.',
  value: {
    details: 'The user john.doe@test.te is not a learner in the channel -MEF8kFyURUr6_CZ4IXD.',
    name: 'UserNotInChannelError',
  },
}
export const UserNotInOfferingErrorExample = {
  summary: 'Specified user is not in the offering.',
  value: {
    details: 'The user john.doe@test.te is not a learner in the offering -MEF8kFyURUr6_CZ4IXD.',
    name: 'UserNotInOfferingError',
  },
}
export const UserSuspendedErrorExample = {
  summary: 'The user has been suspended.',
  value: { details: 'The user (john.doe@test.te) has been suspended.', name: 'UserSuspendedError' },
}
export const ValidationAllowTasksErrorExample = {
  summary: 'The specified parameter offeringId does not have tasks enabled',
  value: {
    details:
      "The specified parameter offeringId has an invalid value 'The specified parameter offeringId does not have tasks enabled'.",
    name: 'ValidationError',
  },
}
export const ValidationErrorExample = {
  summary: 'The specified parameter dueDate has an invalid value',
  value: {
    details:
      'The specified parameter dueDate has an invalid value "Thu Apr 16 2020 19:15:00 GMT-0300 is before the openDate".',
    name: 'ValidationError',
  },
}
export const ValidationTaskNotInOfferingErrorExample = {
  summary: 'The specified parameter taskId is not in the offering',
  value: {
    details:
      "The specified parameter taskId has an invalid value 'The specified parameter taskId is not in the offering'.",
    name: 'ValidationError',
  },
}
