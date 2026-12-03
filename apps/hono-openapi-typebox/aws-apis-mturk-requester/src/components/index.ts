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

export const AcceptQualificationRequestResponseSchema = Type.Object(
  {},
  { ref: 'AcceptQualificationRequestResponse' },
)

export type AcceptQualificationRequestResponse = Static<
  typeof AcceptQualificationRequestResponseSchema
>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const AcceptQualificationRequestRequestSchema = Type.Object(
  {
    QualificationRequestId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ID of the Qualification request, as returned by the <code>GetQualificationRequests</code> operation.',
      }),
    ]),
    IntegerValue: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The value of the Qualification. You can omit this value if you are using the presence or absence of the Qualification as the basis for a HIT requirement. ',
        }),
      ]),
    ),
  },
  { ref: 'AcceptQualificationRequestRequest' },
)

export type AcceptQualificationRequestRequest = Static<
  typeof AcceptQualificationRequestRequestSchema
>

export const ServiceFaultSchema = Type.Any({ ref: 'ServiceFault' })

export type ServiceFault = Static<typeof ServiceFaultSchema>

export const RequestErrorSchema = Type.Any({ ref: 'RequestError' })

export type RequestError = Static<typeof RequestErrorSchema>

export const ApproveAssignmentResponseSchema = Type.Object({}, { ref: 'ApproveAssignmentResponse' })

export type ApproveAssignmentResponse = Static<typeof ApproveAssignmentResponseSchema>

export const EntityIdSchema = Type.String({
  ref: 'EntityId',
  pattern: '^[A-Z0-9]+$',
  minLength: 1,
  maxLength: 64,
})

export type EntityId = Static<typeof EntityIdSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const ApproveAssignmentRequestSchema = Type.Object(
  {
    AssignmentId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          ' The ID of the assignment. The assignment must correspond to a HIT created by the Requester. ',
      }),
    ]),
    RequesterFeedback: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' A message for the Worker, which the Worker can see in the Status section of the web site. ',
        }),
      ]),
    ),
    OverrideRejection: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' A flag indicating that an assignment should be approved even if it was previously rejected. Defaults to <code>False</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'ApproveAssignmentRequest' },
)

export type ApproveAssignmentRequest = Static<typeof ApproveAssignmentRequestSchema>

export const AssociateQualificationWithWorkerResponseSchema = Type.Object(
  {},
  { ref: 'AssociateQualificationWithWorkerResponse' },
)

export type AssociateQualificationWithWorkerResponse = Static<
  typeof AssociateQualificationWithWorkerResponseSchema
>

export const CustomerIdSchema = Type.String({
  ref: 'CustomerId',
  pattern: '^A[A-Z0-9]+$',
  minLength: 1,
  maxLength: 64,
})

export type CustomerId = Static<typeof CustomerIdSchema>

export const AssociateQualificationWithWorkerRequestSchema = Type.Object(
  {
    QualificationTypeId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description: 'The ID of the Qualification type to use for the assigned Qualification.',
      }),
    ]),
    WorkerId: Type.Intersect([
      CustomerIdSchema,
      Type.Any({
        description:
          ' The ID of the Worker to whom the Qualification is being assigned. Worker IDs are included with submitted HIT assignments and Qualification requests. ',
      }),
    ]),
    IntegerValue: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The value of the Qualification to assign.' }),
      ]),
    ),
    SendNotification: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' Specifies whether to send a notification email message to the Worker saying that the qualification was assigned to the Worker. Note: this is true by default. ',
        }),
      ]),
    ),
  },
  { ref: 'AssociateQualificationWithWorkerRequest' },
)

export type AssociateQualificationWithWorkerRequest = Static<
  typeof AssociateQualificationWithWorkerRequestSchema
>

export const CreateAdditionalAssignmentsForHITResponseSchema = Type.Object(
  {},
  { ref: 'CreateAdditionalAssignmentsForHITResponse' },
)

export type CreateAdditionalAssignmentsForHITResponse = Static<
  typeof CreateAdditionalAssignmentsForHITResponseSchema
>

export const IdempotencyTokenSchema = Type.String({
  ref: 'IdempotencyToken',
  minLength: 1,
  maxLength: 64,
})

export type IdempotencyToken = Static<typeof IdempotencyTokenSchema>

export const CreateAdditionalAssignmentsForHITRequestSchema = Type.Object(
  {
    HITId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: 'The ID of the HIT to extend.' }),
    ]),
    NumberOfAdditionalAssignments: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of additional assignments to request for this HIT.' }),
    ]),
    UniqueRequestToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            ' A unique identifier for this request, which allows you to retry the call on error without extending the HIT multiple times. This is useful in cases such as network timeouts where it is unclear whether or not the call succeeded on the server. If the extend HIT already exists in the system from a previous call using the same <code>UniqueRequestToken</code>, subsequent calls will return an error with a message containing the request ID. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateAdditionalAssignmentsForHITRequest' },
)

export type CreateAdditionalAssignmentsForHITRequest = Static<
  typeof CreateAdditionalAssignmentsForHITRequestSchema
>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const HITStatusSchema = Type.Union(
  [
    Type.Literal('Assignable'),
    Type.Literal('Unassignable'),
    Type.Literal('Reviewable'),
    Type.Literal('Reviewing'),
    Type.Literal('Disposed'),
  ],
  { ref: 'HITStatus' },
)

export type HITStatus = Static<typeof HITStatusSchema>

export const CurrencyAmountSchema = Type.String({
  ref: 'CurrencyAmount',
  pattern: '^[0-9]+(\\.)?[0-9]{0,2}$',
  description: 'A string representing a currency amount.',
})

export type CurrencyAmount = Static<typeof CurrencyAmountSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const ComparatorSchema = Type.Union(
  [
    Type.Literal('LessThan'),
    Type.Literal('LessThanOrEqualTo'),
    Type.Literal('GreaterThan'),
    Type.Literal('GreaterThanOrEqualTo'),
    Type.Literal('EqualTo'),
    Type.Literal('NotEqualTo'),
    Type.Literal('Exists'),
    Type.Literal('DoesNotExist'),
    Type.Literal('In'),
    Type.Literal('NotIn'),
  ],
  { ref: 'Comparator' },
)

export type Comparator = Static<typeof ComparatorSchema>

export const IntegerListSchema = Type.Array(IntegerSchema, { ref: 'IntegerList' })

export type IntegerList = Static<typeof IntegerListSchema>

export const CountryParametersSchema = Type.String({
  ref: 'CountryParameters',
  minLength: 2,
  maxLength: 2,
})

export type CountryParameters = Static<typeof CountryParametersSchema>

export const LocaleSchema = Type.Object(
  {
    Country: Type.Intersect([
      CountryParametersSchema,
      Type.Any({
        description:
          ' The country of the locale. Must be a valid ISO 3166 country code. For example, the code US refers to the United States of America. ',
      }),
    ]),
    Subdivision: Type.Optional(
      Type.Intersect([
        CountryParametersSchema,
        Type.Any({
          description:
            'The state or subdivision of the locale. A valid ISO 3166-2 subdivision code. For example, the code WA refers to the state of Washington.',
        }),
      ]),
    ),
  },
  {
    ref: 'Locale',
    description: 'The Locale data structure represents a geographical region or location.',
  },
)

export type Locale = Static<typeof LocaleSchema>

export const LocaleListSchema = Type.Array(LocaleSchema, { ref: 'LocaleList' })

export type LocaleList = Static<typeof LocaleListSchema>

export const HITAccessActionsSchema = Type.Union(
  [
    Type.Literal('Accept'),
    Type.Literal('PreviewAndAccept'),
    Type.Literal('DiscoverPreviewAndAccept'),
  ],
  { ref: 'HITAccessActions' },
)

export type HITAccessActions = Static<typeof HITAccessActionsSchema>

export const QualificationRequirementSchema = Type.Object(
  {
    QualificationTypeId: Type.Intersect([
      StringSchema,
      Type.Any({ description: ' The ID of the Qualification type for the requirement.' }),
    ]),
    Comparator: Type.Intersect([
      ComparatorSchema,
      Type.Any({
        description:
          "The kind of comparison to make against a Qualification's value. You can compare a Qualification's value to an IntegerValue to see if it is LessThan, LessThanOrEqualTo, GreaterThan, GreaterThanOrEqualTo, EqualTo, or NotEqualTo the IntegerValue. You can compare it to a LocaleValue to see if it is EqualTo, or NotEqualTo the LocaleValue. You can check to see if the value is In or NotIn a set of IntegerValue or LocaleValue values. Lastly, a Qualification requirement can also test if a Qualification Exists or DoesNotExist in the user's profile, regardless of its value. ",
      }),
    ]),
    IntegerValues: Type.Optional(
      Type.Intersect([
        IntegerListSchema,
        Type.Any({
          description:
            " The integer value to compare against the Qualification's value. IntegerValue must not be present if Comparator is Exists or DoesNotExist. IntegerValue can only be used if the Qualification type has an integer value; it cannot be used with the Worker_Locale QualificationType ID. When performing a set comparison by using the In or the NotIn comparator, you can use up to 15 IntegerValue elements in a QualificationRequirement data structure. ",
        }),
      ]),
    ),
    LocaleValues: Type.Optional(
      Type.Intersect([
        LocaleListSchema,
        Type.Any({
          description:
            " The locale value to compare against the Qualification's value. The local value must be a valid ISO 3166 country code or supports ISO 3166-2 subdivisions. LocaleValue can only be used with a Worker_Locale QualificationType ID. LocaleValue can only be used with the EqualTo, NotEqualTo, In, and NotIn comparators. You must only use a single LocaleValue element when using the EqualTo or NotEqualTo comparators. When performing a set comparison by using the In or the NotIn comparator, you can use up to 30 LocaleValue elements in a QualificationRequirement data structure. ",
        }),
      ]),
    ),
    RequiredToPreview: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            " DEPRECATED: Use the <code>ActionsGuarded</code> field instead. If RequiredToPreview is true, the question data for the HIT will not be shown when a Worker whose Qualifications do not meet this requirement tries to preview the HIT. That is, a Worker's Qualifications must meet all of the requirements for which RequiredToPreview is true in order to preview the HIT. If a Worker meets all of the requirements where RequiredToPreview is true (or if there are no such requirements), but does not meet all of the requirements for the HIT, the Worker will be allowed to preview the HIT's question data, but will not be allowed to accept and complete the HIT. The default is false. This should not be used in combination with the <code>ActionsGuarded</code> field. ",
          deprecated: true,
        }),
      ]),
    ),
    ActionsGuarded: Type.Optional(
      Type.Intersect([
        HITAccessActionsSchema,
        Type.Any({
          description:
            ' Setting this attribute prevents Workers whose Qualifications do not meet this QualificationRequirement from taking the specified action. Valid arguments include "Accept" (Worker cannot accept the HIT, but can preview the HIT and see it in their search results), "PreviewAndAccept" (Worker cannot accept or preview the HIT, but can see the HIT in their search results), and "DiscoverPreviewAndAccept" (Worker cannot accept, preview, or see the HIT in their search results). It\'s possible for you to create a HIT with multiple QualificationRequirements (which can have different values for the ActionGuarded attribute). In this case, the Worker is only permitted to perform an action when they have met all QualificationRequirements guarding the action. The actions in the order of least restrictive to most restrictive are Discover, Preview and Accept. For example, if a Worker meets all QualificationRequirements that are set to DiscoverPreviewAndAccept, but do not meet all requirements that are set with PreviewAndAccept, then the Worker will be able to Discover, i.e. see the HIT in their search result, but will not be able to Preview or Accept the HIT. ActionsGuarded should not be used in combination with the <code>RequiredToPreview</code> field. ',
        }),
      ]),
    ),
  },
  {
    ref: 'QualificationRequirement',
    description:
      ' The QualificationRequirement data structure describes a Qualification that a Worker must have before the Worker is allowed to accept a HIT. A requirement may optionally state that a Worker must have the Qualification in order to preview the HIT, or see the HIT in search results. ',
  },
)

