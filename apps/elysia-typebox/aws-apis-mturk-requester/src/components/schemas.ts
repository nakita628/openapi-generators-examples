import { t } from 'elysia'

export const AcceptQualificationRequestResponseSchema = t.Object({})

export const StringSchema = t.String()

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const AcceptQualificationRequestRequestSchema = t.Object(
  {
    QualificationRequestId: t.Intersect([StringSchema, t.Unknown()]),
    IntegerValue: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'AcceptQualificationRequestRequest' },
)

export const ServiceFaultSchema = t.Unknown()

export const RequestErrorSchema = t.Unknown()

export const ApproveAssignmentResponseSchema = t.Object({})

export const EntityIdSchema = t.String({ pattern: '^[A-Z0-9]+$', minLength: 1, maxLength: 64 })

export const BooleanSchema = t.Boolean()

export const ApproveAssignmentRequestSchema = t.Object(
  {
    AssignmentId: t.Intersect([EntityIdSchema, t.Unknown()]),
    RequesterFeedback: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OverrideRejection: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ApproveAssignmentRequest' },
)

export const AssociateQualificationWithWorkerResponseSchema = t.Object({})

export const CustomerIdSchema = t.String({ pattern: '^A[A-Z0-9]+$', minLength: 1, maxLength: 64 })

export const AssociateQualificationWithWorkerRequestSchema = t.Object(
  {
    QualificationTypeId: t.Intersect([EntityIdSchema, t.Unknown()]),
    WorkerId: t.Intersect([CustomerIdSchema, t.Unknown()]),
    IntegerValue: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SendNotification: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'AssociateQualificationWithWorkerRequest' },
)

export const CreateAdditionalAssignmentsForHITResponseSchema = t.Object({})

export const IdempotencyTokenSchema = t.String({ minLength: 1, maxLength: 64 })

export const CreateAdditionalAssignmentsForHITRequestSchema = t.Object(
  {
    HITId: t.Intersect([EntityIdSchema, t.Unknown()]),
    NumberOfAdditionalAssignments: t.Intersect([IntegerSchema, t.Unknown()]),
    UniqueRequestToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
  },
  { title: 'CreateAdditionalAssignmentsForHITRequest' },
)

export const TimestampSchema = t.Date()

export const HITStatusSchema = t.UnionEnum(
  ['Assignable', 'Unassignable', 'Reviewable', 'Reviewing', 'Disposed'],
  { default: undefined },
)

export const CurrencyAmountSchema = t.String({
  pattern: '^[0-9]+(\\.)?[0-9]{0,2}$',
  description: 'A string representing a currency amount.',
})

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const ComparatorSchema = t.UnionEnum(
  [
    'LessThan',
    'LessThanOrEqualTo',
    'GreaterThan',
    'GreaterThanOrEqualTo',
    'EqualTo',
    'NotEqualTo',
    'Exists',
    'DoesNotExist',
    'In',
    'NotIn',
  ],
  { default: undefined },
)

export const IntegerListSchema = t.Array(IntegerSchema)

export const CountryParametersSchema = t.String({ minLength: 2, maxLength: 2 })

export const LocaleSchema = t.Object(
  {
    Country: t.Intersect([CountryParametersSchema, t.Unknown()]),
    Subdivision: t.Optional(t.Intersect([CountryParametersSchema, t.Unknown()])),
  },
  { description: 'The Locale data structure represents a geographical region or location.' },
)

export const LocaleListSchema = t.Array(LocaleSchema)

export const HITAccessActionsSchema = t.UnionEnum(
  ['Accept', 'PreviewAndAccept', 'DiscoverPreviewAndAccept'],
  { default: undefined },
)

export const QualificationRequirementSchema = t.Object(
  {
    QualificationTypeId: t.Intersect([StringSchema, t.Unknown()]),
    Comparator: t.Intersect([ComparatorSchema, t.Unknown()]),
    IntegerValues: t.Optional(t.Intersect([IntegerListSchema, t.Unknown()])),
    LocaleValues: t.Optional(t.Intersect([LocaleListSchema, t.Unknown()])),
    RequiredToPreview: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ActionsGuarded: t.Optional(t.Intersect([HITAccessActionsSchema, t.Unknown()])),
  },
  {
    description:
      ' The QualificationRequirement data structure describes a Qualification that a Worker must have before the Worker is allowed to accept a HIT. A requirement may optionally state that a Worker must have the Qualification in order to preview the HIT, or see the HIT in search results. ',
  },
)

export const QualificationRequirementListSchema = t.Array(QualificationRequirementSchema)

export const HITReviewStatusSchema = t.UnionEnum(
  ['NotReviewed', 'MarkedForReview', 'ReviewedAppropriate', 'ReviewedInappropriate'],
  { default: undefined },
)

export const HITSchema = t.Object(
  {
    HITId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    HITTypeId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    HITGroupId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    HITLayoutId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Question: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Keywords: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HITStatus: t.Optional(t.Intersect([HITStatusSchema, t.Unknown()])),
    MaxAssignments: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Reward: t.Optional(CurrencyAmountSchema),
    AutoApprovalDelayInSeconds: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Expiration: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    AssignmentDurationInSeconds: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    RequesterAnnotation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    QualificationRequirements: t.Optional(
      t.Intersect([QualificationRequirementListSchema, t.Unknown()]),
    ),
    HITReviewStatus: t.Optional(t.Intersect([HITReviewStatusSchema, t.Unknown()])),
    NumberOfAssignmentsPending: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NumberOfAssignmentsAvailable: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NumberOfAssignmentsCompleted: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      ' The HIT data structure represents a single HIT, including all the information necessary for a Worker to accept and complete the HIT.',
  },
)

export const CreateHITResponseSchema = t.Object({
  HIT: t.Optional(t.Intersect([HITSchema, t.Unknown()])),
})

export const StringListSchema = t.Array(StringSchema)

export const ParameterMapEntrySchema = t.Object(
  {
    Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      ' This data structure is the data type for the AnswerKey parameter of the ScoreMyKnownAnswers/2011-09-01 Review Policy. ',
  },
)

export const ParameterMapEntryListSchema = t.Array(ParameterMapEntrySchema)

export const PolicyParameterSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    MapEntries: t.Optional(t.Intersect([ParameterMapEntryListSchema, t.Unknown()])),
  },
  { description: ' Name of the parameter from the Review policy. ' },
)

