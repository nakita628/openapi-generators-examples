import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AcceptQualificationRequestResponseSchema = v.partial(v.object({}))

export type AcceptQualificationRequestResponse = v.InferOutput<
  typeof AcceptQualificationRequestResponseSchema
>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const AcceptQualificationRequestRequestSchema = v.object({
  QualificationRequestId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the Qualification request, as returned by the <code>GetQualificationRequests</code> operation.',
      ),
    ),
  ]),
  IntegerValue: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The value of the Qualification. You can omit this value if you are using the presence or absence of the Qualification as the basis for a HIT requirement. ',
        ),
      ),
    ]),
  ),
})

export type AcceptQualificationRequestRequest = v.InferOutput<
  typeof AcceptQualificationRequestRequestSchema
>

export const ServiceFaultSchema = v.any()

export type ServiceFault = v.InferOutput<typeof ServiceFaultSchema>

export const RequestErrorSchema = v.any()

export type RequestError = v.InferOutput<typeof RequestErrorSchema>

export const ApproveAssignmentResponseSchema = v.partial(v.object({}))

export type ApproveAssignmentResponse = v.InferOutput<typeof ApproveAssignmentResponseSchema>

export const EntityIdSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Z0-9]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type EntityId = v.InferOutput<typeof EntityIdSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ApproveAssignmentRequestSchema = v.object({
  AssignmentId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The ID of the assignment. The assignment must correspond to a HIT created by the Requester. ',
      ),
    ),
  ]),
  RequesterFeedback: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A message for the Worker, which the Worker can see in the Status section of the web site. ',
        ),
      ),
    ]),
  ),
  OverrideRejection: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A flag indicating that an assignment should be approved even if it was previously rejected. Defaults to <code>False</code>. ',
        ),
      ),
    ]),
  ),
})

export type ApproveAssignmentRequest = v.InferOutput<typeof ApproveAssignmentRequestSchema>

export const AssociateQualificationWithWorkerResponseSchema = v.partial(v.object({}))

export type AssociateQualificationWithWorkerResponse = v.InferOutput<
  typeof AssociateQualificationWithWorkerResponseSchema
>

export const CustomerIdSchema = v.pipe(
  v.string(),
  v.regex(/^A[A-Z0-9]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type CustomerId = v.InferOutput<typeof CustomerIdSchema>

export const AssociateQualificationWithWorkerRequestSchema = v.object({
  QualificationTypeId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the Qualification type to use for the assigned Qualification.'),
    ),
  ]),
  WorkerId: v.intersect([
    CustomerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The ID of the Worker to whom the Qualification is being assigned. Worker IDs are included with submitted HIT assignments and Qualification requests. ',
      ),
    ),
  ]),
  IntegerValue: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The value of the Qualification to assign.')),
    ]),
  ),
  SendNotification: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies whether to send a notification email message to the Worker saying that the qualification was assigned to the Worker. Note: this is true by default. ',
        ),
      ),
    ]),
  ),
})

export type AssociateQualificationWithWorkerRequest = v.InferOutput<
  typeof AssociateQualificationWithWorkerRequestSchema
>

export const CreateAdditionalAssignmentsForHITResponseSchema = v.partial(v.object({}))

export type CreateAdditionalAssignmentsForHITResponse = v.InferOutput<
  typeof CreateAdditionalAssignmentsForHITResponseSchema
>

export const IdempotencyTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type IdempotencyToken = v.InferOutput<typeof IdempotencyTokenSchema>

export const CreateAdditionalAssignmentsForHITRequestSchema = v.object({
  HITId: v.intersect([
    EntityIdSchema,
    v.pipe(v.any(), v.description('The ID of the HIT to extend.')),
  ]),
  NumberOfAdditionalAssignments: v.intersect([
    IntegerSchema,
    v.pipe(v.any(), v.description('The number of additional assignments to request for this HIT.')),
  ]),
  UniqueRequestToken: v.optional(
    v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A unique identifier for this request, which allows you to retry the call on error without extending the HIT multiple times. This is useful in cases such as network timeouts where it is unclear whether or not the call succeeded on the server. If the extend HIT already exists in the system from a previous call using the same <code>UniqueRequestToken</code>, subsequent calls will return an error with a message containing the request ID. ',
        ),
      ),
    ]),
  ),
})

export type CreateAdditionalAssignmentsForHITRequest = v.InferOutput<
  typeof CreateAdditionalAssignmentsForHITRequestSchema
>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const HITStatusSchema = v.picklist([
  'Assignable',
  'Unassignable',
  'Reviewable',
  'Reviewing',
  'Disposed',
])

export type HITStatus = v.InferOutput<typeof HITStatusSchema>

export const CurrencyAmountSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]+(\.)?[0-9]{0,2}$/)),
  v.description('A string representing a currency amount.'),
)

export type CurrencyAmount = v.InferOutput<typeof CurrencyAmountSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const ComparatorSchema = v.picklist([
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
])

export type Comparator = v.InferOutput<typeof ComparatorSchema>

export const IntegerListSchema = v.array(IntegerSchema)

export type IntegerList = v.InferOutput<typeof IntegerListSchema>

export const CountryParametersSchema = v.pipe(v.string(), v.codePoints(2))

export type CountryParameters = v.InferOutput<typeof CountryParametersSchema>

export const LocaleSchema = v.pipe(
  v.object({
    Country: v.intersect([
      CountryParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The country of the locale. Must be a valid ISO 3166 country code. For example, the code US refers to the United States of America. ',
        ),
      ),
    ]),
    Subdivision: v.optional(
      v.intersect([
        CountryParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The state or subdivision of the locale. A valid ISO 3166-2 subdivision code. For example, the code WA refers to the state of Washington.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The Locale data structure represents a geographical region or location.'),
)

export type Locale = v.InferOutput<typeof LocaleSchema>

export const LocaleListSchema = v.array(LocaleSchema)

export type LocaleList = v.InferOutput<typeof LocaleListSchema>

export const HITAccessActionsSchema = v.picklist([
  'Accept',
  'PreviewAndAccept',
  'DiscoverPreviewAndAccept',
])

export type HITAccessActions = v.InferOutput<typeof HITAccessActionsSchema>

export const QualificationRequirementSchema = v.pipe(
  v.object({
    QualificationTypeId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description(' The ID of the Qualification type for the requirement.')),
    ]),
    Comparator: v.intersect([
      ComparatorSchema,
      v.pipe(
        v.any(),
        v.description(
          "The kind of comparison to make against a Qualification's value. You can compare a Qualification's value to an IntegerValue to see if it is LessThan, LessThanOrEqualTo, GreaterThan, GreaterThanOrEqualTo, EqualTo, or NotEqualTo the IntegerValue. You can compare it to a LocaleValue to see if it is EqualTo, or NotEqualTo the LocaleValue. You can check to see if the value is In or NotIn a set of IntegerValue or LocaleValue values. Lastly, a Qualification requirement can also test if a Qualification Exists or DoesNotExist in the user's profile, regardless of its value. ",
        ),
      ),
    ]),
    IntegerValues: v.optional(
      v.intersect([
        IntegerListSchema,
        v.pipe(
          v.any(),
          v.description(
            " The integer value to compare against the Qualification's value. IntegerValue must not be present if Comparator is Exists or DoesNotExist. IntegerValue can only be used if the Qualification type has an integer value; it cannot be used with the Worker_Locale QualificationType ID. When performing a set comparison by using the In or the NotIn comparator, you can use up to 15 IntegerValue elements in a QualificationRequirement data structure. ",
          ),
        ),
      ]),
    ),
    LocaleValues: v.optional(
      v.intersect([
        LocaleListSchema,
        v.pipe(
          v.any(),
          v.description(
            " The locale value to compare against the Qualification's value. The local value must be a valid ISO 3166 country code or supports ISO 3166-2 subdivisions. LocaleValue can only be used with a Worker_Locale QualificationType ID. LocaleValue can only be used with the EqualTo, NotEqualTo, In, and NotIn comparators. You must only use a single LocaleValue element when using the EqualTo or NotEqualTo comparators. When performing a set comparison by using the In or the NotIn comparator, you can use up to 30 LocaleValue elements in a QualificationRequirement data structure. ",
          ),
        ),
      ]),
    ),
    RequiredToPreview: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            " DEPRECATED: Use the <code>ActionsGuarded</code> field instead. If RequiredToPreview is true, the question data for the HIT will not be shown when a Worker whose Qualifications do not meet this requirement tries to preview the HIT. That is, a Worker's Qualifications must meet all of the requirements for which RequiredToPreview is true in order to preview the HIT. If a Worker meets all of the requirements where RequiredToPreview is true (or if there are no such requirements), but does not meet all of the requirements for the HIT, the Worker will be allowed to preview the HIT's question data, but will not be allowed to accept and complete the HIT. The default is false. This should not be used in combination with the <code>ActionsGuarded</code> field. ",
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    ActionsGuarded: v.optional(
      v.intersect([
        HITAccessActionsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Setting this attribute prevents Workers whose Qualifications do not meet this QualificationRequirement from taking the specified action. Valid arguments include "Accept" (Worker cannot accept the HIT, but can preview the HIT and see it in their search results), "PreviewAndAccept" (Worker cannot accept or preview the HIT, but can see the HIT in their search results), and "DiscoverPreviewAndAccept" (Worker cannot accept, preview, or see the HIT in their search results). It\'s possible for you to create a HIT with multiple QualificationRequirements (which can have different values for the ActionGuarded attribute). In this case, the Worker is only permitted to perform an action when they have met all QualificationRequirements guarding the action. The actions in the order of least restrictive to most restrictive are Discover, Preview and Accept. For example, if a Worker meets all QualificationRequirements that are set to DiscoverPreviewAndAccept, but do not meet all requirements that are set with PreviewAndAccept, then the Worker will be able to Discover, i.e. see the HIT in their search result, but will not be able to Preview or Accept the HIT. ActionsGuarded should not be used in combination with the <code>RequiredToPreview</code> field. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    ' The QualificationRequirement data structure describes a Qualification that a Worker must have before the Worker is allowed to accept a HIT. A requirement may optionally state that a Worker must have the Qualification in order to preview the HIT, or see the HIT in search results. ',
  ),
)

export type QualificationRequirement = v.InferOutput<typeof QualificationRequirementSchema>

export const QualificationRequirementListSchema = v.array(QualificationRequirementSchema)

export type QualificationRequirementList = v.InferOutput<typeof QualificationRequirementListSchema>

export const HITReviewStatusSchema = v.picklist([
  'NotReviewed',
  'MarkedForReview',
  'ReviewedAppropriate',
  'ReviewedInappropriate',
])

export type HITReviewStatus = v.InferOutput<typeof HITReviewStatusSchema>

export const HITSchema = v.pipe(
  v.partial(
    v.object({
      HITId: v.intersect([
        EntityIdSchema,
        v.pipe(v.any(), v.description(' A unique identifier for the HIT.')),
      ]),
      HITTypeId: v.intersect([
        EntityIdSchema,
        v.pipe(v.any(), v.description('The ID of the HIT type of this HIT')),
      ]),
      HITGroupId: v.intersect([
        EntityIdSchema,
        v.pipe(v.any(), v.description(' The ID of the HIT Group of this HIT.')),
      ]),
      HITLayoutId: v.intersect([
        EntityIdSchema,
        v.pipe(v.any(), v.description(' The ID of the HIT Layout of this HIT.')),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description(' The date and time the HIT was created.')),
      ]),
      Title: v.intersect([StringSchema, v.pipe(v.any(), v.description(' The title of the HIT.'))]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' A general description of the HIT.')),
      ]),
      Question: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The data the Worker completing the HIT uses produce the results. This is either either a QuestionForm, HTMLQuestion or an ExternalQuestion data structure.',
          ),
        ),
      ]),
      Keywords: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' One or more words or phrases that describe the HIT, separated by commas. Search terms similar to the keywords of a HIT are more likely to have the HIT in the search results.',
          ),
        ),
      ]),
      HITStatus: v.intersect([
        HITStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the HIT and its assignments. Valid Values are Assignable | Unassignable | Reviewable | Reviewing | Disposed. ',
          ),
        ),
      ]),
      MaxAssignments: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of times the HIT can be accepted and completed before the HIT becomes unavailable. ',
          ),
        ),
      ]),
      Reward: CurrencyAmountSchema,
      AutoApprovalDelayInSeconds: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time, in seconds, after the Worker submits an assignment for the HIT that the results are automatically approved by Amazon Mechanical Turk. This is the amount of time the Requester has to reject an assignment submitted by a Worker before the assignment is auto-approved and the Worker is paid. ',
          ),
        ),
      ]),
      Expiration: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time the HIT expires.')),
      ]),
      AssignmentDurationInSeconds: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The length of time, in seconds, that a Worker has to complete the HIT after accepting it.',
          ),
        ),
      ]),
      RequesterAnnotation: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An arbitrary data field the Requester who created the HIT can use. This field is visible only to the creator of the HIT.',
          ),
        ),
      ]),
      QualificationRequirements: v.intersect([
        QualificationRequirementListSchema,
        v.pipe(
          v.any(),
          v.description(
            " Conditions that a Worker's Qualifications must meet in order to accept the HIT. A HIT can have between zero and ten Qualification requirements. All requirements must be met in order for a Worker to accept the HIT. Additionally, other actions can be restricted using the <code>ActionsGuarded</code> field on each <code>QualificationRequirement</code> structure. ",
          ),
        ),
      ]),
      HITReviewStatus: v.intersect([
        HITReviewStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Indicates the review status of the HIT. Valid Values are NotReviewed | MarkedForReview | ReviewedAppropriate | ReviewedInappropriate.',
          ),
        ),
      ]),
      NumberOfAssignmentsPending: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The number of assignments for this HIT that are being previewed or have been accepted by Workers, but have not yet been submitted, returned, or abandoned.',
          ),
        ),
      ]),
      NumberOfAssignmentsAvailable: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The number of assignments for this HIT that are available for Workers to accept.',
          ),
        ),
      ]),
      NumberOfAssignmentsCompleted: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The number of assignments for this HIT that have been approved or rejected.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' The HIT data structure represents a single HIT, including all the information necessary for a Worker to accept and complete the HIT.',
  ),
)