export type QualificationRequirement = Static<typeof QualificationRequirementSchema>

export const QualificationRequirementListSchema = Type.Array(QualificationRequirementSchema, {
  ref: 'QualificationRequirementList',
})

export type QualificationRequirementList = Static<typeof QualificationRequirementListSchema>

export const HITReviewStatusSchema = Type.Union(
  [
    Type.Literal('NotReviewed'),
    Type.Literal('MarkedForReview'),
    Type.Literal('ReviewedAppropriate'),
    Type.Literal('ReviewedInappropriate'),
  ],
  { ref: 'HITReviewStatus' },
)

export type HITReviewStatus = Static<typeof HITReviewStatusSchema>

export const HITSchema = Type.Object(
  {
    HITId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({ description: ' A unique identifier for the HIT.' }),
      ]),
    ),
    HITTypeId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({ description: 'The ID of the HIT type of this HIT' }),
      ]),
    ),
    HITGroupId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({ description: ' The ID of the HIT Group of this HIT.' }),
      ]),
    ),
    HITLayoutId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({ description: ' The ID of the HIT Layout of this HIT.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The date and time the HIT was created.' }),
      ]),
    ),
    Title: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: ' The title of the HIT.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' A general description of the HIT.' }),
      ]),
    ),
    Question: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The data the Worker completing the HIT uses produce the results. This is either either a QuestionForm, HTMLQuestion or an ExternalQuestion data structure.',
        }),
      ]),
    ),
    Keywords: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' One or more words or phrases that describe the HIT, separated by commas. Search terms similar to the keywords of a HIT are more likely to have the HIT in the search results.',
        }),
      ]),
    ),
    HITStatus: Type.Optional(
      Type.Intersect([
        HITStatusSchema,
        Type.Any({
          description:
            'The status of the HIT and its assignments. Valid Values are Assignable | Unassignable | Reviewable | Reviewing | Disposed. ',
        }),
      ]),
    ),
    MaxAssignments: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of times the HIT can be accepted and completed before the HIT becomes unavailable. ',
        }),
      ]),
    ),
    Reward: Type.Optional(CurrencyAmountSchema),
    AutoApprovalDelayInSeconds: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The amount of time, in seconds, after the Worker submits an assignment for the HIT that the results are automatically approved by Amazon Mechanical Turk. This is the amount of time the Requester has to reject an assignment submitted by a Worker before the assignment is auto-approved and the Worker is paid. ',
        }),
      ]),
    ),
    Expiration: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time the HIT expires.' }),
      ]),
    ),
    AssignmentDurationInSeconds: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            ' The length of time, in seconds, that a Worker has to complete the HIT after accepting it.',
        }),
      ]),
    ),
    RequesterAnnotation: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An arbitrary data field the Requester who created the HIT can use. This field is visible only to the creator of the HIT.',
        }),
      ]),
    ),
    QualificationRequirements: Type.Optional(
      Type.Intersect([
        QualificationRequirementListSchema,
        Type.Any({
          description:
            " Conditions that a Worker's Qualifications must meet in order to accept the HIT. A HIT can have between zero and ten Qualification requirements. All requirements must be met in order for a Worker to accept the HIT. Additionally, other actions can be restricted using the <code>ActionsGuarded</code> field on each <code>QualificationRequirement</code> structure. ",
        }),
      ]),
    ),
    HITReviewStatus: Type.Optional(
      Type.Intersect([
        HITReviewStatusSchema,
        Type.Any({
          description:
            ' Indicates the review status of the HIT. Valid Values are NotReviewed | MarkedForReview | ReviewedAppropriate | ReviewedInappropriate.',
        }),
      ]),
    ),
    NumberOfAssignmentsPending: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The number of assignments for this HIT that are being previewed or have been accepted by Workers, but have not yet been submitted, returned, or abandoned.',
        }),
      ]),
    ),
    NumberOfAssignmentsAvailable: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The number of assignments for this HIT that are available for Workers to accept.',
        }),
      ]),
    ),
    NumberOfAssignmentsCompleted: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The number of assignments for this HIT that have been approved or rejected.',
        }),
      ]),
    ),
  },
  {
    ref: 'HIT',
    description:
      ' The HIT data structure represents a single HIT, including all the information necessary for a Worker to accept and complete the HIT.',
  },
)

export type HIT = Static<typeof HITSchema>

export const CreateHITResponseSchema = Type.Object(
  {
    HIT: Type.Optional(
      Type.Intersect([
        HITSchema,
        Type.Any({
          description:
            ' Contains the newly created HIT data. For a description of the HIT data structure as it appears in responses, see the HIT Data Structure documentation. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateHITResponse' },
)

export type CreateHITResponse = Static<typeof CreateHITResponseSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const ParameterMapEntrySchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The QuestionID from the HIT that is used to identify which question requires Mechanical Turk to score as part of the ScoreMyKnownAnswers/2011-09-01 Review Policy. ',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            ' The list of answers to the question specified in the MapEntry Key element. The Worker must match all values in order for the answer to be scored correctly. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ParameterMapEntry',
    description:
      ' This data structure is the data type for the AnswerKey parameter of the ScoreMyKnownAnswers/2011-09-01 Review Policy. ',
  },
)

export type ParameterMapEntry = Static<typeof ParameterMapEntrySchema>

export const ParameterMapEntryListSchema = Type.Array(ParameterMapEntrySchema, {
  ref: 'ParameterMapEntryList',
})

export type ParameterMapEntryList = Static<typeof ParameterMapEntryListSchema>

export const PolicyParameterSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' Name of the parameter from the list of Review Polices. ' }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: ' The list of values of the Parameter' }),
      ]),
    ),
    MapEntries: Type.Optional(
      Type.Intersect([
        ParameterMapEntryListSchema,
        Type.Any({ description: ' List of ParameterMapEntry objects. ' }),
      ]),
    ),
  },
  { ref: 'PolicyParameter', description: ' Name of the parameter from the Review policy. ' },
)

export type PolicyParameter = Static<typeof PolicyParameterSchema>

export const PolicyParameterListSchema = Type.Array(PolicyParameterSchema, {
  ref: 'PolicyParameterList',
})

export type PolicyParameterList = Static<typeof PolicyParameterListSchema>

export const ReviewPolicySchema = Type.Object(
  {
    PolicyName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          ' Name of a Review Policy: SimplePlurality/2011-09-01 or ScoreMyKnownAnswers/2011-09-01 ',
      }),
    ]),
    Parameters: Type.Optional(
      Type.Intersect([
        PolicyParameterListSchema,
        Type.Any({ description: 'Name of the parameter from the Review policy.' }),
      ]),
    ),
  },
  {
    ref: 'ReviewPolicy',
    description:
      ' HIT Review Policy data structures represent HIT review policies, which you specify when you create a HIT. ',
  },
)

export type ReviewPolicy = Static<typeof ReviewPolicySchema>

export const HITLayoutParameterSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: ' The name of the parameter in the HITLayout. ' }),
    ]),
    Value: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The value substituted for the parameter referenced in the HITLayout. ',
      }),
    ]),
  },
  {
    ref: 'HITLayoutParameter',
    description:
      ' The HITLayoutParameter data structure defines parameter values used with a HITLayout. A HITLayout is a reusable Amazon Mechanical Turk project template used to provide Human Intelligence Task (HIT) question data for CreateHIT. ',
  },
)

export type HITLayoutParameter = Static<typeof HITLayoutParameterSchema>

export const HITLayoutParameterListSchema = Type.Array(HITLayoutParameterSchema, {
  ref: 'HITLayoutParameterList',
})

export type HITLayoutParameterList = Static<typeof HITLayoutParameterListSchema>