export const PolicyParameterListSchema = t.Array(PolicyParameterSchema)

export const ReviewPolicySchema = t.Object(
  {
    PolicyName: t.Intersect([StringSchema, t.Unknown()]),
    Parameters: t.Optional(t.Intersect([PolicyParameterListSchema, t.Unknown()])),
  },
  {
    description:
      ' HIT Review Policy data structures represent HIT review policies, which you specify when you create a HIT. ',
  },
)

export const HITLayoutParameterSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Value: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      ' The HITLayoutParameter data structure defines parameter values used with a HITLayout. A HITLayout is a reusable Amazon Mechanical Turk project template used to provide Human Intelligence Task (HIT) question data for CreateHIT. ',
  },
)

export const HITLayoutParameterListSchema = t.Array(HITLayoutParameterSchema)

export const CreateHITRequestSchema = t.Object(
  {
    MaxAssignments: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    AutoApprovalDelayInSeconds: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    LifetimeInSeconds: t.Intersect([LongSchema, t.Unknown()]),
    AssignmentDurationInSeconds: t.Intersect([LongSchema, t.Unknown()]),
    Reward: t.Intersect([CurrencyAmountSchema, t.Unknown()]),
    Title: t.Intersect([StringSchema, t.Unknown()]),
    Keywords: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Intersect([StringSchema, t.Unknown()]),
    Question: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequesterAnnotation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    QualificationRequirements: t.Optional(
      t.Intersect([QualificationRequirementListSchema, t.Unknown()]),
    ),
    UniqueRequestToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
    AssignmentReviewPolicy: t.Optional(t.Intersect([ReviewPolicySchema, t.Unknown()])),
    HITReviewPolicy: t.Optional(t.Intersect([ReviewPolicySchema, t.Unknown()])),
    HITLayoutId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    HITLayoutParameters: t.Optional(t.Intersect([HITLayoutParameterListSchema, t.Unknown()])),
  },
  { title: 'CreateHITRequest' },
)

