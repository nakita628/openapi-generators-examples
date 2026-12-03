import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AcceptQualificationRequestResponseSchema = type({})

export type AcceptQualificationRequestResponse =
  typeof AcceptQualificationRequestResponseSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const AcceptQualificationRequestRequestSchema = type({
  QualificationRequestId: type(StringSchema).and(
    type('unknown').describe(
      'The ID of the Qualification request, as returned by the <code>GetQualificationRequests</code> operation.',
    ),
  ),
  'IntegerValue?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The value of the Qualification. You can omit this value if you are using the presence or absence of the Qualification as the basis for a HIT requirement. ',
    ),
  ),
})

export type AcceptQualificationRequestRequest = typeof AcceptQualificationRequestRequestSchema.infer

export const ServiceFaultSchema = type('unknown')

export type ServiceFault = typeof ServiceFaultSchema.infer

export const RequestErrorSchema = type('unknown')

export type RequestError = typeof RequestErrorSchema.infer

export const ApproveAssignmentResponseSchema = type({})

export type ApproveAssignmentResponse = typeof ApproveAssignmentResponseSchema.infer

export const EntityIdSchema = type('string')
  .and(/^[A-Z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type EntityId = typeof EntityIdSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const ApproveAssignmentRequestSchema = type({
  AssignmentId: type(EntityIdSchema).and(
    type('unknown').describe(
      ' The ID of the assignment. The assignment must correspond to a HIT created by the Requester. ',
    ),
  ),
  'RequesterFeedback?': type(StringSchema).and(
    type('unknown').describe(
      ' A message for the Worker, which the Worker can see in the Status section of the web site. ',
    ),
  ),
  'OverrideRejection?': type(BooleanSchema).and(
    type('unknown').describe(
      ' A flag indicating that an assignment should be approved even if it was previously rejected. Defaults to <code>False</code>. ',
    ),
  ),
})

export type ApproveAssignmentRequest = typeof ApproveAssignmentRequestSchema.infer

export const AssociateQualificationWithWorkerResponseSchema = type({})

export type AssociateQualificationWithWorkerResponse =
  typeof AssociateQualificationWithWorkerResponseSchema.infer

export const CustomerIdSchema = type('string')
  .and(/^A[A-Z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type CustomerId = typeof CustomerIdSchema.infer

export const AssociateQualificationWithWorkerRequestSchema = type({
  QualificationTypeId: type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID of the Qualification type to use for the assigned Qualification.',
    ),
  ),
  WorkerId: type(CustomerIdSchema).and(
    type('unknown').describe(
      ' The ID of the Worker to whom the Qualification is being assigned. Worker IDs are included with submitted HIT assignments and Qualification requests. ',
    ),
  ),
  'IntegerValue?': type(IntegerSchema).and(
    type('unknown').describe('The value of the Qualification to assign.'),
  ),
  'SendNotification?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Specifies whether to send a notification email message to the Worker saying that the qualification was assigned to the Worker. Note: this is true by default. ',
    ),
  ),
})

export type AssociateQualificationWithWorkerRequest =
  typeof AssociateQualificationWithWorkerRequestSchema.infer

export const CreateAdditionalAssignmentsForHITResponseSchema = type({})

export type CreateAdditionalAssignmentsForHITResponse =
  typeof CreateAdditionalAssignmentsForHITResponseSchema.infer

export const IdempotencyTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type IdempotencyToken = typeof IdempotencyTokenSchema.infer

export const CreateAdditionalAssignmentsForHITRequestSchema = type({
  HITId: type(EntityIdSchema).and(type('unknown').describe('The ID of the HIT to extend.')),
  NumberOfAdditionalAssignments: type(IntegerSchema).and(
    type('unknown').describe('The number of additional assignments to request for this HIT.'),
  ),
  'UniqueRequestToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      ' A unique identifier for this request, which allows you to retry the call on error without extending the HIT multiple times. This is useful in cases such as network timeouts where it is unclear whether or not the call succeeded on the server. If the extend HIT already exists in the system from a previous call using the same <code>UniqueRequestToken</code>, subsequent calls will return an error with a message containing the request ID. ',
    ),
  ),
})

export type CreateAdditionalAssignmentsForHITRequest =
  typeof CreateAdditionalAssignmentsForHITRequestSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const HITStatusSchema = type(
  "'Assignable' | 'Unassignable' | 'Reviewable' | 'Reviewing' | 'Disposed'",
)

export type HITStatus = typeof HITStatusSchema.infer

export const CurrencyAmountSchema = type('string')
  .and(/^[0-9]+(\.)?[0-9]{0,2}$/)
  .describe('A string representing a currency amount.')

export type CurrencyAmount = typeof CurrencyAmountSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const ComparatorSchema = type(
  "'LessThan' | 'LessThanOrEqualTo' | 'GreaterThan' | 'GreaterThanOrEqualTo' | 'EqualTo' | 'NotEqualTo' | 'Exists' | 'DoesNotExist' | 'In' | 'NotIn'",
)

export type Comparator = typeof ComparatorSchema.infer

export const IntegerListSchema = type(IntegerSchema).array()

export type IntegerList = typeof IntegerListSchema.infer

export const CountryParametersSchema = type('string').narrow(
  (data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'),
)

export type CountryParameters = typeof CountryParametersSchema.infer

export const LocaleSchema = type({
  Country: type(CountryParametersSchema).and(
    type('unknown').describe(
      ' The country of the locale. Must be a valid ISO 3166 country code. For example, the code US refers to the United States of America. ',
    ),
  ),
  'Subdivision?': type(CountryParametersSchema).and(
    type('unknown').describe(
      'The state or subdivision of the locale. A valid ISO 3166-2 subdivision code. For example, the code WA refers to the state of Washington.',
    ),
  ),
}).describe('The Locale data structure represents a geographical region or location.')

export type Locale = typeof LocaleSchema.infer

export const LocaleListSchema = type(LocaleSchema).array()

export type LocaleList = typeof LocaleListSchema.infer

export const HITAccessActionsSchema = type(
  "'Accept' | 'PreviewAndAccept' | 'DiscoverPreviewAndAccept'",
)

export type HITAccessActions = typeof HITAccessActionsSchema.infer

export const QualificationRequirementSchema = type({
  QualificationTypeId: type(StringSchema).and(
    type('unknown').describe(' The ID of the Qualification type for the requirement.'),
  ),
  Comparator: type(ComparatorSchema).and(
    type('unknown').describe(
      "The kind of comparison to make against a Qualification's value. You can compare a Qualification's value to an IntegerValue to see if it is LessThan, LessThanOrEqualTo, GreaterThan, GreaterThanOrEqualTo, EqualTo, or NotEqualTo the IntegerValue. You can compare it to a LocaleValue to see if it is EqualTo, or NotEqualTo the LocaleValue. You can check to see if the value is In or NotIn a set of IntegerValue or LocaleValue values. Lastly, a Qualification requirement can also test if a Qualification Exists or DoesNotExist in the user's profile, regardless of its value. ",
    ),
  ),
  'IntegerValues?': type(IntegerListSchema).and(
    type('unknown').describe(
      " The integer value to compare against the Qualification's value. IntegerValue must not be present if Comparator is Exists or DoesNotExist. IntegerValue can only be used if the Qualification type has an integer value; it cannot be used with the Worker_Locale QualificationType ID. When performing a set comparison by using the In or the NotIn comparator, you can use up to 15 IntegerValue elements in a QualificationRequirement data structure. ",
    ),
  ),
  'LocaleValues?': type(LocaleListSchema).and(
    type('unknown').describe(
      " The locale value to compare against the Qualification's value. The local value must be a valid ISO 3166 country code or supports ISO 3166-2 subdivisions. LocaleValue can only be used with a Worker_Locale QualificationType ID. LocaleValue can only be used with the EqualTo, NotEqualTo, In, and NotIn comparators. You must only use a single LocaleValue element when using the EqualTo or NotEqualTo comparators. When performing a set comparison by using the In or the NotIn comparator, you can use up to 30 LocaleValue elements in a QualificationRequirement data structure. ",
    ),
  ),
  'RequiredToPreview?': type(BooleanSchema).and(
    type('unknown').describe(
      " DEPRECATED: Use the <code>ActionsGuarded</code> field instead. If RequiredToPreview is true, the question data for the HIT will not be shown when a Worker whose Qualifications do not meet this requirement tries to preview the HIT. That is, a Worker's Qualifications must meet all of the requirements for which RequiredToPreview is true in order to preview the HIT. If a Worker meets all of the requirements where RequiredToPreview is true (or if there are no such requirements), but does not meet all of the requirements for the HIT, the Worker will be allowed to preview the HIT's question data, but will not be allowed to accept and complete the HIT. The default is false. This should not be used in combination with the <code>ActionsGuarded</code> field. ",
    ),
  ),
  'ActionsGuarded?': type(HITAccessActionsSchema).and(
    type('unknown').describe(
      ' Setting this attribute prevents Workers whose Qualifications do not meet this QualificationRequirement from taking the specified action. Valid arguments include "Accept" (Worker cannot accept the HIT, but can preview the HIT and see it in their search results), "PreviewAndAccept" (Worker cannot accept or preview the HIT, but can see the HIT in their search results), and "DiscoverPreviewAndAccept" (Worker cannot accept, preview, or see the HIT in their search results). It\'s possible for you to create a HIT with multiple QualificationRequirements (which can have different values for the ActionGuarded attribute). In this case, the Worker is only permitted to perform an action when they have met all QualificationRequirements guarding the action. The actions in the order of least restrictive to most restrictive are Discover, Preview and Accept. For example, if a Worker meets all QualificationRequirements that are set to DiscoverPreviewAndAccept, but do not meet all requirements that are set with PreviewAndAccept, then the Worker will be able to Discover, i.e. see the HIT in their search result, but will not be able to Preview or Accept the HIT. ActionsGuarded should not be used in combination with the <code>RequiredToPreview</code> field. ',
    ),
  ),
}).describe(
  ' The QualificationRequirement data structure describes a Qualification that a Worker must have before the Worker is allowed to accept a HIT. A requirement may optionally state that a Worker must have the Qualification in order to preview the HIT, or see the HIT in search results. ',
)

export type QualificationRequirement = typeof QualificationRequirementSchema.infer

export const QualificationRequirementListSchema = type(QualificationRequirementSchema).array()

export type QualificationRequirementList = typeof QualificationRequirementListSchema.infer

export const HITReviewStatusSchema = type(
  "'NotReviewed' | 'MarkedForReview' | 'ReviewedAppropriate' | 'ReviewedInappropriate'",
)

export type HITReviewStatus = typeof HITReviewStatusSchema.infer

export const HITSchema = type({
  'HITId?': type(EntityIdSchema).and(type('unknown').describe(' A unique identifier for the HIT.')),
  'HITTypeId?': type(EntityIdSchema).and(
    type('unknown').describe('The ID of the HIT type of this HIT'),
  ),
  'HITGroupId?': type(EntityIdSchema).and(
    type('unknown').describe(' The ID of the HIT Group of this HIT.'),
  ),
  'HITLayoutId?': type(EntityIdSchema).and(
    type('unknown').describe(' The ID of the HIT Layout of this HIT.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(' The date and time the HIT was created.'),
  ),
  'Title?': type(StringSchema).and(type('unknown').describe(' The title of the HIT.')),
  'Description?': type(StringSchema).and(
    type('unknown').describe(' A general description of the HIT.'),
  ),
  'Question?': type(StringSchema).and(
    type('unknown').describe(
      ' The data the Worker completing the HIT uses produce the results. This is either either a QuestionForm, HTMLQuestion or an ExternalQuestion data structure.',
    ),
  ),
  'Keywords?': type(StringSchema).and(
    type('unknown').describe(
      ' One or more words or phrases that describe the HIT, separated by commas. Search terms similar to the keywords of a HIT are more likely to have the HIT in the search results.',
    ),
  ),
  'HITStatus?': type(HITStatusSchema).and(
    type('unknown').describe(
      'The status of the HIT and its assignments. Valid Values are Assignable | Unassignable | Reviewable | Reviewing | Disposed. ',
    ),
  ),
  'MaxAssignments?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of times the HIT can be accepted and completed before the HIT becomes unavailable. ',
    ),
  ),
  'Reward?': CurrencyAmountSchema,
  'AutoApprovalDelayInSeconds?': type(LongSchema).and(
    type('unknown').describe(
      'The amount of time, in seconds, after the Worker submits an assignment for the HIT that the results are automatically approved by Amazon Mechanical Turk. This is the amount of time the Requester has to reject an assignment submitted by a Worker before the assignment is auto-approved and the Worker is paid. ',
    ),
  ),
  'Expiration?': type(TimestampSchema).and(
    type('unknown').describe('The date and time the HIT expires.'),
  ),
  'AssignmentDurationInSeconds?': type(LongSchema).and(
    type('unknown').describe(
      ' The length of time, in seconds, that a Worker has to complete the HIT after accepting it.',
    ),
  ),
  'RequesterAnnotation?': type(StringSchema).and(
    type('unknown').describe(
      ' An arbitrary data field the Requester who created the HIT can use. This field is visible only to the creator of the HIT.',
    ),
  ),
  'QualificationRequirements?': type(QualificationRequirementListSchema).and(
    type('unknown').describe(
      " Conditions that a Worker's Qualifications must meet in order to accept the HIT. A HIT can have between zero and ten Qualification requirements. All requirements must be met in order for a Worker to accept the HIT. Additionally, other actions can be restricted using the <code>ActionsGuarded</code> field on each <code>QualificationRequirement</code> structure. ",
    ),
  ),
  'HITReviewStatus?': type(HITReviewStatusSchema).and(
    type('unknown').describe(
      ' Indicates the review status of the HIT. Valid Values are NotReviewed | MarkedForReview | ReviewedAppropriate | ReviewedInappropriate.',
    ),
  ),
  'NumberOfAssignmentsPending?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of assignments for this HIT that are being previewed or have been accepted by Workers, but have not yet been submitted, returned, or abandoned.',
    ),
  ),
  'NumberOfAssignmentsAvailable?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of assignments for this HIT that are available for Workers to accept.',
    ),
  ),
  'NumberOfAssignmentsCompleted?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of assignments for this HIT that have been approved or rejected.',
    ),
  ),
}).describe(
  ' The HIT data structure represents a single HIT, including all the information necessary for a Worker to accept and complete the HIT.',
)