export const CreateHITRequestSchema = Type.Object(
  {
    MaxAssignments: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The number of times the HIT can be accepted and completed before the HIT becomes unavailable. ',
        }),
      ]),
    ),
    AutoApprovalDelayInSeconds: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            ' The number of seconds after an assignment for the HIT has been submitted, after which the assignment is considered Approved automatically unless the Requester explicitly rejects it. ',
        }),
      ]),
    ),
    LifetimeInSeconds: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          ' An amount of time, in seconds, after which the HIT is no longer available for users to accept. After the lifetime of the HIT elapses, the HIT no longer appears in HIT searches, even if not all of the assignments for the HIT have been accepted. ',
      }),
    ]),
    AssignmentDurationInSeconds: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          ' The amount of time, in seconds, that a Worker has to complete the HIT after accepting it. If a Worker does not complete the assignment within the specified duration, the assignment is considered abandoned. If the HIT is still active (that is, its lifetime has not elapsed), the assignment becomes available for other users to find and accept. ',
      }),
    ]),
    Reward: Type.Intersect([
      CurrencyAmountSchema,
      Type.Any({
        description:
          ' The amount of money the Requester will pay a Worker for successfully completing the HIT. ',
      }),
    ]),
    Title: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          ' The title of the HIT. A title should be short and descriptive about the kind of task the HIT contains. On the Amazon Mechanical Turk web site, the HIT title appears in search results, and everywhere the HIT is mentioned. ',
      }),
    ]),
    Keywords: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' One or more words or phrases that describe the HIT, separated by commas. These words are used in searches to find HITs. ',
        }),
      ]),
    ),
    Description: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          ' A general description of the HIT. A description includes detailed information about the kind of task the HIT contains. On the Amazon Mechanical Turk web site, the HIT description appears in the expanded view of search results, and in the HIT and assignment screens. A good description gives the user enough information to evaluate the HIT before accepting it. ',
      }),
    ]),
    Question: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The data the person completing the HIT uses to produce the results. </p> <p> Constraints: Must be a QuestionForm data structure, an ExternalQuestion data structure, or an HTMLQuestion data structure. The XML question data must not be larger than 64 kilobytes (65,535 bytes) in size, including whitespace. </p> <p>Either a Question parameter or a HITLayoutId parameter must be provided.</p>',
        }),
      ]),
    ),
    RequesterAnnotation: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p> An arbitrary data field. The RequesterAnnotation parameter lets your application attach arbitrary data to the HIT for tracking purposes. For example, this parameter could be an identifier internal to the Requester's application that corresponds with the HIT. </p> <p> The RequesterAnnotation parameter for a HIT is only visible to the Requester who created the HIT. It is not shown to the Worker, or any other Requester. </p> <p> The RequesterAnnotation parameter may be different for each HIT you submit. It does not affect how your HITs are grouped. </p>",
        }),
      ]),
    ),
    QualificationRequirements: Type.Optional(
      Type.Intersect([
        QualificationRequirementListSchema,
        Type.Any({
          description:
            " Conditions that a Worker's Qualifications must meet in order to accept the HIT. A HIT can have between zero and ten Qualification requirements. All requirements must be met in order for a Worker to accept the HIT. Additionally, other actions can be restricted using the <code>ActionsGuarded</code> field on each <code>QualificationRequirement</code> structure. ",
        }),
      ]),
    ),
    UniqueRequestToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            '<p> A unique identifier for this request which allows you to retry the call on error without creating duplicate HITs. This is useful in cases such as network timeouts where it is unclear whether or not the call succeeded on the server. If the HIT already exists in the system from a previous call using the same UniqueRequestToken, subsequent calls will return a AWS.MechanicalTurk.HitAlreadyExists error with a message containing the HITId. </p> <note> <p> Note: It is your responsibility to ensure uniqueness of the token. The unique token expires after 24 hours. Subsequent calls using the same UniqueRequestToken made after the 24 hour limit could create duplicate HITs. </p> </note>',
        }),
      ]),
    ),
    AssignmentReviewPolicy: Type.Optional(
      Type.Intersect([
        ReviewPolicySchema,
        Type.Any({
          description:
            ' The Assignment-level Review Policy applies to the assignments under the HIT. You can specify for Mechanical Turk to take various actions based on the policy. ',
        }),
      ]),
    ),
    HITReviewPolicy: Type.Optional(
      Type.Intersect([
        ReviewPolicySchema,
        Type.Any({
          description:
            ' The HIT-level Review Policy applies to the HIT. You can specify for Mechanical Turk to take various actions based on the policy. ',
        }),
      ]),
    ),
    HITLayoutId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            '<p> The HITLayoutId allows you to use a pre-existing HIT design with placeholder values and create an additional HIT by providing those values as HITLayoutParameters. </p> <p> Constraints: Either a Question parameter or a HITLayoutId parameter must be provided. </p>',
        }),
      ]),
    ),
    HITLayoutParameters: Type.Optional(
      Type.Intersect([
        HITLayoutParameterListSchema,
        Type.Any({
          description:
            ' If the HITLayoutId is provided, any placeholder values must be filled in with values using the HITLayoutParameter structure. For more information, see HITLayout. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateHITRequest' },
)

export type CreateHITRequest = Static<typeof CreateHITRequestSchema>

export const CreateHITTypeResponseSchema = Type.Object(
  {
    HITTypeId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({ description: ' The ID of the newly registered HIT type.' }),
      ]),
    ),
  },
  { ref: 'CreateHITTypeResponse' },
)

export type CreateHITTypeResponse = Static<typeof CreateHITTypeResponseSchema>

export const CreateHITTypeRequestSchema = Type.Object(
  {
    AutoApprovalDelayInSeconds: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            ' The number of seconds after an assignment for the HIT has been submitted, after which the assignment is considered Approved automatically unless the Requester explicitly rejects it. ',
        }),
      ]),
    ),
    AssignmentDurationInSeconds: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          ' The amount of time, in seconds, that a Worker has to complete the HIT after accepting it. If a Worker does not complete the assignment within the specified duration, the assignment is considered abandoned. If the HIT is still active (that is, its lifetime has not elapsed), the assignment becomes available for other users to find and accept. ',
      }),
    ]),
    Reward: Type.Intersect([
      CurrencyAmountSchema,
      Type.Any({
        description:
          ' The amount of money the Requester will pay a Worker for successfully completing the HIT. ',
      }),
    ]),
    Title: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          ' The title of the HIT. A title should be short and descriptive about the kind of task the HIT contains. On the Amazon Mechanical Turk web site, the HIT title appears in search results, and everywhere the HIT is mentioned. ',
      }),
    ]),
    Keywords: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' One or more words or phrases that describe the HIT, separated by commas. These words are used in searches to find HITs. ',
        }),
      ]),
    ),
    Description: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          ' A general description of the HIT. A description includes detailed information about the kind of task the HIT contains. On the Amazon Mechanical Turk web site, the HIT description appears in the expanded view of search results, and in the HIT and assignment screens. A good description gives the user enough information to evaluate the HIT before accepting it. ',
      }),
    ]),
    QualificationRequirements: Type.Optional(
      Type.Intersect([
        QualificationRequirementListSchema,
        Type.Any({
          description:
            " Conditions that a Worker's Qualifications must meet in order to accept the HIT. A HIT can have between zero and ten Qualification requirements. All requirements must be met in order for a Worker to accept the HIT. Additionally, other actions can be restricted using the <code>ActionsGuarded</code> field on each <code>QualificationRequirement</code> structure. ",
        }),
      ]),
    ),
  },
  { ref: 'CreateHITTypeRequest' },
)

export type CreateHITTypeRequest = Static<typeof CreateHITTypeRequestSchema>

export const CreateHITWithHITTypeResponseSchema = Type.Object(
  {
    HIT: Type.Optional(
      Type.Intersect([
        HITSchema,
        Type.Any({
          description:
            ' Contains the newly created HIT data. For a description of the HIT data structure as it appears in responses, see the HIT Data Structure documentation. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateHITWithHITTypeResponse' },
)

export type CreateHITWithHITTypeResponse = Static<typeof CreateHITWithHITTypeResponseSchema>

export const CreateHITWithHITTypeRequestSchema = Type.Object(
  {
    HITTypeId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: 'The HIT type ID you want to create this HIT with.' }),
    ]),
    MaxAssignments: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The number of times the HIT can be accepted and completed before the HIT becomes unavailable. ',
        }),
      ]),
    ),
    LifetimeInSeconds: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          ' An amount of time, in seconds, after which the HIT is no longer available for users to accept. After the lifetime of the HIT elapses, the HIT no longer appears in HIT searches, even if not all of the assignments for the HIT have been accepted. ',
      }),
    ]),
    Question: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The data the person completing the HIT uses to produce the results. </p> <p> Constraints: Must be a QuestionForm data structure, an ExternalQuestion data structure, or an HTMLQuestion data structure. The XML question data must not be larger than 64 kilobytes (65,535 bytes) in size, including whitespace. </p> <p>Either a Question parameter or a HITLayoutId parameter must be provided.</p>',
        }),
      ]),
    ),
    RequesterAnnotation: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p> An arbitrary data field. The RequesterAnnotation parameter lets your application attach arbitrary data to the HIT for tracking purposes. For example, this parameter could be an identifier internal to the Requester's application that corresponds with the HIT. </p> <p> The RequesterAnnotation parameter for a HIT is only visible to the Requester who created the HIT. It is not shown to the Worker, or any other Requester. </p> <p> The RequesterAnnotation parameter may be different for each HIT you submit. It does not affect how your HITs are grouped. </p>",
        }),
      ]),
    ),
    UniqueRequestToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            '<p> A unique identifier for this request which allows you to retry the call on error without creating duplicate HITs. This is useful in cases such as network timeouts where it is unclear whether or not the call succeeded on the server. If the HIT already exists in the system from a previous call using the same UniqueRequestToken, subsequent calls will return a AWS.MechanicalTurk.HitAlreadyExists error with a message containing the HITId. </p> <note> <p> Note: It is your responsibility to ensure uniqueness of the token. The unique token expires after 24 hours. Subsequent calls using the same UniqueRequestToken made after the 24 hour limit could create duplicate HITs. </p> </note>',
        }),
      ]),
    ),
    AssignmentReviewPolicy: Type.Optional(
      Type.Intersect([
        ReviewPolicySchema,
        Type.Any({
          description:
            ' The Assignment-level Review Policy applies to the assignments under the HIT. You can specify for Mechanical Turk to take various actions based on the policy. ',
        }),
      ]),
    ),
    HITReviewPolicy: Type.Optional(
      Type.Intersect([
        ReviewPolicySchema,
        Type.Any({
          description:
            ' The HIT-level Review Policy applies to the HIT. You can specify for Mechanical Turk to take various actions based on the policy. ',
        }),
      ]),
    ),
    HITLayoutId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            '<p> The HITLayoutId allows you to use a pre-existing HIT design with placeholder values and create an additional HIT by providing those values as HITLayoutParameters. </p> <p> Constraints: Either a Question parameter or a HITLayoutId parameter must be provided. </p>',
        }),
      ]),
    ),
    HITLayoutParameters: Type.Optional(
      Type.Intersect([
        HITLayoutParameterListSchema,
        Type.Any({
          description:
            ' If the HITLayoutId is provided, any placeholder values must be filled in with values using the HITLayoutParameter structure. For more information, see HITLayout. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateHITWithHITTypeRequest' },
)

export type CreateHITWithHITTypeRequest = Static<typeof CreateHITWithHITTypeRequestSchema>

export const QualificationTypeStatusSchema = Type.Union(
  [Type.Literal('Active'), Type.Literal('Inactive')],
  { ref: 'QualificationTypeStatus' },
)

export type QualificationTypeStatus = Static<typeof QualificationTypeStatusSchema>

export const QualificationTypeSchema = Type.Object(
  {
    QualificationTypeId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            ' A unique identifier for the Qualification type. A Qualification type is given a Qualification type ID when you call the CreateQualificationType operation. ',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The date and time the Qualification type was created. ' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The name of the Qualification type. The type name is used to identify the type, and to find the type using a Qualification type search. ',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' A long description for the Qualification type. ' }),
      ]),
    ),
    Keywords: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' One or more words or phrases that describe theQualification type, separated by commas. The Keywords make the type easier to find using a search. ',
        }),
      ]),
    ),
    QualificationTypeStatus: Type.Optional(
      Type.Intersect([
        QualificationTypeStatusSchema,
        Type.Any({
          description:
            " The status of the Qualification type. A Qualification type's status determines if users can apply to receive a Qualification of this type, and if HITs can be created with requirements based on this type. Valid values are Active | Inactive. ",
        }),
      ]),
    ),
    Test: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The questions for a Qualification test associated with this Qualification type that a user can take to obtain a Qualification of this type. This parameter must be specified if AnswerKey is present. A Qualification type cannot have both a specified Test parameter and an AutoGranted value of true. ',
        }),
      ]),
    ),
    TestDurationInSeconds: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            ' The amount of time, in seconds, given to a Worker to complete the Qualification test, beginning from the time the Worker requests the Qualification. ',
        }),
      ]),
    ),
    AnswerKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The answers to the Qualification test specified in the Test parameter.',
        }),
      ]),
    ),
    RetryDelayInSeconds: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            ' The amount of time, in seconds, Workers must wait after taking the Qualification test before they can take it again. Workers can take a Qualification test multiple times if they were not granted the Qualification from a previous attempt, or if the test offers a gradient score and they want a better score. If not specified, retries are disabled and Workers can request a Qualification only once. ',
        }),
      ]),
    ),
    IsRequestable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' Specifies whether the Qualification type is one that a user can request through the Amazon Mechanical Turk web site, such as by taking a Qualification test. This value is False for Qualifications assigned automatically by the system. Valid values are True | False. ',
        }),
      ]),
    ),
    AutoGranted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies that requests for the Qualification type are granted immediately, without prompting the Worker with a Qualification test. Valid values are True | False.',
        }),
      ]),
    ),
    AutoGrantedValue: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The Qualification integer value to use for automatically granted Qualifications, if AutoGranted is true. This is 1 by default. ',
        }),
      ]),
    ),
  },
  {
    ref: 'QualificationType',
    description:
      ' The QualificationType data structure represents a Qualification type, a description of a property of a Worker that must match the requirements of a HIT for the Worker to be able to accept the HIT. The type also describes how a Worker can obtain a Qualification of that type, such as through a Qualification test. ',
  },
)

