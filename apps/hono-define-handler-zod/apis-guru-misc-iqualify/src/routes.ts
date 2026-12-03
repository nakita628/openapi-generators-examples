import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActivationResponseSchema = z.object({
  end: z.string().exactOptional(),
  id: z.string().exactOptional(),
  info: z.string().exactOptional(),
  learnersCount: z
    .string()
    .meta({ description: 'number of learners in the offering, excluding facilitators and coaches' })
    .exactOptional(),
  metadata: z.object({ rootContentId: z.string().exactOptional() }).exactOptional(),
  name: z.string().exactOptional(),
  start: z.string().exactOptional(),
})

export type ActivationResponse = z.infer<typeof ActivationResponseSchema>

export const ActivityAttemptOpenResponseFeedbackSchema = z.object({
  facilitatorEmail: z.string().exactOptional(),
  text: z.string().exactOptional(),
})

export type ActivityAttemptOpenResponseFeedback = z.infer<
  typeof ActivityAttemptOpenResponseFeedbackSchema
>

export const ActivityAttemptOpenResponseFilesSchema = z.object({
  filename: z.string().exactOptional(),
  mimetype: z.string().exactOptional(),
  size: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type ActivityAttemptOpenResponseFiles = z.infer<
  typeof ActivityAttemptOpenResponseFilesSchema
>

export const ActivityAttemptOpenResponseSchema = z.object({
  activityId: z.string().exactOptional(),
  activityType: z.string().exactOptional(),
  feedback: ActivityAttemptOpenResponseFeedbackSchema.exactOptional(),
  learnerEmail: z.string().exactOptional(),
  offeringId: z.string().exactOptional(),
  responseText: z.string().exactOptional(),
  uploadedFiles: ActivityAttemptOpenResponseFilesSchema.exactOptional(),
})

export type ActivityAttemptOpenResponse = z.infer<typeof ActivityAttemptOpenResponseSchema>

export const AssessmentSchema = z.object({
  content: z.string().exactOptional(),
  dueDate: z.iso.datetime({ offset: true }).exactOptional(),
  markNumber: z.string().min(1).exactOptional(),
  markType: z.string().min(1).exactOptional(),
  openDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type Assessment = z.infer<typeof AssessmentSchema>

export const AssessmentGroupRequiredSchema = z.object({ title: z.string().min(1) })

export type AssessmentGroupRequired = z.infer<typeof AssessmentGroupRequiredSchema>

export const AssessmentGroupResponseSchema = z.object({
  createdAt: z.string().exactOptional(),
  id: z.string().exactOptional(),
  title: z.string().min(1).exactOptional(),
})

export type AssessmentGroupResponse = z.infer<typeof AssessmentGroupResponseSchema>

export const DocumentSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  filename: z.string().exactOptional(),
  id: z.string().exactOptional(),
  mimetype: z.string().exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  url: z.string().exactOptional(),
})

export type Document = z.infer<typeof DocumentSchema>

export const ThemeResponseSchema = z.object({
  filter: z.string().exactOptional(),
  numberOfQuestions: z.string().exactOptional(),
})

export type ThemeResponse = z.infer<typeof ThemeResponseSchema>

export const UserMetadataSchema = z.strictObject({ tags: z.array(z.string()).exactOptional() })

export type UserMetadata = z.infer<typeof UserMetadataSchema>

export const UserProfileRequestSchema = z.object({ displayName: z.string().exactOptional() })

export type UserProfileRequest = z.infer<typeof UserProfileRequestSchema>

export const UserSchema = z.strictObject({
  email: z.email().min(1).exactOptional(),
  firstName: z.string().min(1).exactOptional(),
  lastName: z.string().min(1).exactOptional(),
  metadata: UserMetadataSchema.exactOptional(),
  personId: z.string().min(1).exactOptional(),
  profile: UserProfileRequestSchema.exactOptional(),
  sendInvite: z.boolean().default(true).exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const AssessmentPendingSubmissionSchema = z.object({
  content: z.string().exactOptional(),
  documents: z.array(DocumentSchema).exactOptional(),
  dueDate: z.iso.datetime({ offset: true }).exactOptional(),
  durationMinutes: z.int32().exactOptional(),
  filename: z.string().exactOptional(),
  hidden: z.boolean().default(false).exactOptional(),
  id: z.string().exactOptional(),
  markNumber: z.string().min(1).exactOptional(),
  markType: z.string().min(1).exactOptional(),
  maxAttempts: z.int32().exactOptional(),
  offeringId: z.string().exactOptional(),
  offeringName: z.string().exactOptional(),
  openDate: z.iso.datetime({ offset: true }).exactOptional(),
  pid: z.string().exactOptional(),
  points: z.string().exactOptional(),
  themes: z.array(ThemeResponseSchema).exactOptional(),
  title: z.string().exactOptional(),
  totalQuestions: z.int32().exactOptional(),
  totalThemes: z.int32().exactOptional(),
  type: z.string().exactOptional(),
  users: z.array(UserSchema).exactOptional(),
})

export type AssessmentPendingSubmission = z.infer<typeof AssessmentPendingSubmissionSchema>

export const AssessmentResponseSchema = z.object({
  content: z.string().exactOptional(),
  documents: z.array(DocumentSchema).exactOptional(),
  dueDate: z.iso.datetime({ offset: true }).exactOptional(),
  durationMinutes: z.int32().exactOptional(),
  filename: z.string().exactOptional(),
  hidden: z.boolean().default(false).exactOptional(),
  id: z.string().exactOptional(),
  markNumber: z.string().min(1).exactOptional(),
  markType: z.string().min(1).exactOptional(),
  maxAttempts: z.int32().exactOptional(),
  openDate: z.iso.datetime({ offset: true }).exactOptional(),
  pid: z.string().exactOptional(),
  points: z.string().exactOptional(),
  themes: z.array(ThemeResponseSchema).exactOptional(),
  title: z.string().exactOptional(),
  totalQuestions: z.int32().exactOptional(),
  totalThemes: z.int32().exactOptional(),
  type: z.string().exactOptional(),
})

export type AssessmentResponse = z.infer<typeof AssessmentResponseSchema>

export const AssignmentMarkResponseSchema = z.object({
  assessmentId: z.string().exactOptional(),
  assessmentItemDetails: z.string().exactOptional(),
  assessmentItemName: z.string().exactOptional(),
  courseName: z.string().exactOptional(),
  learnerEmail: z.string().exactOptional(),
  learnerFirstName: z.string().exactOptional(),
  learnerLastName: z.string().exactOptional(),
  learnerPersonId: z.string().exactOptional(),
  mark: z.string().exactOptional(),
  markFeedback: z.string().exactOptional(),
  markedBy: z.string().exactOptional(),
  markedByEvaluator: z.boolean().exactOptional(),
  markedByFacilitator: z.boolean().exactOptional(),
  markedByMarker: z.boolean().exactOptional(),
  markedDateTime: z.iso.datetime({ offset: true }).exactOptional(),
  submissionDateTime: z.iso.datetime({ offset: true }).exactOptional(),
})

export type AssignmentMarkResponse = z.infer<typeof AssignmentMarkResponseSchema>

export const MarkFeedbackSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  feedback: z.string().exactOptional(),
  feedbackBy: z.string().exactOptional(),
  id: z.string().exactOptional(),
  mark: z.string().exactOptional(),
  markerId: z.string().exactOptional(),
})

export type MarkFeedback = z.infer<typeof MarkFeedbackSchema>

export const MarkSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  feedback: z.string().exactOptional(),
  id: z.string().exactOptional(),
  mark: z.string().exactOptional(),
  markFeedback: z.array(MarkFeedbackSchema).exactOptional(),
  markedBy: z.string().exactOptional(),
  markerId: z.string().exactOptional(),
})