export type HIT = typeof HITSchema.infer

export const CreateHITResponseSchema = type({
  'HIT?': type(HITSchema).and(
    type('unknown').describe(
      ' Contains the newly created HIT data. For a description of the HIT data structure as it appears in responses, see the HIT Data Structure documentation. ',
    ),
  ),
})

export type CreateHITResponse = typeof CreateHITResponseSchema.infer

export const StringListSchema = type(StringSchema).array()

export type StringList = typeof StringListSchema.infer

export const ParameterMapEntrySchema = type({
  'Key?': type(StringSchema).and(
    type('unknown').describe(
      ' The QuestionID from the HIT that is used to identify which question requires Mechanical Turk to score as part of the ScoreMyKnownAnswers/2011-09-01 Review Policy. ',
    ),
  ),
  'Values?': type(StringListSchema).and(
    type('unknown').describe(
      ' The list of answers to the question specified in the MapEntry Key element. The Worker must match all values in order for the answer to be scored correctly. ',
    ),
  ),
}).describe(
  ' This data structure is the data type for the AnswerKey parameter of the ScoreMyKnownAnswers/2011-09-01 Review Policy. ',
)

export type ParameterMapEntry = typeof ParameterMapEntrySchema.infer

export const ParameterMapEntryListSchema = type(ParameterMapEntrySchema).array()

export type ParameterMapEntryList = typeof ParameterMapEntryListSchema.infer

export const PolicyParameterSchema = type({
  'Key?': type(StringSchema).and(
    type('unknown').describe(' Name of the parameter from the list of Review Polices. '),
  ),
  'Values?': type(StringListSchema).and(
    type('unknown').describe(' The list of values of the Parameter'),
  ),
  'MapEntries?': type(ParameterMapEntryListSchema).and(
    type('unknown').describe(' List of ParameterMapEntry objects. '),
  ),
}).describe(' Name of the parameter from the Review policy. ')

export type PolicyParameter = typeof PolicyParameterSchema.infer

export const PolicyParameterListSchema = type(PolicyParameterSchema).array()

export type PolicyParameterList = typeof PolicyParameterListSchema.infer

export const ReviewPolicySchema = type({
  PolicyName: type(StringSchema).and(
    type('unknown').describe(
      ' Name of a Review Policy: SimplePlurality/2011-09-01 or ScoreMyKnownAnswers/2011-09-01 ',
    ),
  ),
  'Parameters?': type(PolicyParameterListSchema).and(
    type('unknown').describe('Name of the parameter from the Review policy.'),
  ),
}).describe(
  ' HIT Review Policy data structures represent HIT review policies, which you specify when you create a HIT. ',
)

export type ReviewPolicy = typeof ReviewPolicySchema.infer

export const HITLayoutParameterSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe(' The name of the parameter in the HITLayout. '),
  ),
  Value: type(StringSchema).and(
    type('unknown').describe(
      'The value substituted for the parameter referenced in the HITLayout. ',
    ),
  ),
}).describe(
  ' The HITLayoutParameter data structure defines parameter values used with a HITLayout. A HITLayout is a reusable Amazon Mechanical Turk project template used to provide Human Intelligence Task (HIT) question data for CreateHIT. ',
)

export type HITLayoutParameter = typeof HITLayoutParameterSchema.infer

export const HITLayoutParameterListSchema = type(HITLayoutParameterSchema).array()

export type HITLayoutParameterList = typeof HITLayoutParameterListSchema.infer

export const CreateHITRequestSchema = type({
  'MaxAssignments?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of times the HIT can be accepted and completed before the HIT becomes unavailable. ',
    ),
  ),
  'AutoApprovalDelayInSeconds?': type(LongSchema).and(
    type('unknown').describe(
      ' The number of seconds after an assignment for the HIT has been submitted, after which the assignment is considered Approved automatically unless the Requester explicitly rejects it. ',
    ),
  ),
  LifetimeInSeconds: type(LongSchema).and(
    type('unknown').describe(
      ' An amount of time, in seconds, after which the HIT is no longer available for users to accept. After the lifetime of the HIT elapses, the HIT no longer appears in HIT searches, even if not all of the assignments for the HIT have been accepted. ',
    ),
  ),
  AssignmentDurationInSeconds: type(LongSchema).and(
    type('unknown').describe(
      ' The amount of time, in seconds, that a Worker has to complete the HIT after accepting it. If a Worker does not complete the assignment within the specified duration, the assignment is considered abandoned. If the HIT is still active (that is, its lifetime has not elapsed), the assignment becomes available for other users to find and accept. ',
    ),
  ),
  Reward: type(CurrencyAmountSchema).and(
    type('unknown').describe(
      ' The amount of money the Requester will pay a Worker for successfully completing the HIT. ',
    ),
  ),
  Title: type(StringSchema).and(
    type('unknown').describe(
      ' The title of the HIT. A title should be short and descriptive about the kind of task the HIT contains. On the Amazon Mechanical Turk web site, the HIT title appears in search results, and everywhere the HIT is mentioned. ',
    ),
  ),
  'Keywords?': type(StringSchema).and(
    type('unknown').describe(
      ' One or more words or phrases that describe the HIT, separated by commas. These words are used in searches to find HITs. ',
    ),
  ),
  Description: type(StringSchema).and(
    type('unknown').describe(
      ' A general description of the HIT. A description includes detailed information about the kind of task the HIT contains. On the Amazon Mechanical Turk web site, the HIT description appears in the expanded view of search results, and in the HIT and assignment screens. A good description gives the user enough information to evaluate the HIT before accepting it. ',
    ),
  ),
  'Question?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The data the person completing the HIT uses to produce the results. </p> <p> Constraints: Must be a QuestionForm data structure, an ExternalQuestion data structure, or an HTMLQuestion data structure. The XML question data must not be larger than 64 kilobytes (65,535 bytes) in size, including whitespace. </p> <p>Either a Question parameter or a HITLayoutId parameter must be provided.</p>',
    ),
  ),
  'RequesterAnnotation?': type(StringSchema).and(
    type('unknown').describe(
      "<p> An arbitrary data field. The RequesterAnnotation parameter lets your application attach arbitrary data to the HIT for tracking purposes. For example, this parameter could be an identifier internal to the Requester's application that corresponds with the HIT. </p> <p> The RequesterAnnotation parameter for a HIT is only visible to the Requester who created the HIT. It is not shown to the Worker, or any other Requester. </p> <p> The RequesterAnnotation parameter may be different for each HIT you submit. It does not affect how your HITs are grouped. </p>",
    ),
  ),
  'QualificationRequirements?': type(QualificationRequirementListSchema).and(
    type('unknown').describe(
      " Conditions that a Worker's Qualifications must meet in order to accept the HIT. A HIT can have between zero and ten Qualification requirements. All requirements must be met in order for a Worker to accept the HIT. Additionally, other actions can be restricted using the <code>ActionsGuarded</code> field on each <code>QualificationRequirement</code> structure. ",
    ),
  ),
  'UniqueRequestToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      '<p> A unique identifier for this request which allows you to retry the call on error without creating duplicate HITs. This is useful in cases such as network timeouts where it is unclear whether or not the call succeeded on the server. If the HIT already exists in the system from a previous call using the same UniqueRequestToken, subsequent calls will return a AWS.MechanicalTurk.HitAlreadyExists error with a message containing the HITId. </p> <note> <p> Note: It is your responsibility to ensure uniqueness of the token. The unique token expires after 24 hours. Subsequent calls using the same UniqueRequestToken made after the 24 hour limit could create duplicate HITs. </p> </note>',
    ),
  ),
  'AssignmentReviewPolicy?': type(ReviewPolicySchema).and(
    type('unknown').describe(
      ' The Assignment-level Review Policy applies to the assignments under the HIT. You can specify for Mechanical Turk to take various actions based on the policy. ',
    ),
  ),
  'HITReviewPolicy?': type(ReviewPolicySchema).and(
    type('unknown').describe(
      ' The HIT-level Review Policy applies to the HIT. You can specify for Mechanical Turk to take various actions based on the policy. ',
    ),
  ),
  'HITLayoutId?': type(EntityIdSchema).and(
    type('unknown').describe(
      '<p> The HITLayoutId allows you to use a pre-existing HIT design with placeholder values and create an additional HIT by providing those values as HITLayoutParameters. </p> <p> Constraints: Either a Question parameter or a HITLayoutId parameter must be provided. </p>',
    ),
  ),
  'HITLayoutParameters?': type(HITLayoutParameterListSchema).and(
    type('unknown').describe(
      ' If the HITLayoutId is provided, any placeholder values must be filled in with values using the HITLayoutParameter structure. For more information, see HITLayout. ',
    ),
  ),
})