export type QualificationType = Static<typeof QualificationTypeSchema>

export const CreateQualificationTypeResponseSchema = Type.Object(
  {
    QualificationType: Type.Optional(
      Type.Intersect([
        QualificationTypeSchema,
        Type.Any({
          description:
            'The created Qualification type, returned as a QualificationType data structure.',
        }),
      ]),
    ),
  },
  { ref: 'CreateQualificationTypeResponse' },
)

export type CreateQualificationTypeResponse = Static<typeof CreateQualificationTypeResponseSchema>

export const CreateQualificationTypeRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          ' The name you give to the Qualification type. The type name is used to represent the Qualification to Workers, and to find the type using a Qualification type search. It must be unique across all of your Qualification types.',
      }),
    ]),
    Keywords: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'One or more words or phrases that describe the Qualification type, separated by commas. The keywords of a type make the type easier to find during a search.',
        }),
      ]),
    ),
    Description: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A long description for the Qualification type. On the Amazon Mechanical Turk website, the long description is displayed when a Worker examines a Qualification type.',
      }),
    ]),
    QualificationTypeStatus: Type.Intersect([
      QualificationTypeStatusSchema,
      Type.Any({
        description:
          '<p>The initial status of the Qualification type.</p> <p>Constraints: Valid values are: Active | Inactive</p>',
      }),
    ]),
    RetryDelayInSeconds: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            '<p>The number of seconds that a Worker must wait after requesting a Qualification of the Qualification type before the worker can retry the Qualification request.</p> <p>Constraints: None. If not specified, retries are disabled and Workers can request a Qualification of this type only once, even if the Worker has not been granted the Qualification. It is not possible to disable retries for a Qualification type after it has been created with retries enabled. If you want to disable retries, you must delete existing retry-enabled Qualification type and then create a new Qualification type with retries disabled.</p>',
        }),
      ]),
    ),
    Test: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The questions for the Qualification test a Worker must answer correctly to obtain a Qualification of this type. If this parameter is specified, <code>TestDurationInSeconds</code> must also be specified. </p> <p>Constraints: Must not be longer than 65535 bytes. Must be a QuestionForm data structure. This parameter cannot be specified if AutoGranted is true.</p> <p>Constraints: None. If not specified, the Worker may request the Qualification without answering any questions.</p>',
        }),
      ]),
    ),
    AnswerKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The answers to the Qualification test specified in the Test parameter, in the form of an AnswerKey data structure.</p> <p>Constraints: Must not be longer than 65535 bytes.</p> <p>Constraints: None. If not specified, you must process Qualification requests manually.</p>',
        }),
      ]),
    ),
    TestDurationInSeconds: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of seconds the Worker has to complete the Qualification test, starting from the time the Worker requests the Qualification.',
        }),
      ]),
    ),
    AutoGranted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether requests for the Qualification type are granted immediately, without prompting the Worker with a Qualification test.</p> <p>Constraints: If the Test parameter is specified, this parameter cannot be true.</p>',
        }),
      ]),
    ),
    AutoGrantedValue: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The Qualification value to use for automatically granted Qualifications. This parameter is used only if the AutoGranted parameter is true.',
        }),
      ]),
    ),
  },
  { ref: 'CreateQualificationTypeRequest' },
)

export type CreateQualificationTypeRequest = Static<typeof CreateQualificationTypeRequestSchema>

export const CreateWorkerBlockResponseSchema = Type.Object({}, { ref: 'CreateWorkerBlockResponse' })

export type CreateWorkerBlockResponse = Static<typeof CreateWorkerBlockResponseSchema>

export const CreateWorkerBlockRequestSchema = Type.Object(
  {
    WorkerId: Type.Intersect([
      CustomerIdSchema,
      Type.Any({ description: 'The ID of the Worker to block.' }),
    ]),
    Reason: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A message explaining the reason for blocking the Worker. This parameter enables you to keep track of your Workers. The Worker does not see this message.',
      }),
    ]),
  },
  { ref: 'CreateWorkerBlockRequest' },
)

export type CreateWorkerBlockRequest = Static<typeof CreateWorkerBlockRequestSchema>

export const DeleteHITResponseSchema = Type.Object({}, { ref: 'DeleteHITResponse' })

export type DeleteHITResponse = Static<typeof DeleteHITResponseSchema>

export const DeleteHITRequestSchema = Type.Object(
  {
    HITId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: 'The ID of the HIT to be deleted.' }),
    ]),
  },
  { ref: 'DeleteHITRequest' },
)

export type DeleteHITRequest = Static<typeof DeleteHITRequestSchema>

export const DeleteQualificationTypeResponseSchema = Type.Object(
  {},
  { ref: 'DeleteQualificationTypeResponse' },
)

export type DeleteQualificationTypeResponse = Static<typeof DeleteQualificationTypeResponseSchema>

export const DeleteQualificationTypeRequestSchema = Type.Object(
  {
    QualificationTypeId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: 'The ID of the QualificationType to dispose.' }),
    ]),
  },
  { ref: 'DeleteQualificationTypeRequest' },
)

export type DeleteQualificationTypeRequest = Static<typeof DeleteQualificationTypeRequestSchema>

export const DeleteWorkerBlockResponseSchema = Type.Object({}, { ref: 'DeleteWorkerBlockResponse' })

export type DeleteWorkerBlockResponse = Static<typeof DeleteWorkerBlockResponseSchema>

export const DeleteWorkerBlockRequestSchema = Type.Object(
  {
    WorkerId: Type.Intersect([
      CustomerIdSchema,
      Type.Any({ description: 'The ID of the Worker to unblock.' }),
    ]),
    Reason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A message that explains the reason for unblocking the Worker. The Worker does not see this message.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteWorkerBlockRequest' },
)

export type DeleteWorkerBlockRequest = Static<typeof DeleteWorkerBlockRequestSchema>

export const DisassociateQualificationFromWorkerResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateQualificationFromWorkerResponse' },
)

export type DisassociateQualificationFromWorkerResponse = Static<
  typeof DisassociateQualificationFromWorkerResponseSchema
>

export const DisassociateQualificationFromWorkerRequestSchema = Type.Object(
  {
    WorkerId: Type.Intersect([
      CustomerIdSchema,
      Type.Any({
        description: 'The ID of the Worker who possesses the Qualification to be revoked.',
      }),
    ]),
    QualificationTypeId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description: 'The ID of the Qualification type of the Qualification to be revoked.',
      }),
    ]),
    Reason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A text message that explains why the Qualification was revoked. The user who had the Qualification sees this message.',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateQualificationFromWorkerRequest' },
)

export type DisassociateQualificationFromWorkerRequest = Static<
  typeof DisassociateQualificationFromWorkerRequestSchema
>

export const GetAccountBalanceResponseSchema = Type.Object(
  {
    AvailableBalance: Type.Optional(CurrencyAmountSchema),
    OnHoldBalance: Type.Optional(CurrencyAmountSchema),
  },
  { ref: 'GetAccountBalanceResponse' },
)

export type GetAccountBalanceResponse = Static<typeof GetAccountBalanceResponseSchema>

export const GetAccountBalanceRequestSchema = Type.Object({}, { ref: 'GetAccountBalanceRequest' })

export type GetAccountBalanceRequest = Static<typeof GetAccountBalanceRequestSchema>

export const AssignmentStatusSchema = Type.Union(
  [Type.Literal('Submitted'), Type.Literal('Approved'), Type.Literal('Rejected')],
  { ref: 'AssignmentStatus' },
)

export type AssignmentStatus = Static<typeof AssignmentStatusSchema>

export const AssignmentSchema = Type.Object(
  {
    AssignmentId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({ description: ' A unique identifier for the assignment.' }),
      ]),
    ),
    WorkerId: Type.Optional(
      Type.Intersect([
        CustomerIdSchema,
        Type.Any({ description: ' The ID of the Worker who accepted the HIT.' }),
      ]),
    ),
    HITId: Type.Optional(
      Type.Intersect([EntityIdSchema, Type.Any({ description: ' The ID of the HIT.' })]),
    ),
    AssignmentStatus: Type.Optional(
      Type.Intersect([
        AssignmentStatusSchema,
        Type.Any({ description: ' The status of the assignment.' }),
      ]),
    ),
    AutoApprovalTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' If results have been submitted, AutoApprovalTime is the date and time the results of the assignment results are considered Approved automatically if they have not already been explicitly approved or rejected by the Requester. This value is derived from the auto-approval delay specified by the Requester in the HIT. This value is omitted from the assignment if the Worker has not yet submitted results.',
        }),
      ]),
    ),
    AcceptTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The date and time the Worker accepted the assignment.' }),
      ]),
    ),
    SubmitTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' If the Worker has submitted results, SubmitTime is the date and time the assignment was submitted. This value is omitted from the assignment if the Worker has not yet submitted results.',
        }),
      ]),
    ),
    ApprovalTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' If the Worker has submitted results and the Requester has approved the results, ApprovalTime is the date and time the Requester approved the results. This value is omitted from the assignment if the Requester has not yet approved the results.',
        }),
      ]),
    ),
    RejectionTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' If the Worker has submitted results and the Requester has rejected the results, RejectionTime is the date and time the Requester rejected the results.',
        }),
      ]),
    ),
    Deadline: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' The date and time of the deadline for the assignment. This value is derived from the deadline specification for the HIT and the date and time the Worker accepted the HIT.',
        }),
      ]),
    ),
    Answer: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            " The Worker's answers submitted for the HIT contained in a QuestionFormAnswers document, if the Worker provides an answer. If the Worker does not provide any answers, Answer may contain a QuestionFormAnswers document, or Answer may be empty.",
        }),
      ]),
    ),
    RequesterFeedback: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The feedback string included with the call to the ApproveAssignment operation or the RejectAssignment operation, if the Requester approved or rejected the assignment and specified feedback.',
        }),
      ]),
    ),
  },
  {
    ref: 'Assignment',
    description:
      " The Assignment data structure represents a single assignment of a HIT to a Worker. The assignment tracks the Worker's efforts to complete the HIT, and contains the results for later retrieval. ",
  },
)