export const CreateHITTypeResponseSchema = t.Object({
  HITTypeId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
})

export const CreateHITTypeRequestSchema = t.Object(
  {
    AutoApprovalDelayInSeconds: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    AssignmentDurationInSeconds: t.Intersect([LongSchema, t.Unknown()]),
    Reward: t.Intersect([CurrencyAmountSchema, t.Unknown()]),
    Title: t.Intersect([StringSchema, t.Unknown()]),
    Keywords: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Intersect([StringSchema, t.Unknown()]),
    QualificationRequirements: t.Optional(
      t.Intersect([QualificationRequirementListSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateHITTypeRequest' },
)

export const CreateHITWithHITTypeResponseSchema = t.Object({
  HIT: t.Optional(t.Intersect([HITSchema, t.Unknown()])),
})

export const CreateHITWithHITTypeRequestSchema = t.Object(
  {
    HITTypeId: t.Intersect([EntityIdSchema, t.Unknown()]),
    MaxAssignments: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    LifetimeInSeconds: t.Intersect([LongSchema, t.Unknown()]),
    Question: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequesterAnnotation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UniqueRequestToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
    AssignmentReviewPolicy: t.Optional(t.Intersect([ReviewPolicySchema, t.Unknown()])),
    HITReviewPolicy: t.Optional(t.Intersect([ReviewPolicySchema, t.Unknown()])),
    HITLayoutId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    HITLayoutParameters: t.Optional(t.Intersect([HITLayoutParameterListSchema, t.Unknown()])),
  },
  { title: 'CreateHITWithHITTypeRequest' },
)

export const QualificationTypeStatusSchema = t.UnionEnum(['Active', 'Inactive'], {
  default: undefined,
})

export const QualificationTypeSchema = t.Object(
  {
    QualificationTypeId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Keywords: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    QualificationTypeStatus: t.Optional(t.Intersect([QualificationTypeStatusSchema, t.Unknown()])),
    Test: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TestDurationInSeconds: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    AnswerKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RetryDelayInSeconds: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    IsRequestable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AutoGranted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AutoGrantedValue: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      ' The QualificationType data structure represents a Qualification type, a description of a property of a Worker that must match the requirements of a HIT for the Worker to be able to accept the HIT. The type also describes how a Worker can obtain a Qualification of that type, such as through a Qualification test. ',
  },
)

export const CreateQualificationTypeResponseSchema = t.Object({
  QualificationType: t.Optional(t.Intersect([QualificationTypeSchema, t.Unknown()])),
})

export const CreateQualificationTypeRequestSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Keywords: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Intersect([StringSchema, t.Unknown()]),
    QualificationTypeStatus: t.Intersect([QualificationTypeStatusSchema, t.Unknown()]),
    RetryDelayInSeconds: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Test: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AnswerKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TestDurationInSeconds: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    AutoGranted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AutoGrantedValue: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'CreateQualificationTypeRequest' },
)

export const CreateWorkerBlockResponseSchema = t.Object({})

export const CreateWorkerBlockRequestSchema = t.Object(
  {
    WorkerId: t.Intersect([CustomerIdSchema, t.Unknown()]),
    Reason: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'CreateWorkerBlockRequest' },
)

export const DeleteHITResponseSchema = t.Object({})

export const DeleteHITRequestSchema = t.Object(
  { HITId: t.Intersect([EntityIdSchema, t.Unknown()]) },
  { title: 'DeleteHITRequest' },
)

export const DeleteQualificationTypeResponseSchema = t.Object({})

export const DeleteQualificationTypeRequestSchema = t.Object(
  { QualificationTypeId: t.Intersect([EntityIdSchema, t.Unknown()]) },
  { title: 'DeleteQualificationTypeRequest' },
)

export const DeleteWorkerBlockResponseSchema = t.Object({})

export const DeleteWorkerBlockRequestSchema = t.Object(
  {
    WorkerId: t.Intersect([CustomerIdSchema, t.Unknown()]),
    Reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DeleteWorkerBlockRequest' },
)

export const DisassociateQualificationFromWorkerResponseSchema = t.Object({})

export const DisassociateQualificationFromWorkerRequestSchema = t.Object(
  {
    WorkerId: t.Intersect([CustomerIdSchema, t.Unknown()]),
    QualificationTypeId: t.Intersect([EntityIdSchema, t.Unknown()]),
    Reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DisassociateQualificationFromWorkerRequest' },
)

export const GetAccountBalanceResponseSchema = t.Object({
  AvailableBalance: t.Optional(CurrencyAmountSchema),
  OnHoldBalance: t.Optional(CurrencyAmountSchema),
})

export const GetAccountBalanceRequestSchema = t.Object({}, { title: 'GetAccountBalanceRequest' })

export const AssignmentStatusSchema = t.UnionEnum(['Submitted', 'Approved', 'Rejected'], {
  default: undefined,
})

export const AssignmentSchema = t.Object(
  {
    AssignmentId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    WorkerId: t.Optional(t.Intersect([CustomerIdSchema, t.Unknown()])),
    HITId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    AssignmentStatus: t.Optional(t.Intersect([AssignmentStatusSchema, t.Unknown()])),
    AutoApprovalTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    AcceptTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SubmitTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ApprovalTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    RejectionTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Deadline: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Answer: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequesterFeedback: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      " The Assignment data structure represents a single assignment of a HIT to a Worker. The assignment tracks the Worker's efforts to complete the HIT, and contains the results for later retrieval. ",
  },
)

export const GetAssignmentResponseSchema = t.Object({
  Assignment: t.Optional(t.Intersect([AssignmentSchema, t.Unknown()])),
  HIT: t.Optional(t.Intersect([HITSchema, t.Unknown()])),
})

export const GetAssignmentRequestSchema = t.Object(
  { AssignmentId: t.Intersect([EntityIdSchema, t.Unknown()]) },
  { title: 'GetAssignmentRequest' },
)

export const GetFileUploadURLResponseSchema = t.Object({
  FileUploadURL: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetFileUploadURLRequestSchema = t.Object(
  {
    AssignmentId: t.Intersect([EntityIdSchema, t.Unknown()]),
    QuestionIdentifier: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'GetFileUploadURLRequest' },
)

export const GetHITResponseSchema = t.Object({
  HIT: t.Optional(t.Intersect([HITSchema, t.Unknown()])),
})

export const GetHITRequestSchema = t.Object(
  { HITId: t.Intersect([EntityIdSchema, t.Unknown()]) },
  { title: 'GetHITRequest' },
)

export const QualificationStatusSchema = t.UnionEnum(['Granted', 'Revoked'], { default: undefined })

export const QualificationSchema = t.Object(
  {
    QualificationTypeId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    WorkerId: t.Optional(t.Intersect([CustomerIdSchema, t.Unknown()])),
    GrantTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    IntegerValue: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    LocaleValue: t.Optional(LocaleSchema),
    Status: t.Optional(t.Intersect([QualificationStatusSchema, t.Unknown()])),
  },
  {
    description:
      'The Qualification data structure represents a Qualification assigned to a user, including the Qualification type and the value (score).',
  },
)

export const GetQualificationScoreResponseSchema = t.Object({
  Qualification: t.Optional(t.Intersect([QualificationSchema, t.Unknown()])),
})

export const GetQualificationScoreRequestSchema = t.Object(
  {
    QualificationTypeId: t.Intersect([EntityIdSchema, t.Unknown()]),
    WorkerId: t.Intersect([CustomerIdSchema, t.Unknown()]),
  },
  { title: 'GetQualificationScoreRequest' },
)

export const GetQualificationTypeResponseSchema = t.Object({
  QualificationType: t.Optional(t.Intersect([QualificationTypeSchema, t.Unknown()])),
})

export const GetQualificationTypeRequestSchema = t.Object(
  { QualificationTypeId: t.Intersect([EntityIdSchema, t.Unknown()]) },
  { title: 'GetQualificationTypeRequest' },
)

export const PaginationTokenSchema = t.String({
  minLength: 1,
  maxLength: 255,
  description:
    'If the previous response was incomplete (because there is more data to retrieve), Amazon Mechanical Turk returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
})

export const AssignmentListSchema = t.Array(AssignmentSchema)

export const ListAssignmentsForHITResponseSchema = t.Object({
  NextToken: t.Optional(PaginationTokenSchema),
  NumResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  Assignments: t.Optional(t.Intersect([AssignmentListSchema, t.Unknown()])),
})

export const ResultSizeSchema = t.Integer({ minimum: 1, maximum: 100 })

export const AssignmentStatusListSchema = t.Array(AssignmentStatusSchema)

export const ListAssignmentsForHITRequestSchema = t.Object(
  {
    HITId: t.Intersect([EntityIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(ResultSizeSchema),
    AssignmentStatuses: t.Optional(t.Intersect([AssignmentStatusListSchema, t.Unknown()])),
  },
  { title: 'ListAssignmentsForHITRequest' },
)

export const BonusPaymentSchema = t.Object(
  {
    WorkerId: t.Optional(t.Intersect([CustomerIdSchema, t.Unknown()])),
    BonusAmount: t.Optional(CurrencyAmountSchema),
    AssignmentId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    Reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GrantTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'An object representing a Bonus payment paid to a Worker.' },
)

export const BonusPaymentListSchema = t.Array(BonusPaymentSchema)

export const ListBonusPaymentsResponseSchema = t.Object({
  NumResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  NextToken: t.Optional(PaginationTokenSchema),
  BonusPayments: t.Optional(t.Intersect([BonusPaymentListSchema, t.Unknown()])),
})

export const ListBonusPaymentsRequestSchema = t.Object(
  {
    HITId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    AssignmentId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(ResultSizeSchema),
  },
  { title: 'ListBonusPaymentsRequest' },
)

export const HITListSchema = t.Array(HITSchema)

export const ListHITsResponseSchema = t.Object({
  NextToken: t.Optional(PaginationTokenSchema),
  NumResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  HITs: t.Optional(t.Intersect([HITListSchema, t.Unknown()])),
})

export const ListHITsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(ResultSizeSchema),
  },
  { title: 'ListHITsRequest' },
)

export const ListHITsForQualificationTypeResponseSchema = t.Object({
  NextToken: t.Optional(PaginationTokenSchema),
  NumResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  HITs: t.Optional(t.Intersect([HITListSchema, t.Unknown()])),
})

export const ListHITsForQualificationTypeRequestSchema = t.Object(
  {
    QualificationTypeId: t.Intersect([EntityIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ResultSizeSchema, t.Unknown()])),
  },
  { title: 'ListHITsForQualificationTypeRequest' },
)

export const QualificationRequestSchema = t.Object(
  {
    QualificationRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    QualificationTypeId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    WorkerId: t.Optional(t.Intersect([CustomerIdSchema, t.Unknown()])),
    Test: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Answer: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubmitTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      ' The QualificationRequest data structure represents a request a Worker has made for a Qualification. ',
  },
)

export const QualificationRequestListSchema = t.Array(QualificationRequestSchema)

export const ListQualificationRequestsResponseSchema = t.Object({
  NumResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  NextToken: t.Optional(PaginationTokenSchema),
  QualificationRequests: t.Optional(t.Intersect([QualificationRequestListSchema, t.Unknown()])),
})

export const ListQualificationRequestsRequestSchema = t.Object(
  {
    QualificationTypeId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    NextToken: t.Optional(PaginationTokenSchema),
    MaxResults: t.Optional(t.Intersect([ResultSizeSchema, t.Unknown()])),
  },
  { title: 'ListQualificationRequestsRequest' },
)

export const QualificationTypeListSchema = t.Array(QualificationTypeSchema)

export const ListQualificationTypesResponseSchema = t.Object({
  NumResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  NextToken: t.Optional(PaginationTokenSchema),
  QualificationTypes: t.Optional(t.Intersect([QualificationTypeListSchema, t.Unknown()])),
})

export const ListQualificationTypesRequestSchema = t.Object(
  {
    Query: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MustBeRequestable: t.Intersect([BooleanSchema, t.Unknown()]),
    MustBeOwnedByCaller: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NextToken: t.Optional(PaginationTokenSchema),
    MaxResults: t.Optional(t.Intersect([ResultSizeSchema, t.Unknown()])),
  },
  { title: 'ListQualificationTypesRequest' },
)

export const ReviewResultDetailSchema = t.Object(
  {
    ActionId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    SubjectId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    SubjectType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    QuestionId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      ' This data structure is returned multiple times for each result specified in the Review Policy. ',
  },
)

export const ReviewResultDetailListSchema = t.Array(ReviewResultDetailSchema)

export const ReviewActionStatusSchema = t.UnionEnum(
  ['Intended', 'Succeeded', 'Failed', 'Cancelled'],
  { default: undefined },
)

export const ReviewActionDetailSchema = t.Object(
  {
    ActionId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    ActionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    TargetType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ReviewActionStatusSchema, t.Unknown()])),
    CompleteTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Result: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      ' Both the AssignmentReviewReport and the HITReviewReport elements contains the ReviewActionDetail data structure. This structure is returned multiple times for each action specified in the Review Policy. ',
  },
)

export const ReviewActionDetailListSchema = t.Array(ReviewActionDetailSchema)

export const ReviewReportSchema = t.Object(
  {
    ReviewResults: t.Optional(t.Intersect([ReviewResultDetailListSchema, t.Unknown()])),
    ReviewActions: t.Optional(t.Intersect([ReviewActionDetailListSchema, t.Unknown()])),
  },
  { description: ' Contains both ReviewResult and ReviewAction elements for a particular HIT. ' },
)

export const ListReviewPolicyResultsForHITResponseSchema = t.Object({
  HITId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
  AssignmentReviewPolicy: t.Optional(t.Intersect([ReviewPolicySchema, t.Unknown()])),
  HITReviewPolicy: t.Optional(t.Intersect([ReviewPolicySchema, t.Unknown()])),
  AssignmentReviewReport: t.Optional(t.Intersect([ReviewReportSchema, t.Unknown()])),
  HITReviewReport: t.Optional(t.Intersect([ReviewReportSchema, t.Unknown()])),
  NextToken: t.Optional(PaginationTokenSchema),
})

export const ReviewPolicyLevelSchema = t.UnionEnum(['Assignment', 'HIT'], { default: undefined })

export const ReviewPolicyLevelListSchema = t.Array(ReviewPolicyLevelSchema)

export const ListReviewPolicyResultsForHITRequestSchema = t.Object(
  {
    HITId: t.Intersect([EntityIdSchema, t.Unknown()]),
    PolicyLevels: t.Optional(t.Intersect([ReviewPolicyLevelListSchema, t.Unknown()])),
    RetrieveActions: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RetrieveResults: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ResultSizeSchema, t.Unknown()])),
  },
  { title: 'ListReviewPolicyResultsForHITRequest' },
)