export type Mark = z.infer<typeof MarkSchema>

export const AssignmentsSchema = z.object({
  files: z.array(DocumentSchema).exactOptional(),
  marks: z.array(MarkSchema).exactOptional(),
  status: z.string().exactOptional(),
  submittedAt: z.iso.datetime({ offset: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type Assignments = z.infer<typeof AssignmentsSchema>

export const AwardedResponseSchema = z.object({
  awarded: z.boolean().exactOptional(),
  badgeId: z.string().exactOptional(),
  badgeUrl: z.string().exactOptional(),
})

export type AwardedResponse = z.infer<typeof AwardedResponseSchema>

export const BadgeExpirySchema = z.object({
  expirationDate: z.iso.datetime({ offset: true }).exactOptional(),
  expires: z.boolean().exactOptional(),
  expiryType: z.enum(['date', 'timeframe']).exactOptional(),
  timeframeAmount: z.number().exactOptional(),
  timeframeUnit: z.enum(['days', 'months', 'years']).exactOptional(),
})

export type BadgeExpiry = z.infer<typeof BadgeExpirySchema>

export const CriteriaSchema = z.object({
  hasCompletedCourse: z.boolean().default(true).exactOptional(),
  hasPassedMandatoryAssessedQuizzes: z.boolean().default(true).exactOptional(),
})

export type Criteria = z.infer<typeof CriteriaSchema>

export const OpenBadgeClassSchema = z.object({
  criteria: z.strictObject({ narrative: z.string().exactOptional() }).exactOptional(),
  description: z.string().exactOptional(),
  id: z.string().exactOptional(),
  image: z.string().exactOptional(),
  issuer: z.string().exactOptional(),
  name: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type OpenBadgeClass = z.infer<typeof OpenBadgeClassSchema>

export const BadgeSchema = z.object({
  badgeExpiry: BadgeExpirySchema.exactOptional(),
  badgeUrl: z.string().exactOptional(),
  criterias: CriteriaSchema.exactOptional(),
  description: z.string().exactOptional(),
  openBadge: OpenBadgeClassSchema.exactOptional(),
  title: z.string().exactOptional(),
})

export type Badge = z.infer<typeof BadgeSchema>

export const ChannelSchema = z.object({
  group: z.object({ autoAssign: z.boolean().exactOptional() }).exactOptional(),
  groupDiscussion: z.boolean().exactOptional(),
  isBroadcastOnly: z.boolean().exactOptional(),
  privateSupport: z.boolean().exactOptional(),
  title: z.string().min(1).exactOptional(),
})

export type Channel = z.infer<typeof ChannelSchema>

export const ChannelRequiredSchema = z.object({
  isBroadcastOnly: z.boolean().default(false).exactOptional(),
  title: z.string().min(1),
})

export type ChannelRequired = z.infer<typeof ChannelRequiredSchema>

export const ChannelResponseSchema = z.object({
  id: z.string().exactOptional(),
  isBroadcastOnly: z.boolean().default(false).exactOptional(),
  title: z.string().min(1).exactOptional(),
})

export type ChannelResponse = z.infer<typeof ChannelResponseSchema>

export const ModeratorSchema = z.object({
  avatarUrl: z.string().exactOptional(),
  firstName: z.string().exactOptional(),
  id: z.string().exactOptional(),
  lastName: z.string().exactOptional(),
})

export type Moderator = z.infer<typeof ModeratorSchema>

export const ModerationSchema = z.object({
  isMuted: z.boolean().exactOptional(),
  moderator: ModeratorSchema.exactOptional(),
  reason: z.string().exactOptional(),
})

export type Moderation = z.infer<typeof ModerationSchema>

export const CommentSchema = z.object({
  content: z.string().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  email: z.string().exactOptional(),
  id: z.string().exactOptional(),
  isFacilitatorPost: z.boolean().exactOptional(),
  moderation: ModerationSchema.exactOptional(),
  parentCommentId: z.string().exactOptional(),
  postId: z.string().exactOptional(),
})

export type Comment = z.infer<typeof CommentSchema>

export const LearningOutcomesSchema = z.object({
  description: z.string().exactOptional(),
  id: z.string().exactOptional(),
})

export type LearningOutcomes = z.infer<typeof LearningOutcomesSchema>

export const CourseMetaResponseSchema = z.object({
  coverImageUrl: z.string().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.string().exactOptional(),
  metadata: z
    .object({
      category: z.string().exactOptional(),
      learning_outcomes: z.array(LearningOutcomesSchema).exactOptional(),
      level: z.string().exactOptional(),
      rootContentId: z.string().exactOptional(),
      tags: z.array(z.string()).exactOptional(),
      topic: z.string().exactOptional(),
    })
    .exactOptional(),
  name: z.string().exactOptional(),
  tasksEnabled: z.boolean().exactOptional(),
})

export type CourseMetaResponse = z.infer<typeof CourseMetaResponseSchema>

export const CourseResponseSchema = z.object({
  coverImageUrl: z.string().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.string().exactOptional(),
  metadata: z
    .object({ learning_outcomes: z.array(LearningOutcomesSchema).exactOptional() })
    .exactOptional(),
  name: z.string().exactOptional(),
})

export type CourseResponse = z.infer<typeof CourseResponseSchema>

export const DocumentResponseSchema = z.object({
  id: z.string().exactOptional(),
  mimetype: z.string().exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  url: z.string().exactOptional(),
})

export type DocumentResponse = z.infer<typeof DocumentResponseSchema>

export const ErrorSchema = z.object({
  error: z
    .object({ details: z.string().exactOptional(), name: z.string().exactOptional() })
    .exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const InviteSchema = z.object({
  url: z.string().meta({ description: 'if sendInvite in request is false' }).exactOptional(),
})

export type Invite = z.infer<typeof InviteSchema>

export const LearnerOfferingDatesSchema = z.object({
  start: z.iso.datetime({ offset: true }).exactOptional(),
})

export type LearnerOfferingDates = z.infer<typeof LearnerOfferingDatesSchema>

export const LearnerProgressResponseSchema = z.object({
  completion: z.string().exactOptional(),
  courseId: z.string().exactOptional(),
  email: z.string().exactOptional(),
  firstName: z.string().exactOptional(),
  lastLoggedInAt: z.iso.datetime({ offset: true }).exactOptional(),
  lastName: z.string().exactOptional(),
  personId: z.string().exactOptional(),
})

export type LearnerProgressResponse = z.infer<typeof LearnerProgressResponseSchema>

export const OfferingProgressRowSchema = z.object({
  completion: z.string().exactOptional(),
  id: z.string().exactOptional(),
})

export type OfferingProgressRow = z.infer<typeof OfferingProgressRowSchema>

export const LearnerResponseSchema = z.object({
  email: z.string().exactOptional(),
  firstName: z.string().exactOptional(),
  id: z.string().exactOptional(),
  lastName: z.string().exactOptional(),
  offerings: z.array(OfferingProgressRowSchema).exactOptional(),
  personId: z.string().exactOptional(),
})

export type LearnerResponse = z.infer<typeof LearnerResponseSchema>

export const OfferingSchema = z.object({
  badge: z
    .strictObject({
      badgeExpiry: BadgeExpirySchema.exactOptional(),
      description: z.string().exactOptional(),
      requiresApproval: z.boolean().exactOptional(),
      title: z.string().exactOptional(),
    })
    .exactOptional(),
  contentId: z
    .string()
    .min(1)
    .meta({ description: 'The identifier for a specific version of a course' })
    .exactOptional(),
  description: z.string().min(1).exactOptional(),
  earlyCloseOffDate: z.iso.datetime({ offset: true }).exactOptional(),
  end: z.iso.datetime({ offset: true }).exactOptional(),
  hasEarlyCloseOff: z.boolean().exactOptional(),
  identifier: z.string().exactOptional(),
  isReadonly: z.boolean().exactOptional(),
  metadata: z
    .strictObject({
      category: z.string().exactOptional(),
      level: z.string().exactOptional(),
      tags: z.array(z.string()).exactOptional(),
      topic: z.string().exactOptional(),
    })
    .exactOptional(),
  name: z.string().min(1).exactOptional(),
  overview: z.string().exactOptional(),
  rootContentId: z
    .string()
    .meta({
      description:
        'Every time a course is republished it is assigned a new contentId. rootContentId is the first original contentId associated with a course.',
    })
    .exactOptional(),
  start: z.iso.datetime({ offset: true }).exactOptional(),
  trailerVideoUrl: z.string().min(1).exactOptional(),
  useRelativeDates: z.boolean().exactOptional(),
})

export type Offering = z.infer<typeof OfferingSchema>

export const OfferingActivitiesResponseSchema = z.object({
  activityId: z.string().exactOptional(),
  time: z.number().meta({ description: 'expected minutes to complete' }).exactOptional(),
  title: z.string().exactOptional(),
})

export type OfferingActivitiesResponse = z.infer<typeof OfferingActivitiesResponseSchema>

export const OfferingMetadataSchema = z.strictObject({
  category: z.string().exactOptional(),
  level: z.string().exactOptional(),
  rootContentId: z.string().exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  topic: z.string().exactOptional(),
})

export type OfferingMetadata = z.infer<typeof OfferingMetadataSchema>

export const OfferingMetadataResponseSchema = z.object({
  contentId: z.string().min(1).exactOptional(),
  coverImageUrl: z.string().min(1).exactOptional(),
  currency: z.string().exactOptional(),
  description: z.string().min(1).exactOptional(),
  earlyCloseOffDate: z.iso.datetime({ offset: true }).exactOptional(),
  end: z.iso.datetime({ offset: true }).exactOptional(),
  enrollmentLimit: z.number().exactOptional(),
  hasEarlyCloseOff: z.boolean().exactOptional(),
  id: z.string().exactOptional(),
  identifier: z.string().exactOptional(),
  isReadonly: z.boolean().exactOptional(),
  metadata: OfferingMetadataSchema.exactOptional(),
  name: z.string().min(1).exactOptional(),
  overview: z.string().min(1).meta({ description: 'content can contain html' }).exactOptional(),
  price: z.number().exactOptional(),
  start: z.iso.datetime({ offset: true }).exactOptional(),
  tasksEnabled: z.boolean().exactOptional(),
  trailerVideoUrl: z.string().min(1).exactOptional(),
  useRelativeDates: z.boolean().default(false).exactOptional(),
})

export type OfferingMetadataResponse = z.infer<typeof OfferingMetadataResponseSchema>

export const OfferingRequiredSchema = z.object({
  badge: z
    .strictObject({
      badgeExpiry: BadgeExpirySchema.exactOptional(),
      description: z.string().exactOptional(),
      requiresApproval: z.boolean().exactOptional(),
      title: z.string().exactOptional(),
    })
    .exactOptional(),
  contentId: z
    .string()
    .min(1)
    .meta({ description: 'The identifier for a specific version of a course' })
    .exactOptional(),
  createDefaultChannels: z.boolean().default(false).exactOptional(),
  description: z.string().min(1).exactOptional(),
  earlyCloseOffDate: z.iso.datetime({ offset: true }).exactOptional(),
  end: z.iso.datetime({ offset: true }).exactOptional(),
  hasEarlyCloseOff: z.boolean().exactOptional(),
  identifier: z.string().exactOptional(),
  isReadonly: z.boolean().exactOptional(),
  metadata: z
    .strictObject({
      category: z.string().exactOptional(),
      level: z.string().exactOptional(),
      tags: z.array(z.string()).exactOptional(),
      topic: z.string().exactOptional(),
    })
    .exactOptional(),
  name: z.string().min(1).exactOptional(),
  rootContentId: z
    .string()
    .meta({
      description:
        "Every time a course is republished it's assigned a new contentId. rootContentId is the first original contentId associated with a course.",
    })
    .exactOptional(),
  start: z.iso.datetime({ offset: true }),
  trailerVideoUrl: z.string().min(1).exactOptional(),
  useRelativeDates: z.boolean().default(false).exactOptional(),
})

export type OfferingRequired = z.infer<typeof OfferingRequiredSchema>

export const OfferingResponseSchema = z.object({
  contentId: z.string().min(1).exactOptional(),
  coverImageUrl: z.string().min(1).exactOptional(),
  currency: z.string().exactOptional(),
  description: z.string().min(1).exactOptional(),
  earlyCloseOffDate: z.iso.datetime({ offset: true }).exactOptional(),
  end: z.iso.datetime({ offset: true }).exactOptional(),
  enrollmentLimit: z.number().exactOptional(),
  hasEarlyCloseOff: z.boolean().exactOptional(),
  id: z.string().exactOptional(),
  identifier: z.string().exactOptional(),
  isReadonly: z.boolean().exactOptional(),
  name: z.string().min(1).exactOptional(),
  price: z.number().exactOptional(),
  start: z.iso.datetime({ offset: true }).exactOptional(),
  tasksEnabled: z.boolean().exactOptional(),
  trailerVideoUrl: z.string().min(1).exactOptional(),
})

export type OfferingResponse = z.infer<typeof OfferingResponseSchema>

export const OfferingUserSchema = z.strictObject({
  email: z.string().min(1),
  firstName: z.string().min(1).exactOptional(),
  isFacilitator: z.boolean().default(false).exactOptional(),
  isMarker: z.boolean().default(false).exactOptional(),
  isReadonly: z.boolean().default(false).exactOptional(),
  lastName: z.string().min(1).exactOptional(),
  metadata: UserMetadataSchema.exactOptional(),
  personId: z.string().min(1).exactOptional(),
  profile: UserProfileRequestSchema.exactOptional(),
  sendInvite: z.boolean().default(true).exactOptional(),
  sendNotificationEmail: z.boolean().default(true).exactOptional(),
})

export type OfferingUser = z.infer<typeof OfferingUserSchema>

export const OfferingUserAddResponseSchema = z.object({
  email: z.string().min(1).exactOptional(),
  firstName: z.string().min(1).exactOptional(),
  invite: InviteSchema.exactOptional(),
  isFacilitator: z.boolean().default(false).exactOptional(),
  isMarker: z.boolean().default(false).exactOptional(),
  isReadonly: z.boolean().default(false).exactOptional(),
  lastName: z.string().min(1).exactOptional(),
  metadata: UserMetadataSchema.exactOptional(),
  personId: z.string().min(1).exactOptional(),
  profile: UserProfileRequestSchema.exactOptional(),
  sendInvite: z.boolean().default(true).exactOptional(),
  sendNotificationEmail: z.boolean().default(true).exactOptional(),
})

export type OfferingUserAddResponse = z.infer<typeof OfferingUserAddResponseSchema>

export const UserProfileSchema = z.object({
  displayName: z.string().exactOptional(),
  mobile: z.string().exactOptional(),
})

export type UserProfile = z.infer<typeof UserProfileSchema>

export const OfferingUserResponseSchema = z.object({
  avatarUrl: z.string().exactOptional(),
  email: z.email().min(1).exactOptional(),
  evaluatedBy: z.array(z.string()).exactOptional(),
  evaluates: z.array(z.string()).exactOptional(),
  firstName: z.string().min(1).exactOptional(),
  id: z.string().exactOptional(),
  isFacilitator: z.boolean().default(false).exactOptional(),
  isMarker: z.boolean().default(false).exactOptional(),
  isReadonly: z.boolean().default(false).exactOptional(),
  lastName: z.string().min(1).exactOptional(),
  markedBy: z.array(z.string()).exactOptional(),
  marks: z.array(z.string()).exactOptional(),
  personId: z.string().min(1).exactOptional(),
  profile: UserProfileSchema.exactOptional(),
})

export type OfferingUserResponse = z.infer<typeof OfferingUserResponseSchema>

export const OrgRequestSchema = z.object({ id: z.string().exactOptional(), name: z.string() })

export type OrgRequest = z.infer<typeof OrgRequestSchema>

export const OrgResponseSchema = z.object({
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type OrgResponse = z.infer<typeof OrgResponseSchema>

export const PortfolioActivationsSchema = z.object({
  contentId: z.string().exactOptional(),
  end: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.string().exactOptional(),
  info: z.string().exactOptional(),
  learnersCount: z
    .number()
    .meta({ description: 'number of learners in the offering, excluding facilitators and coaches' })
    .exactOptional(),
  metadata: z.object({ rootContentId: z.string().exactOptional() }).exactOptional(),
  name: z.string().exactOptional(),
  start: z.iso.datetime({ offset: true }).exactOptional(),
})

export type PortfolioActivations = z.infer<typeof PortfolioActivationsSchema>

export const PortfolioLicenseResponseSchema = z.object({
  licenses: z.array(z.string()).exactOptional(),
  owner: z.string().exactOptional(),
})

export type PortfolioLicenseResponse = z.infer<typeof PortfolioLicenseResponseSchema>

export const PortfolioMetadataSchema = z.strictObject({
  category: z.string().exactOptional(),
  level: z.string().exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  topic: z.string().exactOptional(),
})

export type PortfolioMetadata = z.infer<typeof PortfolioMetadataSchema>

export const PulseMCQOptionSchema = z.object({
  option: z.string().exactOptional(),
  value: z.boolean().exactOptional(),
})

export type PulseMCQOption = z.infer<typeof PulseMCQOptionSchema>

export const PulseSpatialOptionSchema = z.object({
  option: z.string().exactOptional(),
  value: z.float32().exactOptional(),
})

export type PulseSpatialOption = z.infer<typeof PulseSpatialOptionSchema>

export const PulseAnswerSchema = z.object({
  multiChoiceAnswer: z.array(PulseMCQOptionSchema).exactOptional(),
  spatialAnswer: z.array(PulseSpatialOptionSchema).exactOptional(),
  textAnswer: z.string().exactOptional(),
})

export type PulseAnswer = z.infer<typeof PulseAnswerSchema>

export const PulseResponseSchema = z.object({
  learnerFirstName: z.string().exactOptional(),
  learnerId: z.string().exactOptional(),
  learnerLastName: z.string().exactOptional(),
  pulseBaseId: z.string().exactOptional(),
  pulseInstanceId: z.string().exactOptional(),
  pulseQuestion: z.string().exactOptional(),
  pulseRunDurationMinutes: z.int().exactOptional(),
  pulseRunStart: z.iso.datetime({ offset: true }).exactOptional(),
  pulseType: z.string().exactOptional(),
  response: PulseAnswerSchema.exactOptional(),
  responseTime: z.iso.datetime({ offset: true }).exactOptional(),
})

export type PulseResponse = z.infer<typeof PulseResponseSchema>

export const QuizMarkResponseSchema = z.object({
  attempts: z.int32().exactOptional(),
  lastAttemptAt: z.iso.datetime({ offset: true }).exactOptional(),
  learnerEmail: z.string().exactOptional(),
  learnerFullname: z.string().exactOptional(),
  learnerPersonId: z.string().exactOptional(),
  mark: z.string().exactOptional(),
  quizId: z.string().exactOptional(),
  quizTitle: z.string().exactOptional(),
})

export type QuizMarkResponse = z.infer<typeof QuizMarkResponseSchema>

export const RevokedResponseSchema = z.object({
  badgeId: z.string().exactOptional(),
  badgeUrl: z.string().exactOptional(),
  revocationReason: z.string().exactOptional(),
  revoked: z.boolean().exactOptional(),
})

export type RevokedResponse = z.infer<typeof RevokedResponseSchema>

export const SocialNotesResponseSchema = z.object({
  email: z.string().exactOptional(),
  firstName: z.string().exactOptional(),
  lastName: z.string().exactOptional(),
  pageId: z.string().exactOptional(),
  personId: z.string().exactOptional(),
  'social-note-content': z.string().exactOptional(),
  'social-note-paragraphId': z.string().exactOptional(),
  userId: z.string().exactOptional(),
})

export type SocialNotesResponse = z.infer<typeof SocialNotesResponseSchema>

export const SubmissionMarkResponseSchema = z.object({
  assessmentId: z.string().exactOptional(),
  assessmentItemDetails: z.string().exactOptional(),
  assessmentItemName: z.string().exactOptional(),
  courseName: z.string().exactOptional(),
  files: z.array(DocumentSchema).exactOptional(),
  html: z.string().exactOptional(),
  learnerEmail: z.string().exactOptional(),
  learnerFirstName: z.string().exactOptional(),
  learnerLastName: z.string().exactOptional(),
  learnerPersonId: z.string().exactOptional(),
  marks: z.array(MarkSchema).exactOptional(),
  status: z.string().exactOptional(),
  submissionDateTime: z.iso.datetime({ offset: true }).exactOptional(),
})

export type SubmissionMarkResponse = z.infer<typeof SubmissionMarkResponseSchema>

export const SuspendedRequestSchema = z.object({ suspended: z.boolean().exactOptional() })

export type SuspendedRequest = z.infer<typeof SuspendedRequestSchema>

export const TransferRequestSchema = z.object({
  fromOfferingId: z.string().exactOptional(),
  sendInvite: z.boolean().exactOptional(),
  toOfferingId: z.string().exactOptional(),
})

export type TransferRequest = z.infer<typeof TransferRequestSchema>

export const UnitReactionsFeedbackSchema = z.object({
  'thumbs-down': z.number().exactOptional(),
  'thumbs-up': z.number().exactOptional(),
})

export type UnitReactionsFeedback = z.infer<typeof UnitReactionsFeedbackSchema>

export const UnitReactionsAnalyticsResponseSchema = z.object({
  feedback: UnitReactionsFeedbackSchema.exactOptional(),
  pageId: z.boolean().exactOptional(),
})

export type UnitReactionsAnalyticsResponse = z.infer<typeof UnitReactionsAnalyticsResponseSchema>

export const UserBadgeSchema = z.object({
  awardedAt: z.iso.datetime({ offset: true }).exactOptional(),
  badgeExpiry: z
    .object({
      expirationDate: z.iso.datetime({ offset: true }).exactOptional(),
      expires: z.boolean().exactOptional(),
    })
    .exactOptional(),
  badgeUrl: z.string().exactOptional(),
  criterias: CriteriaSchema.exactOptional(),
  description: z.string().exactOptional(),
  offeringId: z.string().exactOptional(),
  openBadge: OpenBadgeClassSchema.exactOptional(),
  title: z.string().exactOptional(),
})

export type UserBadge = z.infer<typeof UserBadgeSchema>

export const UserPermissionSchema = z.object({
  email: z.string().exactOptional(),
  isBuilder: z.boolean().exactOptional(),
  isReviewer: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
})

export type UserPermission = z.infer<typeof UserPermissionSchema>

export const UserResponseSchema = z.object({
  avatarUrl: z.string().exactOptional(),
  email: z.email().min(1).exactOptional(),
  firstAccessAt: z.iso.datetime({ offset: true }).exactOptional(),
  firstName: z.string().min(1).exactOptional(),
  id: z.string().exactOptional(),
  invite: InviteSchema.exactOptional(),
  lastAccessAt: z.iso.datetime({ offset: true }).exactOptional(),
  lastName: z.string().min(1).exactOptional(),
  metadata: UserMetadataSchema.exactOptional(),
  personId: z.string().min(1).exactOptional(),
  profile: UserProfileSchema.exactOptional(),
})

export type UserResponse = z.infer<typeof UserResponseSchema>

export const HttpPostSchema = z.object({
  attachments: z.array(DocumentResponseSchema).exactOptional(),
  content: z.string().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  email: z.string().exactOptional(),
  id: z.string().exactOptional(),
  isFacilitatorPost: z.boolean().exactOptional(),
  moderation: ModerationSchema.exactOptional(),
  title: z.string().exactOptional(),
})

export type HttpPost = z.infer<typeof HttpPostSchema>

export const AssessmentIdParamsSchema = z.string()
export const BadgeIdParamsSchema = z.string()
export const ChannelIdParamsSchema = z.string()
export const EvaluatorEmailParamsSchema = z.email()
export const ExternalCourseIdParamsSchema = z.string()
export const GroupIdParamsSchema = z.string().regex(/^[0-9a-fA-F]{24}$/)
export const OfferingIdParamsSchema = z.string()
export const PermissionNameParamsSchema = z.enum(['builder', 'manager'])
export const RootContentIdParamsSchema = z.string()
export const SectionIdParamsSchema = z.string()
export const SubmissionIdParamsSchema = z.string()
export const TaskIdParamsSchema = z.string()
export const UserEmailParamsSchema = z.email()

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const AccessDeniedErrorResponse = {
  content: {
    'application/json': {
      example: {
        details: 'You are not allowed to access this resource',
        name: 'AccessDeniedError',
      },
      schema: ErrorSchema,
    },
  },
  description: 'You are not allowed to access this resource.',
}
export const InvalidContentErrorResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'You need to specify content_id or rootContentId.',
}
export const NotAuthorizedErrorResponse = {
  content: {
    'application/json': {
      example: { details: 'No authorization token was found.', name: 'NotAuthorizedError' },
      schema: ErrorSchema,
    },
  },
  description: 'No authorization token was found.',
}
export const NotImplementedErrorResponse = {
  content: {
    'application/json': {
      example: { details: 'The endpoint is not implemented.', name: 'NotImplementedError' },
      schema: ErrorSchema,
    },
  },
  description: 'Endpoint Not Implemented',
}
export const ObjectNotFoundErrorResponse = {
  content: {
    'application/json': {
      example: { details: 'The content badcontentId was not found.', name: 'ObjectNotFoundError' },
      schema: ErrorSchema,
    },
  },
  description: 'Not Found',
}
export const RouteNotFoundErrorResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Invalid path.',
}
export const ServerErrorResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: "We're sorry, but something went wrong.",
}
export const TooManyRequestsErrorResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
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

export const getHandler = defineHandler({ response: z.object({}) })

export const getCourseMappingsHandler = defineHandler({
  response: z.record(z.string(), z.string()),
})

export const getCourseMappingsExternalcourseExternalCourseIdHandler = defineHandler({
  param: z.object({ externalCourseId: z.string() }),
  response: z.array(z.string()),
})

export const getCourseMappingsOfferingIdHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  response: z.array(z.string()),
})

export const putCourseMappingsOfferingIdExternalCourseIdHandler = defineHandler({
  param: z.object({ offeringId: z.string(), externalCourseId: z.string() }),
  response: z.array(z.string()),
})

export const deleteCourseMappingsOfferingIdExternalCourseIdHandler = defineHandler({
  param: z.object({ offeringId: z.string(), externalCourseId: z.string() }),
  response: z.array(z.string()),
})

export const getCoursesHandler = defineHandler({ response: z.array(CourseResponseSchema) })

export const getCoursesContentIdHandler = defineHandler({
  param: z.object({ contentId: z.string() }),
  response: CourseMetaResponseSchema,
})

export const getCoursesContentIdActivationsHandler = defineHandler({
  param: z.object({ contentId: z.string() }),
  response: ActivationResponseSchema,
})

export const putCoursesContentIdMetadataCategoryHandler = defineHandler({
  param: z.object({ contentId: z.string() }),
  json: z.strictObject({ category: z.string().exactOptional() }),
  response: CourseMetaResponseSchema,
})

export const putCoursesContentIdMetadataLevelHandler = defineHandler({
  param: z.object({ contentId: z.string() }),
  json: z.strictObject({ level: z.string().exactOptional() }),
  response: CourseMetaResponseSchema,
})

export const putCoursesContentIdMetadataTagsHandler = defineHandler({
  param: z.object({ contentId: z.string() }),
  json: z.strictObject({ tags: z.array(z.string()).exactOptional() }),
  response: CourseMetaResponseSchema,
})

export const putCoursesContentIdMetadataTopicHandler = defineHandler({
  param: z.object({ contentId: z.string() }),
  json: z.strictObject({ topic: z.string().exactOptional() }),
  response: CourseMetaResponseSchema,
})

export const getCoursesContentIdPermissionsHandler = defineHandler({
  param: z.object({ contentId: z.string() }),
  response: UserPermissionSchema,
})

export const postCoursesRootContentIdPermissionsUserEmailHandler = defineHandler({
  param: z.object({ rootContentId: z.string(), userEmail: z.string() }),
  json: z.object({
    isBuilder: z.boolean().default(true).exactOptional(),
    isReviewer: z.boolean().default(false).exactOptional(),
  }),
  response: z.object({ contentId: z.string().exactOptional() }),
})

export const getOfferingsHandler = defineHandler({
  response: z.array(OfferingMetadataResponseSchema),
})

export const postOfferingsHandler = defineHandler({
  json: OfferingRequiredSchema,
  response: OfferingMetadataResponseSchema,
})

export const getOfferingsCurrentHandler = defineHandler({
  response: z.array(OfferingMetadataResponseSchema),
})

export const getOfferingsFutureHandler = defineHandler({
  response: z.array(OfferingMetadataResponseSchema),
})

export const getOfferingsInfoTextPatternHandler = defineHandler({
  param: z.object({ textPattern: z.string() }),
  response: z.array(PortfolioActivationsSchema),
})

export const getOfferingsPastHandler = defineHandler({
  response: z.array(OfferingMetadataResponseSchema),
})

export const getOfferingsSummaryHandler = defineHandler({
  query: z.object({
    $top: z.string().default('50').exactOptional(),
    $orderby: z.string().exactOptional(),
    $filter: z.string().exactOptional(),
  }),
  response: z.array(PortfolioActivationsSchema),
})

export const getOfferingsOfferingIdHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  response: OfferingMetadataResponseSchema,
})

export const patchOfferingsOfferingIdHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  json: OfferingSchema,
  response: OfferingMetadataResponseSchema,
})

export const getOfferingsOfferingIdActivitiesOpenresponseHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  response: z.array(OfferingActivitiesResponseSchema),
})

