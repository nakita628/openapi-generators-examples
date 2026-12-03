import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AcceptQualificationRequestResponseSchema = z.object({})

export type AcceptQualificationRequestResponse = z.infer<
  typeof AcceptQualificationRequestResponseSchema
>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const AcceptQualificationRequestRequestSchema = z.object({
  QualificationRequestId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Qualification request, as returned by the <code>GetQualificationRequests</code> operation.',
      }),
  ),
  IntegerValue: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            ' The value of the Qualification. You can omit this value if you are using the presence or absence of the Qualification as the basis for a HIT requirement. ',
        }),
    )
    .exactOptional(),
})

export type AcceptQualificationRequestRequest = z.infer<
  typeof AcceptQualificationRequestRequestSchema
>

export const ServiceFaultSchema = z.any()

export type ServiceFault = z.infer<typeof ServiceFaultSchema>

export const RequestErrorSchema = z.any()

export type RequestError = z.infer<typeof RequestErrorSchema>

export const ApproveAssignmentResponseSchema = z.object({})

export type ApproveAssignmentResponse = z.infer<typeof ApproveAssignmentResponseSchema>

export const EntityIdSchema = z
  .string()
  .regex(/^[A-Z0-9]+$/)
  .min(1)
  .max(64)

export type EntityId = z.infer<typeof EntityIdSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const ApproveAssignmentRequestSchema = z.object({
  AssignmentId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          ' The ID of the assignment. The assignment must correspond to a HIT created by the Requester. ',
      }),
  ),
  RequesterFeedback: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' A message for the Worker, which the Worker can see in the Status section of the web site. ',
        }),
    )
    .exactOptional(),
  OverrideRejection: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            ' A flag indicating that an assignment should be approved even if it was previously rejected. Defaults to <code>False</code>. ',
        }),
    )
    .exactOptional(),
})

export type ApproveAssignmentRequest = z.infer<typeof ApproveAssignmentRequestSchema>

export const AssociateQualificationWithWorkerResponseSchema = z.object({})

export type AssociateQualificationWithWorkerResponse = z.infer<
  typeof AssociateQualificationWithWorkerResponseSchema
>

export const CustomerIdSchema = z
  .string()
  .regex(/^A[A-Z0-9]+$/)
  .min(1)
  .max(64)

export type CustomerId = z.infer<typeof CustomerIdSchema>

export const AssociateQualificationWithWorkerRequestSchema = z.object({
  QualificationTypeId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the Qualification type to use for the assigned Qualification.',
      }),
  ),
  WorkerId: z.intersection(
    CustomerIdSchema,
    z
      .any()
      .meta({
        description:
          ' The ID of the Worker to whom the Qualification is being assigned. Worker IDs are included with submitted HIT assignments and Qualification requests. ',
      }),
  ),
  IntegerValue: z
    .intersection(
      IntegerSchema,
      z.any().meta({ description: 'The value of the Qualification to assign.' }),
    )
    .exactOptional(),
  SendNotification: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies whether to send a notification email message to the Worker saying that the qualification was assigned to the Worker. Note: this is true by default. ',
        }),
    )
    .exactOptional(),
})

export type AssociateQualificationWithWorkerRequest = z.infer<
  typeof AssociateQualificationWithWorkerRequestSchema
>

export const CreateAdditionalAssignmentsForHITResponseSchema = z.object({})

export type CreateAdditionalAssignmentsForHITResponse = z.infer<
  typeof CreateAdditionalAssignmentsForHITResponseSchema
>

export const IdempotencyTokenSchema = z.string().min(1).max(64)

export type IdempotencyToken = z.infer<typeof IdempotencyTokenSchema>

export const CreateAdditionalAssignmentsForHITRequestSchema = z.object({
  HITId: z.intersection(
    EntityIdSchema,
    z.any().meta({ description: 'The ID of the HIT to extend.' }),
  ),
  NumberOfAdditionalAssignments: z.intersection(
    IntegerSchema,
    z.any().meta({ description: 'The number of additional assignments to request for this HIT.' }),
  ),
  UniqueRequestToken: z
    .intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            ' A unique identifier for this request, which allows you to retry the call on error without extending the HIT multiple times. This is useful in cases such as network timeouts where it is unclear whether or not the call succeeded on the server. If the extend HIT already exists in the system from a previous call using the same <code>UniqueRequestToken</code>, subsequent calls will return an error with a message containing the request ID. ',
        }),
    )
    .exactOptional(),
})

export type CreateAdditionalAssignmentsForHITRequest = z.infer<
  typeof CreateAdditionalAssignmentsForHITRequestSchema
>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const HITStatusSchema = z.enum([
  'Assignable',
  'Unassignable',
  'Reviewable',
  'Reviewing',
  'Disposed',
])

export type HITStatus = z.infer<typeof HITStatusSchema>

export const CurrencyAmountSchema = z
  .string()
  .regex(/^[0-9]+(\.)?[0-9]{0,2}$/)
  .meta({ description: 'A string representing a currency amount.' })

export type CurrencyAmount = z.infer<typeof CurrencyAmountSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const ComparatorSchema = z.enum([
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

export type Comparator = z.infer<typeof ComparatorSchema>

export const IntegerListSchema = z.array(IntegerSchema)

export type IntegerList = z.infer<typeof IntegerListSchema>

export const CountryParametersSchema = z.string().length(2)

export type CountryParameters = z.infer<typeof CountryParametersSchema>

export const LocaleSchema = z
  .object({
    Country: z.intersection(
      CountryParametersSchema,
      z
        .any()
        .meta({
          description:
            ' The country of the locale. Must be a valid ISO 3166 country code. For example, the code US refers to the United States of America. ',
        }),
    ),
    Subdivision: z
      .intersection(
        CountryParametersSchema,
        z
          .any()
          .meta({
            description:
              'The state or subdivision of the locale. A valid ISO 3166-2 subdivision code. For example, the code WA refers to the state of Washington.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The Locale data structure represents a geographical region or location.' })

export type Locale = z.infer<typeof LocaleSchema>

export const LocaleListSchema = z.array(LocaleSchema)

export type LocaleList = z.infer<typeof LocaleListSchema>

export const HITAccessActionsSchema = z.enum([
  'Accept',
  'PreviewAndAccept',
  'DiscoverPreviewAndAccept',
])

export type HITAccessActions = z.infer<typeof HITAccessActionsSchema>

export const QualificationRequirementSchema = z
  .object({
    QualificationTypeId: z.intersection(
      StringSchema,
      z.any().meta({ description: ' The ID of the Qualification type for the requirement.' }),
    ),
    Comparator: z.intersection(
      ComparatorSchema,
      z
        .any()
        .meta({
          description:
            "The kind of comparison to make against a Qualification's value. You can compare a Qualification's value to an IntegerValue to see if it is LessThan, LessThanOrEqualTo, GreaterThan, GreaterThanOrEqualTo, EqualTo, or NotEqualTo the IntegerValue. You can compare it to a LocaleValue to see if it is EqualTo, or NotEqualTo the LocaleValue. You can check to see if the value is In or NotIn a set of IntegerValue or LocaleValue values. Lastly, a Qualification requirement can also test if a Qualification Exists or DoesNotExist in the user's profile, regardless of its value. ",
        }),
    ),
    IntegerValues: z
      .intersection(
        IntegerListSchema,
        z
          .any()
          .meta({
            description:
              " The integer value to compare against the Qualification's value. IntegerValue must not be present if Comparator is Exists or DoesNotExist. IntegerValue can only be used if the Qualification type has an integer value; it cannot be used with the Worker_Locale QualificationType ID. When performing a set comparison by using the In or the NotIn comparator, you can use up to 15 IntegerValue elements in a QualificationRequirement data structure. ",
          }),
      )
      .exactOptional(),
    LocaleValues: z
      .intersection(
        LocaleListSchema,
        z
          .any()
          .meta({
            description:
              " The locale value to compare against the Qualification's value. The local value must be a valid ISO 3166 country code or supports ISO 3166-2 subdivisions. LocaleValue can only be used with a Worker_Locale QualificationType ID. LocaleValue can only be used with the EqualTo, NotEqualTo, In, and NotIn comparators. You must only use a single LocaleValue element when using the EqualTo or NotEqualTo comparators. When performing a set comparison by using the In or the NotIn comparator, you can use up to 30 LocaleValue elements in a QualificationRequirement data structure. ",
          }),
      )
      .exactOptional(),
    RequiredToPreview: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              " DEPRECATED: Use the <code>ActionsGuarded</code> field instead. If RequiredToPreview is true, the question data for the HIT will not be shown when a Worker whose Qualifications do not meet this requirement tries to preview the HIT. That is, a Worker's Qualifications must meet all of the requirements for which RequiredToPreview is true in order to preview the HIT. If a Worker meets all of the requirements where RequiredToPreview is true (or if there are no such requirements), but does not meet all of the requirements for the HIT, the Worker will be allowed to preview the HIT's question data, but will not be allowed to accept and complete the HIT. The default is false. This should not be used in combination with the <code>ActionsGuarded</code> field. ",
            deprecated: true,
          }),
      )
      .exactOptional(),
    ActionsGuarded: z
      .intersection(
        HITAccessActionsSchema,
        z
          .any()
          .meta({
            description:
              ' Setting this attribute prevents Workers whose Qualifications do not meet this QualificationRequirement from taking the specified action. Valid arguments include "Accept" (Worker cannot accept the HIT, but can preview the HIT and see it in their search results), "PreviewAndAccept" (Worker cannot accept or preview the HIT, but can see the HIT in their search results), and "DiscoverPreviewAndAccept" (Worker cannot accept, preview, or see the HIT in their search results). It\'s possible for you to create a HIT with multiple QualificationRequirements (which can have different values for the ActionGuarded attribute). In this case, the Worker is only permitted to perform an action when they have met all QualificationRequirements guarding the action. The actions in the order of least restrictive to most restrictive are Discover, Preview and Accept. For example, if a Worker meets all QualificationRequirements that are set to DiscoverPreviewAndAccept, but do not meet all requirements that are set with PreviewAndAccept, then the Worker will be able to Discover, i.e. see the HIT in their search result, but will not be able to Preview or Accept the HIT. ActionsGuarded should not be used in combination with the <code>RequiredToPreview</code> field. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The QualificationRequirement data structure describes a Qualification that a Worker must have before the Worker is allowed to accept a HIT. A requirement may optionally state that a Worker must have the Qualification in order to preview the HIT, or see the HIT in search results. ',
  })

export type QualificationRequirement = z.infer<typeof QualificationRequirementSchema>

export const QualificationRequirementListSchema = z.array(QualificationRequirementSchema)

export type QualificationRequirementList = z.infer<typeof QualificationRequirementListSchema>

export const HITReviewStatusSchema = z.enum([
  'NotReviewed',
  'MarkedForReview',
  'ReviewedAppropriate',
  'ReviewedInappropriate',
])

export type HITReviewStatus = z.infer<typeof HITReviewStatusSchema>

export const HITSchema = z
  .object({
    HITId: z
      .intersection(
        EntityIdSchema,
        z.any().meta({ description: ' A unique identifier for the HIT.' }),
      )
      .exactOptional(),
    HITTypeId: z
      .intersection(
        EntityIdSchema,
        z.any().meta({ description: 'The ID of the HIT type of this HIT' }),
      )
      .exactOptional(),
    HITGroupId: z
      .intersection(
        EntityIdSchema,
        z.any().meta({ description: ' The ID of the HIT Group of this HIT.' }),
      )
      .exactOptional(),
    HITLayoutId: z
      .intersection(
        EntityIdSchema,
        z.any().meta({ description: ' The ID of the HIT Layout of this HIT.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The date and time the HIT was created.' }),
      )
      .exactOptional(),
    Title: z
      .intersection(StringSchema, z.any().meta({ description: ' The title of the HIT.' }))
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' A general description of the HIT.' }),
      )
      .exactOptional(),
    Question: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The data the Worker completing the HIT uses produce the results. This is either either a QuestionForm, HTMLQuestion or an ExternalQuestion data structure.',
          }),
      )
      .exactOptional(),
    Keywords: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' One or more words or phrases that describe the HIT, separated by commas. Search terms similar to the keywords of a HIT are more likely to have the HIT in the search results.',
          }),
      )
      .exactOptional(),
    HITStatus: z
      .intersection(
        HITStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the HIT and its assignments. Valid Values are Assignable | Unassignable | Reviewable | Reviewing | Disposed. ',
          }),
      )
      .exactOptional(),
    MaxAssignments: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of times the HIT can be accepted and completed before the HIT becomes unavailable. ',
          }),
      )
      .exactOptional(),
    Reward: CurrencyAmountSchema.exactOptional(),
    AutoApprovalDelayInSeconds: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time, in seconds, after the Worker submits an assignment for the HIT that the results are automatically approved by Amazon Mechanical Turk. This is the amount of time the Requester has to reject an assignment submitted by a Worker before the assignment is auto-approved and the Worker is paid. ',
          }),
      )
      .exactOptional(),
    Expiration: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time the HIT expires.' }),
      )
      .exactOptional(),
    AssignmentDurationInSeconds: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              ' The length of time, in seconds, that a Worker has to complete the HIT after accepting it.',
          }),
      )
      .exactOptional(),
    RequesterAnnotation: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An arbitrary data field the Requester who created the HIT can use. This field is visible only to the creator of the HIT.',
          }),
      )
      .exactOptional(),
    QualificationRequirements: z
      .intersection(
        QualificationRequirementListSchema,
        z
          .any()
          .meta({
            description:
              " Conditions that a Worker's Qualifications must meet in order to accept the HIT. A HIT can have between zero and ten Qualification requirements. All requirements must be met in order for a Worker to accept the HIT. Additionally, other actions can be restricted using the <code>ActionsGuarded</code> field on each <code>QualificationRequirement</code> structure. ",
          }),
      )
      .exactOptional(),
    HITReviewStatus: z
      .intersection(
        HITReviewStatusSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates the review status of the HIT. Valid Values are NotReviewed | MarkedForReview | ReviewedAppropriate | ReviewedInappropriate.',
          }),
      )
      .exactOptional(),
    NumberOfAssignmentsPending: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The number of assignments for this HIT that are being previewed or have been accepted by Workers, but have not yet been submitted, returned, or abandoned.',
          }),
      )
      .exactOptional(),
    NumberOfAssignmentsAvailable: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The number of assignments for this HIT that are available for Workers to accept.',
          }),
      )
      .exactOptional(),
    NumberOfAssignmentsCompleted: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The number of assignments for this HIT that have been approved or rejected.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The HIT data structure represents a single HIT, including all the information necessary for a Worker to accept and complete the HIT.',
  })