export type CreateHITRequest = typeof CreateHITRequestSchema.infer

export const CreateHITTypeResponseSchema = type({
  'HITTypeId?': type(EntityIdSchema).and(
    type('unknown').describe(' The ID of the newly registered HIT type.'),
  ),
})

export type CreateHITTypeResponse = typeof CreateHITTypeResponseSchema.infer

export const CreateHITTypeRequestSchema = type({
  'AutoApprovalDelayInSeconds?': type(LongSchema).and(
    type('unknown').describe(
      ' The number of seconds after an assignment for the HIT has been submitted, after which the assignment is considered Approved automatically unless the Requester explicitly rejects it. ',
    ),
  ),
  AssignmentDurationInSeconds: type(LongSchema).and(
    type('unknown').describe(
      ' The amount of time, in seconds, that a Worker has to complete the HIT after accepting it. If a Worker does not complete the assignment within the specified duration, the assignment is considered abandoned. If the HIT is still active (that is, its lifetime has not elapsed), the assignment becomes available for other users to find and accept. ',
    ),
  ),
  Reward: type(CurrencyAmountSchema).and(
    type('unknown').describe(
      ' The amount of money the Requester will pay a Worker for successfully completing the HIT. ',
    ),
  ),
  Title: type(StringSchema).and(
    type('unknown').describe(
      ' The title of the HIT. A title should be short and descriptive about the kind of task the HIT contains. On the Amazon Mechanical Turk web site, the HIT title appears in search results, and everywhere the HIT is mentioned. ',
    ),
  ),
  'Keywords?': type(StringSchema).and(
    type('unknown').describe(
      ' One or more words or phrases that describe the HIT, separated by commas. These words are used in searches to find HITs. ',
    ),
  ),
  Description: type(StringSchema).and(
    type('unknown').describe(
      ' A general description of the HIT. A description includes detailed information about the kind of task the HIT contains. On the Amazon Mechanical Turk web site, the HIT description appears in the expanded view of search results, and in the HIT and assignment screens. A good description gives the user enough information to evaluate the HIT before accepting it. ',
    ),
  ),
  'QualificationRequirements?': type(QualificationRequirementListSchema).and(
    type('unknown').describe(
      " Conditions that a Worker's Qualifications must meet in order to accept the HIT. A HIT can have between zero and ten Qualification requirements. All requirements must be met in order for a Worker to accept the HIT. Additionally, other actions can be restricted using the <code>ActionsGuarded</code> field on each <code>QualificationRequirement</code> structure. ",
    ),
  ),
})

export type CreateHITTypeRequest = typeof CreateHITTypeRequestSchema.infer

export const CreateHITWithHITTypeResponseSchema = type({
  'HIT?': type(HITSchema).and(
    type('unknown').describe(
      ' Contains the newly created HIT data. For a description of the HIT data structure as it appears in responses, see the HIT Data Structure documentation. ',
    ),
  ),
})

export type CreateHITWithHITTypeResponse = typeof CreateHITWithHITTypeResponseSchema.infer

export const CreateHITWithHITTypeRequestSchema = type({
  HITTypeId: type(EntityIdSchema).and(
    type('unknown').describe('The HIT type ID you want to create this HIT with.'),
  ),
  'MaxAssignments?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of times the HIT can be accepted and completed before the HIT becomes unavailable. ',
    ),
  ),
  LifetimeInSeconds: type(LongSchema).and(
    type('unknown').describe(
      ' An amount of time, in seconds, after which the HIT is no longer available for users to accept. After the lifetime of the HIT elapses, the HIT no longer appears in HIT searches, even if not all of the assignments for the HIT have been accepted. ',
    ),
  ),
  'Question?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The data the person completing the HIT uses to produce the results. </p> <p> Constraints: Must be a QuestionForm data structure, an ExternalQuestion data structure, or an HTMLQuestion data structure. The XML question data must not be larger than 64 kilobytes (65,535 bytes) in size, including whitespace. </p> <p>Either a Question parameter or a HITLayoutId parameter must be provided.</p>',
    ),
  ),
  'RequesterAnnotation?': type(StringSchema).and(
    type('unknown').describe(
      "<p> An arbitrary data field. The RequesterAnnotation parameter lets your application attach arbitrary data to the HIT for tracking purposes. For example, this parameter could be an identifier internal to the Requester's application that corresponds with the HIT. </p> <p> The RequesterAnnotation parameter for a HIT is only visible to the Requester who created the HIT. It is not shown to the Worker, or any other Requester. </p> <p> The RequesterAnnotation parameter may be different for each HIT you submit. It does not affect how your HITs are grouped. </p>",
    ),
  ),
  'UniqueRequestToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      '<p> A unique identifier for this request which allows you to retry the call on error without creating duplicate HITs. This is useful in cases such as network timeouts where it is unclear whether or not the call succeeded on the server. If the HIT already exists in the system from a previous call using the same UniqueRequestToken, subsequent calls will return a AWS.MechanicalTurk.HitAlreadyExists error with a message containing the HITId. </p> <note> <p> Note: It is your responsibility to ensure uniqueness of the token. The unique token expires after 24 hours. Subsequent calls using the same UniqueRequestToken made after the 24 hour limit could create duplicate HITs. </p> </note>',
    ),
  ),
  'AssignmentReviewPolicy?': type(ReviewPolicySchema).and(
    type('unknown').describe(
      ' The Assignment-level Review Policy applies to the assignments under the HIT. You can specify for Mechanical Turk to take various actions based on the policy. ',
    ),
  ),
  'HITReviewPolicy?': type(ReviewPolicySchema).and(
    type('unknown').describe(
      ' The HIT-level Review Policy applies to the HIT. You can specify for Mechanical Turk to take various actions based on the policy. ',
    ),
  ),
  'HITLayoutId?': type(EntityIdSchema).and(
    type('unknown').describe(
      '<p> The HITLayoutId allows you to use a pre-existing HIT design with placeholder values and create an additional HIT by providing those values as HITLayoutParameters. </p> <p> Constraints: Either a Question parameter or a HITLayoutId parameter must be provided. </p>',
    ),
  ),
  'HITLayoutParameters?': type(HITLayoutParameterListSchema).and(
    type('unknown').describe(
      ' If the HITLayoutId is provided, any placeholder values must be filled in with values using the HITLayoutParameter structure. For more information, see HITLayout. ',
    ),
  ),
})

export type CreateHITWithHITTypeRequest = typeof CreateHITWithHITTypeRequestSchema.infer

export const QualificationTypeStatusSchema = type("'Active' | 'Inactive'")

export type QualificationTypeStatus = typeof QualificationTypeStatusSchema.infer

export const QualificationTypeSchema = type({
  'QualificationTypeId?': type(EntityIdSchema).and(
    type('unknown').describe(
      ' A unique identifier for the Qualification type. A Qualification type is given a Qualification type ID when you call the CreateQualificationType operation. ',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(' The date and time the Qualification type was created. '),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      ' The name of the Qualification type. The type name is used to identify the type, and to find the type using a Qualification type search. ',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(' A long description for the Qualification type. '),
  ),
  'Keywords?': type(StringSchema).and(
    type('unknown').describe(
      ' One or more words or phrases that describe theQualification type, separated by commas. The Keywords make the type easier to find using a search. ',
    ),
  ),
  'QualificationTypeStatus?': type(QualificationTypeStatusSchema).and(
    type('unknown').describe(
      " The status of the Qualification type. A Qualification type's status determines if users can apply to receive a Qualification of this type, and if HITs can be created with requirements based on this type. Valid values are Active | Inactive. ",
    ),
  ),
  'Test?': type(StringSchema).and(
    type('unknown').describe(
      ' The questions for a Qualification test associated with this Qualification type that a user can take to obtain a Qualification of this type. This parameter must be specified if AnswerKey is present. A Qualification type cannot have both a specified Test parameter and an AutoGranted value of true. ',
    ),
  ),
  'TestDurationInSeconds?': type(LongSchema).and(
    type('unknown').describe(
      ' The amount of time, in seconds, given to a Worker to complete the Qualification test, beginning from the time the Worker requests the Qualification. ',
    ),
  ),
  'AnswerKey?': type(StringSchema).and(
    type('unknown').describe(
      'The answers to the Qualification test specified in the Test parameter.',
    ),
  ),
  'RetryDelayInSeconds?': type(LongSchema).and(
    type('unknown').describe(
      ' The amount of time, in seconds, Workers must wait after taking the Qualification test before they can take it again. Workers can take a Qualification test multiple times if they were not granted the Qualification from a previous attempt, or if the test offers a gradient score and they want a better score. If not specified, retries are disabled and Workers can request a Qualification only once. ',
    ),
  ),
  'IsRequestable?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Specifies whether the Qualification type is one that a user can request through the Amazon Mechanical Turk web site, such as by taking a Qualification test. This value is False for Qualifications assigned automatically by the system. Valid values are True | False. ',
    ),
  ),
  'AutoGranted?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies that requests for the Qualification type are granted immediately, without prompting the Worker with a Qualification test. Valid values are True | False.',
    ),
  ),
  'AutoGrantedValue?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The Qualification integer value to use for automatically granted Qualifications, if AutoGranted is true. This is 1 by default. ',
    ),
  ),
}).describe(
  ' The QualificationType data structure represents a Qualification type, a description of a property of a Worker that must match the requirements of a HIT for the Worker to be able to accept the HIT. The type also describes how a Worker can obtain a Qualification of that type, such as through a Qualification test. ',
)

export type QualificationType = typeof QualificationTypeSchema.infer

export const CreateQualificationTypeResponseSchema = type({
  'QualificationType?': type(QualificationTypeSchema).and(
    type('unknown').describe(
      'The created Qualification type, returned as a QualificationType data structure.',
    ),
  ),
})

export type CreateQualificationTypeResponse = typeof CreateQualificationTypeResponseSchema.infer

export const CreateQualificationTypeRequestSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe(
      ' The name you give to the Qualification type. The type name is used to represent the Qualification to Workers, and to find the type using a Qualification type search. It must be unique across all of your Qualification types.',
    ),
  ),
  'Keywords?': type(StringSchema).and(
    type('unknown').describe(
      'One or more words or phrases that describe the Qualification type, separated by commas. The keywords of a type make the type easier to find during a search.',
    ),
  ),
  Description: type(StringSchema).and(
    type('unknown').describe(
      'A long description for the Qualification type. On the Amazon Mechanical Turk website, the long description is displayed when a Worker examines a Qualification type.',
    ),
  ),
  QualificationTypeStatus: type(QualificationTypeStatusSchema).and(
    type('unknown').describe(
      '<p>The initial status of the Qualification type.</p> <p>Constraints: Valid values are: Active | Inactive</p>',
    ),
  ),
  'RetryDelayInSeconds?': type(LongSchema).and(
    type('unknown').describe(
      '<p>The number of seconds that a Worker must wait after requesting a Qualification of the Qualification type before the worker can retry the Qualification request.</p> <p>Constraints: None. If not specified, retries are disabled and Workers can request a Qualification of this type only once, even if the Worker has not been granted the Qualification. It is not possible to disable retries for a Qualification type after it has been created with retries enabled. If you want to disable retries, you must delete existing retry-enabled Qualification type and then create a new Qualification type with retries disabled.</p>',
    ),
  ),
  'Test?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The questions for the Qualification test a Worker must answer correctly to obtain a Qualification of this type. If this parameter is specified, <code>TestDurationInSeconds</code> must also be specified. </p> <p>Constraints: Must not be longer than 65535 bytes. Must be a QuestionForm data structure. This parameter cannot be specified if AutoGranted is true.</p> <p>Constraints: None. If not specified, the Worker may request the Qualification without answering any questions.</p>',
    ),
  ),
  'AnswerKey?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The answers to the Qualification test specified in the Test parameter, in the form of an AnswerKey data structure.</p> <p>Constraints: Must not be longer than 65535 bytes.</p> <p>Constraints: None. If not specified, you must process Qualification requests manually.</p>',
    ),
  ),
  'TestDurationInSeconds?': type(LongSchema).and(
    type('unknown').describe(
      'The number of seconds the Worker has to complete the Qualification test, starting from the time the Worker requests the Qualification.',
    ),
  ),
  'AutoGranted?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether requests for the Qualification type are granted immediately, without prompting the Worker with a Qualification test.</p> <p>Constraints: If the Test parameter is specified, this parameter cannot be true.</p>',
    ),
  ),
  'AutoGrantedValue?': type(IntegerSchema).and(
    type('unknown').describe(
      'The Qualification value to use for automatically granted Qualifications. This parameter is used only if the AutoGranted parameter is true.',
    ),
  ),
})