export const getOfferingsOfferingIdAnalyticsActivitiesResponsesHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  response: z.array(ActivityAttemptOpenResponseSchema),
})

export const getOfferingsOfferingIdAnalyticsChannelsChannelIdCommentsHandler = defineHandler({
  param: z.object({ offeringId: z.string(), channelId: z.string() }),
  response: z.array(CommentSchema),
})

export const getOfferingsOfferingIdAnalyticsChannelsChannelIdPostsHandler = defineHandler({
  param: z.object({ offeringId: z.string(), channelId: z.string() }),
  response: z.array(HttpPostSchema),
})

export const getOfferingsOfferingIdAnalyticsChannelsChannelIdRepliesHandler = defineHandler({
  param: z.object({ offeringId: z.string(), channelId: z.string() }),
  response: z.array(CommentSchema),
})

export const getOfferingsOfferingIdAnalyticsLearnersProgressHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  response: z.array(LearnerProgressResponseSchema),
})

export const getOfferingsOfferingIdAnalyticsMarksAssignmentsHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  response: z.array(AssignmentMarkResponseSchema),
})

export const getOfferingsOfferingIdAnalyticsMarksQuizzesHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  response: z.array(QuizMarkResponseSchema),
})

export const getOfferingsOfferingIdAnalyticsPulsesHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  response: z.array(z.string()),
})