export type HIT = z.infer<typeof HITSchema>

export const CreateHITResponseSchema = z.object({
  HIT: z
    .intersection(
      HITSchema,
      z
        .any()
        .meta({
          description:
            ' Contains the newly created HIT data. For a description of the HIT data structure as it appears in responses, see the HIT Data Structure documentation. ',
        }),
    )
    .exactOptional(),
})

export type CreateHITResponse = z.infer<typeof CreateHITResponseSchema>

export const StringListSchema = z.array(StringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const ParameterMapEntrySchema = z
  .object({
    Key: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The QuestionID from the HIT that is used to identify which question requires Mechanical Turk to score as part of the ScoreMyKnownAnswers/2011-09-01 Review Policy. ',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              ' The list of answers to the question specified in the MapEntry Key element. The Worker must match all values in order for the answer to be scored correctly. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' This data structure is the data type for the AnswerKey parameter of the ScoreMyKnownAnswers/2011-09-01 Review Policy. ',
  })

export type ParameterMapEntry = z.infer<typeof ParameterMapEntrySchema>

export const ParameterMapEntryListSchema = z.array(ParameterMapEntrySchema)

export type ParameterMapEntryList = z.infer<typeof ParameterMapEntryListSchema>

export const PolicyParameterSchema = z
  .object({
    Key: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' Name of the parameter from the list of Review Polices. ' }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: ' The list of values of the Parameter' }),
      )
      .exactOptional(),
    MapEntries: z
      .intersection(
        ParameterMapEntryListSchema,
        z.any().meta({ description: ' List of ParameterMapEntry objects. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Name of the parameter from the Review policy. ' })

export type PolicyParameter = z.infer<typeof PolicyParameterSchema>

export const PolicyParameterListSchema = z.array(PolicyParameterSchema)

export type PolicyParameterList = z.infer<typeof PolicyParameterListSchema>

export const ReviewPolicySchema = z
  .object({
    PolicyName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' Name of a Review Policy: SimplePlurality/2011-09-01 or ScoreMyKnownAnswers/2011-09-01 ',
        }),
    ),
    Parameters: z
      .intersection(
        PolicyParameterListSchema,
        z.any().meta({ description: 'Name of the parameter from the Review policy.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' HIT Review Policy data structures represent HIT review policies, which you specify when you create a HIT. ',
  })

export type ReviewPolicy = z.infer<typeof ReviewPolicySchema>

export const HITLayoutParameterSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: ' The name of the parameter in the HITLayout. ' }),
    ),
    Value: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The value substituted for the parameter referenced in the HITLayout. ',
        }),
    ),
  })
  .meta({
    description:
      ' The HITLayoutParameter data structure defines parameter values used with a HITLayout. A HITLayout is a reusable Amazon Mechanical Turk project template used to provide Human Intelligence Task (HIT) question data for CreateHIT. ',
  })

export type HITLayoutParameter = z.infer<typeof HITLayoutParameterSchema>

export const HITLayoutParameterListSchema = z.array(HITLayoutParameterSchema)

export type HITLayoutParameterList = z.infer<typeof HITLayoutParameterListSchema>

export const CreateHITRequestSchema = z.object({
  MaxAssignments: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            ' The number of times the HIT can be accepted and completed before the HIT becomes unavailable. ',
        }),
    )
    .exactOptional(),
  AutoApprovalDelayInSeconds: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            ' The number of seconds after an assignment for the HIT has been submitted, after which the assignment is considered Approved automatically unless the Requester explicitly rejects it. ',
        }),
    )
    .exactOptional(),
  LifetimeInSeconds: z.intersection(
    LongSchema,
    z
      .any()
      .meta({
        description:
          ' An amount of time, in seconds, after which the HIT is no longer available for users to accept. After the lifetime of the HIT elapses, the HIT no longer appears in HIT searches, even if not all of the assignments for the HIT have been accepted. ',
      }),
  ),
  AssignmentDurationInSeconds: z.intersection(
    LongSchema,
    z
      .any()
      .meta({
        description:
          ' The amount of time, in seconds, that a Worker has to complete the HIT after accepting it. If a Worker does not complete the assignment within the specified duration, the assignment is considered abandoned. If the HIT is still active (that is, its lifetime has not elapsed), the assignment becomes available for other users to find and accept. ',
      }),
  ),
  Reward: z.intersection(
    CurrencyAmountSchema,
    z
      .any()
      .meta({
        description:
          ' The amount of money the Requester will pay a Worker for successfully completing the HIT. ',
      }),
  ),
  Title: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          ' The title of the HIT. A title should be short and descriptive about the kind of task the HIT contains. On the Amazon Mechanical Turk web site, the HIT title appears in search results, and everywhere the HIT is mentioned. ',
      }),
  ),
  Keywords: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' One or more words or phrases that describe the HIT, separated by commas. These words are used in searches to find HITs. ',
        }),
    )
    .exactOptional(),
  Description: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          ' A general description of the HIT. A description includes detailed information about the kind of task the HIT contains. On the Amazon Mechanical Turk web site, the HIT description appears in the expanded view of search results, and in the HIT and assignment screens. A good description gives the user enough information to evaluate the HIT before accepting it. ',
      }),
  ),
  Question: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p> The data the person completing the HIT uses to produce the results. </p> <p> Constraints: Must be a QuestionForm data structure, an ExternalQuestion data structure, or an HTMLQuestion data structure. The XML question data must not be larger than 64 kilobytes (65,535 bytes) in size, including whitespace. </p> <p>Either a Question parameter or a HITLayoutId parameter must be provided.</p>',
        }),
    )
    .exactOptional(),
  RequesterAnnotation: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p> An arbitrary data field. The RequesterAnnotation parameter lets your application attach arbitrary data to the HIT for tracking purposes. For example, this parameter could be an identifier internal to the Requester's application that corresponds with the HIT. </p> <p> The RequesterAnnotation parameter for a HIT is only visible to the Requester who created the HIT. It is not shown to the Worker, or any other Requester. </p> <p> The RequesterAnnotation parameter may be different for each HIT you submit. It does not affect how your HITs are grouped. </p>",
        }),
    )
    .exactOptional(),
  QualificationRequirements: z
    .intersection(
      QualificationRequirementListSchema,
      z
        .any()
        .meta({
          description:
            " Conditions that a Worker's Qualifications must meet in order to accept the HIT. A HIT can have between zero and ten Qualification requirements. All requirements must be met in order for a Worker to accept the HIT. Additionally, other actions can be restricted using the <code>ActionsGuarded</code> field on each <code>QualificationRequirement</code> structure. ",
        }),
    )
    .exactOptional(),
  UniqueRequestToken: z
    .intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p> A unique identifier for this request which allows you to retry the call on error without creating duplicate HITs. This is useful in cases such as network timeouts where it is unclear whether or not the call succeeded on the server. If the HIT already exists in the system from a previous call using the same UniqueRequestToken, subsequent calls will return a AWS.MechanicalTurk.HitAlreadyExists error with a message containing the HITId. </p> <note> <p> Note: It is your responsibility to ensure uniqueness of the token. The unique token expires after 24 hours. Subsequent calls using the same UniqueRequestToken made after the 24 hour limit could create duplicate HITs. </p> </note>',
        }),
    )
    .exactOptional(),
  AssignmentReviewPolicy: z
    .intersection(
      ReviewPolicySchema,
      z
        .any()
        .meta({
          description:
            ' The Assignment-level Review Policy applies to the assignments under the HIT. You can specify for Mechanical Turk to take various actions based on the policy. ',
        }),
    )
    .exactOptional(),
  HITReviewPolicy: z
    .intersection(
      ReviewPolicySchema,
      z
        .any()
        .meta({
          description:
            ' The HIT-level Review Policy applies to the HIT. You can specify for Mechanical Turk to take various actions based on the policy. ',
        }),
    )
    .exactOptional(),
  HITLayoutId: z
    .intersection(
      EntityIdSchema,
      z
        .any()
        .meta({
          description:
            '<p> The HITLayoutId allows you to use a pre-existing HIT design with placeholder values and create an additional HIT by providing those values as HITLayoutParameters. </p> <p> Constraints: Either a Question parameter or a HITLayoutId parameter must be provided. </p>',
        }),
    )
    .exactOptional(),
  HITLayoutParameters: z
    .intersection(
      HITLayoutParameterListSchema,
      z
        .any()
        .meta({
          description:
            ' If the HITLayoutId is provided, any placeholder values must be filled in with values using the HITLayoutParameter structure. For more information, see HITLayout. ',
        }),
    )
    .exactOptional(),
})