export type HIT = v.InferOutput<typeof HITSchema>

export const CreateHITResponseSchema = v.partial(
  v.object({
    HIT: v.intersect([
      HITSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Contains the newly created HIT data. For a description of the HIT data structure as it appears in responses, see the HIT Data Structure documentation. ',
        ),
      ),
    ]),
  }),
)

export type CreateHITResponse = v.InferOutput<typeof CreateHITResponseSchema>

export const StringListSchema = v.array(StringSchema)

export type StringList = v.InferOutput<typeof StringListSchema>

export const ParameterMapEntrySchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The QuestionID from the HIT that is used to identify which question requires Mechanical Turk to score as part of the ScoreMyKnownAnswers/2011-09-01 Review Policy. ',
          ),
        ),
      ]),
      Values: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The list of answers to the question specified in the MapEntry Key element. The Worker must match all values in order for the answer to be scored correctly. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' This data structure is the data type for the AnswerKey parameter of the ScoreMyKnownAnswers/2011-09-01 Review Policy. ',
  ),
)

export type ParameterMapEntry = v.InferOutput<typeof ParameterMapEntrySchema>

export const ParameterMapEntryListSchema = v.array(ParameterMapEntrySchema)

export type ParameterMapEntryList = v.InferOutput<typeof ParameterMapEntryListSchema>

export const PolicyParameterSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' Name of the parameter from the list of Review Polices. ')),
      ]),
      Values: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description(' The list of values of the Parameter')),
      ]),
      MapEntries: v.intersect([
        ParameterMapEntryListSchema,
        v.pipe(v.any(), v.description(' List of ParameterMapEntry objects. ')),
      ]),
    }),
  ),
  v.description(' Name of the parameter from the Review policy. '),
)

export type PolicyParameter = v.InferOutput<typeof PolicyParameterSchema>

export const PolicyParameterListSchema = v.array(PolicyParameterSchema)

export type PolicyParameterList = v.InferOutput<typeof PolicyParameterListSchema>

export const ReviewPolicySchema = v.pipe(
  v.object({
    PolicyName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Name of a Review Policy: SimplePlurality/2011-09-01 or ScoreMyKnownAnswers/2011-09-01 ',
        ),
      ),
    ]),
    Parameters: v.optional(
      v.intersect([
        PolicyParameterListSchema,
        v.pipe(v.any(), v.description('Name of the parameter from the Review policy.')),
      ]),
    ),
  }),
  v.description(
    ' HIT Review Policy data structures represent HIT review policies, which you specify when you create a HIT. ',
  ),
)

export type ReviewPolicy = v.InferOutput<typeof ReviewPolicySchema>

export const HITLayoutParameterSchema = v.pipe(
  v.object({
    Name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description(' The name of the parameter in the HITLayout. ')),
    ]),
    Value: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The value substituted for the parameter referenced in the HITLayout. '),
      ),
    ]),
  }),
  v.description(
    ' The HITLayoutParameter data structure defines parameter values used with a HITLayout. A HITLayout is a reusable Amazon Mechanical Turk project template used to provide Human Intelligence Task (HIT) question data for CreateHIT. ',
  ),
)

export type HITLayoutParameter = v.InferOutput<typeof HITLayoutParameterSchema>

export const HITLayoutParameterListSchema = v.array(HITLayoutParameterSchema)

export type HITLayoutParameterList = v.InferOutput<typeof HITLayoutParameterListSchema>

export const CreateHITRequestSchema = v.object({
  MaxAssignments: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The number of times the HIT can be accepted and completed before the HIT becomes unavailable. ',
        ),
      ),
    ]),
  ),
  AutoApprovalDelayInSeconds: v.optional(
    v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The number of seconds after an assignment for the HIT has been submitted, after which the assignment is considered Approved automatically unless the Requester explicitly rejects it. ',
        ),
      ),
    ]),
  ),
  LifetimeInSeconds: v.intersect([
    LongSchema,
    v.pipe(
      v.any(),
      v.description(
        ' An amount of time, in seconds, after which the HIT is no longer available for users to accept. After the lifetime of the HIT elapses, the HIT no longer appears in HIT searches, even if not all of the assignments for the HIT have been accepted. ',
      ),
    ),
  ]),
  AssignmentDurationInSeconds: v.intersect([
    LongSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The amount of time, in seconds, that a Worker has to complete the HIT after accepting it. If a Worker does not complete the assignment within the specified duration, the assignment is considered abandoned. If the HIT is still active (that is, its lifetime has not elapsed), the assignment becomes available for other users to find and accept. ',
      ),
    ),
  ]),
  Reward: v.intersect([
    CurrencyAmountSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The amount of money the Requester will pay a Worker for successfully completing the HIT. ',
      ),
    ),
  ]),
  Title: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The title of the HIT. A title should be short and descriptive about the kind of task the HIT contains. On the Amazon Mechanical Turk web site, the HIT title appears in search results, and everywhere the HIT is mentioned. ',
      ),
    ),
  ]),
  Keywords: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' One or more words or phrases that describe the HIT, separated by commas. These words are used in searches to find HITs. ',
        ),
      ),
    ]),
  ),
  Description: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        ' A general description of the HIT. A description includes detailed information about the kind of task the HIT contains. On the Amazon Mechanical Turk web site, the HIT description appears in the expanded view of search results, and in the HIT and assignment screens. A good description gives the user enough information to evaluate the HIT before accepting it. ',
      ),
    ),
  ]),
  Question: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The data the person completing the HIT uses to produce the results. </p> <p> Constraints: Must be a QuestionForm data structure, an ExternalQuestion data structure, or an HTMLQuestion data structure. The XML question data must not be larger than 64 kilobytes (65,535 bytes) in size, including whitespace. </p> <p>Either a Question parameter or a HITLayoutId parameter must be provided.</p>',
        ),
      ),
    ]),
  ),
  RequesterAnnotation: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p> An arbitrary data field. The RequesterAnnotation parameter lets your application attach arbitrary data to the HIT for tracking purposes. For example, this parameter could be an identifier internal to the Requester's application that corresponds with the HIT. </p> <p> The RequesterAnnotation parameter for a HIT is only visible to the Requester who created the HIT. It is not shown to the Worker, or any other Requester. </p> <p> The RequesterAnnotation parameter may be different for each HIT you submit. It does not affect how your HITs are grouped. </p>",
        ),
      ),
    ]),
  ),
  QualificationRequirements: v.optional(
    v.intersect([
      QualificationRequirementListSchema,
      v.pipe(
        v.any(),
        v.description(
          " Conditions that a Worker's Qualifications must meet in order to accept the HIT. A HIT can have between zero and ten Qualification requirements. All requirements must be met in order for a Worker to accept the HIT. Additionally, other actions can be restricted using the <code>ActionsGuarded</code> field on each <code>QualificationRequirement</code> structure. ",
        ),
      ),
    ]),
  ),
  UniqueRequestToken: v.optional(
    v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> A unique identifier for this request which allows you to retry the call on error without creating duplicate HITs. This is useful in cases such as network timeouts where it is unclear whether or not the call succeeded on the server. If the HIT already exists in the system from a previous call using the same UniqueRequestToken, subsequent calls will return a AWS.MechanicalTurk.HitAlreadyExists error with a message containing the HITId. </p> <note> <p> Note: It is your responsibility to ensure uniqueness of the token. The unique token expires after 24 hours. Subsequent calls using the same UniqueRequestToken made after the 24 hour limit could create duplicate HITs. </p> </note>',
        ),
      ),
    ]),
  ),
  AssignmentReviewPolicy: v.optional(
    v.intersect([
      ReviewPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Assignment-level Review Policy applies to the assignments under the HIT. You can specify for Mechanical Turk to take various actions based on the policy. ',
        ),
      ),
    ]),
  ),
  HITReviewPolicy: v.optional(
    v.intersect([
      ReviewPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          ' The HIT-level Review Policy applies to the HIT. You can specify for Mechanical Turk to take various actions based on the policy. ',
        ),
      ),
    ]),
  ),
  HITLayoutId: v.optional(
    v.intersect([
      EntityIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The HITLayoutId allows you to use a pre-existing HIT design with placeholder values and create an additional HIT by providing those values as HITLayoutParameters. </p> <p> Constraints: Either a Question parameter or a HITLayoutId parameter must be provided. </p>',
        ),
      ),
    ]),
  ),
  HITLayoutParameters: v.optional(
    v.intersect([
      HITLayoutParameterListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' If the HITLayoutId is provided, any placeholder values must be filled in with values using the HITLayoutParameter structure. For more information, see HITLayout. ',
        ),
      ),
    ]),
  ),
})