export type Assignment = Static<typeof AssignmentSchema>

export const GetAssignmentResponseSchema = Type.Object(
  {
    Assignment: Type.Optional(
      Type.Intersect([
        AssignmentSchema,
        Type.Any({
          description: ' The assignment. The response includes one Assignment element. ',
        }),
      ]),
    ),
    HIT: Type.Optional(
      Type.Intersect([
        HITSchema,
        Type.Any({
          description:
            ' The HIT associated with this assignment. The response includes one HIT element.',
        }),
      ]),
    ),
  },
  { ref: 'GetAssignmentResponse' },
)

export type GetAssignmentResponse = Static<typeof GetAssignmentResponseSchema>

export const GetAssignmentRequestSchema = Type.Object(
  {
    AssignmentId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: 'The ID of the Assignment to be retrieved.' }),
    ]),
  },
  { ref: 'GetAssignmentRequest' },
)

export type GetAssignmentRequest = Static<typeof GetAssignmentRequestSchema>

export const GetFileUploadURLResponseSchema = Type.Object(
  {
    FileUploadURL: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: ' A temporary URL for the file that the Worker uploaded for the answer. ',
        }),
      ]),
    ),
  },
  { ref: 'GetFileUploadURLResponse' },
)

export type GetFileUploadURLResponse = Static<typeof GetFileUploadURLResponseSchema>

export const GetFileUploadURLRequestSchema = Type.Object(
  {
    AssignmentId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description: 'The ID of the assignment that contains the question with a FileUploadAnswer.',
      }),
    ]),
    QuestionIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The identifier of the question with a FileUploadAnswer, as specified in the QuestionForm of the HIT.',
      }),
    ]),
  },
  { ref: 'GetFileUploadURLRequest' },
)

export type GetFileUploadURLRequest = Static<typeof GetFileUploadURLRequestSchema>

export const GetHITResponseSchema = Type.Object(
  {
    HIT: Type.Optional(
      Type.Intersect([HITSchema, Type.Any({ description: ' Contains the requested HIT data.' })]),
    ),
  },
  { ref: 'GetHITResponse' },
)

export type GetHITResponse = Static<typeof GetHITResponseSchema>

export const GetHITRequestSchema = Type.Object(
  {
    HITId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: 'The ID of the HIT to be retrieved.' }),
    ]),
  },
  { ref: 'GetHITRequest' },
)

export type GetHITRequest = Static<typeof GetHITRequestSchema>

export const QualificationStatusSchema = Type.Union(
  [Type.Literal('Granted'), Type.Literal('Revoked')],
  { ref: 'QualificationStatus' },
)

export type QualificationStatus = Static<typeof QualificationStatusSchema>

export const QualificationSchema = Type.Object(
  {
    QualificationTypeId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({ description: ' The ID of the Qualification type for the Qualification.' }),
      ]),
    ),
    WorkerId: Type.Optional(
      Type.Intersect([
        CustomerIdSchema,
        Type.Any({ description: ' The ID of the Worker who possesses the Qualification. ' }),
      ]),
    ),
    GrantTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            " The date and time the Qualification was granted to the Worker. If the Worker's Qualification was revoked, and then re-granted based on a new Qualification request, GrantTime is the date and time of the last call to the AcceptQualificationRequest operation.",
        }),
      ]),
    ),
    IntegerValue: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The value (score) of the Qualification, if the Qualification has an integer value.',
        }),
      ]),
    ),
    LocaleValue: Type.Optional(LocaleSchema),
    Status: Type.Optional(
      Type.Intersect([
        QualificationStatusSchema,
        Type.Any({
          description: ' The status of the Qualification. Valid values are Granted | Revoked.',
        }),
      ]),
    ),
  },
  {
    ref: 'Qualification',
    description:
      'The Qualification data structure represents a Qualification assigned to a user, including the Qualification type and the value (score).',
  },
)

export type Qualification = Static<typeof QualificationSchema>

export const GetQualificationScoreResponseSchema = Type.Object(
  {
    Qualification: Type.Optional(
      Type.Intersect([
        QualificationSchema,
        Type.Any({
          description:
            ' The Qualification data structure of the Qualification assigned to a user, including the Qualification type and the value (score). ',
        }),
      ]),
    ),
  },
  { ref: 'GetQualificationScoreResponse' },
)

export type GetQualificationScoreResponse = Static<typeof GetQualificationScoreResponseSchema>

export const GetQualificationScoreRequestSchema = Type.Object(
  {
    QualificationTypeId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: 'The ID of the QualificationType.' }),
    ]),
    WorkerId: Type.Intersect([
      CustomerIdSchema,
      Type.Any({ description: 'The ID of the Worker whose Qualification is being updated.' }),
    ]),
  },
  { ref: 'GetQualificationScoreRequest' },
)

export type GetQualificationScoreRequest = Static<typeof GetQualificationScoreRequestSchema>

export const GetQualificationTypeResponseSchema = Type.Object(
  {
    QualificationType: Type.Optional(
      Type.Intersect([
        QualificationTypeSchema,
        Type.Any({ description: ' The returned Qualification Type' }),
      ]),
    ),
  },
  { ref: 'GetQualificationTypeResponse' },
)

export type GetQualificationTypeResponse = Static<typeof GetQualificationTypeResponseSchema>

export const GetQualificationTypeRequestSchema = Type.Object(
  {
    QualificationTypeId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: 'The ID of the QualificationType.' }),
    ]),
  },
  { ref: 'GetQualificationTypeRequest' },
)

export type GetQualificationTypeRequest = Static<typeof GetQualificationTypeRequestSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  minLength: 1,
  maxLength: 255,
  description:
    'If the previous response was incomplete (because there is more data to retrieve), Amazon Mechanical Turk returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const AssignmentListSchema = Type.Array(AssignmentSchema, { ref: 'AssignmentList' })

export type AssignmentList = Static<typeof AssignmentListSchema>

export const ListAssignmentsForHITResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(PaginationTokenSchema),
    NumResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The number of assignments on the page in the filtered results list, equivalent to the number of assignments returned by this call.',
        }),
      ]),
    ),
    Assignments: Type.Optional(
      Type.Intersect([
        AssignmentListSchema,
        Type.Any({
          description: ' The collection of Assignment data structures returned by this call.',
        }),
      ]),
    ),
  },
  { ref: 'ListAssignmentsForHITResponse' },
)

export type ListAssignmentsForHITResponse = Static<typeof ListAssignmentsForHITResponseSchema>

export const ResultSizeSchema = Type.Integer({ ref: 'ResultSize', minimum: 1, maximum: 100 })

export type ResultSize = Static<typeof ResultSizeSchema>

export const AssignmentStatusListSchema = Type.Array(AssignmentStatusSchema, {
  ref: 'AssignmentStatusList',
})

export type AssignmentStatusList = Static<typeof AssignmentStatusListSchema>

export const ListAssignmentsForHITRequestSchema = Type.Object(
  {
    HITId: Type.Intersect([EntityIdSchema, Type.Any({ description: 'The ID of the HIT.' })]),
    NextToken: Type.Optional(
      Type.Intersect([PaginationTokenSchema, Type.Any({ description: 'Pagination token' })]),
    ),
    MaxResults: Type.Optional(ResultSizeSchema),
    AssignmentStatuses: Type.Optional(
      Type.Intersect([
        AssignmentStatusListSchema,
        Type.Any({
          description: 'The status of the assignments to return: Submitted | Approved | Rejected',
        }),
      ]),
    ),
  },
  { ref: 'ListAssignmentsForHITRequest' },
)

export type ListAssignmentsForHITRequest = Static<typeof ListAssignmentsForHITRequestSchema>

export const BonusPaymentSchema = Type.Object(
  {
    WorkerId: Type.Optional(
      Type.Intersect([
        CustomerIdSchema,
        Type.Any({ description: 'The ID of the Worker to whom the bonus was paid.' }),
      ]),
    ),
    BonusAmount: Type.Optional(CurrencyAmountSchema),
    AssignmentId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({ description: 'The ID of the assignment associated with this bonus payment.' }),
      ]),
    ),
    Reason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Reason text given when the bonus was granted, if any.' }),
      ]),
    ),
    GrantTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time of when the bonus was granted.' }),
      ]),
    ),
  },
  { ref: 'BonusPayment', description: 'An object representing a Bonus payment paid to a Worker.' },
)

export type BonusPayment = Static<typeof BonusPaymentSchema>

export const BonusPaymentListSchema = Type.Array(BonusPaymentSchema, { ref: 'BonusPaymentList' })

export type BonusPaymentList = Static<typeof BonusPaymentListSchema>

export const ListBonusPaymentsResponseSchema = Type.Object(
  {
    NumResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of bonus payments on this page in the filtered results list, equivalent to the number of bonus payments being returned by this call. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(PaginationTokenSchema),
    BonusPayments: Type.Optional(
      Type.Intersect([
        BonusPaymentListSchema,
        Type.Any({
          description:
            'A successful request to the ListBonusPayments operation returns a list of BonusPayment objects. ',
        }),
      ]),
    ),
  },
  { ref: 'ListBonusPaymentsResponse' },
)

export type ListBonusPaymentsResponse = Static<typeof ListBonusPaymentsResponseSchema>

export const ListBonusPaymentsRequestSchema = Type.Object(
  {
    HITId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'The ID of the HIT associated with the bonus payments to retrieve. If not specified, all bonus payments for all assignments for the given HIT are returned. Either the HITId parameter or the AssignmentId parameter must be specified',
        }),
      ]),
    ),
    AssignmentId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'The ID of the assignment associated with the bonus payments to retrieve. If specified, only bonus payments for the given assignment are returned. Either the HITId parameter or the AssignmentId parameter must be specified',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([PaginationTokenSchema, Type.Any({ description: 'Pagination token' })]),
    ),
    MaxResults: Type.Optional(ResultSizeSchema),
  },
  { ref: 'ListBonusPaymentsRequest' },
)

export type ListBonusPaymentsRequest = Static<typeof ListBonusPaymentsRequestSchema>

export const HITListSchema = Type.Array(HITSchema, { ref: 'HITList' })

export type HITList = Static<typeof HITListSchema>

export const ListHITsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(PaginationTokenSchema),
    NumResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of HITs on this page in the filtered results list, equivalent to the number of HITs being returned by this call.',
        }),
      ]),
    ),
    HITs: Type.Optional(
      Type.Intersect([
        HITListSchema,
        Type.Any({ description: ' The list of HIT elements returned by the query.' }),
      ]),
    ),
  },
  { ref: 'ListHITsResponse' },
)

export type ListHITsResponse = Static<typeof ListHITsResponseSchema>

export const ListHITsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([PaginationTokenSchema, Type.Any({ description: 'Pagination token' })]),
    ),
    MaxResults: Type.Optional(ResultSizeSchema),
  },
  { ref: 'ListHITsRequest' },
)