export const ListReviewableHITsResponseSchema = t.Object({
  NextToken: t.Optional(PaginationTokenSchema),
  NumResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  HITs: t.Optional(t.Intersect([HITListSchema, t.Unknown()])),
})

export const ReviewableHITStatusSchema = t.UnionEnum(['Reviewable', 'Reviewing'], {
  default: undefined,
})

export const ListReviewableHITsRequestSchema = t.Object(
  {
    HITTypeId: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ReviewableHITStatusSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ResultSizeSchema, t.Unknown()])),
  },
  { title: 'ListReviewableHITsRequest' },
)

export const WorkerBlockSchema = t.Object(
  {
    WorkerId: t.Optional(t.Intersect([CustomerIdSchema, t.Unknown()])),
    Reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      ' The WorkerBlock data structure represents a Worker who has been blocked. It has two elements: the WorkerId and the Reason for the block. ',
  },
)

export const WorkerBlockListSchema = t.Array(WorkerBlockSchema)

export const ListWorkerBlocksResponseSchema = t.Object({
  NextToken: t.Optional(PaginationTokenSchema),
  NumResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  WorkerBlocks: t.Optional(t.Intersect([WorkerBlockListSchema, t.Unknown()])),
})

export const ListWorkerBlocksRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(ResultSizeSchema),
  },
  { title: 'ListWorkerBlocksRequest' },
)