export type CreateHITRequest = v.InferOutput<typeof CreateHITRequestSchema>

export const CreateHITTypeResponseSchema = v.partial(
  v.object({
    HITTypeId: v.intersect([
      EntityIdSchema,
      v.pipe(v.any(), v.description(' The ID of the newly registered HIT type.')),
    ]),
  }),
)

export type CreateHITTypeResponse = v.InferOutput<typeof CreateHITTypeResponseSchema>

export const CreateHITTypeRequestSchema = v.object({
  AutoApprovalDelayInSeconds: v.optional(
    v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The number of seconds after an assignment for the HIT has been submitted, after which the assignment is considered Approved automatically unless the Requester explicitly rejects it. ',
        ),
      ),
    ]),
  ),
  AssignmentDurationInSeconds: v.intersect([
    LongSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The amount of time, in seconds, that a Worker has to complete the HIT after accepting it. If a Worker does not complete the assignment within the specified duration, the assignment is considered abandoned. If the HIT is still active (that is, its lifetime has not elapsed), the assignment becomes available for other users to find and accept. ',
      ),
    ),
  ]),
  Reward: v.intersect([
    CurrencyAmountSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The amount of money the Requester will pay a Worker for successfully completing the HIT. ',
      ),
    ),
  ]),
  Title: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The title of the HIT. A title should be short and descriptive about the kind of task the HIT contains. On the Amazon Mechanical Turk web site, the HIT title appears in search results, and everywhere the HIT is mentioned. ',
      ),
    ),
  ]),
  Keywords: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' One or more words or phrases that describe the HIT, separated by commas. These words are used in searches to find HITs. ',
        ),
      ),
    ]),
  ),
  Description: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        ' A general description of the HIT. A description includes detailed information about the kind of task the HIT contains. On the Amazon Mechanical Turk web site, the HIT description appears in the expanded view of search results, and in the HIT and assignment screens. A good description gives the user enough information to evaluate the HIT before accepting it. ',
      ),
    ),
  ]),
  QualificationRequirements: v.optional(
    v.intersect([
      QualificationRequirementListSchema,
      v.pipe(
        v.any(),
        v.description(
          " Conditions that a Worker's Qualifications must meet in order to accept the HIT. A HIT can have between zero and ten Qualification requirements. All requirements must be met in order for a Worker to accept the HIT. Additionally, other actions can be restricted using the <code>ActionsGuarded</code> field on each <code>QualificationRequirement</code> structure. ",
        ),
      ),
    ]),
  ),
})

export type CreateHITTypeRequest = v.InferOutput<typeof CreateHITTypeRequestSchema>

export const CreateHITWithHITTypeResponseSchema = v.partial(
  v.object({
    HIT: v.intersect([
      HITSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Contains the newly created HIT data. For a description of the HIT data structure as it appears in responses, see the HIT Data Structure documentation. ',
        ),
      ),
    ]),
  }),
)

export type CreateHITWithHITTypeResponse = v.InferOutput<typeof CreateHITWithHITTypeResponseSchema>

export const CreateHITWithHITTypeRequestSchema = v.object({
  HITTypeId: v.intersect([
    EntityIdSchema,
    v.pipe(v.any(), v.description('The HIT type ID you want to create this HIT with.')),
  ]),
  MaxAssignments: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The number of times the HIT can be accepted and completed before the HIT becomes unavailable. ',
        ),
      ),
    ]),
  ),
  LifetimeInSeconds: v.intersect([
    LongSchema,
    v.pipe(
      v.any(),
      v.description(
        ' An amount of time, in seconds, after which the HIT is no longer available for users to accept. After the lifetime of the HIT elapses, the HIT no longer appears in HIT searches, even if not all of the assignments for the HIT have been accepted. ',
      ),
    ),
  ]),
  Question: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The data the person completing the HIT uses to produce the results. </p> <p> Constraints: Must be a QuestionForm data structure, an ExternalQuestion data structure, or an HTMLQuestion data structure. The XML question data must not be larger than 64 kilobytes (65,535 bytes) in size, including whitespace. </p> <p>Either a Question parameter or a HITLayoutId parameter must be provided.</p>',
        ),
      ),
    ]),
  ),
  RequesterAnnotation: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p> An arbitrary data field. The RequesterAnnotation parameter lets your application attach arbitrary data to the HIT for tracking purposes. For example, this parameter could be an identifier internal to the Requester's application that corresponds with the HIT. </p> <p> The RequesterAnnotation parameter for a HIT is only visible to the Requester who created the HIT. It is not shown to the Worker, or any other Requester. </p> <p> The RequesterAnnotation parameter may be different for each HIT you submit. It does not affect how your HITs are grouped. </p>",
        ),
      ),
    ]),
  ),
  UniqueRequestToken: v.optional(
    v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> A unique identifier for this request which allows you to retry the call on error without creating duplicate HITs. This is useful in cases such as network timeouts where it is unclear whether or not the call succeeded on the server. If the HIT already exists in the system from a previous call using the same UniqueRequestToken, subsequent calls will return a AWS.MechanicalTurk.HitAlreadyExists error with a message containing the HITId. </p> <note> <p> Note: It is your responsibility to ensure uniqueness of the token. The unique token expires after 24 hours. Subsequent calls using the same UniqueRequestToken made after the 24 hour limit could create duplicate HITs. </p> </note>',
        ),
      ),
    ]),
  ),
  AssignmentReviewPolicy: v.optional(
    v.intersect([
      ReviewPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Assignment-level Review Policy applies to the assignments under the HIT. You can specify for Mechanical Turk to take various actions based on the policy. ',
        ),
      ),
    ]),
  ),
  HITReviewPolicy: v.optional(
    v.intersect([
      ReviewPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          ' The HIT-level Review Policy applies to the HIT. You can specify for Mechanical Turk to take various actions based on the policy. ',
        ),
      ),
    ]),
  ),
  HITLayoutId: v.optional(
    v.intersect([
      EntityIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The HITLayoutId allows you to use a pre-existing HIT design with placeholder values and create an additional HIT by providing those values as HITLayoutParameters. </p> <p> Constraints: Either a Question parameter or a HITLayoutId parameter must be provided. </p>',
        ),
      ),
    ]),
  ),
  HITLayoutParameters: v.optional(
    v.intersect([
      HITLayoutParameterListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' If the HITLayoutId is provided, any placeholder values must be filled in with values using the HITLayoutParameter structure. For more information, see HITLayout. ',
        ),
      ),
    ]),
  ),
})

export type CreateHITWithHITTypeRequest = v.InferOutput<typeof CreateHITWithHITTypeRequestSchema>

export const QualificationTypeStatusSchema = v.picklist(['Active', 'Inactive'])

export type QualificationTypeStatus = v.InferOutput<typeof QualificationTypeStatusSchema>

export const QualificationTypeSchema = v.pipe(
  v.partial(
    v.object({
      QualificationTypeId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A unique identifier for the Qualification type. A Qualification type is given a Qualification type ID when you call the CreateQualificationType operation. ',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description(' The date and time the Qualification type was created. ')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The name of the Qualification type. The type name is used to identify the type, and to find the type using a Qualification type search. ',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' A long description for the Qualification type. ')),
      ]),
      Keywords: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' One or more words or phrases that describe theQualification type, separated by commas. The Keywords make the type easier to find using a search. ',
          ),
        ),
      ]),
      QualificationTypeStatus: v.intersect([
        QualificationTypeStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            " The status of the Qualification type. A Qualification type's status determines if users can apply to receive a Qualification of this type, and if HITs can be created with requirements based on this type. Valid values are Active | Inactive. ",
          ),
        ),
      ]),
      Test: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The questions for a Qualification test associated with this Qualification type that a user can take to obtain a Qualification of this type. This parameter must be specified if AnswerKey is present. A Qualification type cannot have both a specified Test parameter and an AutoGranted value of true. ',
          ),
        ),
      ]),
      TestDurationInSeconds: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The amount of time, in seconds, given to a Worker to complete the Qualification test, beginning from the time the Worker requests the Qualification. ',
          ),
        ),
      ]),
      AnswerKey: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The answers to the Qualification test specified in the Test parameter.'),
        ),
      ]),
      RetryDelayInSeconds: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The amount of time, in seconds, Workers must wait after taking the Qualification test before they can take it again. Workers can take a Qualification test multiple times if they were not granted the Qualification from a previous attempt, or if the test offers a gradient score and they want a better score. If not specified, retries are disabled and Workers can request a Qualification only once. ',
          ),
        ),
      ]),
      IsRequestable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies whether the Qualification type is one that a user can request through the Amazon Mechanical Turk web site, such as by taking a Qualification test. This value is False for Qualifications assigned automatically by the system. Valid values are True | False. ',
          ),
        ),
      ]),
      AutoGranted: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies that requests for the Qualification type are granted immediately, without prompting the Worker with a Qualification test. Valid values are True | False.',
          ),
        ),
      ]),
      AutoGrantedValue: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Qualification integer value to use for automatically granted Qualifications, if AutoGranted is true. This is 1 by default. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' The QualificationType data structure represents a Qualification type, a description of a property of a Worker that must match the requirements of a HIT for the Worker to be able to accept the HIT. The type also describes how a Worker can obtain a Qualification of that type, such as through a Qualification test. ',
  ),
)

export type QualificationType = v.InferOutput<typeof QualificationTypeSchema>

export const CreateQualificationTypeResponseSchema = v.partial(
  v.object({
    QualificationType: v.intersect([
      QualificationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The created Qualification type, returned as a QualificationType data structure.',
        ),
      ),
    ]),
  }),
)

export type CreateQualificationTypeResponse = v.InferOutput<
  typeof CreateQualificationTypeResponseSchema
>

