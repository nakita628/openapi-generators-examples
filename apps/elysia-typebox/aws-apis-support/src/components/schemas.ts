import { t } from 'elysia'

export const AttachmentSetIdSchema = t.String()

export const ExpiryTimeSchema = t.String()

export const AddAttachmentsToSetResponseSchema = t.Object(
  {
    attachmentSetId: t.Optional(t.Intersect([AttachmentSetIdSchema, t.Unknown()])),
    expiryTime: t.Optional(t.Intersect([ExpiryTimeSchema, t.Unknown()])),
  },
  {
    description:
      'The ID and expiry time of the attachment set returned by the <a>AddAttachmentsToSet</a> operation.',
  },
)

export const FileNameSchema = t.String()

export const DataSchema = t.String()

export const AttachmentSchema = t.Object(
  {
    fileName: t.Optional(t.Intersect([FileNameSchema, t.Unknown()])),
    data: t.Optional(t.Intersect([DataSchema, t.Unknown()])),
  },
  {
    description:
      'An attachment to a case communication. The attachment consists of the file name and the content of the file.',
  },
)

export const AttachmentsSchema = t.Array(AttachmentSchema)

export const AddAttachmentsToSetRequestSchema = t.Object(
  {
    attachmentSetId: t.Optional(t.Intersect([AttachmentSetIdSchema, t.Unknown()])),
    attachments: t.Intersect([AttachmentsSchema, t.Unknown()]),
  },
  { title: 'AddAttachmentsToSetRequest' },
)

export const InternalServerErrorSchema = t.Unknown()

export const AttachmentSetIdNotFoundSchema = t.Unknown()

export const AttachmentSetExpiredSchema = t.Unknown()

export const AttachmentSetSizeLimitExceededSchema = t.Unknown()

export const AttachmentLimitExceededSchema = t.Unknown()

export const ResultSchema = t.Boolean()

export const AddCommunicationToCaseResponseSchema = t.Object(
  { result: t.Optional(t.Intersect([ResultSchema, t.Unknown()])) },
  { description: 'The result of the <a>AddCommunicationToCase</a> operation.' },
)

export const CaseIdSchema = t.String()

export const CommunicationBodySchema = t.String({ minLength: 1, maxLength: 8000 })

export const CcEmailAddressSchema = t.String()

export const CcEmailAddressListSchema = t.Array(CcEmailAddressSchema, { minItems: 0, maxItems: 10 })

export const AddCommunicationToCaseRequestSchema = t.Object(
  {
    caseId: t.Optional(t.Intersect([CaseIdSchema, t.Unknown()])),
    communicationBody: t.Intersect([CommunicationBodySchema, t.Unknown()]),
    ccEmailAddresses: t.Optional(t.Intersect([CcEmailAddressListSchema, t.Unknown()])),
    attachmentSetId: t.Optional(t.Intersect([AttachmentSetIdSchema, t.Unknown()])),
  },
  { title: 'AddCommunicationToCaseRequest' },
)

export const CaseIdNotFoundSchema = t.Unknown()

export const CreateCaseResponseSchema = t.Object(
  { caseId: t.Optional(t.Intersect([CaseIdSchema, t.Unknown()])) },
  {
    description:
      'The support case ID returned by a successful completion of the <a>CreateCase</a> operation.',
  },
)

export const SubjectSchema = t.String()

export const ServiceCodeSchema = t.String()

export const SeverityCodeSchema = t.String()

export const CategoryCodeSchema = t.String()

export const LanguageSchema = t.String()

export const IssueTypeSchema = t.String()