export const QualificationListSchema = t.Array(QualificationSchema)

export const ListWorkersWithQualificationTypeResponseSchema = t.Object({
  NextToken: t.Optional(PaginationTokenSchema),
  NumResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  Qualifications: t.Optional(t.Intersect([QualificationListSchema, t.Unknown()])),
})

export const ListWorkersWithQualificationTypeRequestSchema = t.Object(
  {
    QualificationTypeId: t.Intersect([EntityIdSchema, t.Unknown()]),
    Status: t.Optional(t.Intersect([QualificationStatusSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ResultSizeSchema, t.Unknown()])),
  },
  { title: 'ListWorkersWithQualificationTypeRequest' },
)

export const NotifyWorkersFailureCodeSchema = t.UnionEnum(['SoftFailure', 'HardFailure'], {
  default: undefined,
})

export const NotifyWorkersFailureStatusSchema = t.Object(
  {
    NotifyWorkersFailureCode: t.Optional(
      t.Intersect([NotifyWorkersFailureCodeSchema, t.Unknown()]),
    ),
    NotifyWorkersFailureMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    WorkerId: t.Optional(t.Intersect([CustomerIdSchema, t.Unknown()])),
  },
  {
    description:
      ' When MTurk encounters an issue with notifying the Workers you specified, it returns back this object with failure details. ',
  },
)