export const CreateQualificationTypeRequestSchema = v.object({
  Name: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The name you give to the Qualification type. The type name is used to represent the Qualification to Workers, and to find the type using a Qualification type search. It must be unique across all of your Qualification types.',
      ),
    ),
  ]),
  Keywords: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more words or phrases that describe the Qualification type, separated by commas. The keywords of a type make the type easier to find during a search.',
        ),
      ),
    ]),
  ),
  Description: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'A long description for the Qualification type. On the Amazon Mechanical Turk website, the long description is displayed when a Worker examines a Qualification type.',
      ),
    ),
  ]),
  QualificationTypeStatus: v.intersect([
    QualificationTypeStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The initial status of the Qualification type.</p> <p>Constraints: Valid values are: Active | Inactive</p>',
      ),
    ),
  ]),
  RetryDelayInSeconds: v.optional(
    v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The number of seconds that a Worker must wait after requesting a Qualification of the Qualification type before the worker can retry the Qualification request.</p> <p>Constraints: None. If not specified, retries are disabled and Workers can request a Qualification of this type only once, even if the Worker has not been granted the Qualification. It is not possible to disable retries for a Qualification type after it has been created with retries enabled. If you want to disable retries, you must delete existing retry-enabled Qualification type and then create a new Qualification type with retries disabled.</p>',
        ),
      ),
    ]),
  ),
  Test: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The questions for the Qualification test a Worker must answer correctly to obtain a Qualification of this type. If this parameter is specified, <code>TestDurationInSeconds</code> must also be specified. </p> <p>Constraints: Must not be longer than 65535 bytes. Must be a QuestionForm data structure. This parameter cannot be specified if AutoGranted is true.</p> <p>Constraints: None. If not specified, the Worker may request the Qualification without answering any questions.</p>',
        ),
      ),
    ]),
  ),
  AnswerKey: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The answers to the Qualification test specified in the Test parameter, in the form of an AnswerKey data structure.</p> <p>Constraints: Must not be longer than 65535 bytes.</p> <p>Constraints: None. If not specified, you must process Qualification requests manually.</p>',
        ),
      ),
    ]),
  ),
  TestDurationInSeconds: v.optional(
    v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of seconds the Worker has to complete the Qualification test, starting from the time the Worker requests the Qualification.',
        ),
      ),
    ]),
  ),
  AutoGranted: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether requests for the Qualification type are granted immediately, without prompting the Worker with a Qualification test.</p> <p>Constraints: If the Test parameter is specified, this parameter cannot be true.</p>',
        ),
      ),
    ]),
  ),
  AutoGrantedValue: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Qualification value to use for automatically granted Qualifications. This parameter is used only if the AutoGranted parameter is true.',
        ),
      ),
    ]),
  ),
})

export type CreateQualificationTypeRequest = v.InferOutput<
  typeof CreateQualificationTypeRequestSchema
>

export const CreateWorkerBlockResponseSchema = v.partial(v.object({}))

export type CreateWorkerBlockResponse = v.InferOutput<typeof CreateWorkerBlockResponseSchema>

export const CreateWorkerBlockRequestSchema = v.object({
  WorkerId: v.intersect([
    CustomerIdSchema,
    v.pipe(v.any(), v.description('The ID of the Worker to block.')),
  ]),
  Reason: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'A message explaining the reason for blocking the Worker. This parameter enables you to keep track of your Workers. The Worker does not see this message.',
      ),
    ),
  ]),
})

export type CreateWorkerBlockRequest = v.InferOutput<typeof CreateWorkerBlockRequestSchema>

export const DeleteHITResponseSchema = v.partial(v.object({}))

export type DeleteHITResponse = v.InferOutput<typeof DeleteHITResponseSchema>

export const DeleteHITRequestSchema = v.object({
  HITId: v.intersect([
    EntityIdSchema,
    v.pipe(v.any(), v.description('The ID of the HIT to be deleted.')),
  ]),
})

export type DeleteHITRequest = v.InferOutput<typeof DeleteHITRequestSchema>

export const DeleteQualificationTypeResponseSchema = v.partial(v.object({}))

export type DeleteQualificationTypeResponse = v.InferOutput<
  typeof DeleteQualificationTypeResponseSchema
>

export const DeleteQualificationTypeRequestSchema = v.object({
  QualificationTypeId: v.intersect([
    EntityIdSchema,
    v.pipe(v.any(), v.description('The ID of the QualificationType to dispose.')),
  ]),
})

export type DeleteQualificationTypeRequest = v.InferOutput<
  typeof DeleteQualificationTypeRequestSchema
>

export const DeleteWorkerBlockResponseSchema = v.partial(v.object({}))

export type DeleteWorkerBlockResponse = v.InferOutput<typeof DeleteWorkerBlockResponseSchema>

export const DeleteWorkerBlockRequestSchema = v.object({
  WorkerId: v.intersect([
    CustomerIdSchema,
    v.pipe(v.any(), v.description('The ID of the Worker to unblock.')),
  ]),
  Reason: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A message that explains the reason for unblocking the Worker. The Worker does not see this message.',
        ),
      ),
    ]),
  ),
})

export type DeleteWorkerBlockRequest = v.InferOutput<typeof DeleteWorkerBlockRequestSchema>

export const DisassociateQualificationFromWorkerResponseSchema = v.partial(v.object({}))

export type DisassociateQualificationFromWorkerResponse = v.InferOutput<
  typeof DisassociateQualificationFromWorkerResponseSchema
>

export const DisassociateQualificationFromWorkerRequestSchema = v.object({
  WorkerId: v.intersect([
    CustomerIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the Worker who possesses the Qualification to be revoked.'),
    ),
  ]),
  QualificationTypeId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the Qualification type of the Qualification to be revoked.'),
    ),
  ]),
  Reason: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A text message that explains why the Qualification was revoked. The user who had the Qualification sees this message.',
        ),
      ),
    ]),
  ),
})

export type DisassociateQualificationFromWorkerRequest = v.InferOutput<
  typeof DisassociateQualificationFromWorkerRequestSchema
>

export const GetAccountBalanceResponseSchema = v.partial(
  v.object({ AvailableBalance: CurrencyAmountSchema, OnHoldBalance: CurrencyAmountSchema }),
)

export type GetAccountBalanceResponse = v.InferOutput<typeof GetAccountBalanceResponseSchema>

export const GetAccountBalanceRequestSchema = v.partial(v.object({}))

export type GetAccountBalanceRequest = v.InferOutput<typeof GetAccountBalanceRequestSchema>

export const AssignmentStatusSchema = v.picklist(['Submitted', 'Approved', 'Rejected'])

export type AssignmentStatus = v.InferOutput<typeof AssignmentStatusSchema>

export const AssignmentSchema = v.pipe(
  v.partial(
    v.object({
      AssignmentId: v.intersect([
        EntityIdSchema,
        v.pipe(v.any(), v.description(' A unique identifier for the assignment.')),
      ]),
      WorkerId: v.intersect([
        CustomerIdSchema,
        v.pipe(v.any(), v.description(' The ID of the Worker who accepted the HIT.')),
      ]),
      HITId: v.intersect([EntityIdSchema, v.pipe(v.any(), v.description(' The ID of the HIT.'))]),
      AssignmentStatus: v.intersect([
        AssignmentStatusSchema,
        v.pipe(v.any(), v.description(' The status of the assignment.')),
      ]),
      AutoApprovalTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' If results have been submitted, AutoApprovalTime is the date and time the results of the assignment results are considered Approved automatically if they have not already been explicitly approved or rejected by the Requester. This value is derived from the auto-approval delay specified by the Requester in the HIT. This value is omitted from the assignment if the Worker has not yet submitted results.',
          ),
        ),
      ]),
      AcceptTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description(' The date and time the Worker accepted the assignment.')),
      ]),
      SubmitTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' If the Worker has submitted results, SubmitTime is the date and time the assignment was submitted. This value is omitted from the assignment if the Worker has not yet submitted results.',
          ),
        ),
      ]),
      ApprovalTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' If the Worker has submitted results and the Requester has approved the results, ApprovalTime is the date and time the Requester approved the results. This value is omitted from the assignment if the Requester has not yet approved the results.',
          ),
        ),
      ]),
      RejectionTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' If the Worker has submitted results and the Requester has rejected the results, RejectionTime is the date and time the Requester rejected the results.',
          ),
        ),
      ]),
      Deadline: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The date and time of the deadline for the assignment. This value is derived from the deadline specification for the HIT and the date and time the Worker accepted the HIT.',
          ),
        ),
      ]),
      Answer: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            " The Worker's answers submitted for the HIT contained in a QuestionFormAnswers document, if the Worker provides an answer. If the Worker does not provide any answers, Answer may contain a QuestionFormAnswers document, or Answer may be empty.",
          ),
        ),
      ]),
      RequesterFeedback: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The feedback string included with the call to the ApproveAssignment operation or the RejectAssignment operation, if the Requester approved or rejected the assignment and specified feedback.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    " The Assignment data structure represents a single assignment of a HIT to a Worker. The assignment tracks the Worker's efforts to complete the HIT, and contains the results for later retrieval. ",
  ),
)

export type Assignment = v.InferOutput<typeof AssignmentSchema>

export const GetAssignmentResponseSchema = v.partial(
  v.object({
    Assignment: v.intersect([
      AssignmentSchema,
      v.pipe(
        v.any(),
        v.description(' The assignment. The response includes one Assignment element. '),
      ),
    ]),
    HIT: v.intersect([
      HITSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The HIT associated with this assignment. The response includes one HIT element.',
        ),
      ),
    ]),
  }),
)

export type GetAssignmentResponse = v.InferOutput<typeof GetAssignmentResponseSchema>

export const GetAssignmentRequestSchema = v.object({
  AssignmentId: v.intersect([
    EntityIdSchema,
    v.pipe(v.any(), v.description('The ID of the Assignment to be retrieved.')),
  ]),
})

export type GetAssignmentRequest = v.InferOutput<typeof GetAssignmentRequestSchema>

export const GetFileUploadURLResponseSchema = v.partial(
  v.object({
    FileUploadURL: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(' A temporary URL for the file that the Worker uploaded for the answer. '),
      ),
    ]),
  }),
)

export type GetFileUploadURLResponse = v.InferOutput<typeof GetFileUploadURLResponseSchema>

export const GetFileUploadURLRequestSchema = v.object({
  AssignmentId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the assignment that contains the question with a FileUploadAnswer.'),
    ),
  ]),
  QuestionIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the question with a FileUploadAnswer, as specified in the QuestionForm of the HIT.',
      ),
    ),
  ]),
})

export type GetFileUploadURLRequest = v.InferOutput<typeof GetFileUploadURLRequestSchema>

export const GetHITResponseSchema = v.partial(
  v.object({
    HIT: v.intersect([
      HITSchema,
      v.pipe(v.any(), v.description(' Contains the requested HIT data.')),
    ]),
  }),
)

export type GetHITResponse = v.InferOutput<typeof GetHITResponseSchema>

export const GetHITRequestSchema = v.object({
  HITId: v.intersect([
    EntityIdSchema,
    v.pipe(v.any(), v.description('The ID of the HIT to be retrieved.')),
  ]),
})

export type GetHITRequest = v.InferOutput<typeof GetHITRequestSchema>

export const QualificationStatusSchema = v.picklist(['Granted', 'Revoked'])

export type QualificationStatus = v.InferOutput<typeof QualificationStatusSchema>