export const CreateCaseRequestSchema = t.Object(
  {
    subject: t.Intersect([SubjectSchema, t.Unknown()]),
    serviceCode: t.Optional(t.Intersect([ServiceCodeSchema, t.Unknown()])),
    severityCode: t.Optional(t.Intersect([SeverityCodeSchema, t.Unknown()])),
    categoryCode: t.Optional(t.Intersect([CategoryCodeSchema, t.Unknown()])),
    communicationBody: t.Intersect([CommunicationBodySchema, t.Unknown()]),
    ccEmailAddresses: t.Optional(t.Intersect([CcEmailAddressListSchema, t.Unknown()])),
    language: t.Optional(t.Intersect([LanguageSchema, t.Unknown()])),
    issueType: t.Optional(t.Intersect([IssueTypeSchema, t.Unknown()])),
    attachmentSetId: t.Optional(t.Intersect([AttachmentSetIdSchema, t.Unknown()])),
  },
  { title: 'CreateCaseRequest' },
)

export const CaseCreationLimitExceededSchema = t.Unknown()

export const DescribeAttachmentResponseSchema = t.Object(
  { attachment: t.Optional(t.Intersect([AttachmentSchema, t.Unknown()])) },
  {
    description:
      'The content and file name of the attachment returned by the <a>DescribeAttachment</a> operation.',
  },
)

export const AttachmentIdSchema = t.String()

export const DescribeAttachmentRequestSchema = t.Object(
  { attachmentId: t.Intersect([AttachmentIdSchema, t.Unknown()]) },
  { title: 'DescribeAttachmentRequest' },
)

export const DescribeAttachmentLimitExceededSchema = t.Unknown()

export const AttachmentIdNotFoundSchema = t.Unknown()

export const DisplayIdSchema = t.String()

export const StatusSchema = t.String()

export const SubmittedBySchema = t.String()

export const TimeCreatedSchema = t.String()

export const AttachmentDetailsSchema = t.Object(
  {
    attachmentId: t.Optional(t.Intersect([AttachmentIdSchema, t.Unknown()])),
    fileName: t.Optional(t.Intersect([FileNameSchema, t.Unknown()])),
  },
  {
    description:
      'The file name and ID of an attachment to a case communication. You can use the ID to retrieve the attachment with the <a>DescribeAttachment</a> operation.',
  },
)

export const AttachmentSetSchema = t.Array(AttachmentDetailsSchema)

export const CommunicationSchema = t.Object(
  {
    caseId: t.Optional(t.Intersect([CaseIdSchema, t.Unknown()])),
    body: t.Optional(t.Intersect([CommunicationBodySchema, t.Unknown()])),
    submittedBy: t.Optional(t.Intersect([SubmittedBySchema, t.Unknown()])),
    timeCreated: t.Optional(t.Intersect([TimeCreatedSchema, t.Unknown()])),
    attachmentSet: t.Optional(t.Intersect([AttachmentSetSchema, t.Unknown()])),
  },
  {
    description:
      'A communication associated with a support case. The communication consists of the case ID, the message body, attachment information, the submitter of the communication, and the date and time of the communication.',
  },
)

export const CommunicationListSchema = t.Array(CommunicationSchema)

export const NextTokenSchema = t.String()