export type CreateHITRequest = z.infer<typeof CreateHITRequestSchema>

export const CreateHITTypeResponseSchema = z.object({
  HITTypeId: z
    .intersection(
      EntityIdSchema,
      z.any().meta({ description: ' The ID of the newly registered HIT type.' }),
    )
    .exactOptional(),
})

export type CreateHITTypeResponse = z.infer<typeof CreateHITTypeResponseSchema>

export const CreateHITTypeRequestSchema = z.object({
  AutoApprovalDelayInSeconds: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            ' The number of seconds after an assignment for the HIT has been submitted, after which the assignment is considered Approved automatically unless the Requester explicitly rejects it. ',
        }),
    )
    .exactOptional(),
  AssignmentDurationInSeconds: z.intersection(
    LongSchema,
    z
      .any()
      .meta({
        description:
          ' The amount of time, in seconds, that a Worker has to complete the HIT after accepting it. If a Worker does not complete the assignment within the specified duration, the assignment is considered abandoned. If the HIT is still active (that is, its lifetime has not elapsed), the assignment becomes available for other users to find and accept. ',
      }),
  ),
  Reward: z.intersection(
    CurrencyAmountSchema,
    z
      .any()
      .meta({
        description:
          ' The amount of money the Requester will pay a Worker for successfully completing the HIT. ',
      }),
  ),
  Title: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          ' The title of the HIT. A title should be short and descriptive about the kind of task the HIT contains. On the Amazon Mechanical Turk web site, the HIT title appears in search results, and everywhere the HIT is mentioned. ',
      }),
  ),
  Keywords: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' One or more words or phrases that describe the HIT, separated by commas. These words are used in searches to find HITs. ',
        }),
    )
    .exactOptional(),
  Description: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          ' A general description of the HIT. A description includes detailed information about the kind of task the HIT contains. On the Amazon Mechanical Turk web site, the HIT description appears in the expanded view of search results, and in the HIT and assignment screens. A good description gives the user enough information to evaluate the HIT before accepting it. ',
      }),
  ),
  QualificationRequirements: z
    .intersection(
      QualificationRequirementListSchema,
      z
        .any()
        .meta({
          description:
            " Conditions that a Worker's Qualifications must meet in order to accept the HIT. A HIT can have between zero and ten Qualification requirements. All requirements must be met in order for a Worker to accept the HIT. Additionally, other actions can be restricted using the <code>ActionsGuarded</code> field on each <code>QualificationRequirement</code> structure. ",
        }),
    )
    .exactOptional(),
})

export type CreateHITTypeRequest = z.infer<typeof CreateHITTypeRequestSchema>

export const CreateHITWithHITTypeResponseSchema = z.object({
  HIT: z
    .intersection(
      HITSchema,
      z
        .any()
        .meta({
          description:
            ' Contains the newly created HIT data. For a description of the HIT data structure as it appears in responses, see the HIT Data Structure documentation. ',
        }),
    )
    .exactOptional(),
})

export type CreateHITWithHITTypeResponse = z.infer<typeof CreateHITWithHITTypeResponseSchema>

export const CreateHITWithHITTypeRequestSchema = z.object({
  HITTypeId: z.intersection(
    EntityIdSchema,
    z.any().meta({ description: 'The HIT type ID you want to create this HIT with.' }),
  ),
  MaxAssignments: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            ' The number of times the HIT can be accepted and completed before the HIT becomes unavailable. ',
        }),
    )
    .exactOptional(),
  LifetimeInSeconds: z.intersection(
    LongSchema,
    z
      .any()
      .meta({
        description:
          ' An amount of time, in seconds, after which the HIT is no longer available for users to accept. After the lifetime of the HIT elapses, the HIT no longer appears in HIT searches, even if not all of the assignments for the HIT have been accepted. ',
      }),
  ),
  Question: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p> The data the person completing the HIT uses to produce the results. </p> <p> Constraints: Must be a QuestionForm data structure, an ExternalQuestion data structure, or an HTMLQuestion data structure. The XML question data must not be larger than 64 kilobytes (65,535 bytes) in size, including whitespace. </p> <p>Either a Question parameter or a HITLayoutId parameter must be provided.</p>',
        }),
    )
    .exactOptional(),
  RequesterAnnotation: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p> An arbitrary data field. The RequesterAnnotation parameter lets your application attach arbitrary data to the HIT for tracking purposes. For example, this parameter could be an identifier internal to the Requester's application that corresponds with the HIT. </p> <p> The RequesterAnnotation parameter for a HIT is only visible to the Requester who created the HIT. It is not shown to the Worker, or any other Requester. </p> <p> The RequesterAnnotation parameter may be different for each HIT you submit. It does not affect how your HITs are grouped. </p>",
        }),
    )
    .exactOptional(),
  UniqueRequestToken: z
    .intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p> A unique identifier for this request which allows you to retry the call on error without creating duplicate HITs. This is useful in cases such as network timeouts where it is unclear whether or not the call succeeded on the server. If the HIT already exists in the system from a previous call using the same UniqueRequestToken, subsequent calls will return a AWS.MechanicalTurk.HitAlreadyExists error with a message containing the HITId. </p> <note> <p> Note: It is your responsibility to ensure uniqueness of the token. The unique token expires after 24 hours. Subsequent calls using the same UniqueRequestToken made after the 24 hour limit could create duplicate HITs. </p> </note>',
        }),
    )
    .exactOptional(),
  AssignmentReviewPolicy: z
    .intersection(
      ReviewPolicySchema,
      z
        .any()
        .meta({
          description:
            ' The Assignment-level Review Policy applies to the assignments under the HIT. You can specify for Mechanical Turk to take various actions based on the policy. ',
        }),
    )
    .exactOptional(),
  HITReviewPolicy: z
    .intersection(
      ReviewPolicySchema,
      z
        .any()
        .meta({
          description:
            ' The HIT-level Review Policy applies to the HIT. You can specify for Mechanical Turk to take various actions based on the policy. ',
        }),
    )
    .exactOptional(),
  HITLayoutId: z
    .intersection(
      EntityIdSchema,
      z
        .any()
        .meta({
          description:
            '<p> The HITLayoutId allows you to use a pre-existing HIT design with placeholder values and create an additional HIT by providing those values as HITLayoutParameters. </p> <p> Constraints: Either a Question parameter or a HITLayoutId parameter must be provided. </p>',
        }),
    )
    .exactOptional(),
  HITLayoutParameters: z
    .intersection(
      HITLayoutParameterListSchema,
      z
        .any()
        .meta({
          description:
            ' If the HITLayoutId is provided, any placeholder values must be filled in with values using the HITLayoutParameter structure. For more information, see HITLayout. ',
        }),
    )
    .exactOptional(),
})

export type CreateHITWithHITTypeRequest = z.infer<typeof CreateHITWithHITTypeRequestSchema>

export const QualificationTypeStatusSchema = z.enum(['Active', 'Inactive'])

export type QualificationTypeStatus = z.infer<typeof QualificationTypeStatusSchema>

export const QualificationTypeSchema = z
  .object({
    QualificationTypeId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              ' A unique identifier for the Qualification type. A Qualification type is given a Qualification type ID when you call the CreateQualificationType operation. ',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The date and time the Qualification type was created. ' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The name of the Qualification type. The type name is used to identify the type, and to find the type using a Qualification type search. ',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' A long description for the Qualification type. ' }),
      )
      .exactOptional(),
    Keywords: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' One or more words or phrases that describe theQualification type, separated by commas. The Keywords make the type easier to find using a search. ',
          }),
      )
      .exactOptional(),
    QualificationTypeStatus: z
      .intersection(
        QualificationTypeStatusSchema,
        z
          .any()
          .meta({
            description:
              " The status of the Qualification type. A Qualification type's status determines if users can apply to receive a Qualification of this type, and if HITs can be created with requirements based on this type. Valid values are Active | Inactive. ",
          }),
      )
      .exactOptional(),
    Test: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The questions for a Qualification test associated with this Qualification type that a user can take to obtain a Qualification of this type. This parameter must be specified if AnswerKey is present. A Qualification type cannot have both a specified Test parameter and an AutoGranted value of true. ',
          }),
      )
      .exactOptional(),
    TestDurationInSeconds: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              ' The amount of time, in seconds, given to a Worker to complete the Qualification test, beginning from the time the Worker requests the Qualification. ',
          }),
      )
      .exactOptional(),
    AnswerKey: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The answers to the Qualification test specified in the Test parameter.',
          }),
      )
      .exactOptional(),
    RetryDelayInSeconds: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              ' The amount of time, in seconds, Workers must wait after taking the Qualification test before they can take it again. Workers can take a Qualification test multiple times if they were not granted the Qualification from a previous attempt, or if the test offers a gradient score and they want a better score. If not specified, retries are disabled and Workers can request a Qualification only once. ',
          }),
      )
      .exactOptional(),
    IsRequestable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies whether the Qualification type is one that a user can request through the Amazon Mechanical Turk web site, such as by taking a Qualification test. This value is False for Qualifications assigned automatically by the system. Valid values are True | False. ',
          }),
      )
      .exactOptional(),
    AutoGranted: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies that requests for the Qualification type are granted immediately, without prompting the Worker with a Qualification test. Valid values are True | False.',
          }),
      )
      .exactOptional(),
    AutoGrantedValue: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The Qualification integer value to use for automatically granted Qualifications, if AutoGranted is true. This is 1 by default. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The QualificationType data structure represents a Qualification type, a description of a property of a Worker that must match the requirements of a HIT for the Worker to be able to accept the HIT. The type also describes how a Worker can obtain a Qualification of that type, such as through a Qualification test. ',
  })

export type QualificationType = z.infer<typeof QualificationTypeSchema>

export const CreateQualificationTypeResponseSchema = z.object({
  QualificationType: z
    .intersection(
      QualificationTypeSchema,
      z
        .any()
        .meta({
          description:
            'The created Qualification type, returned as a QualificationType data structure.',
        }),
    )
    .exactOptional(),
})

export type CreateQualificationTypeResponse = z.infer<typeof CreateQualificationTypeResponseSchema>