export type CreateQualificationTypeRequest = typeof CreateQualificationTypeRequestSchema.infer

export const CreateWorkerBlockResponseSchema = type({})

export type CreateWorkerBlockResponse = typeof CreateWorkerBlockResponseSchema.infer

export const CreateWorkerBlockRequestSchema = type({
  WorkerId: type(CustomerIdSchema).and(type('unknown').describe('The ID of the Worker to block.')),
  Reason: type(StringSchema).and(
    type('unknown').describe(
      'A message explaining the reason for blocking the Worker. This parameter enables you to keep track of your Workers. The Worker does not see this message.',
    ),
  ),
})

export type CreateWorkerBlockRequest = typeof CreateWorkerBlockRequestSchema.infer

export const DeleteHITResponseSchema = type({})

export type DeleteHITResponse = typeof DeleteHITResponseSchema.infer

export const DeleteHITRequestSchema = type({
  HITId: type(EntityIdSchema).and(type('unknown').describe('The ID of the HIT to be deleted.')),
})

export type DeleteHITRequest = typeof DeleteHITRequestSchema.infer

export const DeleteQualificationTypeResponseSchema = type({})

export type DeleteQualificationTypeResponse = typeof DeleteQualificationTypeResponseSchema.infer

export const DeleteQualificationTypeRequestSchema = type({
  QualificationTypeId: type(EntityIdSchema).and(
    type('unknown').describe('The ID of the QualificationType to dispose.'),
  ),
})

export type DeleteQualificationTypeRequest = typeof DeleteQualificationTypeRequestSchema.infer

export const DeleteWorkerBlockResponseSchema = type({})

export type DeleteWorkerBlockResponse = typeof DeleteWorkerBlockResponseSchema.infer

export const DeleteWorkerBlockRequestSchema = type({
  WorkerId: type(CustomerIdSchema).and(
    type('unknown').describe('The ID of the Worker to unblock.'),
  ),
  'Reason?': type(StringSchema).and(
    type('unknown').describe(
      'A message that explains the reason for unblocking the Worker. The Worker does not see this message.',
    ),
  ),
})

export type DeleteWorkerBlockRequest = typeof DeleteWorkerBlockRequestSchema.infer

export const DisassociateQualificationFromWorkerResponseSchema = type({})

export type DisassociateQualificationFromWorkerResponse =
  typeof DisassociateQualificationFromWorkerResponseSchema.infer

export const DisassociateQualificationFromWorkerRequestSchema = type({
  WorkerId: type(CustomerIdSchema).and(
    type('unknown').describe('The ID of the Worker who possesses the Qualification to be revoked.'),
  ),
  QualificationTypeId: type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID of the Qualification type of the Qualification to be revoked.',
    ),
  ),
  'Reason?': type(StringSchema).and(
    type('unknown').describe(
      'A text message that explains why the Qualification was revoked. The user who had the Qualification sees this message.',
    ),
  ),
})

export type DisassociateQualificationFromWorkerRequest =
  typeof DisassociateQualificationFromWorkerRequestSchema.infer

export const GetAccountBalanceResponseSchema = type({
  'AvailableBalance?': CurrencyAmountSchema,
  'OnHoldBalance?': CurrencyAmountSchema,
})

export type GetAccountBalanceResponse = typeof GetAccountBalanceResponseSchema.infer

export const GetAccountBalanceRequestSchema = type({})

export type GetAccountBalanceRequest = typeof GetAccountBalanceRequestSchema.infer

export const AssignmentStatusSchema = type("'Submitted' | 'Approved' | 'Rejected'")

export type AssignmentStatus = typeof AssignmentStatusSchema.infer

export const AssignmentSchema = type({
  'AssignmentId?': type(EntityIdSchema).and(
    type('unknown').describe(' A unique identifier for the assignment.'),
  ),
  'WorkerId?': type(CustomerIdSchema).and(
    type('unknown').describe(' The ID of the Worker who accepted the HIT.'),
  ),
  'HITId?': type(EntityIdSchema).and(type('unknown').describe(' The ID of the HIT.')),
  'AssignmentStatus?': type(AssignmentStatusSchema).and(
    type('unknown').describe(' The status of the assignment.'),
  ),
  'AutoApprovalTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' If results have been submitted, AutoApprovalTime is the date and time the results of the assignment results are considered Approved automatically if they have not already been explicitly approved or rejected by the Requester. This value is derived from the auto-approval delay specified by the Requester in the HIT. This value is omitted from the assignment if the Worker has not yet submitted results.',
    ),
  ),
  'AcceptTime?': type(TimestampSchema).and(
    type('unknown').describe(' The date and time the Worker accepted the assignment.'),
  ),
  'SubmitTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' If the Worker has submitted results, SubmitTime is the date and time the assignment was submitted. This value is omitted from the assignment if the Worker has not yet submitted results.',
    ),
  ),
  'ApprovalTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' If the Worker has submitted results and the Requester has approved the results, ApprovalTime is the date and time the Requester approved the results. This value is omitted from the assignment if the Requester has not yet approved the results.',
    ),
  ),
  'RejectionTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' If the Worker has submitted results and the Requester has rejected the results, RejectionTime is the date and time the Requester rejected the results.',
    ),
  ),
  'Deadline?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The date and time of the deadline for the assignment. This value is derived from the deadline specification for the HIT and the date and time the Worker accepted the HIT.',
    ),
  ),
  'Answer?': type(StringSchema).and(
    type('unknown').describe(
      " The Worker's answers submitted for the HIT contained in a QuestionFormAnswers document, if the Worker provides an answer. If the Worker does not provide any answers, Answer may contain a QuestionFormAnswers document, or Answer may be empty.",
    ),
  ),
  'RequesterFeedback?': type(StringSchema).and(
    type('unknown').describe(
      ' The feedback string included with the call to the ApproveAssignment operation or the RejectAssignment operation, if the Requester approved or rejected the assignment and specified feedback.',
    ),
  ),
}).describe(
  " The Assignment data structure represents a single assignment of a HIT to a Worker. The assignment tracks the Worker's efforts to complete the HIT, and contains the results for later retrieval. ",
)

export type Assignment = typeof AssignmentSchema.infer

export const GetAssignmentResponseSchema = type({
  'Assignment?': type(AssignmentSchema).and(
    type('unknown').describe(' The assignment. The response includes one Assignment element. '),
  ),
  'HIT?': type(HITSchema).and(
    type('unknown').describe(
      ' The HIT associated with this assignment. The response includes one HIT element.',
    ),
  ),
})

export type GetAssignmentResponse = typeof GetAssignmentResponseSchema.infer

export const GetAssignmentRequestSchema = type({
  AssignmentId: type(EntityIdSchema).and(
    type('unknown').describe('The ID of the Assignment to be retrieved.'),
  ),
})

export type GetAssignmentRequest = typeof GetAssignmentRequestSchema.infer

export const GetFileUploadURLResponseSchema = type({
  'FileUploadURL?': type(StringSchema).and(
    type('unknown').describe(
      ' A temporary URL for the file that the Worker uploaded for the answer. ',
    ),
  ),
})

export type GetFileUploadURLResponse = typeof GetFileUploadURLResponseSchema.infer

export const GetFileUploadURLRequestSchema = type({
  AssignmentId: type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID of the assignment that contains the question with a FileUploadAnswer.',
    ),
  ),
  QuestionIdentifier: type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the question with a FileUploadAnswer, as specified in the QuestionForm of the HIT.',
    ),
  ),
})

export type GetFileUploadURLRequest = typeof GetFileUploadURLRequestSchema.infer

export const GetHITResponseSchema = type({
  'HIT?': type(HITSchema).and(type('unknown').describe(' Contains the requested HIT data.')),
})

export type GetHITResponse = typeof GetHITResponseSchema.infer

export const GetHITRequestSchema = type({
  HITId: type(EntityIdSchema).and(type('unknown').describe('The ID of the HIT to be retrieved.')),
})

export type GetHITRequest = typeof GetHITRequestSchema.infer

export const QualificationStatusSchema = type("'Granted' | 'Revoked'")

export type QualificationStatus = typeof QualificationStatusSchema.infer

export const QualificationSchema = type({
  'QualificationTypeId?': type(EntityIdSchema).and(
    type('unknown').describe(' The ID of the Qualification type for the Qualification.'),
  ),
  'WorkerId?': type(CustomerIdSchema).and(
    type('unknown').describe(' The ID of the Worker who possesses the Qualification. '),
  ),
  'GrantTime?': type(TimestampSchema).and(
    type('unknown').describe(
      " The date and time the Qualification was granted to the Worker. If the Worker's Qualification was revoked, and then re-granted based on a new Qualification request, GrantTime is the date and time of the last call to the AcceptQualificationRequest operation.",
    ),
  ),
  'IntegerValue?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The value (score) of the Qualification, if the Qualification has an integer value.',
    ),
  ),
  'LocaleValue?': LocaleSchema,
  'Status?': type(QualificationStatusSchema).and(
    type('unknown').describe(
      ' The status of the Qualification. Valid values are Granted | Revoked.',
    ),
  ),
}).describe(
  'The Qualification data structure represents a Qualification assigned to a user, including the Qualification type and the value (score).',
)

export type Qualification = typeof QualificationSchema.infer

export const GetQualificationScoreResponseSchema = type({
  'Qualification?': type(QualificationSchema).and(
    type('unknown').describe(
      ' The Qualification data structure of the Qualification assigned to a user, including the Qualification type and the value (score). ',
    ),
  ),
})

export type GetQualificationScoreResponse = typeof GetQualificationScoreResponseSchema.infer

export const GetQualificationScoreRequestSchema = type({
  QualificationTypeId: type(EntityIdSchema).and(
    type('unknown').describe('The ID of the QualificationType.'),
  ),
  WorkerId: type(CustomerIdSchema).and(
    type('unknown').describe('The ID of the Worker whose Qualification is being updated.'),
  ),
})

export type GetQualificationScoreRequest = typeof GetQualificationScoreRequestSchema.infer

export const GetQualificationTypeResponseSchema = type({
  'QualificationType?': type(QualificationTypeSchema).and(
    type('unknown').describe(' The returned Qualification Type'),
  ),
})

export type GetQualificationTypeResponse = typeof GetQualificationTypeResponseSchema.infer

export const GetQualificationTypeRequestSchema = type({
  QualificationTypeId: type(EntityIdSchema).and(
    type('unknown').describe('The ID of the QualificationType.'),
  ),
})

export type GetQualificationTypeRequest = typeof GetQualificationTypeRequestSchema.infer

