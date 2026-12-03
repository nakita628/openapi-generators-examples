import { t } from 'elysia'

export const ActivationResponseSchema = t.Object({
  end: t.Optional(t.String()),
  id: t.Optional(t.String()),
  info: t.Optional(t.String()),
  learnersCount: t.Optional(
    t.String({
      description: 'number of learners in the offering, excluding facilitators and coaches',
    }),
  ),
  metadata: t.Optional(t.Object({ rootContentId: t.Optional(t.String()) })),
  name: t.Optional(t.String()),
  start: t.Optional(t.String()),
})

export const ActivityAttemptOpenResponseFeedbackSchema = t.Object({
  facilitatorEmail: t.Optional(t.String()),
  text: t.Optional(t.String()),
})

export const ActivityAttemptOpenResponseFilesSchema = t.Object({
  filename: t.Optional(t.String()),
  mimetype: t.Optional(t.String()),
  size: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const ActivityAttemptOpenResponseSchema = t.Object({
  activityId: t.Optional(t.String()),
  activityType: t.Optional(t.String()),
  feedback: t.Optional(ActivityAttemptOpenResponseFeedbackSchema),
  learnerEmail: t.Optional(t.String()),
  offeringId: t.Optional(t.String()),
  responseText: t.Optional(t.String()),
  uploadedFiles: t.Optional(ActivityAttemptOpenResponseFilesSchema),
})

export const AssessmentSchema = t.Object({
  content: t.Optional(t.String()),
  dueDate: t.Optional(t.Date()),
  markNumber: t.Optional(t.String({ minLength: 1 })),
  markType: t.Optional(t.String({ minLength: 1 })),
  openDate: t.Optional(t.Date()),
})

export const AssessmentGroupRequiredSchema = t.Object({ title: t.String({ minLength: 1 }) })

export const AssessmentGroupResponseSchema = t.Object({
  createdAt: t.Optional(t.String()),
  id: t.Optional(t.String()),
  title: t.Optional(t.String({ minLength: 1 })),
})

export const DocumentSchema = t.Object({
  createdAt: t.Optional(t.Date()),
  filename: t.Optional(t.String()),
  id: t.Optional(t.String()),
  mimetype: t.Optional(t.String()),
  size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  url: t.Optional(t.String()),
})

export const ThemeResponseSchema = t.Object({
  filter: t.Optional(t.String()),
  numberOfQuestions: t.Optional(t.String()),
})

export const UserMetadataSchema = t.Object(
  { tags: t.Optional(t.Array(t.String())) },
  { additionalProperties: false },
)

export const UserProfileRequestSchema = t.Object({ displayName: t.Optional(t.String()) })

export const UserSchema = t.Object(
  {
    email: t.Optional(t.String({ format: 'email', minLength: 1 })),
    firstName: t.Optional(t.String({ minLength: 1 })),
    lastName: t.Optional(t.String({ minLength: 1 })),
    metadata: t.Optional(UserMetadataSchema),
    personId: t.Optional(t.String({ minLength: 1 })),
    profile: t.Optional(UserProfileRequestSchema),
    sendInvite: t.Optional(t.Boolean({ default: true })),
  },
  { additionalProperties: false },
)

export const AssessmentPendingSubmissionSchema = t.Object({
  content: t.Optional(t.String()),
  documents: t.Optional(t.Array(DocumentSchema)),
  dueDate: t.Optional(t.Date()),
  durationMinutes: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  filename: t.Optional(t.String()),
  hidden: t.Optional(t.Boolean({ default: false })),
  id: t.Optional(t.String()),
  markNumber: t.Optional(t.String({ minLength: 1 })),
  markType: t.Optional(t.String({ minLength: 1 })),
  maxAttempts: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  offeringId: t.Optional(t.String()),
  offeringName: t.Optional(t.String()),
  openDate: t.Optional(t.Date()),
  pid: t.Optional(t.String()),
  points: t.Optional(t.String()),
  themes: t.Optional(t.Array(ThemeResponseSchema)),
  title: t.Optional(t.String()),
  totalQuestions: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  totalThemes: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  type: t.Optional(t.String()),
  users: t.Optional(t.Array(UserSchema)),
})

export const AssessmentResponseSchema = t.Object({
  content: t.Optional(t.String()),
  documents: t.Optional(t.Array(DocumentSchema)),
  dueDate: t.Optional(t.Date()),
  durationMinutes: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  filename: t.Optional(t.String()),
  hidden: t.Optional(t.Boolean({ default: false })),
  id: t.Optional(t.String()),
  markNumber: t.Optional(t.String({ minLength: 1 })),
  markType: t.Optional(t.String({ minLength: 1 })),
  maxAttempts: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  openDate: t.Optional(t.Date()),
  pid: t.Optional(t.String()),
  points: t.Optional(t.String()),
  themes: t.Optional(t.Array(ThemeResponseSchema)),
  title: t.Optional(t.String()),
  totalQuestions: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  totalThemes: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  type: t.Optional(t.String()),
})

export const AssignmentMarkResponseSchema = t.Object(
  {
    assessmentId: t.Optional(t.String()),
    assessmentItemDetails: t.Optional(t.String()),
    assessmentItemName: t.Optional(t.String()),
    courseName: t.Optional(t.String()),
    learnerEmail: t.Optional(t.String()),
    learnerFirstName: t.Optional(t.String()),
    learnerLastName: t.Optional(t.String()),
    learnerPersonId: t.Optional(t.String()),
    mark: t.Optional(t.String()),
    markFeedback: t.Optional(t.String()),
    markedBy: t.Optional(t.String()),
    markedByEvaluator: t.Optional(t.Boolean()),
    markedByFacilitator: t.Optional(t.Boolean()),
    markedByMarker: t.Optional(t.Boolean()),
    markedDateTime: t.Optional(t.Date()),
    submissionDateTime: t.Optional(t.Date()),
  },
  { title: 'AssignmentMark' },
)

export const MarkFeedbackSchema = t.Object({
  createdAt: t.Optional(t.Date()),
  feedback: t.Optional(t.String()),
  feedbackBy: t.Optional(t.String()),
  id: t.Optional(t.String()),
  mark: t.Optional(t.String()),
  markerId: t.Optional(t.String()),
})

export const MarkSchema = t.Object({
  createdAt: t.Optional(t.Date()),
  feedback: t.Optional(t.String()),
  id: t.Optional(t.String()),
  mark: t.Optional(t.String()),
  markFeedback: t.Optional(t.Array(MarkFeedbackSchema)),
  markedBy: t.Optional(t.String()),
  markerId: t.Optional(t.String()),
})

export const AssignmentsSchema = t.Object({
  files: t.Optional(t.Array(DocumentSchema)),
  marks: t.Optional(t.Array(MarkSchema)),
  status: t.Optional(t.String()),
  submittedAt: t.Optional(t.Date()),
  updatedAt: t.Optional(t.Date()),
})

export const AwardedResponseSchema = t.Object({
  awarded: t.Optional(t.Boolean()),
  badgeId: t.Optional(t.String()),
  badgeUrl: t.Optional(t.String()),
})

export const BadgeExpirySchema = t.Object({
  expirationDate: t.Optional(t.Date()),
  expires: t.Optional(t.Boolean()),
  expiryType: t.Optional(t.UnionEnum(['date', 'timeframe'], { default: undefined })),
  timeframeAmount: t.Optional(t.Number()),
  timeframeUnit: t.Optional(t.UnionEnum(['days', 'months', 'years'], { default: undefined })),
})

export const CriteriaSchema = t.Object({
  hasCompletedCourse: t.Optional(t.Boolean({ default: true })),
  hasPassedMandatoryAssessedQuizzes: t.Optional(t.Boolean({ default: true })),
})

export const OpenBadgeClassSchema = t.Object({
  criteria: t.Optional(
    t.Object({ narrative: t.Optional(t.String()) }, { additionalProperties: false }),
  ),
  description: t.Optional(t.String()),
  id: t.Optional(t.String()),
  image: t.Optional(t.String()),
  issuer: t.Optional(t.String()),
  name: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const BadgeSchema = t.Object({
  badgeExpiry: t.Optional(BadgeExpirySchema),
  badgeUrl: t.Optional(t.String()),
  criterias: t.Optional(CriteriaSchema),
  description: t.Optional(t.String()),
  openBadge: t.Optional(OpenBadgeClassSchema),
  title: t.Optional(t.String()),
})

export const ChannelSchema = t.Object({
  group: t.Optional(t.Object({ autoAssign: t.Optional(t.Boolean()) })),
  groupDiscussion: t.Optional(t.Boolean()),
  isBroadcastOnly: t.Optional(t.Boolean()),
  privateSupport: t.Optional(t.Boolean()),
  title: t.Optional(t.String({ minLength: 1 })),
})

export const ChannelRequiredSchema = t.Object({
  isBroadcastOnly: t.Optional(t.Boolean({ default: false })),
  title: t.String({ minLength: 1 }),
})

export const ChannelResponseSchema = t.Object({
  id: t.Optional(t.String()),
  isBroadcastOnly: t.Optional(t.Boolean({ default: false })),
  title: t.Optional(t.String({ minLength: 1 })),
})

export const ModeratorSchema = t.Object({
  avatarUrl: t.Optional(t.String()),
  firstName: t.Optional(t.String()),
  id: t.Optional(t.String()),
  lastName: t.Optional(t.String()),
})

export const ModerationSchema = t.Object({
  isMuted: t.Optional(t.Boolean()),
  moderator: t.Optional(ModeratorSchema),
  reason: t.Optional(t.String()),
})

export const CommentSchema = t.Object({
  content: t.Optional(t.String()),
  createdAt: t.Optional(t.Date()),
  email: t.Optional(t.String()),
  id: t.Optional(t.String()),
  isFacilitatorPost: t.Optional(t.Boolean()),
  moderation: t.Optional(ModerationSchema),
  parentCommentId: t.Optional(t.String()),
  postId: t.Optional(t.String()),
})

export const LearningOutcomesSchema = t.Object({
  description: t.Optional(t.String()),
  id: t.Optional(t.String()),
})

export const CourseMetaResponseSchema = t.Object(
  {
    coverImageUrl: t.Optional(t.String()),
    createdAt: t.Optional(t.Date()),
    id: t.Optional(t.String()),
    metadata: t.Optional(
      t.Object({
        category: t.Optional(t.String()),
        learning_outcomes: t.Optional(t.Array(LearningOutcomesSchema)),
        level: t.Optional(t.String()),
        rootContentId: t.Optional(t.String()),
        tags: t.Optional(t.Array(t.String())),
        topic: t.Optional(t.String()),
      }),
    ),
    name: t.Optional(t.String()),
    tasksEnabled: t.Optional(t.Boolean()),
  },
  { title: 'Course' },
)

export const CourseResponseSchema = t.Object(
  {
    coverImageUrl: t.Optional(t.String()),
    createdAt: t.Optional(t.Date()),
    id: t.Optional(t.String()),
    metadata: t.Optional(
      t.Object({ learning_outcomes: t.Optional(t.Array(LearningOutcomesSchema)) }),
    ),
    name: t.Optional(t.String()),
  },
  { title: 'Course' },
)

export const DocumentResponseSchema = t.Object({
  id: t.Optional(t.String()),
  mimetype: t.Optional(t.String()),
  size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  url: t.Optional(t.String()),
})

export const ErrorSchema = t.Object({
  error: t.Optional(t.Object({ details: t.Optional(t.String()), name: t.Optional(t.String()) })),
})

export const InviteSchema = t.Object({
  url: t.Optional(t.String({ description: 'if sendInvite in request is false' })),
})

export const LearnerOfferingDatesSchema = t.Object({ start: t.Optional(t.Date()) })

export const LearnerProgressResponseSchema = t.Object(
  {
    completion: t.Optional(t.String()),
    courseId: t.Optional(t.String()),
    email: t.Optional(t.String()),
    firstName: t.Optional(t.String()),
    lastLoggedInAt: t.Optional(t.Date()),
    lastName: t.Optional(t.String()),
    personId: t.Optional(t.String()),
  },
  { title: 'LearnerProgress' },
)

export const OfferingProgressRowSchema = t.Object({
  completion: t.Optional(t.String()),
  id: t.Optional(t.String()),
})

export const LearnerResponseSchema = t.Object({
  email: t.Optional(t.String()),
  firstName: t.Optional(t.String()),
  id: t.Optional(t.String()),
  lastName: t.Optional(t.String()),
  offerings: t.Optional(t.Array(OfferingProgressRowSchema)),
  personId: t.Optional(t.String()),
})

export const OfferingSchema = t.Object({
  badge: t.Optional(
    t.Object(
      {
        badgeExpiry: t.Optional(BadgeExpirySchema),
        description: t.Optional(t.String()),
        requiresApproval: t.Optional(t.Boolean()),
        title: t.Optional(t.String()),
      },
      { additionalProperties: false },
    ),
  ),
  contentId: t.Optional(
    t.String({ minLength: 1, description: 'The identifier for a specific version of a course' }),
  ),
  description: t.Optional(t.String({ minLength: 1 })),
  earlyCloseOffDate: t.Optional(t.Date()),
  end: t.Optional(t.Date()),
  hasEarlyCloseOff: t.Optional(t.Boolean()),
  identifier: t.Optional(t.String()),
  isReadonly: t.Optional(t.Boolean()),
  metadata: t.Optional(
    t.Object(
      {
        category: t.Optional(t.String()),
        level: t.Optional(t.String()),
        tags: t.Optional(t.Array(t.String())),
        topic: t.Optional(t.String()),
      },
      { additionalProperties: false },
    ),
  ),
  name: t.Optional(t.String({ minLength: 1 })),
  overview: t.Optional(t.String()),
  rootContentId: t.Optional(
    t.String({
      description:
        'Every time a course is republished it is assigned a new contentId. rootContentId is the first original contentId associated with a course.',
    }),
  ),
  start: t.Optional(t.Date()),
  trailerVideoUrl: t.Optional(t.String({ minLength: 1 })),
  useRelativeDates: t.Optional(t.Boolean()),
})

export const OfferingActivitiesResponseSchema = t.Object({
  activityId: t.Optional(t.String()),
  time: t.Optional(t.Number({ description: 'expected minutes to complete' })),
  title: t.Optional(t.String()),
})

export const OfferingMetadataSchema = t.Object(
  {
    category: t.Optional(t.String()),
    level: t.Optional(t.String()),
    rootContentId: t.Optional(t.String()),
    tags: t.Optional(t.Array(t.String())),
    topic: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const OfferingMetadataResponseSchema = t.Object({
  contentId: t.Optional(t.String({ minLength: 1 })),
  coverImageUrl: t.Optional(t.String({ minLength: 1 })),
  currency: t.Optional(t.String()),
  description: t.Optional(t.String({ minLength: 1 })),
  earlyCloseOffDate: t.Optional(t.Date()),
  end: t.Optional(t.Date()),
  enrollmentLimit: t.Optional(t.Number()),
  hasEarlyCloseOff: t.Optional(t.Boolean()),
  id: t.Optional(t.String()),
  identifier: t.Optional(t.String()),
  isReadonly: t.Optional(t.Boolean()),
  metadata: t.Optional(OfferingMetadataSchema),
  name: t.Optional(t.String({ minLength: 1 })),
  overview: t.Optional(t.String({ minLength: 1, description: 'content can contain html' })),
  price: t.Optional(t.Number()),
  start: t.Optional(t.Date()),
  tasksEnabled: t.Optional(t.Boolean()),
  trailerVideoUrl: t.Optional(t.String({ minLength: 1 })),
  useRelativeDates: t.Optional(t.Boolean({ default: false })),
})

export const OfferingRequiredSchema = t.Object({
  badge: t.Optional(
    t.Object(
      {
        badgeExpiry: t.Optional(BadgeExpirySchema),
        description: t.Optional(t.String()),
        requiresApproval: t.Optional(t.Boolean()),
        title: t.Optional(t.String()),
      },
      { additionalProperties: false },
    ),
  ),
  contentId: t.Optional(
    t.String({ minLength: 1, description: 'The identifier for a specific version of a course' }),
  ),
  createDefaultChannels: t.Optional(t.Boolean({ default: false })),
  description: t.Optional(t.String({ minLength: 1 })),
  earlyCloseOffDate: t.Optional(t.Date()),
  end: t.Optional(t.Date()),
  hasEarlyCloseOff: t.Optional(t.Boolean()),
  identifier: t.Optional(t.String()),
  isReadonly: t.Optional(t.Boolean()),
  metadata: t.Optional(
    t.Object(
      {
        category: t.Optional(t.String()),
        level: t.Optional(t.String()),
        tags: t.Optional(t.Array(t.String())),
        topic: t.Optional(t.String()),
      },
      { additionalProperties: false },
    ),
  ),
  name: t.Optional(t.String({ minLength: 1 })),
  rootContentId: t.Optional(
    t.String({
      description:
        "Every time a course is republished it's assigned a new contentId. rootContentId is the first original contentId associated with a course.",
    }),
  ),
  start: t.Date(),
  trailerVideoUrl: t.Optional(t.String({ minLength: 1 })),
  useRelativeDates: t.Optional(t.Boolean({ default: false })),
})

export const OfferingResponseSchema = t.Object({
  contentId: t.Optional(t.String({ minLength: 1 })),
  coverImageUrl: t.Optional(t.String({ minLength: 1 })),
  currency: t.Optional(t.String()),
  description: t.Optional(t.String({ minLength: 1 })),
  earlyCloseOffDate: t.Optional(t.Date()),
  end: t.Optional(t.Date()),
  enrollmentLimit: t.Optional(t.Number()),
  hasEarlyCloseOff: t.Optional(t.Boolean()),
  id: t.Optional(t.String()),
  identifier: t.Optional(t.String()),
  isReadonly: t.Optional(t.Boolean()),
  name: t.Optional(t.String({ minLength: 1 })),
  price: t.Optional(t.Number()),
  start: t.Optional(t.Date()),
  tasksEnabled: t.Optional(t.Boolean()),
  trailerVideoUrl: t.Optional(t.String({ minLength: 1 })),
})

export const OfferingUserSchema = t.Object(
  {
    email: t.String({ minLength: 1 }),
    firstName: t.Optional(t.String({ minLength: 1 })),
    isFacilitator: t.Optional(t.Boolean({ default: false })),
    isMarker: t.Optional(t.Boolean({ default: false })),
    isReadonly: t.Optional(t.Boolean({ default: false })),
    lastName: t.Optional(t.String({ minLength: 1 })),
    metadata: t.Optional(UserMetadataSchema),
    personId: t.Optional(t.String({ minLength: 1 })),
    profile: t.Optional(UserProfileRequestSchema),
    sendInvite: t.Optional(t.Boolean({ default: true })),
    sendNotificationEmail: t.Optional(t.Boolean({ default: true })),
  },
  { additionalProperties: false },
)

export const OfferingUserAddResponseSchema = t.Object({
  email: t.Optional(t.String({ minLength: 1 })),
  firstName: t.Optional(t.String({ minLength: 1 })),
  invite: t.Optional(InviteSchema),
  isFacilitator: t.Optional(t.Boolean({ default: false })),
  isMarker: t.Optional(t.Boolean({ default: false })),
  isReadonly: t.Optional(t.Boolean({ default: false })),
  lastName: t.Optional(t.String({ minLength: 1 })),
  metadata: t.Optional(UserMetadataSchema),
  personId: t.Optional(t.String({ minLength: 1 })),
  profile: t.Optional(UserProfileRequestSchema),
  sendInvite: t.Optional(t.Boolean({ default: true })),
  sendNotificationEmail: t.Optional(t.Boolean({ default: true })),
})

export const UserProfileSchema = t.Object({
  displayName: t.Optional(t.String()),
  mobile: t.Optional(t.String()),
})

export const OfferingUserResponseSchema = t.Object({
  avatarUrl: t.Optional(t.String()),
  email: t.Optional(t.String({ format: 'email', minLength: 1 })),
  evaluatedBy: t.Optional(t.Array(t.String())),
  evaluates: t.Optional(t.Array(t.String())),
  firstName: t.Optional(t.String({ minLength: 1 })),
  id: t.Optional(t.String()),
  isFacilitator: t.Optional(t.Boolean({ default: false })),
  isMarker: t.Optional(t.Boolean({ default: false })),
  isReadonly: t.Optional(t.Boolean({ default: false })),
  lastName: t.Optional(t.String({ minLength: 1 })),
  markedBy: t.Optional(t.Array(t.String())),
  marks: t.Optional(t.Array(t.String())),
  personId: t.Optional(t.String({ minLength: 1 })),
  profile: t.Optional(UserProfileSchema),
})

export const OrgRequestSchema = t.Object({ id: t.Optional(t.String()), name: t.String() })

export const OrgResponseSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const PortfolioActivationsSchema = t.Object({
  contentId: t.Optional(t.String()),
  end: t.Optional(t.Date()),
  id: t.Optional(t.String()),
  info: t.Optional(t.String()),
  learnersCount: t.Optional(
    t.Number({
      description: 'number of learners in the offering, excluding facilitators and coaches',
    }),
  ),
  metadata: t.Optional(t.Object({ rootContentId: t.Optional(t.String()) })),
  name: t.Optional(t.String()),
  start: t.Optional(t.Date()),
})

export const PortfolioLicenseResponseSchema = t.Object({
  licenses: t.Optional(t.Array(t.String())),
  owner: t.Optional(t.String()),
})

export const PortfolioMetadataSchema = t.Object(
  {
    category: t.Optional(t.String()),
    level: t.Optional(t.String()),
    tags: t.Optional(t.Array(t.String())),
    topic: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const PulseMCQOptionSchema = t.Object(
  { option: t.Optional(t.String()), value: t.Optional(t.Boolean()) },
  { title: 'MultiChoiceOption' },
)

export const PulseSpatialOptionSchema = t.Object(
  { option: t.Optional(t.String()), value: t.Optional(t.Number({ format: 'float' })) },
  { title: 'SpatialOption' },
)

export const PulseAnswerSchema = t.Object(
  {
    multiChoiceAnswer: t.Optional(t.Array(PulseMCQOptionSchema)),
    spatialAnswer: t.Optional(t.Array(PulseSpatialOptionSchema)),
    textAnswer: t.Optional(t.String()),
  },
  { title: 'Answer' },
)

export const PulseResponseSchema = t.Object(
  {
    learnerFirstName: t.Optional(t.String()),
    learnerId: t.Optional(t.String()),
    learnerLastName: t.Optional(t.String()),
    pulseBaseId: t.Optional(t.String()),
    pulseInstanceId: t.Optional(t.String()),
    pulseQuestion: t.Optional(t.String()),
    pulseRunDurationMinutes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pulseRunStart: t.Optional(t.Date()),
    pulseType: t.Optional(t.String()),
    response: t.Optional(PulseAnswerSchema),
    responseTime: t.Optional(t.Date()),
  },
  { title: 'Pulse' },
)

export const QuizMarkResponseSchema = t.Object(
  {
    attempts: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    lastAttemptAt: t.Optional(t.Date()),
    learnerEmail: t.Optional(t.String()),
    learnerFullname: t.Optional(t.String()),
    learnerPersonId: t.Optional(t.String()),
    mark: t.Optional(t.String()),
    quizId: t.Optional(t.String()),
    quizTitle: t.Optional(t.String()),
  },
  { title: 'QuizMark' },
)

export const RevokedResponseSchema = t.Object({
  badgeId: t.Optional(t.String()),
  badgeUrl: t.Optional(t.String()),
  revocationReason: t.Optional(t.String()),
  revoked: t.Optional(t.Boolean()),
})

export const SocialNotesResponseSchema = t.Object({
  email: t.Optional(t.String()),
  firstName: t.Optional(t.String()),
  lastName: t.Optional(t.String()),
  pageId: t.Optional(t.String()),
  personId: t.Optional(t.String()),
  'social-note-content': t.Optional(t.String()),
  'social-note-paragraphId': t.Optional(t.String()),
  userId: t.Optional(t.String()),
})

export const SubmissionMarkResponseSchema = t.Object(
  {
    assessmentId: t.Optional(t.String()),
    assessmentItemDetails: t.Optional(t.String()),
    assessmentItemName: t.Optional(t.String()),
    courseName: t.Optional(t.String()),
    files: t.Optional(t.Array(DocumentSchema)),
    html: t.Optional(t.String()),
    learnerEmail: t.Optional(t.String()),
    learnerFirstName: t.Optional(t.String()),
    learnerLastName: t.Optional(t.String()),
    learnerPersonId: t.Optional(t.String()),
    marks: t.Optional(t.Array(MarkSchema)),
    status: t.Optional(t.String()),
    submissionDateTime: t.Optional(t.Date()),
  },
  { title: 'SubmissionMark' },
)

export const SuspendedRequestSchema = t.Object({ suspended: t.Optional(t.Boolean()) })

export const TransferRequestSchema = t.Object({
  fromOfferingId: t.Optional(t.String()),
  sendInvite: t.Optional(t.Boolean()),
  toOfferingId: t.Optional(t.String()),
})

export const UnitReactionsFeedbackSchema = t.Object({
  'thumbs-down': t.Optional(t.Number()),
  'thumbs-up': t.Optional(t.Number()),
})

export const UnitReactionsAnalyticsResponseSchema = t.Object({
  feedback: t.Optional(UnitReactionsFeedbackSchema),
  pageId: t.Optional(t.Boolean()),
})

export const UserBadgeSchema = t.Object({
  awardedAt: t.Optional(t.Date()),
  badgeExpiry: t.Optional(
    t.Object({ expirationDate: t.Optional(t.Date()), expires: t.Optional(t.Boolean()) }),
  ),
  badgeUrl: t.Optional(t.String()),
  criterias: t.Optional(CriteriaSchema),
  description: t.Optional(t.String()),
  offeringId: t.Optional(t.String()),
  openBadge: t.Optional(OpenBadgeClassSchema),
  title: t.Optional(t.String()),
})

export const UserPermissionSchema = t.Object(
  {
    email: t.Optional(t.String()),
    isBuilder: t.Optional(t.Boolean()),
    isReviewer: t.Optional(t.Boolean()),
    name: t.Optional(t.String()),
  },
  { title: 'User' },
)

export const UserResponseSchema = t.Object({
  avatarUrl: t.Optional(t.String()),
  email: t.Optional(t.String({ format: 'email', minLength: 1 })),
  firstAccessAt: t.Optional(t.Date()),
  firstName: t.Optional(t.String({ minLength: 1 })),
  id: t.Optional(t.String()),
  invite: t.Optional(InviteSchema),
  lastAccessAt: t.Optional(t.Date()),
  lastName: t.Optional(t.String({ minLength: 1 })),
  metadata: t.Optional(UserMetadataSchema),
  personId: t.Optional(t.String({ minLength: 1 })),
  profile: t.Optional(UserProfileSchema),
})

export const HttpPostSchema = t.Object({
  attachments: t.Optional(t.Array(DocumentResponseSchema)),
  content: t.Optional(t.String()),
  createdAt: t.Optional(t.Date()),
  email: t.Optional(t.String()),
  id: t.Optional(t.String()),
  isFacilitatorPost: t.Optional(t.Boolean()),
  moderation: t.Optional(ModerationSchema),
  title: t.Optional(t.String()),
})