export const CreateQualificationTypeRequestSchema = z.object({
  Name: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          ' The name you give to the Qualification type. The type name is used to represent the Qualification to Workers, and to find the type using a Qualification type search. It must be unique across all of your Qualification types.',
      }),
  ),
  Keywords: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'One or more words or phrases that describe the Qualification type, separated by commas. The keywords of a type make the type easier to find during a search.',
        }),
    )
    .exactOptional(),
  Description: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'A long description for the Qualification type. On the Amazon Mechanical Turk website, the long description is displayed when a Worker examines a Qualification type.',
      }),
  ),
  QualificationTypeStatus: z.intersection(
    QualificationTypeStatusSchema,
    z
      .any()
      .meta({
        description:
          '<p>The initial status of the Qualification type.</p> <p>Constraints: Valid values are: Active | Inactive</p>',
      }),
  ),
  RetryDelayInSeconds: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of seconds that a Worker must wait after requesting a Qualification of the Qualification type before the worker can retry the Qualification request.</p> <p>Constraints: None. If not specified, retries are disabled and Workers can request a Qualification of this type only once, even if the Worker has not been granted the Qualification. It is not possible to disable retries for a Qualification type after it has been created with retries enabled. If you want to disable retries, you must delete existing retry-enabled Qualification type and then create a new Qualification type with retries disabled.</p>',
        }),
    )
    .exactOptional(),
  Test: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p> The questions for the Qualification test a Worker must answer correctly to obtain a Qualification of this type. If this parameter is specified, <code>TestDurationInSeconds</code> must also be specified. </p> <p>Constraints: Must not be longer than 65535 bytes. Must be a QuestionForm data structure. This parameter cannot be specified if AutoGranted is true.</p> <p>Constraints: None. If not specified, the Worker may request the Qualification without answering any questions.</p>',
        }),
    )
    .exactOptional(),
  AnswerKey: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The answers to the Qualification test specified in the Test parameter, in the form of an AnswerKey data structure.</p> <p>Constraints: Must not be longer than 65535 bytes.</p> <p>Constraints: None. If not specified, you must process Qualification requests manually.</p>',
        }),
    )
    .exactOptional(),
  TestDurationInSeconds: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The number of seconds the Worker has to complete the Qualification test, starting from the time the Worker requests the Qualification.',
        }),
    )
    .exactOptional(),
  AutoGranted: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies whether requests for the Qualification type are granted immediately, without prompting the Worker with a Qualification test.</p> <p>Constraints: If the Test parameter is specified, this parameter cannot be true.</p>',
        }),
    )
    .exactOptional(),
  AutoGrantedValue: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The Qualification value to use for automatically granted Qualifications. This parameter is used only if the AutoGranted parameter is true.',
        }),
    )
    .exactOptional(),
})

export type CreateQualificationTypeRequest = z.infer<typeof CreateQualificationTypeRequestSchema>

export const CreateWorkerBlockResponseSchema = z.object({})

export type CreateWorkerBlockResponse = z.infer<typeof CreateWorkerBlockResponseSchema>

export const CreateWorkerBlockRequestSchema = z.object({
  WorkerId: z.intersection(
    CustomerIdSchema,
    z.any().meta({ description: 'The ID of the Worker to block.' }),
  ),
  Reason: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'A message explaining the reason for blocking the Worker. This parameter enables you to keep track of your Workers. The Worker does not see this message.',
      }),
  ),
})

export type CreateWorkerBlockRequest = z.infer<typeof CreateWorkerBlockRequestSchema>

export const DeleteHITResponseSchema = z.object({})

export type DeleteHITResponse = z.infer<typeof DeleteHITResponseSchema>

export const DeleteHITRequestSchema = z.object({
  HITId: z.intersection(
    EntityIdSchema,
    z.any().meta({ description: 'The ID of the HIT to be deleted.' }),
  ),
})

export type DeleteHITRequest = z.infer<typeof DeleteHITRequestSchema>

export const DeleteQualificationTypeResponseSchema = z.object({})

export type DeleteQualificationTypeResponse = z.infer<typeof DeleteQualificationTypeResponseSchema>

export const DeleteQualificationTypeRequestSchema = z.object({
  QualificationTypeId: z.intersection(
    EntityIdSchema,
    z.any().meta({ description: 'The ID of the QualificationType to dispose.' }),
  ),
})

export type DeleteQualificationTypeRequest = z.infer<typeof DeleteQualificationTypeRequestSchema>

export const DeleteWorkerBlockResponseSchema = z.object({})

export type DeleteWorkerBlockResponse = z.infer<typeof DeleteWorkerBlockResponseSchema>

export const DeleteWorkerBlockRequestSchema = z.object({
  WorkerId: z.intersection(
    CustomerIdSchema,
    z.any().meta({ description: 'The ID of the Worker to unblock.' }),
  ),
  Reason: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A message that explains the reason for unblocking the Worker. The Worker does not see this message.',
        }),
    )
    .exactOptional(),
})

export type DeleteWorkerBlockRequest = z.infer<typeof DeleteWorkerBlockRequestSchema>

export const DisassociateQualificationFromWorkerResponseSchema = z.object({})

export type DisassociateQualificationFromWorkerResponse = z.infer<
  typeof DisassociateQualificationFromWorkerResponseSchema
>

export const DisassociateQualificationFromWorkerRequestSchema = z.object({
  WorkerId: z.intersection(
    CustomerIdSchema,
    z
      .any()
      .meta({ description: 'The ID of the Worker who possesses the Qualification to be revoked.' }),
  ),
  QualificationTypeId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the Qualification type of the Qualification to be revoked.',
      }),
  ),
  Reason: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A text message that explains why the Qualification was revoked. The user who had the Qualification sees this message.',
        }),
    )
    .exactOptional(),
})

export type DisassociateQualificationFromWorkerRequest = z.infer<
  typeof DisassociateQualificationFromWorkerRequestSchema
>

export const GetAccountBalanceResponseSchema = z.object({
  AvailableBalance: CurrencyAmountSchema.exactOptional(),
  OnHoldBalance: CurrencyAmountSchema.exactOptional(),
})

export type GetAccountBalanceResponse = z.infer<typeof GetAccountBalanceResponseSchema>

export const GetAccountBalanceRequestSchema = z.object({})

export type GetAccountBalanceRequest = z.infer<typeof GetAccountBalanceRequestSchema>

export const AssignmentStatusSchema = z.enum(['Submitted', 'Approved', 'Rejected'])

export type AssignmentStatus = z.infer<typeof AssignmentStatusSchema>

export const AssignmentSchema = z
  .object({
    AssignmentId: z
      .intersection(
        EntityIdSchema,
        z.any().meta({ description: ' A unique identifier for the assignment.' }),
      )
      .exactOptional(),
    WorkerId: z
      .intersection(
        CustomerIdSchema,
        z.any().meta({ description: ' The ID of the Worker who accepted the HIT.' }),
      )
      .exactOptional(),
    HITId: z
      .intersection(EntityIdSchema, z.any().meta({ description: ' The ID of the HIT.' }))
      .exactOptional(),
    AssignmentStatus: z
      .intersection(
        AssignmentStatusSchema,
        z.any().meta({ description: ' The status of the assignment.' }),
      )
      .exactOptional(),
    AutoApprovalTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' If results have been submitted, AutoApprovalTime is the date and time the results of the assignment results are considered Approved automatically if they have not already been explicitly approved or rejected by the Requester. This value is derived from the auto-approval delay specified by the Requester in the HIT. This value is omitted from the assignment if the Worker has not yet submitted results.',
          }),
      )
      .exactOptional(),
    AcceptTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The date and time the Worker accepted the assignment.' }),
      )
      .exactOptional(),
    SubmitTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' If the Worker has submitted results, SubmitTime is the date and time the assignment was submitted. This value is omitted from the assignment if the Worker has not yet submitted results.',
          }),
      )
      .exactOptional(),
    ApprovalTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' If the Worker has submitted results and the Requester has approved the results, ApprovalTime is the date and time the Requester approved the results. This value is omitted from the assignment if the Requester has not yet approved the results.',
          }),
      )
      .exactOptional(),
    RejectionTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' If the Worker has submitted results and the Requester has rejected the results, RejectionTime is the date and time the Requester rejected the results.',
          }),
      )
      .exactOptional(),
    Deadline: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' The date and time of the deadline for the assignment. This value is derived from the deadline specification for the HIT and the date and time the Worker accepted the HIT.',
          }),
      )
      .exactOptional(),
    Answer: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              " The Worker's answers submitted for the HIT contained in a QuestionFormAnswers document, if the Worker provides an answer. If the Worker does not provide any answers, Answer may contain a QuestionFormAnswers document, or Answer may be empty.",
          }),
      )
      .exactOptional(),
    RequesterFeedback: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The feedback string included with the call to the ApproveAssignment operation or the RejectAssignment operation, if the Requester approved or rejected the assignment and specified feedback.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      " The Assignment data structure represents a single assignment of a HIT to a Worker. The assignment tracks the Worker's efforts to complete the HIT, and contains the results for later retrieval. ",
  })

export type Assignment = z.infer<typeof AssignmentSchema>

export const GetAssignmentResponseSchema = z.object({
  Assignment: z
    .intersection(
      AssignmentSchema,
      z
        .any()
        .meta({ description: ' The assignment. The response includes one Assignment element. ' }),
    )
    .exactOptional(),
  HIT: z
    .intersection(
      HITSchema,
      z
        .any()
        .meta({
          description:
            ' The HIT associated with this assignment. The response includes one HIT element.',
        }),
    )
    .exactOptional(),
})

export type GetAssignmentResponse = z.infer<typeof GetAssignmentResponseSchema>

export const GetAssignmentRequestSchema = z.object({
  AssignmentId: z.intersection(
    EntityIdSchema,
    z.any().meta({ description: 'The ID of the Assignment to be retrieved.' }),
  ),
})

export type GetAssignmentRequest = z.infer<typeof GetAssignmentRequestSchema>

export const GetFileUploadURLResponseSchema = z.object({
  FileUploadURL: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: ' A temporary URL for the file that the Worker uploaded for the answer. ',
        }),
    )
    .exactOptional(),
})

export type GetFileUploadURLResponse = z.infer<typeof GetFileUploadURLResponseSchema>

export const GetFileUploadURLRequestSchema = z.object({
  AssignmentId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the assignment that contains the question with a FileUploadAnswer.',
      }),
  ),
  QuestionIdentifier: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the question with a FileUploadAnswer, as specified in the QuestionForm of the HIT.',
      }),
  ),
})

export type GetFileUploadURLRequest = z.infer<typeof GetFileUploadURLRequestSchema>

export const GetHITResponseSchema = z.object({
  HIT: z
    .intersection(HITSchema, z.any().meta({ description: ' Contains the requested HIT data.' }))
    .exactOptional(),
})

export type GetHITResponse = z.infer<typeof GetHITResponseSchema>

export const GetHITRequestSchema = z.object({
  HITId: z.intersection(
    EntityIdSchema,
    z.any().meta({ description: 'The ID of the HIT to be retrieved.' }),
  ),
})

export type GetHITRequest = z.infer<typeof GetHITRequestSchema>

export const QualificationStatusSchema = z.enum(['Granted', 'Revoked'])

export type QualificationStatus = z.infer<typeof QualificationStatusSchema>