export const PaginationTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe(
    'If the previous response was incomplete (because there is more data to retrieve), Amazon Mechanical Turk returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
  )

export type PaginationToken = typeof PaginationTokenSchema.infer

export const AssignmentListSchema = type(AssignmentSchema).array()

export type AssignmentList = typeof AssignmentListSchema.infer

export const ListAssignmentsForHITResponseSchema = type({
  'NextToken?': PaginationTokenSchema,
  'NumResults?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of assignments on the page in the filtered results list, equivalent to the number of assignments returned by this call.',
    ),
  ),
  'Assignments?': type(AssignmentListSchema).and(
    type('unknown').describe(
      ' The collection of Assignment data structures returned by this call.',
    ),
  ),
})

export type ListAssignmentsForHITResponse = typeof ListAssignmentsForHITResponseSchema.infer

export const ResultSizeSchema = type('number.integer >= 1 & number.integer <= 100')

export type ResultSize = typeof ResultSizeSchema.infer

export const AssignmentStatusListSchema = type(AssignmentStatusSchema).array()

export type AssignmentStatusList = typeof AssignmentStatusListSchema.infer

export const ListAssignmentsForHITRequestSchema = type({
  HITId: type(EntityIdSchema).and(type('unknown').describe('The ID of the HIT.')),
  'NextToken?': type(PaginationTokenSchema).and(type('unknown').describe('Pagination token')),
  'MaxResults?': ResultSizeSchema,
  'AssignmentStatuses?': type(AssignmentStatusListSchema).and(
    type('unknown').describe(
      'The status of the assignments to return: Submitted | Approved | Rejected',
    ),
  ),
})

export type ListAssignmentsForHITRequest = typeof ListAssignmentsForHITRequestSchema.infer

export const BonusPaymentSchema = type({
  'WorkerId?': type(CustomerIdSchema).and(
    type('unknown').describe('The ID of the Worker to whom the bonus was paid.'),
  ),
  'BonusAmount?': CurrencyAmountSchema,
  'AssignmentId?': type(EntityIdSchema).and(
    type('unknown').describe('The ID of the assignment associated with this bonus payment.'),
  ),
  'Reason?': type(StringSchema).and(
    type('unknown').describe('The Reason text given when the bonus was granted, if any.'),
  ),
  'GrantTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time of when the bonus was granted.'),
  ),
}).describe('An object representing a Bonus payment paid to a Worker.')

export type BonusPayment = typeof BonusPaymentSchema.infer

export const BonusPaymentListSchema = type(BonusPaymentSchema).array()

export type BonusPaymentList = typeof BonusPaymentListSchema.infer

export const ListBonusPaymentsResponseSchema = type({
  'NumResults?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of bonus payments on this page in the filtered results list, equivalent to the number of bonus payments being returned by this call. ',
    ),
  ),
  'NextToken?': PaginationTokenSchema,
  'BonusPayments?': type(BonusPaymentListSchema).and(
    type('unknown').describe(
      'A successful request to the ListBonusPayments operation returns a list of BonusPayment objects. ',
    ),
  ),
})

export type ListBonusPaymentsResponse = typeof ListBonusPaymentsResponseSchema.infer

export const ListBonusPaymentsRequestSchema = type({
  'HITId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID of the HIT associated with the bonus payments to retrieve. If not specified, all bonus payments for all assignments for the given HIT are returned. Either the HITId parameter or the AssignmentId parameter must be specified',
    ),
  ),
  'AssignmentId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The ID of the assignment associated with the bonus payments to retrieve. If specified, only bonus payments for the given assignment are returned. Either the HITId parameter or the AssignmentId parameter must be specified',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(type('unknown').describe('Pagination token')),
  'MaxResults?': ResultSizeSchema,
})

export type ListBonusPaymentsRequest = typeof ListBonusPaymentsRequestSchema.infer

export const HITListSchema = type(HITSchema).array()

export type HITList = typeof HITListSchema.infer

export const ListHITsResponseSchema = type({
  'NextToken?': PaginationTokenSchema,
  'NumResults?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of HITs on this page in the filtered results list, equivalent to the number of HITs being returned by this call.',
    ),
  ),
  'HITs?': type(HITListSchema).and(
    type('unknown').describe(' The list of HIT elements returned by the query.'),
  ),
})

export type ListHITsResponse = typeof ListHITsResponseSchema.infer

export const ListHITsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(type('unknown').describe('Pagination token')),
  'MaxResults?': ResultSizeSchema,
})

export type ListHITsRequest = typeof ListHITsRequestSchema.infer

export const ListHITsForQualificationTypeResponseSchema = type({
  'NextToken?': PaginationTokenSchema,
  'NumResults?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of HITs on this page in the filtered results list, equivalent to the number of HITs being returned by this call. ',
    ),
  ),
  'HITs?': type(HITListSchema).and(
    type('unknown').describe(' The list of HIT elements returned by the query.'),
  ),
})

export type ListHITsForQualificationTypeResponse =
  typeof ListHITsForQualificationTypeResponseSchema.infer

export const ListHITsForQualificationTypeRequestSchema = type({
  QualificationTypeId: type(EntityIdSchema).and(
    type('unknown').describe(' The ID of the Qualification type to use when querying HITs. '),
  ),
  'NextToken?': type(PaginationTokenSchema).and(type('unknown').describe('Pagination Token')),
  'MaxResults?': type(ResultSizeSchema).and(
    type('unknown').describe(' Limit the number of results returned. '),
  ),
})

export type ListHITsForQualificationTypeRequest =
  typeof ListHITsForQualificationTypeRequestSchema.infer

export const QualificationRequestSchema = type({
  'QualificationRequestId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the Qualification request, a unique identifier generated when the request was submitted. ',
    ),
  ),
  'QualificationTypeId?': type(EntityIdSchema).and(
    type('unknown').describe(
      ' The ID of the Qualification type the Worker is requesting, as returned by the CreateQualificationType operation. ',
    ),
  ),
  'WorkerId?': type(CustomerIdSchema).and(
    type('unknown').describe(' The ID of the Worker requesting the Qualification.'),
  ),
  'Test?': type(StringSchema).and(
    type('unknown').describe(
      ' The contents of the Qualification test that was presented to the Worker, if the type has a test and the Worker has submitted answers. This value is identical to the QuestionForm associated with the Qualification type at the time the Worker requests the Qualification.',
    ),
  ),
  'Answer?': type(StringSchema).and(
    type('unknown').describe(
      " The Worker's answers for the Qualification type's test contained in a QuestionFormAnswers document, if the type has a test and the Worker has submitted answers. If the Worker does not provide any answers, Answer may be empty. ",
    ),
  ),
  'SubmitTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time the Qualification request had a status of Submitted. This is either the time the Worker submitted answers for a Qualification test, or the time the Worker requested the Qualification if the Qualification type does not have a test. ',
    ),
  ),
}).describe(
  ' The QualificationRequest data structure represents a request a Worker has made for a Qualification. ',
)

export type QualificationRequest = typeof QualificationRequestSchema.infer

export const QualificationRequestListSchema = type(QualificationRequestSchema).array()

export type QualificationRequestList = typeof QualificationRequestListSchema.infer

export const ListQualificationRequestsResponseSchema = type({
  'NumResults?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of Qualification requests on this page in the filtered results list, equivalent to the number of Qualification requests being returned by this call.',
    ),
  ),
  'NextToken?': PaginationTokenSchema,
  'QualificationRequests?': type(QualificationRequestListSchema).and(
    type('unknown').describe(
      'The Qualification request. The response includes one QualificationRequest element for each Qualification request returned by the query.',
    ),
  ),
})

export type ListQualificationRequestsResponse = typeof ListQualificationRequestsResponseSchema.infer

export const ListQualificationRequestsRequestSchema = type({
  'QualificationTypeId?': type(EntityIdSchema).and(
    type('unknown').describe('The ID of the QualificationType.'),
  ),
  'NextToken?': PaginationTokenSchema,
  'MaxResults?': type(ResultSizeSchema).and(
    type('unknown').describe(' The maximum number of results to return in a single call. '),
  ),
})

export type ListQualificationRequestsRequest = typeof ListQualificationRequestsRequestSchema.infer

export const QualificationTypeListSchema = type(QualificationTypeSchema).array()

export type QualificationTypeList = typeof QualificationTypeListSchema.infer

export const ListQualificationTypesResponseSchema = type({
  'NumResults?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of Qualification types on this page in the filtered results list, equivalent to the number of types this operation returns. ',
    ),
  ),
  'NextToken?': PaginationTokenSchema,
  'QualificationTypes?': type(QualificationTypeListSchema).and(
    type('unknown').describe(' The list of QualificationType elements returned by the query. '),
  ),
})

export type ListQualificationTypesResponse = typeof ListQualificationTypesResponseSchema.infer

export const ListQualificationTypesRequestSchema = type({
  'Query?': type(StringSchema).and(
    type('unknown').describe(
      ' A text query against all of the searchable attributes of Qualification types. ',
    ),
  ),
  MustBeRequestable: type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies that only Qualification types that a user can request through the Amazon Mechanical Turk web site, such as by taking a Qualification test, are returned as results of the search. Some Qualification types, such as those assigned automatically by the system, cannot be requested directly by users. If false, all Qualification types, including those managed by the system, are considered. Valid values are True | False. ',
    ),
  ),
  'MustBeOwnedByCaller?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Specifies that only Qualification types that the Requester created are returned. If false, the operation returns all Qualification types. ',
    ),
  ),
  'NextToken?': PaginationTokenSchema,
  'MaxResults?': type(ResultSizeSchema).and(
    type('unknown').describe(' The maximum number of results to return in a single call. '),
  ),
})

export type ListQualificationTypesRequest = typeof ListQualificationTypesRequestSchema.infer

export const ReviewResultDetailSchema = type({
  'ActionId?': type(EntityIdSchema).and(
    type('unknown').describe(' A unique identifier of the Review action result. '),
  ),
  'SubjectId?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The HITID or AssignmentId about which this result was taken. Note that HIT-level Review Policies will often emit results about both the HIT itself and its Assignments, while Assignment-level review policies generally only emit results about the Assignment itself. ',
    ),
  ),
  'SubjectType?': type(StringSchema).and(
    type('unknown').describe(' The type of the object from the SubjectId field.'),
  ),
  'QuestionId?': type(EntityIdSchema).and(
    type('unknown').describe(
      " Specifies the QuestionId the result is describing. Depending on whether the TargetType is a HIT or Assignment this results could specify multiple values. If TargetType is HIT and QuestionId is absent, then the result describes results of the HIT, including the HIT agreement score. If ObjectType is Assignment and QuestionId is absent, then the result describes the Worker's performance on the HIT. ",
    ),
  ),
  'Key?': type(StringSchema).and(
    type('unknown').describe(' Key identifies the particular piece of reviewed information. '),
  ),
  'Value?': type(StringSchema).and(
    type('unknown').describe(
      ' The values of Key provided by the review policies you have selected. ',
    ),
  ),
}).describe(
  ' This data structure is returned multiple times for each result specified in the Review Policy. ',
)

export type ReviewResultDetail = typeof ReviewResultDetailSchema.infer

export const ReviewResultDetailListSchema = type(ReviewResultDetailSchema).array()

export type ReviewResultDetailList = typeof ReviewResultDetailListSchema.infer

export const ReviewActionStatusSchema = type("'Intended' | 'Succeeded' | 'Failed' | 'Cancelled'")

export type ReviewActionStatus = typeof ReviewActionStatusSchema.infer