export const QualificationSchema = v.pipe(
  v.partial(
    v.object({
      QualificationTypeId: v.intersect([
        EntityIdSchema,
        v.pipe(v.any(), v.description(' The ID of the Qualification type for the Qualification.')),
      ]),
      WorkerId: v.intersect([
        CustomerIdSchema,
        v.pipe(v.any(), v.description(' The ID of the Worker who possesses the Qualification. ')),
      ]),
      GrantTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            " The date and time the Qualification was granted to the Worker. If the Worker's Qualification was revoked, and then re-granted based on a new Qualification request, GrantTime is the date and time of the last call to the AcceptQualificationRequest operation.",
          ),
        ),
      ]),
      IntegerValue: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The value (score) of the Qualification, if the Qualification has an integer value.',
          ),
        ),
      ]),
      LocaleValue: LocaleSchema,
      Status: v.intersect([
        QualificationStatusSchema,
        v.pipe(
          v.any(),
          v.description(' The status of the Qualification. Valid values are Granted | Revoked.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The Qualification data structure represents a Qualification assigned to a user, including the Qualification type and the value (score).',
  ),
)

export type Qualification = v.InferOutput<typeof QualificationSchema>

export const GetQualificationScoreResponseSchema = v.partial(
  v.object({
    Qualification: v.intersect([
      QualificationSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Qualification data structure of the Qualification assigned to a user, including the Qualification type and the value (score). ',
        ),
      ),
    ]),
  }),
)

export type GetQualificationScoreResponse = v.InferOutput<
  typeof GetQualificationScoreResponseSchema
>

export const GetQualificationScoreRequestSchema = v.object({
  QualificationTypeId: v.intersect([
    EntityIdSchema,
    v.pipe(v.any(), v.description('The ID of the QualificationType.')),
  ]),
  WorkerId: v.intersect([
    CustomerIdSchema,
    v.pipe(v.any(), v.description('The ID of the Worker whose Qualification is being updated.')),
  ]),
})

export type GetQualificationScoreRequest = v.InferOutput<typeof GetQualificationScoreRequestSchema>

export const GetQualificationTypeResponseSchema = v.partial(
  v.object({
    QualificationType: v.intersect([
      QualificationTypeSchema,
      v.pipe(v.any(), v.description(' The returned Qualification Type')),
    ]),
  }),
)

export type GetQualificationTypeResponse = v.InferOutput<typeof GetQualificationTypeResponseSchema>

export const GetQualificationTypeRequestSchema = v.object({
  QualificationTypeId: v.intersect([
    EntityIdSchema,
    v.pipe(v.any(), v.description('The ID of the QualificationType.')),
  ]),
})

export type GetQualificationTypeRequest = v.InferOutput<typeof GetQualificationTypeRequestSchema>

export const PaginationTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.description(
    'If the previous response was incomplete (because there is more data to retrieve), Amazon Mechanical Turk returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
  ),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const AssignmentListSchema = v.array(AssignmentSchema)

export type AssignmentList = v.InferOutput<typeof AssignmentListSchema>

export const ListAssignmentsForHITResponseSchema = v.partial(
  v.object({
    NextToken: PaginationTokenSchema,
    NumResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The number of assignments on the page in the filtered results list, equivalent to the number of assignments returned by this call.',
        ),
      ),
    ]),
    Assignments: v.intersect([
      AssignmentListSchema,
      v.pipe(
        v.any(),
        v.description(' The collection of Assignment data structures returned by this call.'),
      ),
    ]),
  }),
)

export type ListAssignmentsForHITResponse = v.InferOutput<
  typeof ListAssignmentsForHITResponseSchema
>

export const ResultSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type ResultSize = v.InferOutput<typeof ResultSizeSchema>

export const AssignmentStatusListSchema = v.array(AssignmentStatusSchema)

export type AssignmentStatusList = v.InferOutput<typeof AssignmentStatusListSchema>

export const ListAssignmentsForHITRequestSchema = v.object({
  HITId: v.intersect([EntityIdSchema, v.pipe(v.any(), v.description('The ID of the HIT.'))]),
  NextToken: v.optional(
    v.intersect([PaginationTokenSchema, v.pipe(v.any(), v.description('Pagination token'))]),
  ),
  MaxResults: v.optional(ResultSizeSchema),
  AssignmentStatuses: v.optional(
    v.intersect([
      AssignmentStatusListSchema,
      v.pipe(
        v.any(),
        v.description('The status of the assignments to return: Submitted | Approved | Rejected'),
      ),
    ]),
  ),
})

export type ListAssignmentsForHITRequest = v.InferOutput<typeof ListAssignmentsForHITRequestSchema>

export const BonusPaymentSchema = v.pipe(
  v.partial(
    v.object({
      WorkerId: v.intersect([
        CustomerIdSchema,
        v.pipe(v.any(), v.description('The ID of the Worker to whom the bonus was paid.')),
      ]),
      BonusAmount: CurrencyAmountSchema,
      AssignmentId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the assignment associated with this bonus payment.'),
        ),
      ]),
      Reason: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Reason text given when the bonus was granted, if any.')),
      ]),
      GrantTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time of when the bonus was granted.')),
      ]),
    }),
  ),
  v.description('An object representing a Bonus payment paid to a Worker.'),
)

export type BonusPayment = v.InferOutput<typeof BonusPaymentSchema>

export const BonusPaymentListSchema = v.array(BonusPaymentSchema)

export type BonusPaymentList = v.InferOutput<typeof BonusPaymentListSchema>

export const ListBonusPaymentsResponseSchema = v.partial(
  v.object({
    NumResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of bonus payments on this page in the filtered results list, equivalent to the number of bonus payments being returned by this call. ',
        ),
      ),
    ]),
    NextToken: PaginationTokenSchema,
    BonusPayments: v.intersect([
      BonusPaymentListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A successful request to the ListBonusPayments operation returns a list of BonusPayment objects. ',
        ),
      ),
    ]),
  }),
)

export type ListBonusPaymentsResponse = v.InferOutput<typeof ListBonusPaymentsResponseSchema>

export const ListBonusPaymentsRequestSchema = v.partial(
  v.object({
    HITId: v.intersect([
      EntityIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the HIT associated with the bonus payments to retrieve. If not specified, all bonus payments for all assignments for the given HIT are returned. Either the HITId parameter or the AssignmentId parameter must be specified',
        ),
      ),
    ]),
    AssignmentId: v.intersect([
      EntityIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the assignment associated with the bonus payments to retrieve. If specified, only bonus payments for the given assignment are returned. Either the HITId parameter or the AssignmentId parameter must be specified',
        ),
      ),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('Pagination token')),
    ]),
    MaxResults: ResultSizeSchema,
  }),
)

export type ListBonusPaymentsRequest = v.InferOutput<typeof ListBonusPaymentsRequestSchema>

export const HITListSchema = v.array(HITSchema)

export type HITList = v.InferOutput<typeof HITListSchema>

export const ListHITsResponseSchema = v.partial(
  v.object({
    NextToken: PaginationTokenSchema,
    NumResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of HITs on this page in the filtered results list, equivalent to the number of HITs being returned by this call.',
        ),
      ),
    ]),
    HITs: v.intersect([
      HITListSchema,
      v.pipe(v.any(), v.description(' The list of HIT elements returned by the query.')),
    ]),
  }),
)

export type ListHITsResponse = v.InferOutput<typeof ListHITsResponseSchema>

export const ListHITsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('Pagination token')),
    ]),
    MaxResults: ResultSizeSchema,
  }),
)

export type ListHITsRequest = v.InferOutput<typeof ListHITsRequestSchema>

export const ListHITsForQualificationTypeResponseSchema = v.partial(
  v.object({
    NextToken: PaginationTokenSchema,
    NumResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The number of HITs on this page in the filtered results list, equivalent to the number of HITs being returned by this call. ',
        ),
      ),
    ]),
    HITs: v.intersect([
      HITListSchema,
      v.pipe(v.any(), v.description(' The list of HIT elements returned by the query.')),
    ]),
  }),
)

export type ListHITsForQualificationTypeResponse = v.InferOutput<
  typeof ListHITsForQualificationTypeResponseSchema
>

export const ListHITsForQualificationTypeRequestSchema = v.object({
  QualificationTypeId: v.intersect([
    EntityIdSchema,
    v.pipe(v.any(), v.description(' The ID of the Qualification type to use when querying HITs. ')),
  ]),
  NextToken: v.optional(
    v.intersect([PaginationTokenSchema, v.pipe(v.any(), v.description('Pagination Token'))]),
  ),
  MaxResults: v.optional(
    v.intersect([
      ResultSizeSchema,
      v.pipe(v.any(), v.description(' Limit the number of results returned. ')),
    ]),
  ),
})

export type ListHITsForQualificationTypeRequest = v.InferOutput<
  typeof ListHITsForQualificationTypeRequestSchema
>

export const QualificationRequestSchema = v.pipe(
  v.partial(
    v.object({
      QualificationRequestId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Qualification request, a unique identifier generated when the request was submitted. ',
          ),
        ),
      ]),
      QualificationTypeId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The ID of the Qualification type the Worker is requesting, as returned by the CreateQualificationType operation. ',
          ),
        ),
      ]),
      WorkerId: v.intersect([
        CustomerIdSchema,
        v.pipe(v.any(), v.description(' The ID of the Worker requesting the Qualification.')),
      ]),
      Test: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The contents of the Qualification test that was presented to the Worker, if the type has a test and the Worker has submitted answers. This value is identical to the QuestionForm associated with the Qualification type at the time the Worker requests the Qualification.',
          ),
        ),
      ]),
      Answer: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            " The Worker's answers for the Qualification type's test contained in a QuestionFormAnswers document, if the type has a test and the Worker has submitted answers. If the Worker does not provide any answers, Answer may be empty. ",
          ),
        ),
      ]),
      SubmitTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time the Qualification request had a status of Submitted. This is either the time the Worker submitted answers for a Qualification test, or the time the Worker requested the Qualification if the Qualification type does not have a test. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' The QualificationRequest data structure represents a request a Worker has made for a Qualification. ',
  ),
)

export type QualificationRequest = v.InferOutput<typeof QualificationRequestSchema>

export const QualificationRequestListSchema = v.array(QualificationRequestSchema)

export type QualificationRequestList = v.InferOutput<typeof QualificationRequestListSchema>

export const ListQualificationRequestsResponseSchema = v.partial(
  v.object({
    NumResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of Qualification requests on this page in the filtered results list, equivalent to the number of Qualification requests being returned by this call.',
        ),
      ),
    ]),
    NextToken: PaginationTokenSchema,
    QualificationRequests: v.intersect([
      QualificationRequestListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Qualification request. The response includes one QualificationRequest element for each Qualification request returned by the query.',
        ),
      ),
    ]),
  }),
)

export type ListQualificationRequestsResponse = v.InferOutput<
  typeof ListQualificationRequestsResponseSchema
>