export const getOfferingsOfferingIdAnalyticsPulsesResponsesHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  query: z.object({
    pulseType: z
      .enum(['submit_text', 'MCQ', 'spatial_triangular', 'spatial_planar', 'spatial_linear'])
      .exactOptional(),
    responseTime: z
      .union([
        z.string().min(1),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ])
      .exactOptional(),
  }),
  response: z.array(PulseResponseSchema),
})

export const getOfferingsOfferingIdAnalyticsPulsesPulseIdResponsesHandler = defineHandler({
  param: z.object({ offeringId: z.string(), pulseId: z.string() }),
  response: z.array(PulseResponseSchema),
})

export const getOfferingsOfferingIdAnalyticsSocialNotesHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  response: z.array(SocialNotesResponseSchema),
})

export const getOfferingsOfferingIdAnalyticsSubmissionsAssignmentsHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  response: z.array(AssignmentMarkResponseSchema),
})

export const getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentIdHandler =
  defineHandler({
    param: z.object({ offeringId: z.string(), assessmentId: z.string() }),
    response: z.array(SubmissionMarkResponseSchema),
  })

export const getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentIdHandler =
  defineHandler({
    param: z.object({ offeringId: z.string(), userEmail: z.email(), assessmentId: z.string() }),
    response: z.array(SubmissionMarkResponseSchema),
  })