export const ReviewActionDetailSchema = type({
  'ActionId?': type(EntityIdSchema).and(
    type('unknown').describe('The unique identifier for the action.'),
  ),
  'ActionName?': type(StringSchema).and(
    type('unknown').describe(
      ' The nature of the action itself. The Review Policy is responsible for examining the HIT and Assignments, emitting results, and deciding which other actions will be necessary. ',
    ),
  ),
  'TargetId?': type(EntityIdSchema).and(
    type('unknown').describe(' The specific HITId or AssignmentID targeted by the action.'),
  ),
  'TargetType?': type(StringSchema).and(
    type('unknown').describe(' The type of object in TargetId.'),
  ),
  'Status?': type(ReviewActionStatusSchema).and(
    type('unknown').describe(
      ' The current disposition of the action: INTENDED, SUCCEEDED, FAILED, or CANCELLED. ',
    ),
  ),
  'CompleteTime?': type(TimestampSchema).and(
    type('unknown').describe(' The date when the action was completed.'),
  ),
  'Result?': type(StringSchema).and(
    type('unknown').describe(' A description of the outcome of the review.'),
  ),
  'ErrorCode?': type(StringSchema).and(
    type('unknown').describe(' Present only when the Results have a FAILED Status.'),
  ),
}).describe(
  ' Both the AssignmentReviewReport and the HITReviewReport elements contains the ReviewActionDetail data structure. This structure is returned multiple times for each action specified in the Review Policy. ',
)

export type ReviewActionDetail = typeof ReviewActionDetailSchema.infer

export const ReviewActionDetailListSchema = type(ReviewActionDetailSchema).array()

export type ReviewActionDetailList = typeof ReviewActionDetailListSchema.infer

export const ReviewReportSchema = type({
  'ReviewResults?': type(ReviewResultDetailListSchema).and(
    type('unknown').describe(
      ' A list of ReviewResults objects for each action specified in the Review Policy. ',
    ),
  ),
  'ReviewActions?': type(ReviewActionDetailListSchema).and(
    type('unknown').describe(
      ' A list of ReviewAction objects for each action specified in the Review Policy. ',
    ),
  ),
}).describe(' Contains both ReviewResult and ReviewAction elements for a particular HIT. ')

export type ReviewReport = typeof ReviewReportSchema.infer

export const ListReviewPolicyResultsForHITResponseSchema = type({
  'HITId?': type(EntityIdSchema).and(
    type('unknown').describe('The HITId of the HIT for which results have been returned.'),
  ),
  'AssignmentReviewPolicy?': type(ReviewPolicySchema).and(
    type('unknown').describe(
      ' The name of the Assignment-level Review Policy. This contains only the PolicyName element. ',
    ),
  ),
  'HITReviewPolicy?': type(ReviewPolicySchema).and(
    type('unknown').describe(
      'The name of the HIT-level Review Policy. This contains only the PolicyName element.',
    ),
  ),
  'AssignmentReviewReport?': type(ReviewReportSchema).and(
    type('unknown').describe(
      ' Contains both ReviewResult and ReviewAction elements for an Assignment. ',
    ),
  ),
  'HITReviewReport?': type(ReviewReportSchema).and(
    type('unknown').describe(
      'Contains both ReviewResult and ReviewAction elements for a particular HIT. ',
    ),
  ),
  'NextToken?': PaginationTokenSchema,
})

export type ListReviewPolicyResultsForHITResponse =
  typeof ListReviewPolicyResultsForHITResponseSchema.infer

export const ReviewPolicyLevelSchema = type("'Assignment' | 'HIT'")

export type ReviewPolicyLevel = typeof ReviewPolicyLevelSchema.infer

export const ReviewPolicyLevelListSchema = type(ReviewPolicyLevelSchema).array()

export type ReviewPolicyLevelList = typeof ReviewPolicyLevelListSchema.infer

export const ListReviewPolicyResultsForHITRequestSchema = type({
  HITId: type(EntityIdSchema).and(
    type('unknown').describe('The unique identifier of the HIT to retrieve review results for.'),
  ),
  'PolicyLevels?': type(ReviewPolicyLevelListSchema).and(
    type('unknown').describe(
      ' The Policy Level(s) to retrieve review results for - HIT or Assignment. If omitted, the default behavior is to retrieve all data for both policy levels. For a list of all the described policies, see Review Policies. ',
    ),
  ),
  'RetrieveActions?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Specify if the operation should retrieve a list of the actions taken executing the Review Policies and their outcomes. ',
    ),
  ),
  'RetrieveResults?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Specify if the operation should retrieve a list of the results computed by the Review Policies. ',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(type('unknown').describe('Pagination token')),
  'MaxResults?': type(ResultSizeSchema).and(
    type('unknown').describe('Limit the number of results returned.'),
  ),
})

export type ListReviewPolicyResultsForHITRequest =
  typeof ListReviewPolicyResultsForHITRequestSchema.infer

export const ListReviewableHITsResponseSchema = type({
  'NextToken?': PaginationTokenSchema,
  'NumResults?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of HITs on this page in the filtered results list, equivalent to the number of HITs being returned by this call. ',
    ),
  ),
  'HITs?': type(HITListSchema).and(
    type('unknown').describe(' The list of HIT elements returned by the query.'),
  ),
})

export type ListReviewableHITsResponse = typeof ListReviewableHITsResponseSchema.infer

export const ReviewableHITStatusSchema = type("'Reviewable' | 'Reviewing'")

export type ReviewableHITStatus = typeof ReviewableHITStatusSchema.infer

export const ListReviewableHITsRequestSchema = type({
  'HITTypeId?': type(EntityIdSchema).and(
    type('unknown').describe(
      ' The ID of the HIT type of the HITs to consider for the query. If not specified, all HITs for the Reviewer are considered ',
    ),
  ),
  'Status?': type(ReviewableHITStatusSchema).and(
    type('unknown').describe(
      ' Can be either <code>Reviewable</code> or <code>Reviewing</code>. Reviewable is the default value. ',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(type('unknown').describe('Pagination Token')),
  'MaxResults?': type(ResultSizeSchema).and(
    type('unknown').describe(' Limit the number of results returned. '),
  ),
})

export type ListReviewableHITsRequest = typeof ListReviewableHITsRequestSchema.infer

export const WorkerBlockSchema = type({
  'WorkerId?': type(CustomerIdSchema).and(
    type('unknown').describe(' The ID of the Worker who accepted the HIT.'),
  ),
  'Reason?': type(StringSchema).and(
    type('unknown').describe(' A message explaining the reason the Worker was blocked. '),
  ),
}).describe(
  ' The WorkerBlock data structure represents a Worker who has been blocked. It has two elements: the WorkerId and the Reason for the block. ',
)

export type WorkerBlock = typeof WorkerBlockSchema.infer

export const WorkerBlockListSchema = type(WorkerBlockSchema).array()

export type WorkerBlockList = typeof WorkerBlockListSchema.infer

export const ListWorkerBlocksResponseSchema = type({
  'NextToken?': PaginationTokenSchema,
  'NumResults?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of assignments on the page in the filtered results list, equivalent to the number of assignments returned by this call.',
    ),
  ),
  'WorkerBlocks?': type(WorkerBlockListSchema).and(
    type('unknown').describe(
      ' The list of WorkerBlocks, containing the collection of Worker IDs and reasons for blocking.',
    ),
  ),
})

export type ListWorkerBlocksResponse = typeof ListWorkerBlocksResponseSchema.infer

export const ListWorkerBlocksRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(type('unknown').describe('Pagination token')),
  'MaxResults?': ResultSizeSchema,
})

export type ListWorkerBlocksRequest = typeof ListWorkerBlocksRequestSchema.infer

export const QualificationListSchema = type(QualificationSchema).array()

export type QualificationList = typeof QualificationListSchema.infer

export const ListWorkersWithQualificationTypeResponseSchema = type({
  'NextToken?': PaginationTokenSchema,
  'NumResults?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The number of Qualifications on this page in the filtered results list, equivalent to the number of Qualifications being returned by this call.',
    ),
  ),
  'Qualifications?': type(QualificationListSchema).and(
    type('unknown').describe(' The list of Qualification elements returned by this call. '),
  ),
})

export type ListWorkersWithQualificationTypeResponse =
  typeof ListWorkersWithQualificationTypeResponseSchema.infer

export const ListWorkersWithQualificationTypeRequestSchema = type({
  QualificationTypeId: type(EntityIdSchema).and(
    type('unknown').describe('The ID of the Qualification type of the Qualifications to return.'),
  ),
  'Status?': type(QualificationStatusSchema).and(
    type('unknown').describe(
      ' The status of the Qualifications to return. Can be <code>Granted | Revoked</code>. ',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(type('unknown').describe('Pagination Token')),
  'MaxResults?': type(ResultSizeSchema).and(
    type('unknown').describe(' Limit the number of results returned. '),
  ),
})

export type ListWorkersWithQualificationTypeRequest =
  typeof ListWorkersWithQualificationTypeRequestSchema.infer

export const NotifyWorkersFailureCodeSchema = type("'SoftFailure' | 'HardFailure'")

export type NotifyWorkersFailureCode = typeof NotifyWorkersFailureCodeSchema.infer

export const NotifyWorkersFailureStatusSchema = type({
  'NotifyWorkersFailureCode?': type(NotifyWorkersFailureCodeSchema).and(
    type('unknown').describe(' Encoded value for the failure type. '),
  ),
  'NotifyWorkersFailureMessage?': type(StringSchema).and(
    type('unknown').describe(' A message detailing the reason the Worker could not be notified. '),
  ),
  'WorkerId?': type(CustomerIdSchema).and(type('unknown').describe(' The ID of the Worker.')),
}).describe(
  ' When MTurk encounters an issue with notifying the Workers you specified, it returns back this object with failure details. ',
)

export type NotifyWorkersFailureStatus = typeof NotifyWorkersFailureStatusSchema.infer

export const NotifyWorkersFailureStatusListSchema = type(NotifyWorkersFailureStatusSchema).array()

export type NotifyWorkersFailureStatusList = typeof NotifyWorkersFailureStatusListSchema.infer

export const NotifyWorkersResponseSchema = type({
  'NotifyWorkersFailureStatuses?': type(NotifyWorkersFailureStatusListSchema).and(
    type('unknown').describe(
      ' When MTurk sends notifications to the list of Workers, it returns back any failures it encounters in this list of NotifyWorkersFailureStatus objects. ',
    ),
  ),
})

export type NotifyWorkersResponse = typeof NotifyWorkersResponseSchema.infer

export const CustomerIdListSchema = type(CustomerIdSchema).array()

export type CustomerIdList = typeof CustomerIdListSchema.infer

export const NotifyWorkersRequestSchema = type({
  Subject: type(StringSchema).and(
    type('unknown').describe(
      'The subject line of the email message to send. Can include up to 200 characters.',
    ),
  ),
  MessageText: type(StringSchema).and(
    type('unknown').describe(
      'The text of the email message to send. Can include up to 4,096 characters',
    ),
  ),
  WorkerIds: type(CustomerIdListSchema).and(
    type('unknown').describe(
      'A list of Worker IDs you wish to notify. You can notify upto 100 Workers at a time.',
    ),
  ),
})

export type NotifyWorkersRequest = typeof NotifyWorkersRequestSchema.infer

export const RejectAssignmentResponseSchema = type({})

export type RejectAssignmentResponse = typeof RejectAssignmentResponseSchema.infer

export const RejectAssignmentRequestSchema = type({
  AssignmentId: type(EntityIdSchema).and(
    type('unknown').describe(
      ' The ID of the assignment. The assignment must correspond to a HIT created by the Requester. ',
    ),
  ),
  RequesterFeedback: type(StringSchema).and(
    type('unknown').describe(
      ' A message for the Worker, which the Worker can see in the Status section of the web site. ',
    ),
  ),
})

export type RejectAssignmentRequest = typeof RejectAssignmentRequestSchema.infer

export const RejectQualificationRequestResponseSchema = type({})

export type RejectQualificationRequestResponse =
  typeof RejectQualificationRequestResponseSchema.infer

export const RejectQualificationRequestRequestSchema = type({
  QualificationRequestId: type(StringSchema).and(
    type('unknown').describe(
      ' The ID of the Qualification request, as returned by the <code>ListQualificationRequests</code> operation. ',
    ),
  ),
  'Reason?': type(StringSchema).and(
    type('unknown').describe(
      'A text message explaining why the request was rejected, to be shown to the Worker who made the request.',
    ),
  ),
})

export type RejectQualificationRequestRequest = typeof RejectQualificationRequestRequestSchema.infer

export const SendBonusResponseSchema = type({})

export type SendBonusResponse = typeof SendBonusResponseSchema.infer

export const SendBonusRequestSchema = type({
  WorkerId: type(CustomerIdSchema).and(
    type('unknown').describe('The ID of the Worker being paid the bonus.'),
  ),
  BonusAmount: type(CurrencyAmountSchema).and(
    type('unknown').describe(
      ' The Bonus amount is a US Dollar amount specified using a string (for example, "5" represents $5.00 USD and "101.42" represents $101.42 USD). Do not include currency symbols or currency codes. ',
    ),
  ),
  AssignmentId: type(EntityIdSchema).and(
    type('unknown').describe('The ID of the assignment for which this bonus is paid.'),
  ),
  Reason: type(StringSchema).and(
    type('unknown').describe(
      'A message that explains the reason for the bonus payment. The Worker receiving the bonus can see this message.',
    ),
  ),
  'UniqueRequestToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique identifier for this request, which allows you to retry the call on error without granting multiple bonuses. This is useful in cases such as network timeouts where it is unclear whether or not the call succeeded on the server. If the bonus already exists in the system from a previous call using the same UniqueRequestToken, subsequent calls will return an error with a message containing the request ID.',
    ),
  ),
})