export const QualificationSchema = z
  .object({
    QualificationTypeId: z
      .intersection(
        EntityIdSchema,
        z.any().meta({ description: ' The ID of the Qualification type for the Qualification.' }),
      )
      .exactOptional(),
    WorkerId: z
      .intersection(
        CustomerIdSchema,
        z.any().meta({ description: ' The ID of the Worker who possesses the Qualification. ' }),
      )
      .exactOptional(),
    GrantTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              " The date and time the Qualification was granted to the Worker. If the Worker's Qualification was revoked, and then re-granted based on a new Qualification request, GrantTime is the date and time of the last call to the AcceptQualificationRequest operation.",
          }),
      )
      .exactOptional(),
    IntegerValue: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              ' The value (score) of the Qualification, if the Qualification has an integer value.',
          }),
      )
      .exactOptional(),
    LocaleValue: LocaleSchema.exactOptional(),
    Status: z
      .intersection(
        QualificationStatusSchema,
        z
          .any()
          .meta({
            description: ' The status of the Qualification. Valid values are Granted | Revoked.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Qualification data structure represents a Qualification assigned to a user, including the Qualification type and the value (score).',
  })

export type Qualification = z.infer<typeof QualificationSchema>

export const GetQualificationScoreResponseSchema = z.object({
  Qualification: z
    .intersection(
      QualificationSchema,
      z
        .any()
        .meta({
          description:
            ' The Qualification data structure of the Qualification assigned to a user, including the Qualification type and the value (score). ',
        }),
    )
    .exactOptional(),
})

export type GetQualificationScoreResponse = z.infer<typeof GetQualificationScoreResponseSchema>

export const GetQualificationScoreRequestSchema = z.object({
  QualificationTypeId: z.intersection(
    EntityIdSchema,
    z.any().meta({ description: 'The ID of the QualificationType.' }),
  ),
  WorkerId: z.intersection(
    CustomerIdSchema,
    z.any().meta({ description: 'The ID of the Worker whose Qualification is being updated.' }),
  ),
})

export type GetQualificationScoreRequest = z.infer<typeof GetQualificationScoreRequestSchema>

export const GetQualificationTypeResponseSchema = z.object({
  QualificationType: z
    .intersection(
      QualificationTypeSchema,
      z.any().meta({ description: ' The returned Qualification Type' }),
    )
    .exactOptional(),
})

export type GetQualificationTypeResponse = z.infer<typeof GetQualificationTypeResponseSchema>

export const GetQualificationTypeRequestSchema = z.object({
  QualificationTypeId: z.intersection(
    EntityIdSchema,
    z.any().meta({ description: 'The ID of the QualificationType.' }),
  ),
})

export type GetQualificationTypeRequest = z.infer<typeof GetQualificationTypeRequestSchema>

export const PaginationTokenSchema = z
  .string()
  .min(1)
  .max(255)
  .meta({
    description:
      'If the previous response was incomplete (because there is more data to retrieve), Amazon Mechanical Turk returns a pagination token in the response. You can use this pagination token to retrieve the next set of results. ',
  })

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const AssignmentListSchema = z.array(AssignmentSchema)

export type AssignmentList = z.infer<typeof AssignmentListSchema>

export const ListAssignmentsForHITResponseSchema = z.object({
  NextToken: PaginationTokenSchema.exactOptional(),
  NumResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            ' The number of assignments on the page in the filtered results list, equivalent to the number of assignments returned by this call.',
        }),
    )
    .exactOptional(),
  Assignments: z
    .intersection(
      AssignmentListSchema,
      z
        .any()
        .meta({
          description: ' The collection of Assignment data structures returned by this call.',
        }),
    )
    .exactOptional(),
})

export type ListAssignmentsForHITResponse = z.infer<typeof ListAssignmentsForHITResponseSchema>

export const ResultSizeSchema = z.int().min(1).max(100)

export type ResultSize = z.infer<typeof ResultSizeSchema>

export const AssignmentStatusListSchema = z.array(AssignmentStatusSchema)

export type AssignmentStatusList = z.infer<typeof AssignmentStatusListSchema>

export const ListAssignmentsForHITRequestSchema = z.object({
  HITId: z.intersection(EntityIdSchema, z.any().meta({ description: 'The ID of the HIT.' })),
  NextToken: z
    .intersection(PaginationTokenSchema, z.any().meta({ description: 'Pagination token' }))
    .exactOptional(),
  MaxResults: ResultSizeSchema.exactOptional(),
  AssignmentStatuses: z
    .intersection(
      AssignmentStatusListSchema,
      z
        .any()
        .meta({
          description: 'The status of the assignments to return: Submitted | Approved | Rejected',
        }),
    )
    .exactOptional(),
})

export type ListAssignmentsForHITRequest = z.infer<typeof ListAssignmentsForHITRequestSchema>

export const BonusPaymentSchema = z
  .object({
    WorkerId: z
      .intersection(
        CustomerIdSchema,
        z.any().meta({ description: 'The ID of the Worker to whom the bonus was paid.' }),
      )
      .exactOptional(),
    BonusAmount: CurrencyAmountSchema.exactOptional(),
    AssignmentId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({ description: 'The ID of the assignment associated with this bonus payment.' }),
      )
      .exactOptional(),
    Reason: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Reason text given when the bonus was granted, if any.' }),
      )
      .exactOptional(),
    GrantTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time of when the bonus was granted.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing a Bonus payment paid to a Worker.' })

export type BonusPayment = z.infer<typeof BonusPaymentSchema>

export const BonusPaymentListSchema = z.array(BonusPaymentSchema)

export type BonusPaymentList = z.infer<typeof BonusPaymentListSchema>

export const ListBonusPaymentsResponseSchema = z.object({
  NumResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of bonus payments on this page in the filtered results list, equivalent to the number of bonus payments being returned by this call. ',
        }),
    )
    .exactOptional(),
  NextToken: PaginationTokenSchema.exactOptional(),
  BonusPayments: z
    .intersection(
      BonusPaymentListSchema,
      z
        .any()
        .meta({
          description:
            'A successful request to the ListBonusPayments operation returns a list of BonusPayment objects. ',
        }),
    )
    .exactOptional(),
})

export type ListBonusPaymentsResponse = z.infer<typeof ListBonusPaymentsResponseSchema>

export const ListBonusPaymentsRequestSchema = z.object({
  HITId: z
    .intersection(
      EntityIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the HIT associated with the bonus payments to retrieve. If not specified, all bonus payments for all assignments for the given HIT are returned. Either the HITId parameter or the AssignmentId parameter must be specified',
        }),
    )
    .exactOptional(),
  AssignmentId: z
    .intersection(
      EntityIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the assignment associated with the bonus payments to retrieve. If specified, only bonus payments for the given assignment are returned. Either the HITId parameter or the AssignmentId parameter must be specified',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(PaginationTokenSchema, z.any().meta({ description: 'Pagination token' }))
    .exactOptional(),
  MaxResults: ResultSizeSchema.exactOptional(),
})

export type ListBonusPaymentsRequest = z.infer<typeof ListBonusPaymentsRequestSchema>

export const HITListSchema = z.array(HITSchema)

export type HITList = z.infer<typeof HITListSchema>

export const ListHITsResponseSchema = z.object({
  NextToken: PaginationTokenSchema.exactOptional(),
  NumResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of HITs on this page in the filtered results list, equivalent to the number of HITs being returned by this call.',
        }),
    )
    .exactOptional(),
  HITs: z
    .intersection(
      HITListSchema,
      z.any().meta({ description: ' The list of HIT elements returned by the query.' }),
    )
    .exactOptional(),
})

export type ListHITsResponse = z.infer<typeof ListHITsResponseSchema>

export const ListHITsRequestSchema = z.object({
  NextToken: z
    .intersection(PaginationTokenSchema, z.any().meta({ description: 'Pagination token' }))
    .exactOptional(),
  MaxResults: ResultSizeSchema.exactOptional(),
})

export type ListHITsRequest = z.infer<typeof ListHITsRequestSchema>

export const ListHITsForQualificationTypeResponseSchema = z.object({
  NextToken: PaginationTokenSchema.exactOptional(),
  NumResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            ' The number of HITs on this page in the filtered results list, equivalent to the number of HITs being returned by this call. ',
        }),
    )
    .exactOptional(),
  HITs: z
    .intersection(
      HITListSchema,
      z.any().meta({ description: ' The list of HIT elements returned by the query.' }),
    )
    .exactOptional(),
})

export type ListHITsForQualificationTypeResponse = z.infer<
  typeof ListHITsForQualificationTypeResponseSchema
>

export const ListHITsForQualificationTypeRequestSchema = z.object({
  QualificationTypeId: z.intersection(
    EntityIdSchema,
    z.any().meta({ description: ' The ID of the Qualification type to use when querying HITs. ' }),
  ),
  NextToken: z
    .intersection(PaginationTokenSchema, z.any().meta({ description: 'Pagination Token' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      ResultSizeSchema,
      z.any().meta({ description: ' Limit the number of results returned. ' }),
    )
    .exactOptional(),
})

export type ListHITsForQualificationTypeRequest = z.infer<
  typeof ListHITsForQualificationTypeRequestSchema
>

export const QualificationRequestSchema = z
  .object({
    QualificationRequestId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Qualification request, a unique identifier generated when the request was submitted. ',
          }),
      )
      .exactOptional(),
    QualificationTypeId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              ' The ID of the Qualification type the Worker is requesting, as returned by the CreateQualificationType operation. ',
          }),
      )
      .exactOptional(),
    WorkerId: z
      .intersection(
        CustomerIdSchema,
        z.any().meta({ description: ' The ID of the Worker requesting the Qualification.' }),
      )
      .exactOptional(),
    Test: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The contents of the Qualification test that was presented to the Worker, if the type has a test and the Worker has submitted answers. This value is identical to the QuestionForm associated with the Qualification type at the time the Worker requests the Qualification.',
          }),
      )
      .exactOptional(),
    Answer: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              " The Worker's answers for the Qualification type's test contained in a QuestionFormAnswers document, if the type has a test and the Worker has submitted answers. If the Worker does not provide any answers, Answer may be empty. ",
          }),
      )
      .exactOptional(),
    SubmitTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time the Qualification request had a status of Submitted. This is either the time the Worker submitted answers for a Qualification test, or the time the Worker requested the Qualification if the Qualification type does not have a test. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The QualificationRequest data structure represents a request a Worker has made for a Qualification. ',
  })

export type QualificationRequest = z.infer<typeof QualificationRequestSchema>

export const QualificationRequestListSchema = z.array(QualificationRequestSchema)

export type QualificationRequestList = z.infer<typeof QualificationRequestListSchema>

export const ListQualificationRequestsResponseSchema = z.object({
  NumResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of Qualification requests on this page in the filtered results list, equivalent to the number of Qualification requests being returned by this call.',
        }),
    )
    .exactOptional(),
  NextToken: PaginationTokenSchema.exactOptional(),
  QualificationRequests: z
    .intersection(
      QualificationRequestListSchema,
      z
        .any()
        .meta({
          description:
            'The Qualification request. The response includes one QualificationRequest element for each Qualification request returned by the query.',
        }),
    )
    .exactOptional(),
})

export type ListQualificationRequestsResponse = z.infer<
  typeof ListQualificationRequestsResponseSchema
>