export const NotifyWorkersFailureStatusListSchema = t.Array(NotifyWorkersFailureStatusSchema)

export const NotifyWorkersResponseSchema = t.Object({
  NotifyWorkersFailureStatuses: t.Optional(
    t.Intersect([NotifyWorkersFailureStatusListSchema, t.Unknown()]),
  ),
})

export const CustomerIdListSchema = t.Array(CustomerIdSchema)

export const NotifyWorkersRequestSchema = t.Object(
  {
    Subject: t.Intersect([StringSchema, t.Unknown()]),
    MessageText: t.Intersect([StringSchema, t.Unknown()]),
    WorkerIds: t.Intersect([CustomerIdListSchema, t.Unknown()]),
  },
  { title: 'NotifyWorkersRequest' },
)

export const RejectAssignmentResponseSchema = t.Object({})

export const RejectAssignmentRequestSchema = t.Object(
  {
    AssignmentId: t.Intersect([EntityIdSchema, t.Unknown()]),
    RequesterFeedback: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'RejectAssignmentRequest' },
)

export const RejectQualificationRequestResponseSchema = t.Object({})

export const RejectQualificationRequestRequestSchema = t.Object(
  {
    QualificationRequestId: t.Intersect([StringSchema, t.Unknown()]),
    Reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'RejectQualificationRequestRequest' },
)