export const ListQualificationRequestsRequestSchema = v.partial(
  v.object({
    QualificationTypeId: v.intersect([
      EntityIdSchema,
      v.pipe(v.any(), v.description('The ID of the QualificationType.')),
    ]),
    NextToken: PaginationTokenSchema,
    MaxResults: v.intersect([
      ResultSizeSchema,
      v.pipe(v.any(), v.description(' The maximum number of results to return in a single call. ')),
    ]),
  }),
)

export type ListQualificationRequestsRequest = v.InferOutput<
  typeof ListQualificationRequestsRequestSchema
>

export const QualificationTypeListSchema = v.array(QualificationTypeSchema)

export type QualificationTypeList = v.InferOutput<typeof QualificationTypeListSchema>

export const ListQualificationTypesResponseSchema = v.partial(
  v.object({
    NumResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The number of Qualification types on this page in the filtered results list, equivalent to the number of types this operation returns. ',
        ),
      ),
    ]),
    NextToken: PaginationTokenSchema,
    QualificationTypes: v.intersect([
      QualificationTypeListSchema,
      v.pipe(
        v.any(),
        v.description(' The list of QualificationType elements returned by the query. '),
      ),
    ]),
  }),
)

export type ListQualificationTypesResponse = v.InferOutput<
  typeof ListQualificationTypesResponseSchema
>

export const ListQualificationTypesRequestSchema = v.object({
  Query: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A text query against all of the searchable attributes of Qualification types. ',
        ),
      ),
    ]),
  ),
  MustBeRequestable: v.intersect([
    BooleanSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies that only Qualification types that a user can request through the Amazon Mechanical Turk web site, such as by taking a Qualification test, are returned as results of the search. Some Qualification types, such as those assigned automatically by the system, cannot be requested directly by users. If false, all Qualification types, including those managed by the system, are considered. Valid values are True | False. ',
      ),
    ),
  ]),
  MustBeOwnedByCaller: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies that only Qualification types that the Requester created are returned. If false, the operation returns all Qualification types. ',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(PaginationTokenSchema),
  MaxResults: v.optional(
    v.intersect([
      ResultSizeSchema,
      v.pipe(v.any(), v.description(' The maximum number of results to return in a single call. ')),
    ]),
  ),
})

export type ListQualificationTypesRequest = v.InferOutput<
  typeof ListQualificationTypesRequestSchema
>

export const ReviewResultDetailSchema = v.pipe(
  v.partial(
    v.object({
      ActionId: v.intersect([
        EntityIdSchema,
        v.pipe(v.any(), v.description(' A unique identifier of the Review action result. ')),
      ]),
      SubjectId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The HITID or AssignmentId about which this result was taken. Note that HIT-level Review Policies will often emit results about both the HIT itself and its Assignments, while Assignment-level review policies generally only emit results about the Assignment itself. ',
          ),
        ),
      ]),
      SubjectType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The type of the object from the SubjectId field.')),
      ]),
      QuestionId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            " Specifies the QuestionId the result is describing. Depending on whether the TargetType is a HIT or Assignment this results could specify multiple values. If TargetType is HIT and QuestionId is absent, then the result describes results of the HIT, including the HIT agreement score. If ObjectType is Assignment and QuestionId is absent, then the result describes the Worker's performance on the HIT. ",
          ),
        ),
      ]),
      Key: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(' Key identifies the particular piece of reviewed information. '),
        ),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(' The values of Key provided by the review policies you have selected. '),
        ),
      ]),
    }),
  ),
  v.description(
    ' This data structure is returned multiple times for each result specified in the Review Policy. ',
  ),
)

export type ReviewResultDetail = v.InferOutput<typeof ReviewResultDetailSchema>

export const ReviewResultDetailListSchema = v.array(ReviewResultDetailSchema)

export type ReviewResultDetailList = v.InferOutput<typeof ReviewResultDetailListSchema>

export const ReviewActionStatusSchema = v.picklist(['Intended', 'Succeeded', 'Failed', 'Cancelled'])

export type ReviewActionStatus = v.InferOutput<typeof ReviewActionStatusSchema>

export const ReviewActionDetailSchema = v.pipe(
  v.partial(
    v.object({
      ActionId: v.intersect([
        EntityIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for the action.')),
      ]),
      ActionName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The nature of the action itself. The Review Policy is responsible for examining the HIT and Assignments, emitting results, and deciding which other actions will be necessary. ',
          ),
        ),
      ]),
      TargetId: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(' The specific HITId or AssignmentID targeted by the action.'),
        ),
      ]),
      TargetType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The type of object in TargetId.')),
      ]),
      Status: v.intersect([
        ReviewActionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The current disposition of the action: INTENDED, SUCCEEDED, FAILED, or CANCELLED. ',
          ),
        ),
      ]),
      CompleteTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description(' The date when the action was completed.')),
      ]),
      Result: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' A description of the outcome of the review.')),
      ]),
      ErrorCode: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' Present only when the Results have a FAILED Status.')),
      ]),
    }),
  ),
  v.description(
    ' Both the AssignmentReviewReport and the HITReviewReport elements contains the ReviewActionDetail data structure. This structure is returned multiple times for each action specified in the Review Policy. ',
  ),
)

export type ReviewActionDetail = v.InferOutput<typeof ReviewActionDetailSchema>

export const ReviewActionDetailListSchema = v.array(ReviewActionDetailSchema)

export type ReviewActionDetailList = v.InferOutput<typeof ReviewActionDetailListSchema>

export const ReviewReportSchema = v.pipe(
  v.partial(
    v.object({
      ReviewResults: v.intersect([
        ReviewResultDetailListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list of ReviewResults objects for each action specified in the Review Policy. ',
          ),
        ),
      ]),
      ReviewActions: v.intersect([
        ReviewActionDetailListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list of ReviewAction objects for each action specified in the Review Policy. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Contains both ReviewResult and ReviewAction elements for a particular HIT. '),
)

export type ReviewReport = v.InferOutput<typeof ReviewReportSchema>

export const ListReviewPolicyResultsForHITResponseSchema = v.partial(
  v.object({
    HITId: v.intersect([
      EntityIdSchema,
      v.pipe(v.any(), v.description('The HITId of the HIT for which results have been returned.')),
    ]),
    AssignmentReviewPolicy: v.intersect([
      ReviewPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          ' The name of the Assignment-level Review Policy. This contains only the PolicyName element. ',
        ),
      ),
    ]),
    HITReviewPolicy: v.intersect([
      ReviewPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the HIT-level Review Policy. This contains only the PolicyName element.',
        ),
      ),
    ]),
    AssignmentReviewReport: v.intersect([
      ReviewReportSchema,
      v.pipe(
        v.any(),
        v.description(' Contains both ReviewResult and ReviewAction elements for an Assignment. '),
      ),
    ]),
    HITReviewReport: v.intersect([
      ReviewReportSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains both ReviewResult and ReviewAction elements for a particular HIT. ',
        ),
      ),
    ]),
    NextToken: PaginationTokenSchema,
  }),
)

export type ListReviewPolicyResultsForHITResponse = v.InferOutput<
  typeof ListReviewPolicyResultsForHITResponseSchema
>

export const ReviewPolicyLevelSchema = v.picklist(['Assignment', 'HIT'])

export type ReviewPolicyLevel = v.InferOutput<typeof ReviewPolicyLevelSchema>

export const ReviewPolicyLevelListSchema = v.array(ReviewPolicyLevelSchema)

export type ReviewPolicyLevelList = v.InferOutput<typeof ReviewPolicyLevelListSchema>

export const ListReviewPolicyResultsForHITRequestSchema = v.object({
  HITId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description('The unique identifier of the HIT to retrieve review results for.'),
    ),
  ]),
  PolicyLevels: v.optional(
    v.intersect([
      ReviewPolicyLevelListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Policy Level(s) to retrieve review results for - HIT or Assignment. If omitted, the default behavior is to retrieve all data for both policy levels. For a list of all the described policies, see Review Policies. ',
        ),
      ),
    ]),
  ),
  RetrieveActions: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specify if the operation should retrieve a list of the actions taken executing the Review Policies and their outcomes. ',
        ),
      ),
    ]),
  ),
  RetrieveResults: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specify if the operation should retrieve a list of the results computed by the Review Policies. ',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([PaginationTokenSchema, v.pipe(v.any(), v.description('Pagination token'))]),
  ),
  MaxResults: v.optional(
    v.intersect([
      ResultSizeSchema,
      v.pipe(v.any(), v.description('Limit the number of results returned.')),
    ]),
  ),
})

export type ListReviewPolicyResultsForHITRequest = v.InferOutput<
  typeof ListReviewPolicyResultsForHITRequestSchema
>

export const ListReviewableHITsResponseSchema = v.partial(
  v.object({
    NextToken: PaginationTokenSchema,
    NumResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The number of HITs on this page in the filtered results list, equivalent to the number of HITs being returned by this call. ',
        ),
      ),
    ]),
    HITs: v.intersect([
      HITListSchema,
      v.pipe(v.any(), v.description(' The list of HIT elements returned by the query.')),
    ]),
  }),
)

export type ListReviewableHITsResponse = v.InferOutput<typeof ListReviewableHITsResponseSchema>

export const ReviewableHITStatusSchema = v.picklist(['Reviewable', 'Reviewing'])

export type ReviewableHITStatus = v.InferOutput<typeof ReviewableHITStatusSchema>

export const ListReviewableHITsRequestSchema = v.partial(
  v.object({
    HITTypeId: v.intersect([
      EntityIdSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The ID of the HIT type of the HITs to consider for the query. If not specified, all HITs for the Reviewer are considered ',
        ),
      ),
    ]),
    Status: v.intersect([
      ReviewableHITStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Can be either <code>Reviewable</code> or <code>Reviewing</code>. Reviewable is the default value. ',
        ),
      ),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('Pagination Token')),
    ]),
    MaxResults: v.intersect([
      ResultSizeSchema,
      v.pipe(v.any(), v.description(' Limit the number of results returned. ')),
    ]),
  }),
)

export type ListReviewableHITsRequest = v.InferOutput<typeof ListReviewableHITsRequestSchema>

export const WorkerBlockSchema = v.pipe(
  v.partial(
    v.object({
      WorkerId: v.intersect([
        CustomerIdSchema,
        v.pipe(v.any(), v.description(' The ID of the Worker who accepted the HIT.')),
      ]),
      Reason: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' A message explaining the reason the Worker was blocked. ')),
      ]),
    }),
  ),
  v.description(
    ' The WorkerBlock data structure represents a Worker who has been blocked. It has two elements: the WorkerId and the Reason for the block. ',
  ),
)

export type WorkerBlock = v.InferOutput<typeof WorkerBlockSchema>

export const WorkerBlockListSchema = v.array(WorkerBlockSchema)

export type WorkerBlockList = v.InferOutput<typeof WorkerBlockListSchema>

export const ListWorkerBlocksResponseSchema = v.partial(
  v.object({
    NextToken: PaginationTokenSchema,
    NumResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The number of assignments on the page in the filtered results list, equivalent to the number of assignments returned by this call.',
        ),
      ),
    ]),
    WorkerBlocks: v.intersect([
      WorkerBlockListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The list of WorkerBlocks, containing the collection of Worker IDs and reasons for blocking.',
        ),
      ),
    ]),
  }),
)