export type SendBonusRequest = typeof SendBonusRequestSchema.infer

export const SendTestEventNotificationResponseSchema = type({})

export type SendTestEventNotificationResponse = typeof SendTestEventNotificationResponseSchema.infer

export const NotificationTransportSchema = type("'Email' | 'SQS' | 'SNS'")

export type NotificationTransport = typeof NotificationTransportSchema.infer

export const EventTypeSchema = type(
  "'AssignmentAccepted' | 'AssignmentAbandoned' | 'AssignmentReturned' | 'AssignmentSubmitted' | 'AssignmentRejected' | 'AssignmentApproved' | 'HITCreated' | 'HITExpired' | 'HITReviewable' | 'HITExtended' | 'HITDisposed' | 'Ping'",
)

export type EventType = typeof EventTypeSchema.infer

export const EventTypeListSchema = type(EventTypeSchema).array()

export type EventTypeList = typeof EventTypeListSchema.infer

export const NotificationSpecificationSchema = type({
  Destination: type(StringSchema).and(
    type('unknown').describe(
      '<p> The target for notification messages. The Destination’s format is determined by the specified Transport: </p> <ul> <li> <p>When Transport is Email, the Destination is your email address.</p> </li> <li> <p>When Transport is SQS, the Destination is your queue URL.</p> </li> <li> <p>When Transport is SNS, the Destination is the ARN of your topic.</p> </li> </ul>',
    ),
  ),
  Transport: type(NotificationTransportSchema).and(
    type('unknown').describe(
      ' The method Amazon Mechanical Turk uses to send the notification. Valid Values: Email | SQS | SNS. ',
    ),
  ),
  Version: type(StringSchema).and(
    type('unknown').describe(
      'The version of the Notification API to use. Valid value is 2006-05-05.',
    ),
  ),
  EventTypes: type(EventTypeListSchema).and(
    type('unknown').describe(
      ' The list of events that should cause notifications to be sent. Valid Values: AssignmentAccepted | AssignmentAbandoned | AssignmentReturned | AssignmentSubmitted | AssignmentRejected | AssignmentApproved | HITCreated | HITExtended | HITDisposed | HITReviewable | HITExpired | Ping. The Ping event is only valid for the SendTestEventNotification operation. ',
    ),
  ),
}).describe(
  'The NotificationSpecification data structure describes a HIT event notification for a HIT type.',
)

export type NotificationSpecification = typeof NotificationSpecificationSchema.infer

export const SendTestEventNotificationRequestSchema = type({
  Notification: type(NotificationSpecificationSchema).and(
    type('unknown').describe(
      ' The notification specification to test. This value is identical to the value you would provide to the UpdateNotificationSettings operation when you establish the notification specification for a HIT type. ',
    ),
  ),
  TestEventType: type(EventTypeSchema).and(
    type('unknown').describe(
      ' The event to simulate to test the notification specification. This event is included in the test message even if the notification specification does not include the event type. The notification specification does not filter out the test event. ',
    ),
  ),
})

export type SendTestEventNotificationRequest = typeof SendTestEventNotificationRequestSchema.infer

export const UpdateExpirationForHITResponseSchema = type({})

export type UpdateExpirationForHITResponse = typeof UpdateExpirationForHITResponseSchema.infer

export const UpdateExpirationForHITRequestSchema = type({
  HITId: type(EntityIdSchema).and(type('unknown').describe(' The HIT to update. ')),
  ExpireAt: type(TimestampSchema).and(
    type('unknown').describe(' The date and time at which you want the HIT to expire '),
  ),
})

export type UpdateExpirationForHITRequest = typeof UpdateExpirationForHITRequestSchema.infer

export const UpdateHITReviewStatusResponseSchema = type({})

export type UpdateHITReviewStatusResponse = typeof UpdateHITReviewStatusResponseSchema.infer

export const UpdateHITReviewStatusRequestSchema = type({
  HITId: type(EntityIdSchema).and(type('unknown').describe(' The ID of the HIT to update. ')),
  'Revert?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p> Specifies how to update the HIT status. Default is <code>False</code>. </p> <ul> <li> <p> Setting this to false will only transition a HIT from <code>Reviewable</code> to <code>Reviewing</code> </p> </li> <li> <p> Setting this to true will only transition a HIT from <code>Reviewing</code> to <code>Reviewable</code> </p> </li> </ul>',
    ),
  ),
})

export type UpdateHITReviewStatusRequest = typeof UpdateHITReviewStatusRequestSchema.infer

export const UpdateHITTypeOfHITResponseSchema = type({})

export type UpdateHITTypeOfHITResponse = typeof UpdateHITTypeOfHITResponseSchema.infer

export const UpdateHITTypeOfHITRequestSchema = type({
  HITId: type(EntityIdSchema).and(type('unknown').describe('The HIT to update.')),
  HITTypeId: type(EntityIdSchema).and(type('unknown').describe('The ID of the new HIT type.')),
})

export type UpdateHITTypeOfHITRequest = typeof UpdateHITTypeOfHITRequestSchema.infer

export const UpdateNotificationSettingsResponseSchema = type({})

export type UpdateNotificationSettingsResponse =
  typeof UpdateNotificationSettingsResponseSchema.infer

export const UpdateNotificationSettingsRequestSchema = type({
  HITTypeId: type(EntityIdSchema).and(
    type('unknown').describe(
      ' The ID of the HIT type whose notification specification is being updated. ',
    ),
  ),
  'Notification?': type(NotificationSpecificationSchema).and(
    type('unknown').describe(' The notification specification for the HIT type. '),
  ),
  'Active?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Specifies whether notifications are sent for HITs of this HIT type, according to the notification specification. You must specify either the Notification parameter or the Active parameter for the call to UpdateNotificationSettings to succeed. ',
    ),
  ),
})

export type UpdateNotificationSettingsRequest = typeof UpdateNotificationSettingsRequestSchema.infer

export const UpdateQualificationTypeResponseSchema = type({
  'QualificationType?': type(QualificationTypeSchema).and(
    type('unknown').describe(' Contains a QualificationType data structure.'),
  ),
})

export type UpdateQualificationTypeResponse = typeof UpdateQualificationTypeResponseSchema.infer

export const UpdateQualificationTypeRequestSchema = type({
  QualificationTypeId: type(EntityIdSchema).and(
    type('unknown').describe('The ID of the Qualification type to update.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The new description of the Qualification type.'),
  ),
  'QualificationTypeStatus?': type(QualificationTypeStatusSchema).and(
    type('unknown').describe('The new status of the Qualification type - Active | Inactive'),
  ),
  'Test?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The questions for the Qualification test a Worker must answer correctly to obtain a Qualification of this type. If this parameter is specified, <code>TestDurationInSeconds</code> must also be specified.</p> <p>Constraints: Must not be longer than 65535 bytes. Must be a QuestionForm data structure. This parameter cannot be specified if AutoGranted is true.</p> <p>Constraints: None. If not specified, the Worker may request the Qualification without answering any questions.</p>',
    ),
  ),
  'AnswerKey?': type(StringSchema).and(
    type('unknown').describe(
      'The answers to the Qualification test specified in the Test parameter, in the form of an AnswerKey data structure.',
    ),
  ),
  'TestDurationInSeconds?': type(LongSchema).and(
    type('unknown').describe(
      'The number of seconds the Worker has to complete the Qualification test, starting from the time the Worker requests the Qualification.',
    ),
  ),
  'RetryDelayInSeconds?': type(LongSchema).and(
    type('unknown').describe(
      'The amount of time, in seconds, that Workers must wait after requesting a Qualification of the specified Qualification type before they can retry the Qualification request. It is not possible to disable retries for a Qualification type after it has been created with retries enabled. If you want to disable retries, you must dispose of the existing retry-enabled Qualification type using DisposeQualificationType and then create a new Qualification type with retries disabled using CreateQualificationType.',
    ),
  ),
  'AutoGranted?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether requests for the Qualification type are granted immediately, without prompting the Worker with a Qualification test.</p> <p>Constraints: If the Test parameter is specified, this parameter cannot be true.</p>',
    ),
  ),
  'AutoGrantedValue?': type(IntegerSchema).and(
    type('unknown').describe(
      'The Qualification value to use for automatically granted Qualifications. This parameter is used only if the AutoGranted parameter is true.',
    ),
  ),
})

export type UpdateQualificationTypeRequest = typeof UpdateQualificationTypeRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequestHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MTurkRequesterServiceV20170117.AcceptQualificationRequest'",
      })['~standard'],
    },
    json: { '~standard': AcceptQualificationRequestRequestSchema['~standard'] },
    response: { '~standard': AcceptQualificationRequestResponseSchema['~standard'] },
  })

export const postXAmzTargetMTurkRequesterServiceV20170117ApproveAssignmentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MTurkRequesterServiceV20170117.ApproveAssignment'",
    })['~standard'],
  },
  json: { '~standard': ApproveAssignmentRequestSchema['~standard'] },
  response: { '~standard': ApproveAssignmentResponseSchema['~standard'] },
})

export const postXAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorkerHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MTurkRequesterServiceV20170117.AssociateQualificationWithWorker'",
      })['~standard'],
    },
    json: { '~standard': AssociateQualificationWithWorkerRequestSchema['~standard'] },
    response: { '~standard': AssociateQualificationWithWorkerResponseSchema['~standard'] },
  })