export const SendBonusResponseSchema = t.Object({})

export const SendBonusRequestSchema = t.Object(
  {
    WorkerId: t.Intersect([CustomerIdSchema, t.Unknown()]),
    BonusAmount: t.Intersect([CurrencyAmountSchema, t.Unknown()]),
    AssignmentId: t.Intersect([EntityIdSchema, t.Unknown()]),
    Reason: t.Intersect([StringSchema, t.Unknown()]),
    UniqueRequestToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
  },
  { title: 'SendBonusRequest' },
)

export const SendTestEventNotificationResponseSchema = t.Object({})

export const NotificationTransportSchema = t.UnionEnum(['Email', 'SQS', 'SNS'], {
  default: undefined,
})

export const EventTypeSchema = t.UnionEnum(
  [
    'AssignmentAccepted',
    'AssignmentAbandoned',
    'AssignmentReturned',
    'AssignmentSubmitted',
    'AssignmentRejected',
    'AssignmentApproved',
    'HITCreated',
    'HITExpired',
    'HITReviewable',
    'HITExtended',
    'HITDisposed',
    'Ping',
  ],
  { default: undefined },
)

export const EventTypeListSchema = t.Array(EventTypeSchema)

export const NotificationSpecificationSchema = t.Object(
  {
    Destination: t.Intersect([StringSchema, t.Unknown()]),
    Transport: t.Intersect([NotificationTransportSchema, t.Unknown()]),
    Version: t.Intersect([StringSchema, t.Unknown()]),
    EventTypes: t.Intersect([EventTypeListSchema, t.Unknown()]),
  },
  {
    description:
      'The NotificationSpecification data structure describes a HIT event notification for a HIT type.',
  },
)