export type ListHITsRequest = Static<typeof ListHITsRequestSchema>

export const ListHITsForQualificationTypeResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(PaginationTokenSchema),
    NumResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The number of HITs on this page in the filtered results list, equivalent to the number of HITs being returned by this call. ',
        }),
      ]),
    ),
    HITs: Type.Optional(
      Type.Intersect([
        HITListSchema,
        Type.Any({ description: ' The list of HIT elements returned by the query.' }),
      ]),
    ),
  },
  { ref: 'ListHITsForQualificationTypeResponse' },
)

export type ListHITsForQualificationTypeResponse = Static<
  typeof ListHITsForQualificationTypeResponseSchema
>

export const ListHITsForQualificationTypeRequestSchema = Type.Object(
  {
    QualificationTypeId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: ' The ID of the Qualification type to use when querying HITs. ' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([PaginationTokenSchema, Type.Any({ description: 'Pagination Token' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ResultSizeSchema,
        Type.Any({ description: ' Limit the number of results returned. ' }),
      ]),
    ),
  },
  { ref: 'ListHITsForQualificationTypeRequest' },
)

export type ListHITsForQualificationTypeRequest = Static<
  typeof ListHITsForQualificationTypeRequestSchema
>

export const QualificationRequestSchema = Type.Object(
  {
    QualificationRequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of the Qualification request, a unique identifier generated when the request was submitted. ',
        }),
      ]),
    ),
    QualificationTypeId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            ' The ID of the Qualification type the Worker is requesting, as returned by the CreateQualificationType operation. ',
        }),
      ]),
    ),
    WorkerId: Type.Optional(
      Type.Intersect([
        CustomerIdSchema,
        Type.Any({ description: ' The ID of the Worker requesting the Qualification.' }),
      ]),
    ),
    Test: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The contents of the Qualification test that was presented to the Worker, if the type has a test and the Worker has submitted answers. This value is identical to the QuestionForm associated with the Qualification type at the time the Worker requests the Qualification.',
        }),
      ]),
    ),
    Answer: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            " The Worker's answers for the Qualification type's test contained in a QuestionFormAnswers document, if the type has a test and the Worker has submitted answers. If the Worker does not provide any answers, Answer may be empty. ",
        }),
      ]),
    ),
    SubmitTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time the Qualification request had a status of Submitted. This is either the time the Worker submitted answers for a Qualification test, or the time the Worker requested the Qualification if the Qualification type does not have a test. ',
        }),
      ]),
    ),
  },
  {
    ref: 'QualificationRequest',
    description:
      ' The QualificationRequest data structure represents a request a Worker has made for a Qualification. ',
  },
)

export type QualificationRequest = Static<typeof QualificationRequestSchema>

export const QualificationRequestListSchema = Type.Array(QualificationRequestSchema, {
  ref: 'QualificationRequestList',
})

export type QualificationRequestList = Static<typeof QualificationRequestListSchema>

export const ListQualificationRequestsResponseSchema = Type.Object(
  {
    NumResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of Qualification requests on this page in the filtered results list, equivalent to the number of Qualification requests being returned by this call.',
        }),
      ]),
    ),
    NextToken: Type.Optional(PaginationTokenSchema),
    QualificationRequests: Type.Optional(
      Type.Intersect([
        QualificationRequestListSchema,
        Type.Any({
          description:
            'The Qualification request. The response includes one QualificationRequest element for each Qualification request returned by the query.',
        }),
      ]),
    ),
  },
  { ref: 'ListQualificationRequestsResponse' },
)

export type ListQualificationRequestsResponse = Static<
  typeof ListQualificationRequestsResponseSchema
>

export const ListQualificationRequestsRequestSchema = Type.Object(
  {
    QualificationTypeId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({ description: 'The ID of the QualificationType.' }),
      ]),
    ),
    NextToken: Type.Optional(PaginationTokenSchema),
    MaxResults: Type.Optional(
      Type.Intersect([
        ResultSizeSchema,
        Type.Any({ description: ' The maximum number of results to return in a single call. ' }),
      ]),
    ),
  },
  { ref: 'ListQualificationRequestsRequest' },
)

export type ListQualificationRequestsRequest = Static<typeof ListQualificationRequestsRequestSchema>

export const QualificationTypeListSchema = Type.Array(QualificationTypeSchema, {
  ref: 'QualificationTypeList',
})

export type QualificationTypeList = Static<typeof QualificationTypeListSchema>

export const ListQualificationTypesResponseSchema = Type.Object(
  {
    NumResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The number of Qualification types on this page in the filtered results list, equivalent to the number of types this operation returns. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(PaginationTokenSchema),
    QualificationTypes: Type.Optional(
      Type.Intersect([
        QualificationTypeListSchema,
        Type.Any({
          description: ' The list of QualificationType elements returned by the query. ',
        }),
      ]),
    ),
  },
  { ref: 'ListQualificationTypesResponse' },
)

export type ListQualificationTypesResponse = Static<typeof ListQualificationTypesResponseSchema>

export const ListQualificationTypesRequestSchema = Type.Object(
  {
    Query: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' A text query against all of the searchable attributes of Qualification types. ',
        }),
      ]),
    ),
    MustBeRequestable: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Specifies that only Qualification types that a user can request through the Amazon Mechanical Turk web site, such as by taking a Qualification test, are returned as results of the search. Some Qualification types, such as those assigned automatically by the system, cannot be requested directly by users. If false, all Qualification types, including those managed by the system, are considered. Valid values are True | False. ',
      }),
    ]),
    MustBeOwnedByCaller: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' Specifies that only Qualification types that the Requester created are returned. If false, the operation returns all Qualification types. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(PaginationTokenSchema),
    MaxResults: Type.Optional(
      Type.Intersect([
        ResultSizeSchema,
        Type.Any({ description: ' The maximum number of results to return in a single call. ' }),
      ]),
    ),
  },
  { ref: 'ListQualificationTypesRequest' },
)

export type ListQualificationTypesRequest = Static<typeof ListQualificationTypesRequestSchema>

export const ReviewResultDetailSchema = Type.Object(
  {
    ActionId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({ description: ' A unique identifier of the Review action result. ' }),
      ]),
    ),
    SubjectId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'The HITID or AssignmentId about which this result was taken. Note that HIT-level Review Policies will often emit results about both the HIT itself and its Assignments, while Assignment-level review policies generally only emit results about the Assignment itself. ',
        }),
      ]),
    ),
    SubjectType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' The type of the object from the SubjectId field.' }),
      ]),
    ),
    QuestionId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            " Specifies the QuestionId the result is describing. Depending on whether the TargetType is a HIT or Assignment this results could specify multiple values. If TargetType is HIT and QuestionId is absent, then the result describes results of the HIT, including the HIT agreement score. If ObjectType is Assignment and QuestionId is absent, then the result describes the Worker's performance on the HIT. ",
        }),
      ]),
    ),
    Key: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' Key identifies the particular piece of reviewed information. ' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: ' The values of Key provided by the review policies you have selected. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ReviewResultDetail',
    description:
      ' This data structure is returned multiple times for each result specified in the Review Policy. ',
  },
)

export type ReviewResultDetail = Static<typeof ReviewResultDetailSchema>

export const ReviewResultDetailListSchema = Type.Array(ReviewResultDetailSchema, {
  ref: 'ReviewResultDetailList',
})

export type ReviewResultDetailList = Static<typeof ReviewResultDetailListSchema>

export const ReviewActionStatusSchema = Type.Union(
  [
    Type.Literal('Intended'),
    Type.Literal('Succeeded'),
    Type.Literal('Failed'),
    Type.Literal('Cancelled'),
  ],
  { ref: 'ReviewActionStatus' },
)

export type ReviewActionStatus = Static<typeof ReviewActionStatusSchema>

export const ReviewActionDetailSchema = Type.Object(
  {
    ActionId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({ description: 'The unique identifier for the action.' }),
      ]),
    ),
    ActionName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The nature of the action itself. The Review Policy is responsible for examining the HIT and Assignments, emitting results, and deciding which other actions will be necessary. ',
        }),
      ]),
    ),
    TargetId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({ description: ' The specific HITId or AssignmentID targeted by the action.' }),
      ]),
    ),
    TargetType: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: ' The type of object in TargetId.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ReviewActionStatusSchema,
        Type.Any({
          description:
            ' The current disposition of the action: INTENDED, SUCCEEDED, FAILED, or CANCELLED. ',
        }),
      ]),
    ),
    CompleteTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The date when the action was completed.' }),
      ]),
    ),
    Result: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' A description of the outcome of the review.' }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' Present only when the Results have a FAILED Status.' }),
      ]),
    ),
  },
  {
    ref: 'ReviewActionDetail',
    description:
      ' Both the AssignmentReviewReport and the HITReviewReport elements contains the ReviewActionDetail data structure. This structure is returned multiple times for each action specified in the Review Policy. ',
  },
)

export type ReviewActionDetail = Static<typeof ReviewActionDetailSchema>

export const ReviewActionDetailListSchema = Type.Array(ReviewActionDetailSchema, {
  ref: 'ReviewActionDetailList',
})

export type ReviewActionDetailList = Static<typeof ReviewActionDetailListSchema>