export const ListQualificationRequestsRequestSchema = z.object({
  QualificationTypeId: z
    .intersection(EntityIdSchema, z.any().meta({ description: 'The ID of the QualificationType.' }))
    .exactOptional(),
  NextToken: PaginationTokenSchema.exactOptional(),
  MaxResults: z
    .intersection(
      ResultSizeSchema,
      z.any().meta({ description: ' The maximum number of results to return in a single call. ' }),
    )
    .exactOptional(),
})

export type ListQualificationRequestsRequest = z.infer<
  typeof ListQualificationRequestsRequestSchema
>

export const QualificationTypeListSchema = z.array(QualificationTypeSchema)

export type QualificationTypeList = z.infer<typeof QualificationTypeListSchema>

export const ListQualificationTypesResponseSchema = z.object({
  NumResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            ' The number of Qualification types on this page in the filtered results list, equivalent to the number of types this operation returns. ',
        }),
    )
    .exactOptional(),
  NextToken: PaginationTokenSchema.exactOptional(),
  QualificationTypes: z
    .intersection(
      QualificationTypeListSchema,
      z
        .any()
        .meta({ description: ' The list of QualificationType elements returned by the query. ' }),
    )
    .exactOptional(),
})

export type ListQualificationTypesResponse = z.infer<typeof ListQualificationTypesResponseSchema>

export const ListQualificationTypesRequestSchema = z.object({
  Query: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' A text query against all of the searchable attributes of Qualification types. ',
        }),
    )
    .exactOptional(),
  MustBeRequestable: z.intersection(
    BooleanSchema,
    z
      .any()
      .meta({
        description:
          'Specifies that only Qualification types that a user can request through the Amazon Mechanical Turk web site, such as by taking a Qualification test, are returned as results of the search. Some Qualification types, such as those assigned automatically by the system, cannot be requested directly by users. If false, all Qualification types, including those managed by the system, are considered. Valid values are True | False. ',
      }),
  ),
  MustBeOwnedByCaller: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies that only Qualification types that the Requester created are returned. If false, the operation returns all Qualification types. ',
        }),
    )
    .exactOptional(),
  NextToken: PaginationTokenSchema.exactOptional(),
  MaxResults: z
    .intersection(
      ResultSizeSchema,
      z.any().meta({ description: ' The maximum number of results to return in a single call. ' }),
    )
    .exactOptional(),
})

export type ListQualificationTypesRequest = z.infer<typeof ListQualificationTypesRequestSchema>

export const ReviewResultDetailSchema = z
  .object({
    ActionId: z
      .intersection(
        EntityIdSchema,
        z.any().meta({ description: ' A unique identifier of the Review action result. ' }),
      )
      .exactOptional(),
    SubjectId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'The HITID or AssignmentId about which this result was taken. Note that HIT-level Review Policies will often emit results about both the HIT itself and its Assignments, while Assignment-level review policies generally only emit results about the Assignment itself. ',
          }),
      )
      .exactOptional(),
    SubjectType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' The type of the object from the SubjectId field.' }),
      )
      .exactOptional(),
    QuestionId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              " Specifies the QuestionId the result is describing. Depending on whether the TargetType is a HIT or Assignment this results could specify multiple values. If TargetType is HIT and QuestionId is absent, then the result describes results of the HIT, including the HIT agreement score. If ObjectType is Assignment and QuestionId is absent, then the result describes the Worker's performance on the HIT. ",
          }),
      )
      .exactOptional(),
    Key: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: ' Key identifies the particular piece of reviewed information. ' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: ' The values of Key provided by the review policies you have selected. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' This data structure is returned multiple times for each result specified in the Review Policy. ',
  })

export type ReviewResultDetail = z.infer<typeof ReviewResultDetailSchema>

export const ReviewResultDetailListSchema = z.array(ReviewResultDetailSchema)

export type ReviewResultDetailList = z.infer<typeof ReviewResultDetailListSchema>

export const ReviewActionStatusSchema = z.enum(['Intended', 'Succeeded', 'Failed', 'Cancelled'])

export type ReviewActionStatus = z.infer<typeof ReviewActionStatusSchema>

export const ReviewActionDetailSchema = z
  .object({
    ActionId: z
      .intersection(
        EntityIdSchema,
        z.any().meta({ description: 'The unique identifier for the action.' }),
      )
      .exactOptional(),
    ActionName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' The nature of the action itself. The Review Policy is responsible for examining the HIT and Assignments, emitting results, and deciding which other actions will be necessary. ',
          }),
      )
      .exactOptional(),
    TargetId: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({ description: ' The specific HITId or AssignmentID targeted by the action.' }),
      )
      .exactOptional(),
    TargetType: z
      .intersection(StringSchema, z.any().meta({ description: ' The type of object in TargetId.' }))
      .exactOptional(),
    Status: z
      .intersection(
        ReviewActionStatusSchema,
        z
          .any()
          .meta({
            description:
              ' The current disposition of the action: INTENDED, SUCCEEDED, FAILED, or CANCELLED. ',
          }),
      )
      .exactOptional(),
    CompleteTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The date when the action was completed.' }),
      )
      .exactOptional(),
    Result: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' A description of the outcome of the review.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' Present only when the Results have a FAILED Status.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Both the AssignmentReviewReport and the HITReviewReport elements contains the ReviewActionDetail data structure. This structure is returned multiple times for each action specified in the Review Policy. ',
  })

export type ReviewActionDetail = z.infer<typeof ReviewActionDetailSchema>

export const ReviewActionDetailListSchema = z.array(ReviewActionDetailSchema)

export type ReviewActionDetailList = z.infer<typeof ReviewActionDetailListSchema>

export const ReviewReportSchema = z
  .object({
    ReviewResults: z
      .intersection(
        ReviewResultDetailListSchema,
        z
          .any()
          .meta({
            description:
              ' A list of ReviewResults objects for each action specified in the Review Policy. ',
          }),
      )
      .exactOptional(),
    ReviewActions: z
      .intersection(
        ReviewActionDetailListSchema,
        z
          .any()
          .meta({
            description:
              ' A list of ReviewAction objects for each action specified in the Review Policy. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' Contains both ReviewResult and ReviewAction elements for a particular HIT. ',
  })

export type ReviewReport = z.infer<typeof ReviewReportSchema>

export const ListReviewPolicyResultsForHITResponseSchema = z.object({
  HITId: z
    .intersection(
      EntityIdSchema,
      z.any().meta({ description: 'The HITId of the HIT for which results have been returned.' }),
    )
    .exactOptional(),
  AssignmentReviewPolicy: z
    .intersection(
      ReviewPolicySchema,
      z
        .any()
        .meta({
          description:
            ' The name of the Assignment-level Review Policy. This contains only the PolicyName element. ',
        }),
    )
    .exactOptional(),
  HITReviewPolicy: z
    .intersection(
      ReviewPolicySchema,
      z
        .any()
        .meta({
          description:
            'The name of the HIT-level Review Policy. This contains only the PolicyName element.',
        }),
    )
    .exactOptional(),
  AssignmentReviewReport: z
    .intersection(
      ReviewReportSchema,
      z
        .any()
        .meta({
          description: ' Contains both ReviewResult and ReviewAction elements for an Assignment. ',
        }),
    )
    .exactOptional(),
  HITReviewReport: z
    .intersection(
      ReviewReportSchema,
      z
        .any()
        .meta({
          description:
            'Contains both ReviewResult and ReviewAction elements for a particular HIT. ',
        }),
    )
    .exactOptional(),
  NextToken: PaginationTokenSchema.exactOptional(),
})

export type ListReviewPolicyResultsForHITResponse = z.infer<
  typeof ListReviewPolicyResultsForHITResponseSchema
>

export const ReviewPolicyLevelSchema = z.enum(['Assignment', 'HIT'])

export type ReviewPolicyLevel = z.infer<typeof ReviewPolicyLevelSchema>

export const ReviewPolicyLevelListSchema = z.array(ReviewPolicyLevelSchema)

export type ReviewPolicyLevelList = z.infer<typeof ReviewPolicyLevelListSchema>

export const ListReviewPolicyResultsForHITRequestSchema = z.object({
  HITId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({ description: 'The unique identifier of the HIT to retrieve review results for.' }),
  ),
  PolicyLevels: z
    .intersection(
      ReviewPolicyLevelListSchema,
      z
        .any()
        .meta({
          description:
            ' The Policy Level(s) to retrieve review results for - HIT or Assignment. If omitted, the default behavior is to retrieve all data for both policy levels. For a list of all the described policies, see Review Policies. ',
        }),
    )
    .exactOptional(),
  RetrieveActions: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            ' Specify if the operation should retrieve a list of the actions taken executing the Review Policies and their outcomes. ',
        }),
    )
    .exactOptional(),
  RetrieveResults: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            ' Specify if the operation should retrieve a list of the results computed by the Review Policies. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(PaginationTokenSchema, z.any().meta({ description: 'Pagination token' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      ResultSizeSchema,
      z.any().meta({ description: 'Limit the number of results returned.' }),
    )
    .exactOptional(),
})

export type ListReviewPolicyResultsForHITRequest = z.infer<
  typeof ListReviewPolicyResultsForHITRequestSchema
>

export const ListReviewableHITsResponseSchema = z.object({
  NextToken: PaginationTokenSchema.exactOptional(),
  NumResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            ' The number of HITs on this page in the filtered results list, equivalent to the number of HITs being returned by this call. ',
        }),
    )
    .exactOptional(),
  HITs: z
    .intersection(
      HITListSchema,
      z.any().meta({ description: ' The list of HIT elements returned by the query.' }),
    )
    .exactOptional(),
})

export type ListReviewableHITsResponse = z.infer<typeof ListReviewableHITsResponseSchema>

export const ReviewableHITStatusSchema = z.enum(['Reviewable', 'Reviewing'])

export type ReviewableHITStatus = z.infer<typeof ReviewableHITStatusSchema>