export const SendTestEventNotificationRequestSchema = t.Object(
  {
    Notification: t.Intersect([NotificationSpecificationSchema, t.Unknown()]),
    TestEventType: t.Intersect([EventTypeSchema, t.Unknown()]),
  },
  { title: 'SendTestEventNotificationRequest' },
)

export const UpdateExpirationForHITResponseSchema = t.Object({})

export const UpdateExpirationForHITRequestSchema = t.Object(
  {
    HITId: t.Intersect([EntityIdSchema, t.Unknown()]),
    ExpireAt: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { title: 'UpdateExpirationForHITRequest' },
)

export const UpdateHITReviewStatusResponseSchema = t.Object({})

export const UpdateHITReviewStatusRequestSchema = t.Object(
  {
    HITId: t.Intersect([EntityIdSchema, t.Unknown()]),
    Revert: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateHITReviewStatusRequest' },
)

export const UpdateHITTypeOfHITResponseSchema = t.Object({})

export const UpdateHITTypeOfHITRequestSchema = t.Object(
  {
    HITId: t.Intersect([EntityIdSchema, t.Unknown()]),
    HITTypeId: t.Intersect([EntityIdSchema, t.Unknown()]),
  },
  { title: 'UpdateHITTypeOfHITRequest' },
)

export const UpdateNotificationSettingsResponseSchema = t.Object({})

export const UpdateNotificationSettingsRequestSchema = t.Object(
  {
    HITTypeId: t.Intersect([EntityIdSchema, t.Unknown()]),
    Notification: t.Optional(t.Intersect([NotificationSpecificationSchema, t.Unknown()])),
    Active: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateNotificationSettingsRequest' },
)

export const UpdateQualificationTypeResponseSchema = t.Object({
  QualificationType: t.Optional(t.Intersect([QualificationTypeSchema, t.Unknown()])),
})

export const UpdateQualificationTypeRequestSchema = t.Object(
  {
    QualificationTypeId: t.Intersect([EntityIdSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    QualificationTypeStatus: t.Optional(t.Intersect([QualificationTypeStatusSchema, t.Unknown()])),
    Test: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AnswerKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TestDurationInSeconds: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    RetryDelayInSeconds: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    AutoGranted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AutoGrantedValue: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'UpdateQualificationTypeRequest' },
)