export const getOfferingsOfferingIdAnalyticsUnitReactionsHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  response: z.array(UnitReactionsAnalyticsResponseSchema),
})

export const getOfferingsOfferingIdAssessmentsHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  response: z.array(AssessmentResponseSchema),
})

export const patchOfferingsOfferingIdAssessmentsAssessmentIdHandler = defineHandler({
  param: z.object({ offeringId: z.string(), assessmentId: z.string() }),
  json: AssessmentSchema,
  response: AssessmentResponseSchema,
})

export const deleteOfferingsOfferingIdAssessmentsAssessmentIdDocumentsDocumentIdHandler =
  defineHandler({
    param: z.object({ offeringId: z.string(), assessmentId: z.string(), documentId: z.string() }),
  })

export const patchOfferingsOfferingIdAssessmentsAssessmentIdUserEmailHandler = defineHandler({
  param: z.object({ offeringId: z.string(), assessmentId: z.string(), userEmail: z.email() }),
  json: z.strictObject({ dueDate: z.iso.datetime({ offset: true }).exactOptional() }),
})

export const getOfferingsOfferingIdBadgesHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  response: BadgeSchema,
})

export const getOfferingsOfferingIdChannelsHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  response: z.array(ChannelResponseSchema),
})

export const postOfferingsOfferingIdChannelsHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  json: ChannelRequiredSchema,
  response: ChannelResponseSchema,
})