export type ListWorkerBlocksResponse = v.InferOutput<typeof ListWorkerBlocksResponseSchema>

export const ListWorkerBlocksRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('Pagination token')),
    ]),
    MaxResults: ResultSizeSchema,
  }),
)

export type ListWorkerBlocksRequest = v.InferOutput<typeof ListWorkerBlocksRequestSchema>

export const QualificationListSchema = v.array(QualificationSchema)

export type QualificationList = v.InferOutput<typeof QualificationListSchema>

export const ListWorkersWithQualificationTypeResponseSchema = v.partial(
  v.object({
    NextToken: PaginationTokenSchema,
    NumResults: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The number of Qualifications on this page in the filtered results list, equivalent to the number of Qualifications being returned by this call.',
        ),
      ),
    ]),
    Qualifications: v.intersect([
      QualificationListSchema,
      v.pipe(v.any(), v.description(' The list of Qualification elements returned by this call. ')),
    ]),
  }),
)

export type ListWorkersWithQualificationTypeResponse = v.InferOutput<
  typeof ListWorkersWithQualificationTypeResponseSchema
>

export const ListWorkersWithQualificationTypeRequestSchema = v.object({
  QualificationTypeId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the Qualification type of the Qualifications to return.'),
    ),
  ]),
  Status: v.optional(
    v.intersect([
      QualificationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The status of the Qualifications to return. Can be <code>Granted | Revoked</code>. ',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([PaginationTokenSchema, v.pipe(v.any(), v.description('Pagination Token'))]),
  ),
  MaxResults: v.optional(
    v.intersect([
      ResultSizeSchema,
      v.pipe(v.any(), v.description(' Limit the number of results returned. ')),
    ]),
  ),
})

export type ListWorkersWithQualificationTypeRequest = v.InferOutput<
  typeof ListWorkersWithQualificationTypeRequestSchema
>

export const NotifyWorkersFailureCodeSchema = v.picklist(['SoftFailure', 'HardFailure'])

export type NotifyWorkersFailureCode = v.InferOutput<typeof NotifyWorkersFailureCodeSchema>

export const NotifyWorkersFailureStatusSchema = v.pipe(
  v.partial(
    v.object({
      NotifyWorkersFailureCode: v.intersect([
        NotifyWorkersFailureCodeSchema,
        v.pipe(v.any(), v.description(' Encoded value for the failure type. ')),
      ]),
      NotifyWorkersFailureMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(' A message detailing the reason the Worker could not be notified. '),
        ),
      ]),
      WorkerId: v.intersect([
        CustomerIdSchema,
        v.pipe(v.any(), v.description(' The ID of the Worker.')),
      ]),
    }),
  ),
  v.description(
    ' When MTurk encounters an issue with notifying the Workers you specified, it returns back this object with failure details. ',
  ),
)

export type NotifyWorkersFailureStatus = v.InferOutput<typeof NotifyWorkersFailureStatusSchema>

export const NotifyWorkersFailureStatusListSchema = v.array(NotifyWorkersFailureStatusSchema)

export type NotifyWorkersFailureStatusList = v.InferOutput<
  typeof NotifyWorkersFailureStatusListSchema
>

export const NotifyWorkersResponseSchema = v.partial(
  v.object({
    NotifyWorkersFailureStatuses: v.intersect([
      NotifyWorkersFailureStatusListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' When MTurk sends notifications to the list of Workers, it returns back any failures it encounters in this list of NotifyWorkersFailureStatus objects. ',
        ),
      ),
    ]),
  }),
)

export type NotifyWorkersResponse = v.InferOutput<typeof NotifyWorkersResponseSchema>

export const CustomerIdListSchema = v.array(CustomerIdSchema)

export type CustomerIdList = v.InferOutput<typeof CustomerIdListSchema>

export const NotifyWorkersRequestSchema = v.object({
  Subject: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The subject line of the email message to send. Can include up to 200 characters.',
      ),
    ),
  ]),
  MessageText: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('The text of the email message to send. Can include up to 4,096 characters'),
    ),
  ]),
  WorkerIds: v.intersect([
    CustomerIdListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of Worker IDs you wish to notify. You can notify upto 100 Workers at a time.',
      ),
    ),
  ]),
})

export type NotifyWorkersRequest = v.InferOutput<typeof NotifyWorkersRequestSchema>

export const RejectAssignmentResponseSchema = v.partial(v.object({}))

export type RejectAssignmentResponse = v.InferOutput<typeof RejectAssignmentResponseSchema>

export const RejectAssignmentRequestSchema = v.object({
  AssignmentId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The ID of the assignment. The assignment must correspond to a HIT created by the Requester. ',
      ),
    ),
  ]),
  RequesterFeedback: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        ' A message for the Worker, which the Worker can see in the Status section of the web site. ',
      ),
    ),
  ]),
})

export type RejectAssignmentRequest = v.InferOutput<typeof RejectAssignmentRequestSchema>

export const RejectQualificationRequestResponseSchema = v.partial(v.object({}))

export type RejectQualificationRequestResponse = v.InferOutput<
  typeof RejectQualificationRequestResponseSchema
>

export const RejectQualificationRequestRequestSchema = v.object({
  QualificationRequestId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The ID of the Qualification request, as returned by the <code>ListQualificationRequests</code> operation. ',
      ),
    ),
  ]),
  Reason: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A text message explaining why the request was rejected, to be shown to the Worker who made the request.',
        ),
      ),
    ]),
  ),
})

export type RejectQualificationRequestRequest = v.InferOutput<
  typeof RejectQualificationRequestRequestSchema
>

export const SendBonusResponseSchema = v.partial(v.object({}))

export type SendBonusResponse = v.InferOutput<typeof SendBonusResponseSchema>

export const SendBonusRequestSchema = v.object({
  WorkerId: v.intersect([
    CustomerIdSchema,
    v.pipe(v.any(), v.description('The ID of the Worker being paid the bonus.')),
  ]),
  BonusAmount: v.intersect([
    CurrencyAmountSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The Bonus amount is a US Dollar amount specified using a string (for example, "5" represents $5.00 USD and "101.42" represents $101.42 USD). Do not include currency symbols or currency codes. ',
      ),
    ),
  ]),
  AssignmentId: v.intersect([
    EntityIdSchema,
    v.pipe(v.any(), v.description('The ID of the assignment for which this bonus is paid.')),
  ]),
  Reason: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'A message that explains the reason for the bonus payment. The Worker receiving the bonus can see this message.',
      ),
    ),
  ]),
  UniqueRequestToken: v.optional(
    v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for this request, which allows you to retry the call on error without granting multiple bonuses. This is useful in cases such as network timeouts where it is unclear whether or not the call succeeded on the server. If the bonus already exists in the system from a previous call using the same UniqueRequestToken, subsequent calls will return an error with a message containing the request ID.',
        ),
      ),
    ]),
  ),
})

export type SendBonusRequest = v.InferOutput<typeof SendBonusRequestSchema>

export const SendTestEventNotificationResponseSchema = v.partial(v.object({}))

export type SendTestEventNotificationResponse = v.InferOutput<
  typeof SendTestEventNotificationResponseSchema
>

export const NotificationTransportSchema = v.picklist(['Email', 'SQS', 'SNS'])

export type NotificationTransport = v.InferOutput<typeof NotificationTransportSchema>

export const EventTypeSchema = v.picklist([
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
])

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const EventTypeListSchema = v.array(EventTypeSchema)

export type EventTypeList = v.InferOutput<typeof EventTypeListSchema>

export const NotificationSpecificationSchema = v.pipe(
  v.object({
    Destination: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The target for notification messages. The Destination’s format is determined by the specified Transport: </p> <ul> <li> <p>When Transport is Email, the Destination is your email address.</p> </li> <li> <p>When Transport is SQS, the Destination is your queue URL.</p> </li> <li> <p>When Transport is SNS, the Destination is the ARN of your topic.</p> </li> </ul>',
        ),
      ),
    ]),
    Transport: v.intersect([
      NotificationTransportSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The method Amazon Mechanical Turk uses to send the notification. Valid Values: Email | SQS | SNS. ',
        ),
      ),
    ]),
    Version: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The version of the Notification API to use. Valid value is 2006-05-05.'),
      ),
    ]),
    EventTypes: v.intersect([
      EventTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The list of events that should cause notifications to be sent. Valid Values: AssignmentAccepted | AssignmentAbandoned | AssignmentReturned | AssignmentSubmitted | AssignmentRejected | AssignmentApproved | HITCreated | HITExtended | HITDisposed | HITReviewable | HITExpired | Ping. The Ping event is only valid for the SendTestEventNotification operation. ',
        ),
      ),
    ]),
  }),
  v.description(
    'The NotificationSpecification data structure describes a HIT event notification for a HIT type.',
  ),
)

export type NotificationSpecification = v.InferOutput<typeof NotificationSpecificationSchema>

export const SendTestEventNotificationRequestSchema = v.object({
  Notification: v.intersect([
    NotificationSpecificationSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The notification specification to test. This value is identical to the value you would provide to the UpdateNotificationSettings operation when you establish the notification specification for a HIT type. ',
      ),
    ),
  ]),
  TestEventType: v.intersect([
    EventTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The event to simulate to test the notification specification. This event is included in the test message even if the notification specification does not include the event type. The notification specification does not filter out the test event. ',
      ),
    ),
  ]),
})

export type SendTestEventNotificationRequest = v.InferOutput<
  typeof SendTestEventNotificationRequestSchema
>

export const UpdateExpirationForHITResponseSchema = v.partial(v.object({}))

export type UpdateExpirationForHITResponse = v.InferOutput<
  typeof UpdateExpirationForHITResponseSchema
>

export const UpdateExpirationForHITRequestSchema = v.object({
  HITId: v.intersect([EntityIdSchema, v.pipe(v.any(), v.description(' The HIT to update. '))]),
  ExpireAt: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description(' The date and time at which you want the HIT to expire ')),
  ]),
})

export type UpdateExpirationForHITRequest = v.InferOutput<
  typeof UpdateExpirationForHITRequestSchema
>

export const UpdateHITReviewStatusResponseSchema = v.partial(v.object({}))

export type UpdateHITReviewStatusResponse = v.InferOutput<
  typeof UpdateHITReviewStatusResponseSchema
>