export const postXAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHITHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT'",
      })['~standard'],
    },
    json: { '~standard': CreateAdditionalAssignmentsForHITRequestSchema['~standard'] },
    response: { '~standard': CreateAdditionalAssignmentsForHITResponseSchema['~standard'] },
  })

export const postXAmzTargetMTurkRequesterServiceV20170117CreateHITHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MTurkRequesterServiceV20170117.CreateHIT'",
    })['~standard'],
  },
  json: { '~standard': CreateHITRequestSchema['~standard'] },
  response: { '~standard': CreateHITResponseSchema['~standard'] },
})

export const postXAmzTargetMTurkRequesterServiceV20170117CreateHITTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MTurkRequesterServiceV20170117.CreateHITType'",
    })['~standard'],
  },
  json: { '~standard': CreateHITTypeRequestSchema['~standard'] },
  response: { '~standard': CreateHITTypeResponseSchema['~standard'] },
})

export const postXAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITTypeHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MTurkRequesterServiceV20170117.CreateHITWithHITType'",
      })['~standard'],
    },
    json: { '~standard': CreateHITWithHITTypeRequestSchema['~standard'] },
    response: { '~standard': CreateHITWithHITTypeResponseSchema['~standard'] },
  })

export const postXAmzTargetMTurkRequesterServiceV20170117CreateQualificationTypeHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MTurkRequesterServiceV20170117.CreateQualificationType'",
      })['~standard'],
    },
    json: { '~standard': CreateQualificationTypeRequestSchema['~standard'] },
    response: { '~standard': CreateQualificationTypeResponseSchema['~standard'] },
  })

export const postXAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlockHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MTurkRequesterServiceV20170117.CreateWorkerBlock'",
    })['~standard'],
  },
  json: { '~standard': CreateWorkerBlockRequestSchema['~standard'] },
  response: { '~standard': CreateWorkerBlockResponseSchema['~standard'] },
})

export const postXAmzTargetMTurkRequesterServiceV20170117DeleteHITHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MTurkRequesterServiceV20170117.DeleteHIT'",
    })['~standard'],
  },
  json: { '~standard': DeleteHITRequestSchema['~standard'] },
  response: { '~standard': DeleteHITResponseSchema['~standard'] },
})

export const postXAmzTargetMTurkRequesterServiceV20170117DeleteQualificationTypeHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MTurkRequesterServiceV20170117.DeleteQualificationType'",
      })['~standard'],
    },
    json: { '~standard': DeleteQualificationTypeRequestSchema['~standard'] },
    response: { '~standard': DeleteQualificationTypeResponseSchema['~standard'] },
  })

export const postXAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlockHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MTurkRequesterServiceV20170117.DeleteWorkerBlock'",
    })['~standard'],
  },
  json: { '~standard': DeleteWorkerBlockRequestSchema['~standard'] },
  response: { '~standard': DeleteWorkerBlockResponseSchema['~standard'] },
})

export const postXAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorkerHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker'",
      })['~standard'],
    },
    json: { '~standard': DisassociateQualificationFromWorkerRequestSchema['~standard'] },
    response: { '~standard': DisassociateQualificationFromWorkerResponseSchema['~standard'] },
  })

export const postXAmzTargetMTurkRequesterServiceV20170117GetAccountBalanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MTurkRequesterServiceV20170117.GetAccountBalance'",
    })['~standard'],
  },
  json: { '~standard': GetAccountBalanceRequestSchema['~standard'] },
  response: { '~standard': GetAccountBalanceResponseSchema['~standard'] },
})

export const postXAmzTargetMTurkRequesterServiceV20170117GetAssignmentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MTurkRequesterServiceV20170117.GetAssignment'",
    })['~standard'],
  },
  json: { '~standard': GetAssignmentRequestSchema['~standard'] },
  response: { '~standard': GetAssignmentResponseSchema['~standard'] },
})

export const postXAmzTargetMTurkRequesterServiceV20170117GetFileUploadURLHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MTurkRequesterServiceV20170117.GetFileUploadURL'",
    })['~standard'],
  },
  json: { '~standard': GetFileUploadURLRequestSchema['~standard'] },
  response: { '~standard': GetFileUploadURLResponseSchema['~standard'] },
})

export const postXAmzTargetMTurkRequesterServiceV20170117GetHITHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MTurkRequesterServiceV20170117.GetHIT'",
    })['~standard'],
  },
  json: { '~standard': GetHITRequestSchema['~standard'] },
  response: { '~standard': GetHITResponseSchema['~standard'] },
})

export const postXAmzTargetMTurkRequesterServiceV20170117GetQualificationScoreHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MTurkRequesterServiceV20170117.GetQualificationScore'",
      })['~standard'],
    },
    json: { '~standard': GetQualificationScoreRequestSchema['~standard'] },
    response: { '~standard': GetQualificationScoreResponseSchema['~standard'] },
  })

export const postXAmzTargetMTurkRequesterServiceV20170117GetQualificationTypeHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MTurkRequesterServiceV20170117.GetQualificationType'",
      })['~standard'],
    },
    json: { '~standard': GetQualificationTypeRequestSchema['~standard'] },
    response: { '~standard': GetQualificationTypeResponseSchema['~standard'] },
  })

export const postXAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHITHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MTurkRequesterServiceV20170117.ListAssignmentsForHIT'",
      })['~standard'],
    },
    json: { '~standard': ListAssignmentsForHITRequestSchema['~standard'] },
    response: { '~standard': ListAssignmentsForHITResponseSchema['~standard'] },
  })

export const postXAmzTargetMTurkRequesterServiceV20170117ListBonusPaymentsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MTurkRequesterServiceV20170117.ListBonusPayments'",
    })['~standard'],
  },
  json: { '~standard': ListBonusPaymentsRequestSchema['~standard'] },
  response: { '~standard': ListBonusPaymentsResponseSchema['~standard'] },
})

export const postXAmzTargetMTurkRequesterServiceV20170117ListHITsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MTurkRequesterServiceV20170117.ListHITs'",
    })['~standard'],
  },
  json: { '~standard': ListHITsRequestSchema['~standard'] },
  response: { '~standard': ListHITsResponseSchema['~standard'] },
})

export const postXAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationTypeHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MTurkRequesterServiceV20170117.ListHITsForQualificationType'",
      })['~standard'],
    },
    json: { '~standard': ListHITsForQualificationTypeRequestSchema['~standard'] },
    response: { '~standard': ListHITsForQualificationTypeResponseSchema['~standard'] },
  })

export const postXAmzTargetMTurkRequesterServiceV20170117ListQualificationRequestsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MTurkRequesterServiceV20170117.ListQualificationRequests'",
      })['~standard'],
    },
    json: { '~standard': ListQualificationRequestsRequestSchema['~standard'] },
    response: { '~standard': ListQualificationRequestsResponseSchema['~standard'] },
  })

export const postXAmzTargetMTurkRequesterServiceV20170117ListQualificationTypesHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MTurkRequesterServiceV20170117.ListQualificationTypes'",
      })['~standard'],
    },
    json: { '~standard': ListQualificationTypesRequestSchema['~standard'] },
    response: { '~standard': ListQualificationTypesResponseSchema['~standard'] },
  })

export const postXAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHITHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT'",
      })['~standard'],
    },
    json: { '~standard': ListReviewPolicyResultsForHITRequestSchema['~standard'] },
    response: { '~standard': ListReviewPolicyResultsForHITResponseSchema['~standard'] },
  })

export const postXAmzTargetMTurkRequesterServiceV20170117ListReviewableHITsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MTurkRequesterServiceV20170117.ListReviewableHITs'",
    })['~standard'],
  },
  json: { '~standard': ListReviewableHITsRequestSchema['~standard'] },
  response: { '~standard': ListReviewableHITsResponseSchema['~standard'] },
})

export const postXAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocksHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MTurkRequesterServiceV20170117.ListWorkerBlocks'",
    })['~standard'],
  },
  json: { '~standard': ListWorkerBlocksRequestSchema['~standard'] },
  response: { '~standard': ListWorkerBlocksResponseSchema['~standard'] },
})

export const postXAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationTypeHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MTurkRequesterServiceV20170117.ListWorkersWithQualificationType'",
      })['~standard'],
    },
    json: { '~standard': ListWorkersWithQualificationTypeRequestSchema['~standard'] },
    response: { '~standard': ListWorkersWithQualificationTypeResponseSchema['~standard'] },
  })

export const postXAmzTargetMTurkRequesterServiceV20170117NotifyWorkersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MTurkRequesterServiceV20170117.NotifyWorkers'",
    })['~standard'],
  },
  json: { '~standard': NotifyWorkersRequestSchema['~standard'] },
  response: { '~standard': NotifyWorkersResponseSchema['~standard'] },
})

export const postXAmzTargetMTurkRequesterServiceV20170117RejectAssignmentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MTurkRequesterServiceV20170117.RejectAssignment'",
    })['~standard'],
  },
  json: { '~standard': RejectAssignmentRequestSchema['~standard'] },
  response: { '~standard': RejectAssignmentResponseSchema['~standard'] },
})

export const postXAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequestHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MTurkRequesterServiceV20170117.RejectQualificationRequest'",
      })['~standard'],
    },
    json: { '~standard': RejectQualificationRequestRequestSchema['~standard'] },
    response: { '~standard': RejectQualificationRequestResponseSchema['~standard'] },
  })

export const postXAmzTargetMTurkRequesterServiceV20170117SendBonusHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MTurkRequesterServiceV20170117.SendBonus'",
    })['~standard'],
  },
  json: { '~standard': SendBonusRequestSchema['~standard'] },
  response: { '~standard': SendBonusResponseSchema['~standard'] },
})

export const postXAmzTargetMTurkRequesterServiceV20170117SendTestEventNotificationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MTurkRequesterServiceV20170117.SendTestEventNotification'",
      })['~standard'],
    },
    json: { '~standard': SendTestEventNotificationRequestSchema['~standard'] },
    response: { '~standard': SendTestEventNotificationResponseSchema['~standard'] },
  })

export const postXAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHITHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MTurkRequesterServiceV20170117.UpdateExpirationForHIT'",
      })['~standard'],
    },
    json: { '~standard': UpdateExpirationForHITRequestSchema['~standard'] },
    response: { '~standard': UpdateExpirationForHITResponseSchema['~standard'] },
  })

export const postXAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatusHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MTurkRequesterServiceV20170117.UpdateHITReviewStatus'",
      })['~standard'],
    },
    json: { '~standard': UpdateHITReviewStatusRequestSchema['~standard'] },
    response: { '~standard': UpdateHITReviewStatusResponseSchema['~standard'] },
  })

export const postXAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHITHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT'",
    })['~standard'],
  },
  json: { '~standard': UpdateHITTypeOfHITRequestSchema['~standard'] },
  response: { '~standard': UpdateHITTypeOfHITResponseSchema['~standard'] },
})

export const postXAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettingsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MTurkRequesterServiceV20170117.UpdateNotificationSettings'",
      })['~standard'],
    },
    json: { '~standard': UpdateNotificationSettingsRequestSchema['~standard'] },
    response: { '~standard': UpdateNotificationSettingsResponseSchema['~standard'] },
  })

export const postXAmzTargetMTurkRequesterServiceV20170117UpdateQualificationTypeHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MTurkRequesterServiceV20170117.UpdateQualificationType'",
      })['~standard'],
    },
    json: { '~standard': UpdateQualificationTypeRequestSchema['~standard'] },
    response: { '~standard': UpdateQualificationTypeResponseSchema['~standard'] },
  })