export const ListReviewableHITsRequestSchema = z.object({
  HITTypeId: z
    .intersection(
      EntityIdSchema,
      z
        .any()
        .meta({
          description:
            ' The ID of the HIT type of the HITs to consider for the query. If not specified, all HITs for the Reviewer are considered ',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      ReviewableHITStatusSchema,
      z
        .any()
        .meta({
          description:
            ' Can be either <code>Reviewable</code> or <code>Reviewing</code>. Reviewable is the default value. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(PaginationTokenSchema, z.any().meta({ description: 'Pagination Token' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      ResultSizeSchema,
      z.any().meta({ description: ' Limit the number of results returned. ' }),
    )
    .exactOptional(),
})

export type ListReviewableHITsRequest = z.infer<typeof ListReviewableHITsRequestSchema>

export const WorkerBlockSchema = z
  .object({
    WorkerId: z
      .intersection(
        CustomerIdSchema,
        z.any().meta({ description: ' The ID of the Worker who accepted the HIT.' }),
      )
      .exactOptional(),
    Reason: z
      .intersection(
        StringSchema,
        z.any().meta({ description: ' A message explaining the reason the Worker was blocked. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The WorkerBlock data structure represents a Worker who has been blocked. It has two elements: the WorkerId and the Reason for the block. ',
  })

export type WorkerBlock = z.infer<typeof WorkerBlockSchema>

export const WorkerBlockListSchema = z.array(WorkerBlockSchema)

export type WorkerBlockList = z.infer<typeof WorkerBlockListSchema>

export const ListWorkerBlocksResponseSchema = z.object({
  NextToken: PaginationTokenSchema.exactOptional(),
  NumResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            ' The number of assignments on the page in the filtered results list, equivalent to the number of assignments returned by this call.',
        }),
    )
    .exactOptional(),
  WorkerBlocks: z
    .intersection(
      WorkerBlockListSchema,
      z
        .any()
        .meta({
          description:
            ' The list of WorkerBlocks, containing the collection of Worker IDs and reasons for blocking.',
        }),
    )
    .exactOptional(),
})

export type ListWorkerBlocksResponse = z.infer<typeof ListWorkerBlocksResponseSchema>

export const ListWorkerBlocksRequestSchema = z.object({
  NextToken: z
    .intersection(PaginationTokenSchema, z.any().meta({ description: 'Pagination token' }))
    .exactOptional(),
  MaxResults: ResultSizeSchema.exactOptional(),
})

export type ListWorkerBlocksRequest = z.infer<typeof ListWorkerBlocksRequestSchema>

export const QualificationListSchema = z.array(QualificationSchema)

export type QualificationList = z.infer<typeof QualificationListSchema>

export const ListWorkersWithQualificationTypeResponseSchema = z.object({
  NextToken: PaginationTokenSchema.exactOptional(),
  NumResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            ' The number of Qualifications on this page in the filtered results list, equivalent to the number of Qualifications being returned by this call.',
        }),
    )
    .exactOptional(),
  Qualifications: z
    .intersection(
      QualificationListSchema,
      z.any().meta({ description: ' The list of Qualification elements returned by this call. ' }),
    )
    .exactOptional(),
})

export type ListWorkersWithQualificationTypeResponse = z.infer<
  typeof ListWorkersWithQualificationTypeResponseSchema
>

export const ListWorkersWithQualificationTypeRequestSchema = z.object({
  QualificationTypeId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({ description: 'The ID of the Qualification type of the Qualifications to return.' }),
  ),
  Status: z
    .intersection(
      QualificationStatusSchema,
      z
        .any()
        .meta({
          description:
            ' The status of the Qualifications to return. Can be <code>Granted | Revoked</code>. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(PaginationTokenSchema, z.any().meta({ description: 'Pagination Token' }))
    .exactOptional(),
  MaxResults: z
    .intersection(
      ResultSizeSchema,
      z.any().meta({ description: ' Limit the number of results returned. ' }),
    )
    .exactOptional(),
})

export type ListWorkersWithQualificationTypeRequest = z.infer<
  typeof ListWorkersWithQualificationTypeRequestSchema
>

export const NotifyWorkersFailureCodeSchema = z.enum(['SoftFailure', 'HardFailure'])

export type NotifyWorkersFailureCode = z.infer<typeof NotifyWorkersFailureCodeSchema>

export const NotifyWorkersFailureStatusSchema = z
  .object({
    NotifyWorkersFailureCode: z
      .intersection(
        NotifyWorkersFailureCodeSchema,
        z.any().meta({ description: ' Encoded value for the failure type. ' }),
      )
      .exactOptional(),
    NotifyWorkersFailureMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: ' A message detailing the reason the Worker could not be notified. ',
          }),
      )
      .exactOptional(),
    WorkerId: z
      .intersection(CustomerIdSchema, z.any().meta({ description: ' The ID of the Worker.' }))
      .exactOptional(),
  })
  .meta({
    description:
      ' When MTurk encounters an issue with notifying the Workers you specified, it returns back this object with failure details. ',
  })

export type NotifyWorkersFailureStatus = z.infer<typeof NotifyWorkersFailureStatusSchema>

export const NotifyWorkersFailureStatusListSchema = z.array(NotifyWorkersFailureStatusSchema)

export type NotifyWorkersFailureStatusList = z.infer<typeof NotifyWorkersFailureStatusListSchema>

export const NotifyWorkersResponseSchema = z.object({
  NotifyWorkersFailureStatuses: z
    .intersection(
      NotifyWorkersFailureStatusListSchema,
      z
        .any()
        .meta({
          description:
            ' When MTurk sends notifications to the list of Workers, it returns back any failures it encounters in this list of NotifyWorkersFailureStatus objects. ',
        }),
    )
    .exactOptional(),
})

export type NotifyWorkersResponse = z.infer<typeof NotifyWorkersResponseSchema>

export const CustomerIdListSchema = z.array(CustomerIdSchema)

export type CustomerIdList = z.infer<typeof CustomerIdListSchema>

export const NotifyWorkersRequestSchema = z.object({
  Subject: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The subject line of the email message to send. Can include up to 200 characters.',
      }),
  ),
  MessageText: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description: 'The text of the email message to send. Can include up to 4,096 characters',
      }),
  ),
  WorkerIds: z.intersection(
    CustomerIdListSchema,
    z
      .any()
      .meta({
        description:
          'A list of Worker IDs you wish to notify. You can notify upto 100 Workers at a time.',
      }),
  ),
})

export type NotifyWorkersRequest = z.infer<typeof NotifyWorkersRequestSchema>

export const RejectAssignmentResponseSchema = z.object({})

export type RejectAssignmentResponse = z.infer<typeof RejectAssignmentResponseSchema>

export const RejectAssignmentRequestSchema = z.object({
  AssignmentId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          ' The ID of the assignment. The assignment must correspond to a HIT created by the Requester. ',
      }),
  ),
  RequesterFeedback: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          ' A message for the Worker, which the Worker can see in the Status section of the web site. ',
      }),
  ),
})

export type RejectAssignmentRequest = z.infer<typeof RejectAssignmentRequestSchema>

export const RejectQualificationRequestResponseSchema = z.object({})

export type RejectQualificationRequestResponse = z.infer<
  typeof RejectQualificationRequestResponseSchema
>

export const RejectQualificationRequestRequestSchema = z.object({
  QualificationRequestId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          ' The ID of the Qualification request, as returned by the <code>ListQualificationRequests</code> operation. ',
      }),
  ),
  Reason: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A text message explaining why the request was rejected, to be shown to the Worker who made the request.',
        }),
    )
    .exactOptional(),
})

export type RejectQualificationRequestRequest = z.infer<
  typeof RejectQualificationRequestRequestSchema
>

export const SendBonusResponseSchema = z.object({})

export type SendBonusResponse = z.infer<typeof SendBonusResponseSchema>

export const SendBonusRequestSchema = z.object({
  WorkerId: z.intersection(
    CustomerIdSchema,
    z.any().meta({ description: 'The ID of the Worker being paid the bonus.' }),
  ),
  BonusAmount: z.intersection(
    CurrencyAmountSchema,
    z
      .any()
      .meta({
        description:
          ' The Bonus amount is a US Dollar amount specified using a string (for example, "5" represents $5.00 USD and "101.42" represents $101.42 USD). Do not include currency symbols or currency codes. ',
      }),
  ),
  AssignmentId: z.intersection(
    EntityIdSchema,
    z.any().meta({ description: 'The ID of the assignment for which this bonus is paid.' }),
  ),
  Reason: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'A message that explains the reason for the bonus payment. The Worker receiving the bonus can see this message.',
      }),
  ),
  UniqueRequestToken: z
    .intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for this request, which allows you to retry the call on error without granting multiple bonuses. This is useful in cases such as network timeouts where it is unclear whether or not the call succeeded on the server. If the bonus already exists in the system from a previous call using the same UniqueRequestToken, subsequent calls will return an error with a message containing the request ID.',
        }),
    )
    .exactOptional(),
})

export type SendBonusRequest = z.infer<typeof SendBonusRequestSchema>

export const SendTestEventNotificationResponseSchema = z.object({})

export type SendTestEventNotificationResponse = z.infer<
  typeof SendTestEventNotificationResponseSchema
>

export const NotificationTransportSchema = z.enum(['Email', 'SQS', 'SNS'])

export type NotificationTransport = z.infer<typeof NotificationTransportSchema>

export const EventTypeSchema = z.enum([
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

export type EventType = z.infer<typeof EventTypeSchema>

export const EventTypeListSchema = z.array(EventTypeSchema)

export type EventTypeList = z.infer<typeof EventTypeListSchema>

export const NotificationSpecificationSchema = z
  .object({
    Destination: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p> The target for notification messages. The Destination’s format is determined by the specified Transport: </p> <ul> <li> <p>When Transport is Email, the Destination is your email address.</p> </li> <li> <p>When Transport is SQS, the Destination is your queue URL.</p> </li> <li> <p>When Transport is SNS, the Destination is the ARN of your topic.</p> </li> </ul>',
        }),
    ),
    Transport: z.intersection(
      NotificationTransportSchema,
      z
        .any()
        .meta({
          description:
            ' The method Amazon Mechanical Turk uses to send the notification. Valid Values: Email | SQS | SNS. ',
        }),
    ),
    Version: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The version of the Notification API to use. Valid value is 2006-05-05.',
        }),
    ),
    EventTypes: z.intersection(
      EventTypeListSchema,
      z
        .any()
        .meta({
          description:
            ' The list of events that should cause notifications to be sent. Valid Values: AssignmentAccepted | AssignmentAbandoned | AssignmentReturned | AssignmentSubmitted | AssignmentRejected | AssignmentApproved | HITCreated | HITExtended | HITDisposed | HITReviewable | HITExpired | Ping. The Ping event is only valid for the SendTestEventNotification operation. ',
        }),
    ),
  })
  .meta({
    description:
      'The NotificationSpecification data structure describes a HIT event notification for a HIT type.',
  })

export type NotificationSpecification = z.infer<typeof NotificationSpecificationSchema>

export const SendTestEventNotificationRequestSchema = z.object({
  Notification: z.intersection(
    NotificationSpecificationSchema,
    z
      .any()
      .meta({
        description:
          ' The notification specification to test. This value is identical to the value you would provide to the UpdateNotificationSettings operation when you establish the notification specification for a HIT type. ',
      }),
  ),
  TestEventType: z.intersection(
    EventTypeSchema,
    z
      .any()
      .meta({
        description:
          ' The event to simulate to test the notification specification. This event is included in the test message even if the notification specification does not include the event type. The notification specification does not filter out the test event. ',
      }),
  ),
})

export type SendTestEventNotificationRequest = z.infer<
  typeof SendTestEventNotificationRequestSchema
>

export const UpdateExpirationForHITResponseSchema = z.object({})

export type UpdateExpirationForHITResponse = z.infer<typeof UpdateExpirationForHITResponseSchema>

export const UpdateExpirationForHITRequestSchema = z.object({
  HITId: z.intersection(EntityIdSchema, z.any().meta({ description: ' The HIT to update. ' })),
  ExpireAt: z.intersection(
    TimestampSchema,
    z.any().meta({ description: ' The date and time at which you want the HIT to expire ' }),
  ),
})

export type UpdateExpirationForHITRequest = z.infer<typeof UpdateExpirationForHITRequestSchema>

export const UpdateHITReviewStatusResponseSchema = z.object({})

export type UpdateHITReviewStatusResponse = z.infer<typeof UpdateHITReviewStatusResponseSchema>