export const ReviewReportSchema = Type.Object(
  {
    ReviewResults: Type.Optional(
      Type.Intersect([
        ReviewResultDetailListSchema,
        Type.Any({
          description:
            ' A list of ReviewResults objects for each action specified in the Review Policy. ',
        }),
      ]),
    ),
    ReviewActions: Type.Optional(
      Type.Intersect([
        ReviewActionDetailListSchema,
        Type.Any({
          description:
            ' A list of ReviewAction objects for each action specified in the Review Policy. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ReviewReport',
    description: ' Contains both ReviewResult and ReviewAction elements for a particular HIT. ',
  },
)

export type ReviewReport = Static<typeof ReviewReportSchema>

export const ListReviewPolicyResultsForHITResponseSchema = Type.Object(
  {
    HITId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({ description: 'The HITId of the HIT for which results have been returned.' }),
      ]),
    ),
    AssignmentReviewPolicy: Type.Optional(
      Type.Intersect([
        ReviewPolicySchema,
        Type.Any({
          description:
            ' The name of the Assignment-level Review Policy. This contains only the PolicyName element. ',
        }),
      ]),
    ),
    HITReviewPolicy: Type.Optional(
      Type.Intersect([
        ReviewPolicySchema,
        Type.Any({
          description:
            'The name of the HIT-level Review Policy. This contains only the PolicyName element.',
        }),
      ]),
    ),
    AssignmentReviewReport: Type.Optional(
      Type.Intersect([
        ReviewReportSchema,
        Type.Any({
          description: ' Contains both ReviewResult and ReviewAction elements for an Assignment. ',
        }),
      ]),
    ),
    HITReviewReport: Type.Optional(
      Type.Intersect([
        ReviewReportSchema,
        Type.Any({
          description:
            'Contains both ReviewResult and ReviewAction elements for a particular HIT. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(PaginationTokenSchema),
  },
  { ref: 'ListReviewPolicyResultsForHITResponse' },
)

export type ListReviewPolicyResultsForHITResponse = Static<
  typeof ListReviewPolicyResultsForHITResponseSchema
>

export const ReviewPolicyLevelSchema = Type.Union(
  [Type.Literal('Assignment'), Type.Literal('HIT')],
  { ref: 'ReviewPolicyLevel' },
)

export type ReviewPolicyLevel = Static<typeof ReviewPolicyLevelSchema>

export const ReviewPolicyLevelListSchema = Type.Array(ReviewPolicyLevelSchema, {
  ref: 'ReviewPolicyLevelList',
})

export type ReviewPolicyLevelList = Static<typeof ReviewPolicyLevelListSchema>

export const ListReviewPolicyResultsForHITRequestSchema = Type.Object(
  {
    HITId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: 'The unique identifier of the HIT to retrieve review results for.' }),
    ]),
    PolicyLevels: Type.Optional(
      Type.Intersect([
        ReviewPolicyLevelListSchema,
        Type.Any({
          description:
            ' The Policy Level(s) to retrieve review results for - HIT or Assignment. If omitted, the default behavior is to retrieve all data for both policy levels. For a list of all the described policies, see Review Policies. ',
        }),
      ]),
    ),
    RetrieveActions: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' Specify if the operation should retrieve a list of the actions taken executing the Review Policies and their outcomes. ',
        }),
      ]),
    ),
    RetrieveResults: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' Specify if the operation should retrieve a list of the results computed by the Review Policies. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([PaginationTokenSchema, Type.Any({ description: 'Pagination token' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ResultSizeSchema,
        Type.Any({ description: 'Limit the number of results returned.' }),
      ]),
    ),
  },
  { ref: 'ListReviewPolicyResultsForHITRequest' },
)

export type ListReviewPolicyResultsForHITRequest = Static<
  typeof ListReviewPolicyResultsForHITRequestSchema
>

export const ListReviewableHITsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(PaginationTokenSchema),
    NumResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The number of HITs on this page in the filtered results list, equivalent to the number of HITs being returned by this call. ',
        }),
      ]),
    ),
    HITs: Type.Optional(
      Type.Intersect([
        HITListSchema,
        Type.Any({ description: ' The list of HIT elements returned by the query.' }),
      ]),
    ),
  },
  { ref: 'ListReviewableHITsResponse' },
)

export type ListReviewableHITsResponse = Static<typeof ListReviewableHITsResponseSchema>

export const ReviewableHITStatusSchema = Type.Union(
  [Type.Literal('Reviewable'), Type.Literal('Reviewing')],
  { ref: 'ReviewableHITStatus' },
)

export type ReviewableHITStatus = Static<typeof ReviewableHITStatusSchema>

export const ListReviewableHITsRequestSchema = Type.Object(
  {
    HITTypeId: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            ' The ID of the HIT type of the HITs to consider for the query. If not specified, all HITs for the Reviewer are considered ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ReviewableHITStatusSchema,
        Type.Any({
          description:
            ' Can be either <code>Reviewable</code> or <code>Reviewing</code>. Reviewable is the default value. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([PaginationTokenSchema, Type.Any({ description: 'Pagination Token' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ResultSizeSchema,
        Type.Any({ description: ' Limit the number of results returned. ' }),
      ]),
    ),
  },
  { ref: 'ListReviewableHITsRequest' },
)

export type ListReviewableHITsRequest = Static<typeof ListReviewableHITsRequestSchema>

export const WorkerBlockSchema = Type.Object(
  {
    WorkerId: Type.Optional(
      Type.Intersect([
        CustomerIdSchema,
        Type.Any({ description: ' The ID of the Worker who accepted the HIT.' }),
      ]),
    ),
    Reason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' A message explaining the reason the Worker was blocked. ' }),
      ]),
    ),
  },
  {
    ref: 'WorkerBlock',
    description:
      ' The WorkerBlock data structure represents a Worker who has been blocked. It has two elements: the WorkerId and the Reason for the block. ',
  },
)

export type WorkerBlock = Static<typeof WorkerBlockSchema>

export const WorkerBlockListSchema = Type.Array(WorkerBlockSchema, { ref: 'WorkerBlockList' })

export type WorkerBlockList = Static<typeof WorkerBlockListSchema>

export const ListWorkerBlocksResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(PaginationTokenSchema),
    NumResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The number of assignments on the page in the filtered results list, equivalent to the number of assignments returned by this call.',
        }),
      ]),
    ),
    WorkerBlocks: Type.Optional(
      Type.Intersect([
        WorkerBlockListSchema,
        Type.Any({
          description:
            ' The list of WorkerBlocks, containing the collection of Worker IDs and reasons for blocking.',
        }),
      ]),
    ),
  },
  { ref: 'ListWorkerBlocksResponse' },
)

export type ListWorkerBlocksResponse = Static<typeof ListWorkerBlocksResponseSchema>

export const ListWorkerBlocksRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([PaginationTokenSchema, Type.Any({ description: 'Pagination token' })]),
    ),
    MaxResults: Type.Optional(ResultSizeSchema),
  },
  { ref: 'ListWorkerBlocksRequest' },
)

export type ListWorkerBlocksRequest = Static<typeof ListWorkerBlocksRequestSchema>

export const QualificationListSchema = Type.Array(QualificationSchema, { ref: 'QualificationList' })

export type QualificationList = Static<typeof QualificationListSchema>

export const ListWorkersWithQualificationTypeResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(PaginationTokenSchema),
    NumResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The number of Qualifications on this page in the filtered results list, equivalent to the number of Qualifications being returned by this call.',
        }),
      ]),
    ),
    Qualifications: Type.Optional(
      Type.Intersect([
        QualificationListSchema,
        Type.Any({ description: ' The list of Qualification elements returned by this call. ' }),
      ]),
    ),
  },
  { ref: 'ListWorkersWithQualificationTypeResponse' },
)

export type ListWorkersWithQualificationTypeResponse = Static<
  typeof ListWorkersWithQualificationTypeResponseSchema
>

export const ListWorkersWithQualificationTypeRequestSchema = Type.Object(
  {
    QualificationTypeId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description: 'The ID of the Qualification type of the Qualifications to return.',
      }),
    ]),
    Status: Type.Optional(
      Type.Intersect([
        QualificationStatusSchema,
        Type.Any({
          description:
            ' The status of the Qualifications to return. Can be <code>Granted | Revoked</code>. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([PaginationTokenSchema, Type.Any({ description: 'Pagination Token' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ResultSizeSchema,
        Type.Any({ description: ' Limit the number of results returned. ' }),
      ]),
    ),
  },
  { ref: 'ListWorkersWithQualificationTypeRequest' },
)

export type ListWorkersWithQualificationTypeRequest = Static<
  typeof ListWorkersWithQualificationTypeRequestSchema
>

export const NotifyWorkersFailureCodeSchema = Type.Union(
  [Type.Literal('SoftFailure'), Type.Literal('HardFailure')],
  { ref: 'NotifyWorkersFailureCode' },
)

export type NotifyWorkersFailureCode = Static<typeof NotifyWorkersFailureCodeSchema>

export const NotifyWorkersFailureStatusSchema = Type.Object(
  {
    NotifyWorkersFailureCode: Type.Optional(
      Type.Intersect([
        NotifyWorkersFailureCodeSchema,
        Type.Any({ description: ' Encoded value for the failure type. ' }),
      ]),
    ),
    NotifyWorkersFailureMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: ' A message detailing the reason the Worker could not be notified. ',
        }),
      ]),
    ),
    WorkerId: Type.Optional(
      Type.Intersect([CustomerIdSchema, Type.Any({ description: ' The ID of the Worker.' })]),
    ),
  },
  {
    ref: 'NotifyWorkersFailureStatus',
    description:
      ' When MTurk encounters an issue with notifying the Workers you specified, it returns back this object with failure details. ',
  },
)

export type NotifyWorkersFailureStatus = Static<typeof NotifyWorkersFailureStatusSchema>

export const NotifyWorkersFailureStatusListSchema = Type.Array(NotifyWorkersFailureStatusSchema, {
  ref: 'NotifyWorkersFailureStatusList',
})

export type NotifyWorkersFailureStatusList = Static<typeof NotifyWorkersFailureStatusListSchema>

export const NotifyWorkersResponseSchema = Type.Object(
  {
    NotifyWorkersFailureStatuses: Type.Optional(
      Type.Intersect([
        NotifyWorkersFailureStatusListSchema,
        Type.Any({
          description:
            ' When MTurk sends notifications to the list of Workers, it returns back any failures it encounters in this list of NotifyWorkersFailureStatus objects. ',
        }),
      ]),
    ),
  },
  { ref: 'NotifyWorkersResponse' },
)

export type NotifyWorkersResponse = Static<typeof NotifyWorkersResponseSchema>

export const CustomerIdListSchema = Type.Array(CustomerIdSchema, { ref: 'CustomerIdList' })

export type CustomerIdList = Static<typeof CustomerIdListSchema>

export const NotifyWorkersRequestSchema = Type.Object(
  {
    Subject: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The subject line of the email message to send. Can include up to 200 characters.',
      }),
    ]),
    MessageText: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The text of the email message to send. Can include up to 4,096 characters',
      }),
    ]),
    WorkerIds: Type.Intersect([
      CustomerIdListSchema,
      Type.Any({
        description:
          'A list of Worker IDs you wish to notify. You can notify upto 100 Workers at a time.',
      }),
    ]),
  },
  { ref: 'NotifyWorkersRequest' },
)

export type NotifyWorkersRequest = Static<typeof NotifyWorkersRequestSchema>

export const RejectAssignmentResponseSchema = Type.Object({}, { ref: 'RejectAssignmentResponse' })

export type RejectAssignmentResponse = Static<typeof RejectAssignmentResponseSchema>

export const RejectAssignmentRequestSchema = Type.Object(
  {
    AssignmentId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          ' The ID of the assignment. The assignment must correspond to a HIT created by the Requester. ',
      }),
    ]),
    RequesterFeedback: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          ' A message for the Worker, which the Worker can see in the Status section of the web site. ',
      }),
    ]),
  },
  { ref: 'RejectAssignmentRequest' },
)

export type RejectAssignmentRequest = Static<typeof RejectAssignmentRequestSchema>

export const RejectQualificationRequestResponseSchema = Type.Object(
  {},
  { ref: 'RejectQualificationRequestResponse' },
)

export type RejectQualificationRequestResponse = Static<
  typeof RejectQualificationRequestResponseSchema
>

export const RejectQualificationRequestRequestSchema = Type.Object(
  {
    QualificationRequestId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          ' The ID of the Qualification request, as returned by the <code>ListQualificationRequests</code> operation. ',
      }),
    ]),
    Reason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A text message explaining why the request was rejected, to be shown to the Worker who made the request.',
        }),
      ]),
    ),
  },
  { ref: 'RejectQualificationRequestRequest' },
)