export const UpdateHITReviewStatusRequestSchema = v.object({
  HITId: v.intersect([
    EntityIdSchema,
    v.pipe(v.any(), v.description(' The ID of the HIT to update. ')),
  ]),
  Revert: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> Specifies how to update the HIT status. Default is <code>False</code>. </p> <ul> <li> <p> Setting this to false will only transition a HIT from <code>Reviewable</code> to <code>Reviewing</code> </p> </li> <li> <p> Setting this to true will only transition a HIT from <code>Reviewing</code> to <code>Reviewable</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type UpdateHITReviewStatusRequest = v.InferOutput<typeof UpdateHITReviewStatusRequestSchema>

export const UpdateHITTypeOfHITResponseSchema = v.partial(v.object({}))

export type UpdateHITTypeOfHITResponse = v.InferOutput<typeof UpdateHITTypeOfHITResponseSchema>

export const UpdateHITTypeOfHITRequestSchema = v.object({
  HITId: v.intersect([EntityIdSchema, v.pipe(v.any(), v.description('The HIT to update.'))]),
  HITTypeId: v.intersect([
    EntityIdSchema,
    v.pipe(v.any(), v.description('The ID of the new HIT type.')),
  ]),
})

export type UpdateHITTypeOfHITRequest = v.InferOutput<typeof UpdateHITTypeOfHITRequestSchema>

export const UpdateNotificationSettingsResponseSchema = v.partial(v.object({}))

export type UpdateNotificationSettingsResponse = v.InferOutput<
  typeof UpdateNotificationSettingsResponseSchema
>

export const UpdateNotificationSettingsRequestSchema = v.object({
  HITTypeId: v.intersect([
    EntityIdSchema,
    v.pipe(
      v.any(),
      v.description(' The ID of the HIT type whose notification specification is being updated. '),
    ),
  ]),
  Notification: v.optional(
    v.intersect([
      NotificationSpecificationSchema,
      v.pipe(v.any(), v.description(' The notification specification for the HIT type. ')),
    ]),
  ),
  Active: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies whether notifications are sent for HITs of this HIT type, according to the notification specification. You must specify either the Notification parameter or the Active parameter for the call to UpdateNotificationSettings to succeed. ',
        ),
      ),
    ]),
  ),
})

export type UpdateNotificationSettingsRequest = v.InferOutput<
  typeof UpdateNotificationSettingsRequestSchema
>

export const UpdateQualificationTypeResponseSchema = v.partial(
  v.object({
    QualificationType: v.intersect([
      QualificationTypeSchema,
      v.pipe(v.any(), v.description(' Contains a QualificationType data structure.')),
    ]),
  }),
)

export type UpdateQualificationTypeResponse = v.InferOutput<
  typeof UpdateQualificationTypeResponseSchema
>

export const UpdateQualificationTypeRequestSchema = v.object({
  QualificationTypeId: v.intersect([
    EntityIdSchema,
    v.pipe(v.any(), v.description('The ID of the Qualification type to update.')),
  ]),
  Description: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The new description of the Qualification type.')),
    ]),
  ),
  QualificationTypeStatus: v.optional(
    v.intersect([
      QualificationTypeStatusSchema,
      v.pipe(
        v.any(),
        v.description('The new status of the Qualification type - Active | Inactive'),
      ),
    ]),
  ),
  Test: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The questions for the Qualification test a Worker must answer correctly to obtain a Qualification of this type. If this parameter is specified, <code>TestDurationInSeconds</code> must also be specified.</p> <p>Constraints: Must not be longer than 65535 bytes. Must be a QuestionForm data structure. This parameter cannot be specified if AutoGranted is true.</p> <p>Constraints: None. If not specified, the Worker may request the Qualification without answering any questions.</p>',
        ),
      ),
    ]),
  ),
  AnswerKey: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The answers to the Qualification test specified in the Test parameter, in the form of an AnswerKey data structure.',
        ),
      ),
    ]),
  ),
  TestDurationInSeconds: v.optional(
    v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of seconds the Worker has to complete the Qualification test, starting from the time the Worker requests the Qualification.',
        ),
      ),
    ]),
  ),
  RetryDelayInSeconds: v.optional(
    v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The amount of time, in seconds, that Workers must wait after requesting a Qualification of the specified Qualification type before they can retry the Qualification request. It is not possible to disable retries for a Qualification type after it has been created with retries enabled. If you want to disable retries, you must dispose of the existing retry-enabled Qualification type using DisposeQualificationType and then create a new Qualification type with retries disabled using CreateQualificationType.',
        ),
      ),
    ]),
  ),
  AutoGranted: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether requests for the Qualification type are granted immediately, without prompting the Worker with a Qualification test.</p> <p>Constraints: If the Test parameter is specified, this parameter cannot be true.</p>',
        ),
      ),
    ]),
  ),
  AutoGrantedValue: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Qualification value to use for automatically granted Qualifications. This parameter is used only if the AutoGranted parameter is true.',
        ),
      ),
    ]),
  ),
})

export type UpdateQualificationTypeRequest = v.InferOutput<
  typeof UpdateQualificationTypeRequestSchema
>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequestHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.AcceptQualificationRequest'),
    }),
    json: AcceptQualificationRequestRequestSchema,
    response: AcceptQualificationRequestResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117ApproveAssignmentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MTurkRequesterServiceV20170117.ApproveAssignment'),
  }),
  json: ApproveAssignmentRequestSchema,
  response: ApproveAssignmentResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorkerHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.AssociateQualificationWithWorker'),
    }),
    json: AssociateQualificationWithWorkerRequestSchema,
    response: AssociateQualificationWithWorkerResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHITHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT'),
    }),
    json: CreateAdditionalAssignmentsForHITRequestSchema,
    response: CreateAdditionalAssignmentsForHITResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117CreateHITHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MTurkRequesterServiceV20170117.CreateHIT'),
  }),
  json: CreateHITRequestSchema,
  response: CreateHITResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117CreateHITTypeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MTurkRequesterServiceV20170117.CreateHITType'),
  }),
  json: CreateHITTypeRequestSchema,
  response: CreateHITTypeResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITTypeHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.CreateHITWithHITType'),
    }),
    json: CreateHITWithHITTypeRequestSchema,
    response: CreateHITWithHITTypeResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117CreateQualificationTypeHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.CreateQualificationType'),
    }),
    json: CreateQualificationTypeRequestSchema,
    response: CreateQualificationTypeResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlockHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MTurkRequesterServiceV20170117.CreateWorkerBlock'),
  }),
  json: CreateWorkerBlockRequestSchema,
  response: CreateWorkerBlockResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117DeleteHITHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MTurkRequesterServiceV20170117.DeleteHIT'),
  }),
  json: DeleteHITRequestSchema,
  response: DeleteHITResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117DeleteQualificationTypeHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.DeleteQualificationType'),
    }),
    json: DeleteQualificationTypeRequestSchema,
    response: DeleteQualificationTypeResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlockHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MTurkRequesterServiceV20170117.DeleteWorkerBlock'),
  }),
  json: DeleteWorkerBlockRequestSchema,
  response: DeleteWorkerBlockResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorkerHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker',
      ),
    }),
    json: DisassociateQualificationFromWorkerRequestSchema,
    response: DisassociateQualificationFromWorkerResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117GetAccountBalanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MTurkRequesterServiceV20170117.GetAccountBalance'),
  }),
  json: GetAccountBalanceRequestSchema,
  response: GetAccountBalanceResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117GetAssignmentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MTurkRequesterServiceV20170117.GetAssignment'),
  }),
  json: GetAssignmentRequestSchema,
  response: GetAssignmentResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117GetFileUploadURLHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MTurkRequesterServiceV20170117.GetFileUploadURL'),
  }),
  json: GetFileUploadURLRequestSchema,
  response: GetFileUploadURLResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117GetHITHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MTurkRequesterServiceV20170117.GetHIT'),
  }),
  json: GetHITRequestSchema,
  response: GetHITResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117GetQualificationScoreHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.GetQualificationScore'),
    }),
    json: GetQualificationScoreRequestSchema,
    response: GetQualificationScoreResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117GetQualificationTypeHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.GetQualificationType'),
    }),
    json: GetQualificationTypeRequestSchema,
    response: GetQualificationTypeResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHITHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.ListAssignmentsForHIT'),
    }),
    json: ListAssignmentsForHITRequestSchema,
    response: ListAssignmentsForHITResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117ListBonusPaymentsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MTurkRequesterServiceV20170117.ListBonusPayments'),
  }),
  json: ListBonusPaymentsRequestSchema,
  response: ListBonusPaymentsResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117ListHITsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MTurkRequesterServiceV20170117.ListHITs'),
  }),
  json: ListHITsRequestSchema,
  response: ListHITsResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationTypeHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.ListHITsForQualificationType'),
    }),
    json: ListHITsForQualificationTypeRequestSchema,
    response: ListHITsForQualificationTypeResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117ListQualificationRequestsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.ListQualificationRequests'),
    }),
    json: ListQualificationRequestsRequestSchema,
    response: ListQualificationRequestsResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117ListQualificationTypesHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.ListQualificationTypes'),
    }),
    json: ListQualificationTypesRequestSchema,
    response: ListQualificationTypesResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHITHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT'),
    }),
    json: ListReviewPolicyResultsForHITRequestSchema,
    response: ListReviewPolicyResultsForHITResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117ListReviewableHITsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MTurkRequesterServiceV20170117.ListReviewableHITs'),
  }),
  json: ListReviewableHITsRequestSchema,
  response: ListReviewableHITsResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocksHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MTurkRequesterServiceV20170117.ListWorkerBlocks'),
  }),
  json: ListWorkerBlocksRequestSchema,
  response: ListWorkerBlocksResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationTypeHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.ListWorkersWithQualificationType'),
    }),
    json: ListWorkersWithQualificationTypeRequestSchema,
    response: ListWorkersWithQualificationTypeResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117NotifyWorkersHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MTurkRequesterServiceV20170117.NotifyWorkers'),
  }),
  json: NotifyWorkersRequestSchema,
  response: NotifyWorkersResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117RejectAssignmentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MTurkRequesterServiceV20170117.RejectAssignment'),
  }),
  json: RejectAssignmentRequestSchema,
  response: RejectAssignmentResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequestHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.RejectQualificationRequest'),
    }),
    json: RejectQualificationRequestRequestSchema,
    response: RejectQualificationRequestResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117SendBonusHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MTurkRequesterServiceV20170117.SendBonus'),
  }),
  json: SendBonusRequestSchema,
  response: SendBonusResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117SendTestEventNotificationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.SendTestEventNotification'),
    }),
    json: SendTestEventNotificationRequestSchema,
    response: SendTestEventNotificationResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHITHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.UpdateExpirationForHIT'),
    }),
    json: UpdateExpirationForHITRequestSchema,
    response: UpdateExpirationForHITResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatusHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.UpdateHITReviewStatus'),
    }),
    json: UpdateHITReviewStatusRequestSchema,
    response: UpdateHITReviewStatusResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHITHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT'),
  }),
  json: UpdateHITTypeOfHITRequestSchema,
  response: UpdateHITTypeOfHITResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettingsHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.UpdateNotificationSettings'),
    }),
    json: UpdateNotificationSettingsRequestSchema,
    response: UpdateNotificationSettingsResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117UpdateQualificationTypeHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.UpdateQualificationType'),
    }),
    json: UpdateQualificationTypeRequestSchema,
    response: UpdateQualificationTypeResponseSchema,
  })