export const RecentCaseCommunicationsSchema = t.Object(
  {
    communications: t.Optional(t.Intersect([CommunicationListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'The five most recent communications associated with the case.' },
)

export const CaseDetailsSchema = t.Object(
  {
    caseId: t.Optional(t.Intersect([CaseIdSchema, t.Unknown()])),
    displayId: t.Optional(t.Intersect([DisplayIdSchema, t.Unknown()])),
    subject: t.Optional(t.Intersect([SubjectSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    serviceCode: t.Optional(t.Intersect([ServiceCodeSchema, t.Unknown()])),
    categoryCode: t.Optional(t.Intersect([CategoryCodeSchema, t.Unknown()])),
    severityCode: t.Optional(t.Intersect([SeverityCodeSchema, t.Unknown()])),
    submittedBy: t.Optional(t.Intersect([SubmittedBySchema, t.Unknown()])),
    timeCreated: t.Optional(t.Intersect([TimeCreatedSchema, t.Unknown()])),
    recentCommunications: t.Optional(t.Intersect([RecentCaseCommunicationsSchema, t.Unknown()])),
    ccEmailAddresses: t.Optional(t.Intersect([CcEmailAddressListSchema, t.Unknown()])),
    language: t.Optional(t.Intersect([LanguageSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A JSON-formatted object that contains the metadata for a support case. It is contained in the response from a <a>DescribeCases</a> request. <b>CaseDetails</b> contains the following fields:</p> <ul> <li> <p> <b>caseId</b> - The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i>.</p> </li> <li> <p> <b>categoryCode</b> - The category of problem for the support case. Corresponds to the <code>CategoryCode</code> values returned by a call to <a>DescribeServices</a>.</p> </li> <li> <p> <b>displayId</b> - The identifier for the case on pages in the Amazon Web Services Support Center.</p> </li> <li> <p> <b>language</b> - The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.</p> </li> <li> <p> <b>nextToken</b> - A resumption point for pagination.</p> </li> <li> <p> <b>recentCommunications</b> - One or more <a>Communication</a> objects. Fields of these objects are <code>attachments</code>, <code>body</code>, <code>caseId</code>, <code>submittedBy</code>, and <code>timeCreated</code>.</p> </li> <li> <p> <b>serviceCode</b> - The identifier for the Amazon Web Services service that corresponds to the service code defined in the call to <a>DescribeServices</a>.</p> </li> <li> <p> <b>severityCode</b> - The severity code assigned to the case. Contains one of the values returned by the call to <a>DescribeSeverityLevels</a>. The possible values are: <code>low</code>, <code>normal</code>, <code>high</code>, <code>urgent</code>, and <code>critical</code>.</p> </li> <li> <p> <b>status</b> - The status of the case in the Amazon Web Services Support Center. Valid values:</p> <ul> <li> <p> <code>opened</code> </p> </li> <li> <p> <code>pending-customer-action</code> </p> </li> <li> <p> <code>reopened</code> </p> </li> <li> <p> <code>resolved</code> </p> </li> <li> <p> <code>unassigned</code> </p> </li> <li> <p> <code>work-in-progress</code> </p> </li> </ul> </li> <li> <p> <b>subject</b> - The subject line of the case.</p> </li> <li> <p> <b>submittedBy</b> - The email address of the account that submitted the case.</p> </li> <li> <p> <b>timeCreated</b> - The time the case was created, in ISO-8601 format.</p> </li> </ul>',
  },
)

export const CaseListSchema = t.Array(CaseDetailsSchema)

export const DescribeCasesResponseSchema = t.Object(
  {
    cases: t.Optional(t.Intersect([CaseListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    description:
      'Returns an array of <a href="https://docs.aws.amazon.com/awssupport/latest/APIReference/API_CaseDetails.html">CaseDetails</a> objects and a <code>nextToken</code> that defines a point for pagination in the result set.',
  },
)

export const CaseIdListSchema = t.Array(CaseIdSchema, { minItems: 0, maxItems: 100 })

export const AfterTimeSchema = t.String()

export const BeforeTimeSchema = t.String()

export const IncludeResolvedCasesSchema = t.Boolean()

export const MaxResultsSchema = t.Integer({ minimum: 10, maximum: 100 })

export const IncludeCommunicationsSchema = t.Boolean()

export const DescribeCasesRequestSchema = t.Object(
  {
    caseIdList: t.Optional(t.Intersect([CaseIdListSchema, t.Unknown()])),
    displayId: t.Optional(t.Intersect([DisplayIdSchema, t.Unknown()])),
    afterTime: t.Optional(t.Intersect([AfterTimeSchema, t.Unknown()])),
    beforeTime: t.Optional(t.Intersect([BeforeTimeSchema, t.Unknown()])),
    includeResolvedCases: t.Optional(t.Intersect([IncludeResolvedCasesSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    language: t.Optional(t.Intersect([LanguageSchema, t.Unknown()])),
    includeCommunications: t.Optional(t.Intersect([IncludeCommunicationsSchema, t.Unknown()])),
  },
  { title: 'DescribeCasesRequest' },
)

export const DescribeCommunicationsResponseSchema = t.Object(
  {
    communications: t.Optional(t.Intersect([CommunicationListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'The communications returned by the <a>DescribeCommunications</a> operation.' },
)

export const DescribeCommunicationsRequestSchema = t.Object(
  {
    caseId: t.Intersect([CaseIdSchema, t.Unknown()]),
    beforeTime: t.Optional(t.Intersect([BeforeTimeSchema, t.Unknown()])),
    afterTime: t.Optional(t.Intersect([AfterTimeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeCommunicationsRequest' },
)

export const ServiceNameSchema = t.String()

export const CategoryNameSchema = t.String()

export const CategorySchema = t.Object(
  {
    code: t.Optional(t.Intersect([CategoryCodeSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([CategoryNameSchema, t.Unknown()])),
  },
  {
    description:
      'A JSON-formatted name/value pair that represents the category name and category code of the problem, selected from the <a>DescribeServices</a> response for each Amazon Web Services service.',
  },
)

export const CategoryListSchema = t.Array(CategorySchema)

export const ServiceSchema = t.Object(
  {
    code: t.Optional(t.Intersect([ServiceCodeSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ServiceNameSchema, t.Unknown()])),
    categories: t.Optional(t.Intersect([CategoryListSchema, t.Unknown()])),
  },
  {
    description:
      'Information about an Amazon Web Services service returned by the <a>DescribeServices</a> operation.',
  },
)

export const ServiceListSchema = t.Array(ServiceSchema)

export const DescribeServicesResponseSchema = t.Object(
  { services: t.Optional(t.Intersect([ServiceListSchema, t.Unknown()])) },
  {
    description:
      'The list of Amazon Web Services services returned by the <a>DescribeServices</a> operation.',
  },
)

export const ServiceCodeListSchema = t.Array(ServiceCodeSchema, { minItems: 0, maxItems: 100 })

export const DescribeServicesRequestSchema = t.Object(
  {
    serviceCodeList: t.Optional(t.Intersect([ServiceCodeListSchema, t.Unknown()])),
    language: t.Optional(t.Intersect([LanguageSchema, t.Unknown()])),
  },
  { title: 'DescribeServicesRequest' },
)

export const SeverityLevelCodeSchema = t.String()

export const SeverityLevelNameSchema = t.String()

export const SeverityLevelSchema = t.Object(
  {
    code: t.Optional(t.Intersect([SeverityLevelCodeSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([SeverityLevelNameSchema, t.Unknown()])),
  },
  {
    description:
      'A code and name pair that represents the severity level of a support case. The available values depend on the support plan for the account. For more information, see <a href="https://docs.aws.amazon.com/awssupport/latest/user/case-management.html#choosing-severity">Choosing a severity</a> in the <i>Amazon Web Services Support User Guide</i>.',
  },
)

export const SeverityLevelsListSchema = t.Array(SeverityLevelSchema)

export const DescribeSeverityLevelsResponseSchema = t.Object(
  { severityLevels: t.Optional(t.Intersect([SeverityLevelsListSchema, t.Unknown()])) },
  {
    description:
      'The list of severity levels returned by the <a>DescribeSeverityLevels</a> operation.',
  },
)

export const DescribeSeverityLevelsRequestSchema = t.Object(
  { language: t.Optional(t.Intersect([LanguageSchema, t.Unknown()])) },
  { title: 'DescribeSeverityLevelsRequest' },
)

export const StringSchema = t.String()

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const TrustedAdvisorCheckRefreshStatusSchema = t.Object(
  {
    checkId: t.Intersect([StringSchema, t.Unknown()]),
    status: t.Intersect([StringSchema, t.Unknown()]),
    millisUntilNextRefreshable: t.Intersect([LongSchema, t.Unknown()]),
  },
  { description: 'The refresh status of a Trusted Advisor check.' },
)

export const TrustedAdvisorCheckRefreshStatusListSchema = t.Array(
  TrustedAdvisorCheckRefreshStatusSchema,
)

export const DescribeTrustedAdvisorCheckRefreshStatusesResponseSchema = t.Object(
  { statuses: t.Intersect([TrustedAdvisorCheckRefreshStatusListSchema, t.Unknown()]) },
  {
    description:
      'The statuses of the Trusted Advisor checks returned by the <a>DescribeTrustedAdvisorCheckRefreshStatuses</a> operation.',
  },
)

export const StringListSchema = t.Array(StringSchema)

export const DescribeTrustedAdvisorCheckRefreshStatusesRequestSchema = t.Object(
  { checkIds: t.Intersect([StringListSchema, t.Unknown()]) },
  { title: 'DescribeTrustedAdvisorCheckRefreshStatusesRequest' },
)

export const TrustedAdvisorResourcesSummarySchema = t.Object(
  {
    resourcesProcessed: t.Intersect([LongSchema, t.Unknown()]),
    resourcesFlagged: t.Intersect([LongSchema, t.Unknown()]),
    resourcesIgnored: t.Intersect([LongSchema, t.Unknown()]),
    resourcesSuppressed: t.Intersect([LongSchema, t.Unknown()]),
  },
  {
    description:
      'Details about Amazon Web Services resources that were analyzed in a call to Trusted Advisor <a>DescribeTrustedAdvisorCheckSummaries</a>.',
  },
)

export const DoubleSchema = t.Number({ format: 'double' })

export const TrustedAdvisorCostOptimizingSummarySchema = t.Object(
  {
    estimatedMonthlySavings: t.Intersect([DoubleSchema, t.Unknown()]),
    estimatedPercentMonthlySavings: t.Intersect([DoubleSchema, t.Unknown()]),
  },
  {
    description:
      'The estimated cost savings that might be realized if the recommended operations are taken.',
  },
)

export const TrustedAdvisorCategorySpecificSummarySchema = t.Object(
  {
    costOptimizing: t.Optional(
      t.Intersect([TrustedAdvisorCostOptimizingSummarySchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The container for summary information that relates to the category of the Trusted Advisor check.',
  },
)

export const BooleanSchema = t.Boolean()

export const TrustedAdvisorResourceDetailSchema = t.Object(
  {
    status: t.Intersect([StringSchema, t.Unknown()]),
    region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourceId: t.Intersect([StringSchema, t.Unknown()]),
    isSuppressed: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    metadata: t.Intersect([StringListSchema, t.Unknown()]),
  },
  { description: 'Contains information about a resource identified by a Trusted Advisor check.' },
)

export const TrustedAdvisorResourceDetailListSchema = t.Array(TrustedAdvisorResourceDetailSchema)

export const TrustedAdvisorCheckResultSchema = t.Object(
  {
    checkId: t.Intersect([StringSchema, t.Unknown()]),
    timestamp: t.Intersect([StringSchema, t.Unknown()]),
    status: t.Intersect([StringSchema, t.Unknown()]),
    resourcesSummary: TrustedAdvisorResourcesSummarySchema,
    categorySpecificSummary: t.Intersect([
      TrustedAdvisorCategorySpecificSummarySchema,
      t.Unknown(),
    ]),
    flaggedResources: t.Intersect([TrustedAdvisorResourceDetailListSchema, t.Unknown()]),
  },
  {
    description:
      'The results of a Trusted Advisor check returned by <a>DescribeTrustedAdvisorCheckResult</a>.',
  },
)

export const DescribeTrustedAdvisorCheckResultResponseSchema = t.Object(
  { result: t.Optional(t.Intersect([TrustedAdvisorCheckResultSchema, t.Unknown()])) },
  {
    description:
      'The result of the Trusted Advisor check returned by the <a>DescribeTrustedAdvisorCheckResult</a> operation.',
  },
)

export const DescribeTrustedAdvisorCheckResultRequestSchema = t.Object(
  {
    checkId: t.Intersect([StringSchema, t.Unknown()]),
    language: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeTrustedAdvisorCheckResultRequest', description: '<p/>' },
)

export const TrustedAdvisorCheckSummarySchema = t.Object(
  {
    checkId: t.Intersect([StringSchema, t.Unknown()]),
    timestamp: t.Intersect([StringSchema, t.Unknown()]),
    status: t.Intersect([StringSchema, t.Unknown()]),
    hasFlaggedResources: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    resourcesSummary: TrustedAdvisorResourcesSummarySchema,
    categorySpecificSummary: t.Intersect([
      TrustedAdvisorCategorySpecificSummarySchema,
      t.Unknown(),
    ]),
  },
  {
    description:
      'A summary of a Trusted Advisor check result, including the alert status, last refresh, and number of resources examined.',
  },
)

export const TrustedAdvisorCheckSummaryListSchema = t.Array(TrustedAdvisorCheckSummarySchema)

export const DescribeTrustedAdvisorCheckSummariesResponseSchema = t.Object(
  { summaries: t.Intersect([TrustedAdvisorCheckSummaryListSchema, t.Unknown()]) },
  {
    description:
      'The summaries of the Trusted Advisor checks returned by the <a>DescribeTrustedAdvisorCheckSummaries</a> operation.',
  },
)

export const DescribeTrustedAdvisorCheckSummariesRequestSchema = t.Object(
  { checkIds: t.Intersect([StringListSchema, t.Unknown()]) },
  { title: 'DescribeTrustedAdvisorCheckSummariesRequest' },
)

export const TrustedAdvisorCheckDescriptionSchema = t.Object(
  {
    id: t.Intersect([StringSchema, t.Unknown()]),
    name: t.Intersect([StringSchema, t.Unknown()]),
    description: t.Intersect([StringSchema, t.Unknown()]),
    category: t.Intersect([StringSchema, t.Unknown()]),
    metadata: t.Intersect([StringListSchema, t.Unknown()]),
  },
  { description: 'The description and metadata for a Trusted Advisor check.' },
)

export const TrustedAdvisorCheckListSchema = t.Array(TrustedAdvisorCheckDescriptionSchema)

export const DescribeTrustedAdvisorChecksResponseSchema = t.Object(
  { checks: t.Intersect([TrustedAdvisorCheckListSchema, t.Unknown()]) },
  {
    description:
      'Information about the Trusted Advisor checks returned by the <a>DescribeTrustedAdvisorChecks</a> operation.',
  },
)

export const DescribeTrustedAdvisorChecksRequestSchema = t.Object(
  { language: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DescribeTrustedAdvisorChecksRequest' },
)

export const RefreshTrustedAdvisorCheckResponseSchema = t.Object(
  { status: t.Intersect([TrustedAdvisorCheckRefreshStatusSchema, t.Unknown()]) },
  { description: 'The current refresh status of a Trusted Advisor check.' },
)

export const RefreshTrustedAdvisorCheckRequestSchema = t.Object(
  { checkId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'RefreshTrustedAdvisorCheckRequest', description: '<p/>' },
)

export const CaseStatusSchema = t.String()

export const ResolveCaseResponseSchema = t.Object(
  {
    initialCaseStatus: t.Optional(t.Intersect([CaseStatusSchema, t.Unknown()])),
    finalCaseStatus: t.Optional(t.Intersect([CaseStatusSchema, t.Unknown()])),
  },
  { description: 'The status of the case returned by the <a>ResolveCase</a> operation.' },
)

export const ResolveCaseRequestSchema = t.Object(
  { caseId: t.Optional(t.Intersect([CaseIdSchema, t.Unknown()])) },
  { title: 'ResolveCaseRequest' },
)