export type RejectQualificationRequestRequest = Static<
  typeof RejectQualificationRequestRequestSchema
>

export const SendBonusResponseSchema = Type.Object({}, { ref: 'SendBonusResponse' })

export type SendBonusResponse = Static<typeof SendBonusResponseSchema>

export const SendBonusRequestSchema = Type.Object(
  {
    WorkerId: Type.Intersect([
      CustomerIdSchema,
      Type.Any({ description: 'The ID of the Worker being paid the bonus.' }),
    ]),
    BonusAmount: Type.Intersect([
      CurrencyAmountSchema,
      Type.Any({
        description:
          ' The Bonus amount is a US Dollar amount specified using a string (for example, "5" represents $5.00 USD and "101.42" represents $101.42 USD). Do not include currency symbols or currency codes. ',
      }),
    ]),
    AssignmentId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: 'The ID of the assignment for which this bonus is paid.' }),
    ]),
    Reason: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A message that explains the reason for the bonus payment. The Worker receiving the bonus can see this message.',
      }),
    ]),
    UniqueRequestToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            'A unique identifier for this request, which allows you to retry the call on error without granting multiple bonuses. This is useful in cases such as network timeouts where it is unclear whether or not the call succeeded on the server. If the bonus already exists in the system from a previous call using the same UniqueRequestToken, subsequent calls will return an error with a message containing the request ID.',
        }),
      ]),
    ),
  },
  { ref: 'SendBonusRequest' },
)

export type SendBonusRequest = Static<typeof SendBonusRequestSchema>

export const SendTestEventNotificationResponseSchema = Type.Object(
  {},
  { ref: 'SendTestEventNotificationResponse' },
)

export type SendTestEventNotificationResponse = Static<
  typeof SendTestEventNotificationResponseSchema
>

export const NotificationTransportSchema = Type.Union(
  [Type.Literal('Email'), Type.Literal('SQS'), Type.Literal('SNS')],
  { ref: 'NotificationTransport' },
)

export type NotificationTransport = Static<typeof NotificationTransportSchema>

export const EventTypeSchema = Type.Union(
  [
    Type.Literal('AssignmentAccepted'),
    Type.Literal('AssignmentAbandoned'),
    Type.Literal('AssignmentReturned'),
    Type.Literal('AssignmentSubmitted'),
    Type.Literal('AssignmentRejected'),
    Type.Literal('AssignmentApproved'),
    Type.Literal('HITCreated'),
    Type.Literal('HITExpired'),
    Type.Literal('HITReviewable'),
    Type.Literal('HITExtended'),
    Type.Literal('HITDisposed'),
    Type.Literal('Ping'),
  ],
  { ref: 'EventType' },
)

export type EventType = Static<typeof EventTypeSchema>

export const EventTypeListSchema = Type.Array(EventTypeSchema, { ref: 'EventTypeList' })

export type EventTypeList = Static<typeof EventTypeListSchema>

export const NotificationSpecificationSchema = Type.Object(
  {
    Destination: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p> The target for notification messages. The Destination’s format is determined by the specified Transport: </p> <ul> <li> <p>When Transport is Email, the Destination is your email address.</p> </li> <li> <p>When Transport is SQS, the Destination is your queue URL.</p> </li> <li> <p>When Transport is SNS, the Destination is the ARN of your topic.</p> </li> </ul>',
      }),
    ]),
    Transport: Type.Intersect([
      NotificationTransportSchema,
      Type.Any({
        description:
          ' The method Amazon Mechanical Turk uses to send the notification. Valid Values: Email | SQS | SNS. ',
      }),
    ]),
    Version: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The version of the Notification API to use. Valid value is 2006-05-05.',
      }),
    ]),
    EventTypes: Type.Intersect([
      EventTypeListSchema,
      Type.Any({
        description:
          ' The list of events that should cause notifications to be sent. Valid Values: AssignmentAccepted | AssignmentAbandoned | AssignmentReturned | AssignmentSubmitted | AssignmentRejected | AssignmentApproved | HITCreated | HITExtended | HITDisposed | HITReviewable | HITExpired | Ping. The Ping event is only valid for the SendTestEventNotification operation. ',
      }),
    ]),
  },
  {
    ref: 'NotificationSpecification',
    description:
      'The NotificationSpecification data structure describes a HIT event notification for a HIT type.',
  },
)

export type NotificationSpecification = Static<typeof NotificationSpecificationSchema>

export const SendTestEventNotificationRequestSchema = Type.Object(
  {
    Notification: Type.Intersect([
      NotificationSpecificationSchema,
      Type.Any({
        description:
          ' The notification specification to test. This value is identical to the value you would provide to the UpdateNotificationSettings operation when you establish the notification specification for a HIT type. ',
      }),
    ]),
    TestEventType: Type.Intersect([
      EventTypeSchema,
      Type.Any({
        description:
          ' The event to simulate to test the notification specification. This event is included in the test message even if the notification specification does not include the event type. The notification specification does not filter out the test event. ',
      }),
    ]),
  },
  { ref: 'SendTestEventNotificationRequest' },
)

export type SendTestEventNotificationRequest = Static<typeof SendTestEventNotificationRequestSchema>

export const UpdateExpirationForHITResponseSchema = Type.Object(
  {},
  { ref: 'UpdateExpirationForHITResponse' },
)

export type UpdateExpirationForHITResponse = Static<typeof UpdateExpirationForHITResponseSchema>

export const UpdateExpirationForHITRequestSchema = Type.Object(
  {
    HITId: Type.Intersect([EntityIdSchema, Type.Any({ description: ' The HIT to update. ' })]),
    ExpireAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: ' The date and time at which you want the HIT to expire ' }),
    ]),
  },
  { ref: 'UpdateExpirationForHITRequest' },
)

export type UpdateExpirationForHITRequest = Static<typeof UpdateExpirationForHITRequestSchema>

export const UpdateHITReviewStatusResponseSchema = Type.Object(
  {},
  { ref: 'UpdateHITReviewStatusResponse' },
)

export type UpdateHITReviewStatusResponse = Static<typeof UpdateHITReviewStatusResponseSchema>

export const UpdateHITReviewStatusRequestSchema = Type.Object(
  {
    HITId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: ' The ID of the HIT to update. ' }),
    ]),
    Revert: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p> Specifies how to update the HIT status. Default is <code>False</code>. </p> <ul> <li> <p> Setting this to false will only transition a HIT from <code>Reviewable</code> to <code>Reviewing</code> </p> </li> <li> <p> Setting this to true will only transition a HIT from <code>Reviewing</code> to <code>Reviewable</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateHITReviewStatusRequest' },
)

export type UpdateHITReviewStatusRequest = Static<typeof UpdateHITReviewStatusRequestSchema>

export const UpdateHITTypeOfHITResponseSchema = Type.Object(
  {},
  { ref: 'UpdateHITTypeOfHITResponse' },
)

export type UpdateHITTypeOfHITResponse = Static<typeof UpdateHITTypeOfHITResponseSchema>

export const UpdateHITTypeOfHITRequestSchema = Type.Object(
  {
    HITId: Type.Intersect([EntityIdSchema, Type.Any({ description: 'The HIT to update.' })]),
    HITTypeId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: 'The ID of the new HIT type.' }),
    ]),
  },
  { ref: 'UpdateHITTypeOfHITRequest' },
)

export type UpdateHITTypeOfHITRequest = Static<typeof UpdateHITTypeOfHITRequestSchema>

export const UpdateNotificationSettingsResponseSchema = Type.Object(
  {},
  { ref: 'UpdateNotificationSettingsResponse' },
)

export type UpdateNotificationSettingsResponse = Static<
  typeof UpdateNotificationSettingsResponseSchema
>

export const UpdateNotificationSettingsRequestSchema = Type.Object(
  {
    HITTypeId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description: ' The ID of the HIT type whose notification specification is being updated. ',
      }),
    ]),
    Notification: Type.Optional(
      Type.Intersect([
        NotificationSpecificationSchema,
        Type.Any({ description: ' The notification specification for the HIT type. ' }),
      ]),
    ),
    Active: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' Specifies whether notifications are sent for HITs of this HIT type, according to the notification specification. You must specify either the Notification parameter or the Active parameter for the call to UpdateNotificationSettings to succeed. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateNotificationSettingsRequest' },
)

export type UpdateNotificationSettingsRequest = Static<
  typeof UpdateNotificationSettingsRequestSchema
>

export const UpdateQualificationTypeResponseSchema = Type.Object(
  {
    QualificationType: Type.Optional(
      Type.Intersect([
        QualificationTypeSchema,
        Type.Any({ description: ' Contains a QualificationType data structure.' }),
      ]),
    ),
  },
  { ref: 'UpdateQualificationTypeResponse' },
)

export type UpdateQualificationTypeResponse = Static<typeof UpdateQualificationTypeResponseSchema>

export const UpdateQualificationTypeRequestSchema = Type.Object(
  {
    QualificationTypeId: Type.Intersect([
      EntityIdSchema,
      Type.Any({ description: 'The ID of the Qualification type to update.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The new description of the Qualification type.' }),
      ]),
    ),
    QualificationTypeStatus: Type.Optional(
      Type.Intersect([
        QualificationTypeStatusSchema,
        Type.Any({ description: 'The new status of the Qualification type - Active | Inactive' }),
      ]),
    ),
    Test: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The questions for the Qualification test a Worker must answer correctly to obtain a Qualification of this type. If this parameter is specified, <code>TestDurationInSeconds</code> must also be specified.</p> <p>Constraints: Must not be longer than 65535 bytes. Must be a QuestionForm data structure. This parameter cannot be specified if AutoGranted is true.</p> <p>Constraints: None. If not specified, the Worker may request the Qualification without answering any questions.</p>',
        }),
      ]),
    ),
    AnswerKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The answers to the Qualification test specified in the Test parameter, in the form of an AnswerKey data structure.',
        }),
      ]),
    ),
    TestDurationInSeconds: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of seconds the Worker has to complete the Qualification test, starting from the time the Worker requests the Qualification.',
        }),
      ]),
    ),
    RetryDelayInSeconds: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The amount of time, in seconds, that Workers must wait after requesting a Qualification of the specified Qualification type before they can retry the Qualification request. It is not possible to disable retries for a Qualification type after it has been created with retries enabled. If you want to disable retries, you must dispose of the existing retry-enabled Qualification type using DisposeQualificationType and then create a new Qualification type with retries disabled using CreateQualificationType.',
        }),
      ]),
    ),
    AutoGranted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether requests for the Qualification type are granted immediately, without prompting the Worker with a Qualification test.</p> <p>Constraints: If the Test parameter is specified, this parameter cannot be true.</p>',
        }),
      ]),
    ),
    AutoGrantedValue: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The Qualification value to use for automatically granted Qualifications. This parameter is used only if the AutoGranted parameter is true.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateQualificationTypeRequest' },
)

export type UpdateQualificationTypeRequest = Static<typeof UpdateQualificationTypeRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