export const patchOfferingsOfferingIdChannelsChannelIdHandler = defineHandler({
  param: z.object({ offeringId: z.string(), channelId: z.string() }),
  json: ChannelSchema,
  response: ChannelResponseSchema,
})

export const getOfferingsOfferingIdChannelsChannelIdLearnersHandler = defineHandler({
  param: z.object({ offeringId: z.string(), channelId: z.string() }),
  response: ChannelResponseSchema,
})

export const postOfferingsOfferingIdChannelsChannelIdLearnersHandler = defineHandler({
  param: z.object({ offeringId: z.string(), channelId: z.string() }),
  json: z.strictObject({ email: z.string().exactOptional() }),
})

export const deleteOfferingsOfferingIdChannelsChannelIdLearnersHandler = defineHandler({
  param: z.object({ offeringId: z.string(), channelId: z.string() }),
  json: z.strictObject({ email: z.string().exactOptional() }),
})

export const getOfferingsOfferingIdGroupsHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  response: z.array(AssessmentGroupResponseSchema),
})

export const postOfferingsOfferingIdGroupsHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  json: AssessmentGroupRequiredSchema,
  response: AssessmentGroupResponseSchema,
})

export const getOfferingsOfferingIdGroupsGroupIdLearnersHandler = defineHandler({
  param: z.object({ offeringId: z.string(), groupId: z.string().regex(/^[0-9a-fA-F]{24}$/) }),
  response: z.array(UserResponseSchema),
})