export const UpdateHITReviewStatusRequestSchema = z.object({
  HITId: z.intersection(
    EntityIdSchema,
    z.any().meta({ description: ' The ID of the HIT to update. ' }),
  ),
  Revert: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p> Specifies how to update the HIT status. Default is <code>False</code>. </p> <ul> <li> <p> Setting this to false will only transition a HIT from <code>Reviewable</code> to <code>Reviewing</code> </p> </li> <li> <p> Setting this to true will only transition a HIT from <code>Reviewing</code> to <code>Reviewable</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type UpdateHITReviewStatusRequest = z.infer<typeof UpdateHITReviewStatusRequestSchema>

export const UpdateHITTypeOfHITResponseSchema = z.object({})

export type UpdateHITTypeOfHITResponse = z.infer<typeof UpdateHITTypeOfHITResponseSchema>

export const UpdateHITTypeOfHITRequestSchema = z.object({
  HITId: z.intersection(EntityIdSchema, z.any().meta({ description: 'The HIT to update.' })),
  HITTypeId: z.intersection(
    EntityIdSchema,
    z.any().meta({ description: 'The ID of the new HIT type.' }),
  ),
})

export type UpdateHITTypeOfHITRequest = z.infer<typeof UpdateHITTypeOfHITRequestSchema>

export const UpdateNotificationSettingsResponseSchema = z.object({})

export type UpdateNotificationSettingsResponse = z.infer<
  typeof UpdateNotificationSettingsResponseSchema
>

export const UpdateNotificationSettingsRequestSchema = z.object({
  HITTypeId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description: ' The ID of the HIT type whose notification specification is being updated. ',
      }),
  ),
  Notification: z
    .intersection(
      NotificationSpecificationSchema,
      z.any().meta({ description: ' The notification specification for the HIT type. ' }),
    )
    .exactOptional(),
  Active: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies whether notifications are sent for HITs of this HIT type, according to the notification specification. You must specify either the Notification parameter or the Active parameter for the call to UpdateNotificationSettings to succeed. ',
        }),
    )
    .exactOptional(),
})

export type UpdateNotificationSettingsRequest = z.infer<
  typeof UpdateNotificationSettingsRequestSchema
>

export const UpdateQualificationTypeResponseSchema = z.object({
  QualificationType: z
    .intersection(
      QualificationTypeSchema,
      z.any().meta({ description: ' Contains a QualificationType data structure.' }),
    )
    .exactOptional(),
})

export type UpdateQualificationTypeResponse = z.infer<typeof UpdateQualificationTypeResponseSchema>

export const UpdateQualificationTypeRequestSchema = z.object({
  QualificationTypeId: z.intersection(
    EntityIdSchema,
    z.any().meta({ description: 'The ID of the Qualification type to update.' }),
  ),
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The new description of the Qualification type.' }),
    )
    .exactOptional(),
  QualificationTypeStatus: z
    .intersection(
      QualificationTypeStatusSchema,
      z.any().meta({ description: 'The new status of the Qualification type - Active | Inactive' }),
    )
    .exactOptional(),
  Test: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The questions for the Qualification test a Worker must answer correctly to obtain a Qualification of this type. If this parameter is specified, <code>TestDurationInSeconds</code> must also be specified.</p> <p>Constraints: Must not be longer than 65535 bytes. Must be a QuestionForm data structure. This parameter cannot be specified if AutoGranted is true.</p> <p>Constraints: None. If not specified, the Worker may request the Qualification without answering any questions.</p>',
        }),
    )
    .exactOptional(),
  AnswerKey: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The answers to the Qualification test specified in the Test parameter, in the form of an AnswerKey data structure.',
        }),
    )
    .exactOptional(),
  TestDurationInSeconds: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The number of seconds the Worker has to complete the Qualification test, starting from the time the Worker requests the Qualification.',
        }),
    )
    .exactOptional(),
  RetryDelayInSeconds: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The amount of time, in seconds, that Workers must wait after requesting a Qualification of the specified Qualification type before they can retry the Qualification request. It is not possible to disable retries for a Qualification type after it has been created with retries enabled. If you want to disable retries, you must dispose of the existing retry-enabled Qualification type using DisposeQualificationType and then create a new Qualification type with retries disabled using CreateQualificationType.',
        }),
    )
    .exactOptional(),
  AutoGranted: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies whether requests for the Qualification type are granted immediately, without prompting the Worker with a Qualification test.</p> <p>Constraints: If the Test parameter is specified, this parameter cannot be true.</p>',
        }),
    )
    .exactOptional(),
  AutoGrantedValue: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The Qualification value to use for automatically granted Qualifications. This parameter is used only if the AutoGranted parameter is true.',
        }),
    )
    .exactOptional(),
})

export type UpdateQualificationTypeRequest = z.infer<typeof UpdateQualificationTypeRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequestHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.AcceptQualificationRequest'),
    }),
    json: AcceptQualificationRequestRequestSchema,
    response: AcceptQualificationRequestResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117ApproveAssignmentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MTurkRequesterServiceV20170117.ApproveAssignment'),
  }),
  json: ApproveAssignmentRequestSchema,
  response: ApproveAssignmentResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorkerHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.AssociateQualificationWithWorker'),
    }),
    json: AssociateQualificationWithWorkerRequestSchema,
    response: AssociateQualificationWithWorkerResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHITHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT'),
    }),
    json: CreateAdditionalAssignmentsForHITRequestSchema,
    response: CreateAdditionalAssignmentsForHITResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117CreateHITHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MTurkRequesterServiceV20170117.CreateHIT'),
  }),
  json: CreateHITRequestSchema,
  response: CreateHITResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117CreateHITTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MTurkRequesterServiceV20170117.CreateHITType'),
  }),
  json: CreateHITTypeRequestSchema,
  response: CreateHITTypeResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITTypeHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.CreateHITWithHITType'),
    }),
    json: CreateHITWithHITTypeRequestSchema,
    response: CreateHITWithHITTypeResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117CreateQualificationTypeHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.CreateQualificationType'),
    }),
    json: CreateQualificationTypeRequestSchema,
    response: CreateQualificationTypeResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlockHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MTurkRequesterServiceV20170117.CreateWorkerBlock'),
  }),
  json: CreateWorkerBlockRequestSchema,
  response: CreateWorkerBlockResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117DeleteHITHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MTurkRequesterServiceV20170117.DeleteHIT'),
  }),
  json: DeleteHITRequestSchema,
  response: DeleteHITResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117DeleteQualificationTypeHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.DeleteQualificationType'),
    }),
    json: DeleteQualificationTypeRequestSchema,
    response: DeleteQualificationTypeResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlockHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MTurkRequesterServiceV20170117.DeleteWorkerBlock'),
  }),
  json: DeleteWorkerBlockRequestSchema,
  response: DeleteWorkerBlockResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorkerHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker',
      ),
    }),
    json: DisassociateQualificationFromWorkerRequestSchema,
    response: DisassociateQualificationFromWorkerResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117GetAccountBalanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MTurkRequesterServiceV20170117.GetAccountBalance'),
  }),
  json: GetAccountBalanceRequestSchema,
  response: GetAccountBalanceResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117GetAssignmentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MTurkRequesterServiceV20170117.GetAssignment'),
  }),
  json: GetAssignmentRequestSchema,
  response: GetAssignmentResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117GetFileUploadURLHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MTurkRequesterServiceV20170117.GetFileUploadURL'),
  }),
  json: GetFileUploadURLRequestSchema,
  response: GetFileUploadURLResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117GetHITHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MTurkRequesterServiceV20170117.GetHIT'),
  }),
  json: GetHITRequestSchema,
  response: GetHITResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117GetQualificationScoreHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.GetQualificationScore'),
    }),
    json: GetQualificationScoreRequestSchema,
    response: GetQualificationScoreResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117GetQualificationTypeHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.GetQualificationType'),
    }),
    json: GetQualificationTypeRequestSchema,
    response: GetQualificationTypeResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHITHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.ListAssignmentsForHIT'),
    }),
    json: ListAssignmentsForHITRequestSchema,
    response: ListAssignmentsForHITResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117ListBonusPaymentsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MTurkRequesterServiceV20170117.ListBonusPayments'),
  }),
  json: ListBonusPaymentsRequestSchema,
  response: ListBonusPaymentsResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117ListHITsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MTurkRequesterServiceV20170117.ListHITs'),
  }),
  json: ListHITsRequestSchema,
  response: ListHITsResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationTypeHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.ListHITsForQualificationType'),
    }),
    json: ListHITsForQualificationTypeRequestSchema,
    response: ListHITsForQualificationTypeResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117ListQualificationRequestsHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.ListQualificationRequests'),
    }),
    json: ListQualificationRequestsRequestSchema,
    response: ListQualificationRequestsResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117ListQualificationTypesHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.ListQualificationTypes'),
    }),
    json: ListQualificationTypesRequestSchema,
    response: ListQualificationTypesResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHITHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT'),
    }),
    json: ListReviewPolicyResultsForHITRequestSchema,
    response: ListReviewPolicyResultsForHITResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117ListReviewableHITsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MTurkRequesterServiceV20170117.ListReviewableHITs'),
  }),
  json: ListReviewableHITsRequestSchema,
  response: ListReviewableHITsResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocksHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MTurkRequesterServiceV20170117.ListWorkerBlocks'),
  }),
  json: ListWorkerBlocksRequestSchema,
  response: ListWorkerBlocksResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationTypeHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.ListWorkersWithQualificationType'),
    }),
    json: ListWorkersWithQualificationTypeRequestSchema,
    response: ListWorkersWithQualificationTypeResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117NotifyWorkersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MTurkRequesterServiceV20170117.NotifyWorkers'),
  }),
  json: NotifyWorkersRequestSchema,
  response: NotifyWorkersResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117RejectAssignmentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MTurkRequesterServiceV20170117.RejectAssignment'),
  }),
  json: RejectAssignmentRequestSchema,
  response: RejectAssignmentResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequestHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.RejectQualificationRequest'),
    }),
    json: RejectQualificationRequestRequestSchema,
    response: RejectQualificationRequestResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117SendBonusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MTurkRequesterServiceV20170117.SendBonus'),
  }),
  json: SendBonusRequestSchema,
  response: SendBonusResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117SendTestEventNotificationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.SendTestEventNotification'),
    }),
    json: SendTestEventNotificationRequestSchema,
    response: SendTestEventNotificationResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHITHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.UpdateExpirationForHIT'),
    }),
    json: UpdateExpirationForHITRequestSchema,
    response: UpdateExpirationForHITResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatusHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.UpdateHITReviewStatus'),
    }),
    json: UpdateHITReviewStatusRequestSchema,
    response: UpdateHITReviewStatusResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHITHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT'),
  }),
  json: UpdateHITTypeOfHITRequestSchema,
  response: UpdateHITTypeOfHITResponseSchema,
})

export const postXAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettingsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.UpdateNotificationSettings'),
    }),
    json: UpdateNotificationSettingsRequestSchema,
    response: UpdateNotificationSettingsResponseSchema,
  })

export const postXAmzTargetMTurkRequesterServiceV20170117UpdateQualificationTypeHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.UpdateQualificationType'),
    }),
    json: UpdateQualificationTypeRequestSchema,
    response: UpdateQualificationTypeResponseSchema,
  })