export const postOfferingsOfferingIdGroupsGroupIdLearnersHandler = defineHandler({
  param: z.object({ offeringId: z.string(), groupId: z.string().regex(/^[0-9a-fA-F]{24}$/) }),
  json: z.object({ email: z.string().exactOptional() }),
  response: UserResponseSchema,
})

export const deleteOfferingsOfferingIdGroupsGroupIdLearnersUserEmailHandler = defineHandler({
  param: z.object({
    offeringId: z.string(),
    groupId: z.string().regex(/^[0-9a-fA-F]{24}$/),
    userEmail: z.email(),
  }),
})

export const getOfferingsOfferingIdLearnersPendingSubmissionHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  query: z.object({ days: z.string().exactOptional() }),
  response: z.array(AssessmentPendingSubmissionSchema),
})

export const putOfferingsOfferingIdMetadataCategoryHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  json: z.strictObject({ category: z.string().exactOptional() }),
  response: OfferingMetadataResponseSchema,
})

export const putOfferingsOfferingIdMetadataLevelHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  json: z.strictObject({ level: z.string().exactOptional() }),
  response: OfferingMetadataResponseSchema,
})

export const putOfferingsOfferingIdMetadataTagsHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  json: z.strictObject({ tags: z.array(z.string()).exactOptional() }),
  response: OfferingMetadataResponseSchema,
})

export const putOfferingsOfferingIdMetadataTopicHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  json: z.strictObject({ topic: z.string().exactOptional() }),
  response: OfferingMetadataResponseSchema,
})

export const getOfferingsOfferingIdUsersHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  query: z.object({
    facilitators: z.enum(['true', 'false']).default('true').exactOptional(),
    learners: z.enum(['true', 'false']).default('true').exactOptional(),
    markers: z.enum(['true', 'false']).default('true').exactOptional(),
  }),
  response: z.array(OfferingUserResponseSchema),
})

export const postOfferingsOfferingIdUsersHandler = defineHandler({
  param: z.object({ offeringId: z.string() }),
  json: z.array(OfferingUserSchema),
  response: z.union([
    z.array(OfferingUserAddResponseSchema),
    z.array(z.xor([OfferingUserAddResponseSchema, ErrorSchema])),
  ]),
})

export const getOfferingsOfferingIdUsersMarkerEmailMarksHandler = defineHandler({
  param: z.object({ offeringId: z.string(), markerEmail: z.string() }),
  response: z.array(OfferingUserSchema),
})

export const postOfferingsOfferingIdUsersMarkerEmailMarksHandler = defineHandler({
  param: z.object({ offeringId: z.string(), markerEmail: z.string() }),
  json: z.array(z.string()),
  response: z.array(OfferingUserSchema),
})

export const deleteOfferingsOfferingIdUsersMarkerEmailMarksHandler = defineHandler({
  param: z.object({ offeringId: z.string(), markerEmail: z.string() }),
  json: z.array(z.string()),
  response: z.array(OfferingUserSchema),
})

export const deleteOfferingsOfferingIdUsersUserEmailHandler = defineHandler({
  param: z.object({ offeringId: z.string(), userEmail: z.email() }),
})

export const deleteOfferingsOfferingIdUsersUserEmailAssessmentsAssessmentIdHandler = defineHandler({
  param: z.object({ offeringId: z.string(), userEmail: z.email(), assessmentId: z.string() }),
})

export const postOfferingsOfferingIdUsersUserEmailBadgesAwardHandler = defineHandler({
  param: z.object({ offeringId: z.string(), userEmail: z.email() }),
  response: AwardedResponseSchema,
})

export const getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponseHandler = defineHandler({
  param: z.object({ offeringId: z.string(), userEmail: z.email() }),
  response: z.array(AssignmentsSchema),
})

export const getOrgHandler = defineHandler({ response: OrgResponseSchema })

export const postUsersHandler = defineHandler({ json: UserSchema, response: UserResponseSchema })

export const getUsersAllProgressHandler = defineHandler({
  query: z.object({
    $top: z.string().default('50').exactOptional(),
    $orderby: z.string().exactOptional(),
    $filter: z.string().exactOptional(),
  }),
  response: z.object({
    data: z.object({ progress: z.array(LearnerResponseSchema).exactOptional() }).exactOptional(),
    top: z.int().exactOptional(),
  }),
})

export const getUsersUserEmailHandler = defineHandler({
  param: z.object({ userEmail: z.email() }),
  response: UserResponseSchema,
})

export const patchUsersUserEmailHandler = defineHandler({
  param: z.object({ userEmail: z.email() }),
  json: UserSchema,
  response: UserResponseSchema,
})

export const getUsersUserEmailBadgesHandler = defineHandler({
  param: z.object({ userEmail: z.email() }),
  response: z.array(UserBadgeSchema),
})

export const postUsersUserEmailInviteEmailHandler = defineHandler({
  param: z.object({ userEmail: z.email() }),
})

export const getUsersUserEmailOfferingsHandler = defineHandler({
  param: z.object({ userEmail: z.email() }),
  response: z.array(OfferingMetadataResponseSchema),
})

export const postUsersUserEmailOfferingsHandler = defineHandler({
  param: z.object({ userEmail: z.email() }),
  json: z.array(z.string()),
  response: z.array(OfferingMetadataResponseSchema),
})

export const getUsersUserEmailOfferingsOfferingIdProgressHandler = defineHandler({
  param: z.object({ userEmail: z.email(), offeringId: z.string() }),
  response: z.object({
    completion: z.string().exactOptional(),
    email: z.string().exactOptional(),
    firstName: z.string().exactOptional(),
    id: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
  }),
})

export const postUsersUserEmailPermissionsPermissionNameHandler = defineHandler({
  param: z.object({ userEmail: z.email(), permissionName: z.enum(['builder', 'manager']) }),
  response: UserResponseSchema,
})

export const getUsersUserEmailProgressHandler = defineHandler({
  param: z.object({ userEmail: z.email() }),
  response: LearnerResponseSchema,
})

export const putUsersUserEmailSuspendHandler = defineHandler({
  param: z.object({ userEmail: z.email() }),
  json: SuspendedRequestSchema,
})

export const patchUsersUserEmailTransferHandler = defineHandler({
  param: z.object({ userEmail: z.email() }),
  json: TransferRequestSchema,
})
