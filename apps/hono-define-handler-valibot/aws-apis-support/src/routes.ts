import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AttachmentSetIdSchema = v.string()

export type AttachmentSetId = v.InferOutput<typeof AttachmentSetIdSchema>

export const ExpiryTimeSchema = v.string()

export type ExpiryTime = v.InferOutput<typeof ExpiryTimeSchema>

export const AddAttachmentsToSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      attachmentSetId: v.intersect([
        AttachmentSetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the attachment set. If an <code>attachmentSetId</code> was not specified, a new attachment set is created, and the ID of the set is returned in the response. If an <code>attachmentSetId</code> was specified, the attachments are added to the specified set, if it exists.',
          ),
        ),
      ]),
      expiryTime: v.intersect([
        ExpiryTimeSchema,
        v.pipe(v.any(), v.description('The time and date when the attachment set expires.')),
      ]),
    }),
  ),
  v.description(
    'The ID and expiry time of the attachment set returned by the <a>AddAttachmentsToSet</a> operation.',
  ),
)

export type AddAttachmentsToSetResponse = v.InferOutput<typeof AddAttachmentsToSetResponseSchema>

export const FileNameSchema = v.string()

export type FileName = v.InferOutput<typeof FileNameSchema>

export const DataSchema = v.string()

export type Data = v.InferOutput<typeof DataSchema>

export const AttachmentSchema = v.pipe(
  v.partial(
    v.object({
      fileName: v.intersect([
        FileNameSchema,
        v.pipe(v.any(), v.description('The name of the attachment file.')),
      ]),
      data: v.intersect([
        DataSchema,
        v.pipe(v.any(), v.description('The content of the attachment file.')),
      ]),
    }),
  ),
  v.description(
    'An attachment to a case communication. The attachment consists of the file name and the content of the file.',
  ),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const AttachmentsSchema = v.array(AttachmentSchema)

export type Attachments = v.InferOutput<typeof AttachmentsSchema>

export const AddAttachmentsToSetRequestSchema = v.object({
  attachmentSetId: v.optional(
    v.intersect([
      AttachmentSetIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the attachment set. If an <code>attachmentSetId</code> is not specified, a new attachment set is created, and the ID of the set is returned in the response. If an <code>attachmentSetId</code> is specified, the attachments are added to the specified set, if it exists.',
        ),
      ),
    ]),
  ),
  attachments: v.intersect([
    AttachmentsSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>One or more attachments to add to the set. You can add up to three attachments per set. The size limit is 5 MB per attachment.</p> <p>In the <code>Attachment</code> object, use the <code>data</code> parameter to specify the contents of the attachment file. In the previous request syntax, the value for <code>data</code> appear as <code>blob</code>, which is represented as a base64-encoded string. The value for <code>fileName</code> is the name of the attachment, such as <code>troubleshoot-screenshot.png</code>.</p>',
      ),
    ),
  ]),
})

export type AddAttachmentsToSetRequest = v.InferOutput<typeof AddAttachmentsToSetRequestSchema>

export const InternalServerErrorSchema = v.any()

export type InternalServerError = v.InferOutput<typeof InternalServerErrorSchema>

export const AttachmentSetIdNotFoundSchema = v.any()

export type AttachmentSetIdNotFound = v.InferOutput<typeof AttachmentSetIdNotFoundSchema>

export const AttachmentSetExpiredSchema = v.any()

export type AttachmentSetExpired = v.InferOutput<typeof AttachmentSetExpiredSchema>

export const AttachmentSetSizeLimitExceededSchema = v.any()

export type AttachmentSetSizeLimitExceeded = v.InferOutput<
  typeof AttachmentSetSizeLimitExceededSchema
>

export const AttachmentLimitExceededSchema = v.any()

export type AttachmentLimitExceeded = v.InferOutput<typeof AttachmentLimitExceededSchema>

export const ResultSchema = v.boolean()

export type Result = v.InferOutput<typeof ResultSchema>

export const AddCommunicationToCaseResponseSchema = v.pipe(
  v.partial(
    v.object({
      result: v.intersect([
        ResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'True if <a>AddCommunicationToCase</a> succeeds. Otherwise, returns an error.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The result of the <a>AddCommunicationToCase</a> operation.'),
)

export type AddCommunicationToCaseResponse = v.InferOutput<
  typeof AddCommunicationToCaseResponseSchema
>

export const CaseIdSchema = v.string()

export type CaseId = v.InferOutput<typeof CaseIdSchema>

export const CommunicationBodySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8000))

export type CommunicationBody = v.InferOutput<typeof CommunicationBodySchema>

export const CcEmailAddressSchema = v.string()

export type CcEmailAddress = v.InferOutput<typeof CcEmailAddressSchema>

export const CcEmailAddressListSchema = v.pipe(
  v.array(CcEmailAddressSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type CcEmailAddressList = v.InferOutput<typeof CcEmailAddressListSchema>

export const AddCommunicationToCaseRequestSchema = v.object({
  caseId: v.optional(
    v.intersect([
      CaseIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
        ),
      ),
    ]),
  ),
  communicationBody: v.intersect([
    CommunicationBodySchema,
    v.pipe(
      v.any(),
      v.description('The body of an email communication to add to the support case.'),
    ),
  ]),
  ccEmailAddresses: v.optional(
    v.intersect([
      CcEmailAddressListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The email addresses in the CC line of an email to be added to the support case.',
        ),
      ),
    ]),
  ),
  attachmentSetId: v.optional(
    v.intersect([
      AttachmentSetIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of a set of one or more attachments for the communication to add to the case. Create the set by calling <a>AddAttachmentsToSet</a> ',
        ),
      ),
    ]),
  ),
})

export type AddCommunicationToCaseRequest = v.InferOutput<
  typeof AddCommunicationToCaseRequestSchema
>

export const CaseIdNotFoundSchema = v.any()

export type CaseIdNotFound = v.InferOutput<typeof CaseIdNotFoundSchema>

export const CreateCaseResponseSchema = v.pipe(
  v.partial(
    v.object({
      caseId: v.intersect([
        CaseIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The support case ID requested or returned in the call. The case ID is an alphanumeric string in the following format: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The support case ID returned by a successful completion of the <a>CreateCase</a> operation.',
  ),
)

export type CreateCaseResponse = v.InferOutput<typeof CreateCaseResponseSchema>

export const SubjectSchema = v.string()

export type Subject = v.InferOutput<typeof SubjectSchema>

export const ServiceCodeSchema = v.string()

export type ServiceCode = v.InferOutput<typeof ServiceCodeSchema>

export const SeverityCodeSchema = v.string()

export type SeverityCode = v.InferOutput<typeof SeverityCodeSchema>

export const CategoryCodeSchema = v.string()

export type CategoryCode = v.InferOutput<typeof CategoryCodeSchema>

export const LanguageSchema = v.string()

export type Language = v.InferOutput<typeof LanguageSchema>

export const IssueTypeSchema = v.string()

export type IssueType = v.InferOutput<typeof IssueTypeSchema>

export const CreateCaseRequestSchema = v.object({
  subject: v.intersect([
    SubjectSchema,
    v.pipe(
      v.any(),
      v.description(
        'The title of the support case. The title appears in the <b>Subject</b> field on the Amazon Web Services Support Center <a href="https://console.aws.amazon.com/support/home#/case/create">Create Case</a> page.',
      ),
    ),
  ]),
  serviceCode: v.optional(
    v.intersect([
      ServiceCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The code for the Amazon Web Services service. You can use the <a>DescribeServices</a> operation to get the possible <code>serviceCode</code> values.',
        ),
      ),
    ]),
  ),
  severityCode: v.optional(
    v.intersect([
      SeverityCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A value that indicates the urgency of the case. This value determines the response time according to your service level agreement with Amazon Web Services Support. You can use the <a>DescribeSeverityLevels</a> operation to get the possible values for <code>severityCode</code>. </p> <p>For more information, see <a>SeverityLevel</a> and <a href="https://docs.aws.amazon.com/awssupport/latest/user/getting-started.html#choosing-severity">Choosing a Severity</a> in the <i>Amazon Web Services Support User Guide</i>.</p> <note> <p>The availability of severity levels depends on the support plan for the Amazon Web Services account.</p> </note>',
        ),
      ),
    ]),
  ),
  categoryCode: v.optional(
    v.intersect([
      CategoryCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The category of problem for the support case. You also use the <a>DescribeServices</a> operation to get the category code for a service. Each Amazon Web Services service defines its own set of category codes.',
        ),
      ),
    ]),
  ),
  communicationBody: v.intersect([
    CommunicationBodySchema,
    v.pipe(
      v.any(),
      v.description(
        'The communication body text that describes the issue. This text appears in the <b>Description</b> field on the Amazon Web Services Support Center <a href="https://console.aws.amazon.com/support/home#/case/create">Create Case</a> page.',
      ),
    ),
  ]),
  ccEmailAddresses: v.optional(
    v.intersect([
      CcEmailAddressListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of email addresses that Amazon Web Services Support copies on case correspondence. Amazon Web Services Support identifies the account that creates the case when you specify your Amazon Web Services credentials in an HTTP POST method or use the <a href="http://aws.amazon.com/tools/">Amazon Web Services SDKs</a>. ',
        ),
      ),
    ]),
  ),
  language: v.optional(
    v.intersect([
      LanguageSchema,
      v.pipe(
        v.any(),
        v.description(
          'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
        ),
      ),
    ]),
  ),
  issueType: v.optional(
    v.intersect([
      IssueTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The type of issue for the case. You can specify <code>customer-service</code> or <code>technical</code>. If you don't specify a value, the default is <code>technical</code>.",
        ),
      ),
    ]),
  ),
  attachmentSetId: v.optional(
    v.intersect([
      AttachmentSetIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of a set of one or more attachments for the case. Create the set by using the <a>AddAttachmentsToSet</a> operation.',
        ),
      ),
    ]),
  ),
})

export type CreateCaseRequest = v.InferOutput<typeof CreateCaseRequestSchema>

export const CaseCreationLimitExceededSchema = v.any()

export type CaseCreationLimitExceeded = v.InferOutput<typeof CaseCreationLimitExceededSchema>

export const DescribeAttachmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.intersect([
        AttachmentSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This object includes the attachment content and file name.</p> <p>In the previous response syntax, the value for the <code>data</code> parameter appears as <code>blob</code>, which is represented as a base64-encoded string. The value for <code>fileName</code> is the name of the attachment, such as <code>troubleshoot-screenshot.png</code>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The content and file name of the attachment returned by the <a>DescribeAttachment</a> operation.',
  ),
)

export type DescribeAttachmentResponse = v.InferOutput<typeof DescribeAttachmentResponseSchema>

export const AttachmentIdSchema = v.string()

export type AttachmentId = v.InferOutput<typeof AttachmentIdSchema>

export const DescribeAttachmentRequestSchema = v.object({
  attachmentId: v.intersect([
    AttachmentIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the attachment to return. Attachment IDs are returned by the <a>DescribeCommunications</a> operation.',
      ),
    ),
  ]),
})

export type DescribeAttachmentRequest = v.InferOutput<typeof DescribeAttachmentRequestSchema>

export const DescribeAttachmentLimitExceededSchema = v.any()

export type DescribeAttachmentLimitExceeded = v.InferOutput<
  typeof DescribeAttachmentLimitExceededSchema
>

export const AttachmentIdNotFoundSchema = v.any()

export type AttachmentIdNotFound = v.InferOutput<typeof AttachmentIdNotFoundSchema>

export const DisplayIdSchema = v.string()

export type DisplayId = v.InferOutput<typeof DisplayIdSchema>

export const StatusSchema = v.string()

export type Status = v.InferOutput<typeof StatusSchema>

export const SubmittedBySchema = v.string()

export type SubmittedBy = v.InferOutput<typeof SubmittedBySchema>

export const TimeCreatedSchema = v.string()

export type TimeCreated = v.InferOutput<typeof TimeCreatedSchema>

export const AttachmentDetailsSchema = v.pipe(
  v.partial(
    v.object({
      attachmentId: v.intersect([
        AttachmentIdSchema,
        v.pipe(v.any(), v.description('The ID of the attachment.')),
      ]),
      fileName: v.intersect([
        FileNameSchema,
        v.pipe(v.any(), v.description('The file name of the attachment.')),
      ]),
    }),
  ),
  v.description(
    'The file name and ID of an attachment to a case communication. You can use the ID to retrieve the attachment with the <a>DescribeAttachment</a> operation.',
  ),
)

export type AttachmentDetails = v.InferOutput<typeof AttachmentDetailsSchema>

export const AttachmentSetSchema = v.array(AttachmentDetailsSchema)

export type AttachmentSet = v.InferOutput<typeof AttachmentSetSchema>

export const CommunicationSchema = v.pipe(
  v.partial(
    v.object({
      caseId: v.intersect([
        CaseIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
          ),
        ),
      ]),
      body: v.intersect([
        CommunicationBodySchema,
        v.pipe(
          v.any(),
          v.description(
            'The text of the communication between the customer and Amazon Web Services Support.',
          ),
        ),
      ]),
      submittedBy: v.intersect([
        SubmittedBySchema,
        v.pipe(
          v.any(),
          v.description(
            'The identity of the account that submitted, or responded to, the support case. Customer entries include the role or IAM user as well as the email address. For example, "AdminRole (Role) &lt;janedoe@example.com&gt;. Entries from the Amazon Web Services Support team display "Amazon Web Services," and don\'t show an email address. ',
          ),
        ),
      ]),
      timeCreated: v.intersect([
        TimeCreatedSchema,
        v.pipe(v.any(), v.description('The time the communication was created.')),
      ]),
      attachmentSet: v.intersect([
        AttachmentSetSchema,
        v.pipe(
          v.any(),
          v.description('Information about the attachments to the case communication.'),
        ),
      ]),
    }),
  ),
  v.description(
    'A communication associated with a support case. The communication consists of the case ID, the message body, attachment information, the submitter of the communication, and the date and time of the communication.',
  ),
)

export type Communication = v.InferOutput<typeof CommunicationSchema>

export const CommunicationListSchema = v.array(CommunicationSchema)

export type CommunicationList = v.InferOutput<typeof CommunicationListSchema>

export const NextTokenSchema = v.string()

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const RecentCaseCommunicationsSchema = v.pipe(
  v.partial(
    v.object({
      communications: v.intersect([
        CommunicationListSchema,
        v.pipe(
          v.any(),
          v.description('The five most recent communications associated with the case.'),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('A resumption point for pagination.')),
      ]),
    }),
  ),
  v.description('The five most recent communications associated with the case.'),
)

export type RecentCaseCommunications = v.InferOutput<typeof RecentCaseCommunicationsSchema>

export const CaseDetailsSchema = v.pipe(
  v.partial(
    v.object({
      caseId: v.intersect([
        CaseIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
          ),
        ),
      ]),
      displayId: v.intersect([
        DisplayIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID displayed for the case in the Amazon Web Services Support Center. This is a numeric string.',
          ),
        ),
      ]),
      subject: v.intersect([
        SubjectSchema,
        v.pipe(
          v.any(),
          v.description('The subject line for the case in the Amazon Web Services Support Center.'),
        ),
      ]),
      status: v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the case.</p> <p>Valid values:</p> <ul> <li> <p> <code>opened</code> </p> </li> <li> <p> <code>pending-customer-action</code> </p> </li> <li> <p> <code>reopened</code> </p> </li> <li> <p> <code>resolved</code> </p> </li> <li> <p> <code>unassigned</code> </p> </li> <li> <p> <code>work-in-progress</code> </p> </li> </ul>',
          ),
        ),
      ]),
      serviceCode: v.intersect([
        ServiceCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code for the Amazon Web Services service. You can get a list of codes and the corresponding service names by calling <a>DescribeServices</a>.',
          ),
        ),
      ]),
      categoryCode: v.intersect([
        CategoryCodeSchema,
        v.pipe(v.any(), v.description('The category of problem for the support case.')),
      ]),
      severityCode: v.intersect([
        SeverityCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code for the severity level returned by the call to <a>DescribeSeverityLevels</a>.',
          ),
        ),
      ]),
      submittedBy: v.intersect([
        SubmittedBySchema,
        v.pipe(v.any(), v.description('The email address of the account that submitted the case.')),
      ]),
      timeCreated: v.intersect([
        TimeCreatedSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the case was created in the Amazon Web Services Support Center.',
          ),
        ),
      ]),
      recentCommunications: v.intersect([
        RecentCaseCommunicationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The five most recent communications between you and Amazon Web Services Support Center, including the IDs of any attachments to the communications. Also includes a <code>nextToken</code> that you can use to retrieve earlier communications.',
          ),
        ),
      ]),
      ccEmailAddresses: v.intersect([
        CcEmailAddressListSchema,
        v.pipe(
          v.any(),
          v.description('The email addresses that receive copies of communication about the case.'),
        ),
      ]),
      language: v.intersect([
        LanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>A JSON-formatted object that contains the metadata for a support case. It is contained in the response from a <a>DescribeCases</a> request. <b>CaseDetails</b> contains the following fields:</p> <ul> <li> <p> <b>caseId</b> - The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i>.</p> </li> <li> <p> <b>categoryCode</b> - The category of problem for the support case. Corresponds to the <code>CategoryCode</code> values returned by a call to <a>DescribeServices</a>.</p> </li> <li> <p> <b>displayId</b> - The identifier for the case on pages in the Amazon Web Services Support Center.</p> </li> <li> <p> <b>language</b> - The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.</p> </li> <li> <p> <b>nextToken</b> - A resumption point for pagination.</p> </li> <li> <p> <b>recentCommunications</b> - One or more <a>Communication</a> objects. Fields of these objects are <code>attachments</code>, <code>body</code>, <code>caseId</code>, <code>submittedBy</code>, and <code>timeCreated</code>.</p> </li> <li> <p> <b>serviceCode</b> - The identifier for the Amazon Web Services service that corresponds to the service code defined in the call to <a>DescribeServices</a>.</p> </li> <li> <p> <b>severityCode</b> - The severity code assigned to the case. Contains one of the values returned by the call to <a>DescribeSeverityLevels</a>. The possible values are: <code>low</code>, <code>normal</code>, <code>high</code>, <code>urgent</code>, and <code>critical</code>.</p> </li> <li> <p> <b>status</b> - The status of the case in the Amazon Web Services Support Center. Valid values:</p> <ul> <li> <p> <code>opened</code> </p> </li> <li> <p> <code>pending-customer-action</code> </p> </li> <li> <p> <code>reopened</code> </p> </li> <li> <p> <code>resolved</code> </p> </li> <li> <p> <code>unassigned</code> </p> </li> <li> <p> <code>work-in-progress</code> </p> </li> </ul> </li> <li> <p> <b>subject</b> - The subject line of the case.</p> </li> <li> <p> <b>submittedBy</b> - The email address of the account that submitted the case.</p> </li> <li> <p> <b>timeCreated</b> - The time the case was created, in ISO-8601 format.</p> </li> </ul>',
  ),
)

export type CaseDetails = v.InferOutput<typeof CaseDetailsSchema>

export const CaseListSchema = v.array(CaseDetailsSchema)

export type CaseList = v.InferOutput<typeof CaseListSchema>

export const DescribeCasesResponseSchema = v.pipe(
  v.partial(
    v.object({
      cases: v.intersect([
        CaseListSchema,
        v.pipe(v.any(), v.description('The details for the cases that match the request.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('A resumption point for pagination.')),
      ]),
    }),
  ),
  v.description(
    'Returns an array of <a href="https://docs.aws.amazon.com/awssupport/latest/APIReference/API_CaseDetails.html">CaseDetails</a> objects and a <code>nextToken</code> that defines a point for pagination in the result set.',
  ),
)

export type DescribeCasesResponse = v.InferOutput<typeof DescribeCasesResponseSchema>

export const CaseIdListSchema = v.pipe(v.array(CaseIdSchema), v.minLength(0), v.maxLength(100))

export type CaseIdList = v.InferOutput<typeof CaseIdListSchema>

export const AfterTimeSchema = v.string()

export type AfterTime = v.InferOutput<typeof AfterTimeSchema>

export const BeforeTimeSchema = v.string()

export type BeforeTime = v.InferOutput<typeof BeforeTimeSchema>

export const IncludeResolvedCasesSchema = v.boolean()

export type IncludeResolvedCases = v.InferOutput<typeof IncludeResolvedCasesSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const IncludeCommunicationsSchema = v.boolean()

export type IncludeCommunications = v.InferOutput<typeof IncludeCommunicationsSchema>

export const DescribeCasesRequestSchema = v.partial(
  v.object({
    caseIdList: v.intersect([
      CaseIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of ID numbers of the support cases you want returned. The maximum number of cases is 100.',
        ),
      ),
    ]),
    displayId: v.intersect([
      DisplayIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID displayed for a case in the Amazon Web Services Support Center user interface.',
        ),
      ),
    ]),
    afterTime: v.intersect([
      AfterTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The start date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
        ),
      ),
    ]),
    beforeTime: v.intersect([
      BeforeTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The end date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
        ),
      ),
    ]),
    includeResolvedCases: v.intersect([
      IncludeResolvedCasesSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether to include resolved support cases in the <code>DescribeCases</code> response. By default, resolved cases aren't included.",
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('A resumption point for pagination.')),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return before paginating.')),
    ]),
    language: v.intersect([
      LanguageSchema,
      v.pipe(
        v.any(),
        v.description(
          'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
        ),
      ),
    ]),
    includeCommunications: v.intersect([
      IncludeCommunicationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether to include communications in the <code>DescribeCases</code> response. By default, communications are included.',
        ),
      ),
    ]),
  }),
)

export type DescribeCasesRequest = v.InferOutput<typeof DescribeCasesRequestSchema>

export const DescribeCommunicationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      communications: v.intersect([
        CommunicationListSchema,
        v.pipe(v.any(), v.description('The communications for the case.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('A resumption point for pagination.')),
      ]),
    }),
  ),
  v.description('The communications returned by the <a>DescribeCommunications</a> operation.'),
)

export type DescribeCommunicationsResponse = v.InferOutput<
  typeof DescribeCommunicationsResponseSchema
>

export const DescribeCommunicationsRequestSchema = v.object({
  caseId: v.intersect([
    CaseIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
      ),
    ),
  ]),
  beforeTime: v.optional(
    v.intersect([
      BeforeTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The end date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
        ),
      ),
    ]),
  ),
  afterTime: v.optional(
    v.intersect([
      AfterTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The start date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('A resumption point for pagination.')),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return before paginating.')),
    ]),
  ),
})

export type DescribeCommunicationsRequest = v.InferOutput<
  typeof DescribeCommunicationsRequestSchema
>

export const ServiceNameSchema = v.string()

export type ServiceName = v.InferOutput<typeof ServiceNameSchema>

export const CategoryNameSchema = v.string()

export type CategoryName = v.InferOutput<typeof CategoryNameSchema>

export const CategorySchema = v.pipe(
  v.partial(
    v.object({
      code: v.intersect([
        CategoryCodeSchema,
        v.pipe(v.any(), v.description('The category code for the support case.')),
      ]),
      name: v.intersect([
        CategoryNameSchema,
        v.pipe(v.any(), v.description('The category name for the support case.')),
      ]),
    }),
  ),
  v.description(
    'A JSON-formatted name/value pair that represents the category name and category code of the problem, selected from the <a>DescribeServices</a> response for each Amazon Web Services service.',
  ),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const CategoryListSchema = v.array(CategorySchema)

export type CategoryList = v.InferOutput<typeof CategoryListSchema>

export const ServiceSchema = v.pipe(
  v.partial(
    v.object({
      code: v.intersect([
        ServiceCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code for an Amazon Web Services service returned by the <a>DescribeServices</a> response. The <code>name</code> element contains the corresponding friendly name.',
          ),
        ),
      ]),
      name: v.intersect([
        ServiceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The friendly name for an Amazon Web Services service. The <code>code</code> element contains the corresponding code.',
          ),
        ),
      ]),
      categories: v.intersect([
        CategoryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of categories that describe the type of support issue a case describes. Categories consist of a category name and a category code. Category names and codes are passed to Amazon Web Services Support when you call <a>CreateCase</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about an Amazon Web Services service returned by the <a>DescribeServices</a> operation.',
  ),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const ServiceListSchema = v.array(ServiceSchema)

export type ServiceList = v.InferOutput<typeof ServiceListSchema>

export const DescribeServicesResponseSchema = v.pipe(
  v.partial(
    v.object({
      services: v.intersect([
        ServiceListSchema,
        v.pipe(v.any(), v.description('A JSON-formatted list of Amazon Web Services services.')),
      ]),
    }),
  ),
  v.description(
    'The list of Amazon Web Services services returned by the <a>DescribeServices</a> operation.',
  ),
)

export type DescribeServicesResponse = v.InferOutput<typeof DescribeServicesResponseSchema>

export const ServiceCodeListSchema = v.pipe(
  v.array(ServiceCodeSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type ServiceCodeList = v.InferOutput<typeof ServiceCodeListSchema>

export const DescribeServicesRequestSchema = v.partial(
  v.object({
    serviceCodeList: v.intersect([
      ServiceCodeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A JSON-formatted list of service codes available for Amazon Web Services services.',
        ),
      ),
    ]),
    language: v.intersect([
      LanguageSchema,
      v.pipe(
        v.any(),
        v.description(
          'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
        ),
      ),
    ]),
  }),
)

export type DescribeServicesRequest = v.InferOutput<typeof DescribeServicesRequestSchema>

export const SeverityLevelCodeSchema = v.string()

export type SeverityLevelCode = v.InferOutput<typeof SeverityLevelCodeSchema>

export const SeverityLevelNameSchema = v.string()

export type SeverityLevelName = v.InferOutput<typeof SeverityLevelNameSchema>

export const SeverityLevelSchema = v.pipe(
  v.partial(
    v.object({
      code: v.intersect([
        SeverityLevelCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The code for case severity level.</p> <p>Valid values: <code>low</code> | <code>normal</code> | <code>high</code> | <code>urgent</code> | <code>critical</code> </p>',
          ),
        ),
      ]),
      name: v.intersect([
        SeverityLevelNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the severity level that corresponds to the severity level code.</p> <note> <p>The values returned by the API are different from the values that appear in the Amazon Web Services Support Center. For example, the API uses the code <code>low</code>, but the name appears as General guidance in Support Center. </p> <p>The following are the API code names and how they appear in the console:</p> <ul> <li> <p> <code>low</code> - General guidance</p> </li> <li> <p> <code>normal</code> - System impaired</p> </li> <li> <p> <code>high</code> - Production system impaired</p> </li> <li> <p> <code>urgent</code> - Production system down</p> </li> <li> <p> <code>critical</code> - Business-critical system down</p> </li> </ul> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/awssupport/latest/user/case-management.html#choosing-severity">Choosing a severity</a> in the <i>Amazon Web Services Support User Guide</i>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A code and name pair that represents the severity level of a support case. The available values depend on the support plan for the account. For more information, see <a href="https://docs.aws.amazon.com/awssupport/latest/user/case-management.html#choosing-severity">Choosing a severity</a> in the <i>Amazon Web Services Support User Guide</i>.',
  ),
)

export type SeverityLevel = v.InferOutput<typeof SeverityLevelSchema>

export const SeverityLevelsListSchema = v.array(SeverityLevelSchema)

export type SeverityLevelsList = v.InferOutput<typeof SeverityLevelsListSchema>

export const DescribeSeverityLevelsResponseSchema = v.pipe(
  v.partial(
    v.object({
      severityLevels: v.intersect([
        SeverityLevelsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The available severity levels for the support case. Available severity levels are defined by your service level agreement with Amazon Web Services.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The list of severity levels returned by the <a>DescribeSeverityLevels</a> operation.',
  ),
)

export type DescribeSeverityLevelsResponse = v.InferOutput<
  typeof DescribeSeverityLevelsResponseSchema
>

export const DescribeSeverityLevelsRequestSchema = v.partial(
  v.object({
    language: v.intersect([
      LanguageSchema,
      v.pipe(
        v.any(),
        v.description(
          'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
        ),
      ),
    ]),
  }),
)

export type DescribeSeverityLevelsRequest = v.InferOutput<
  typeof DescribeSeverityLevelsRequestSchema
>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const TrustedAdvisorCheckRefreshStatusSchema = v.pipe(
  v.object({
    checkId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the Trusted Advisor check.')),
    ]),
    status: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the Trusted Advisor check for which a refresh has been requested: </p> <ul> <li> <p> <code>none</code> - The check is not refreshed or the non-success status exceeds the timeout</p> </li> <li> <p> <code>enqueued</code> - The check refresh requests has entered the refresh queue</p> </li> <li> <p> <code>processing</code> - The check refresh request is picked up by the rule processing engine</p> </li> <li> <p> <code>success</code> - The check is successfully refreshed</p> </li> <li> <p> <code>abandoned</code> - The check refresh has failed</p> </li> </ul>',
        ),
      ),
    ]),
    millisUntilNextRefreshable: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The amount of time, in milliseconds, until the Trusted Advisor check is eligible for refresh.',
        ),
      ),
    ]),
  }),
  v.description('The refresh status of a Trusted Advisor check.'),
)

export type TrustedAdvisorCheckRefreshStatus = v.InferOutput<
  typeof TrustedAdvisorCheckRefreshStatusSchema
>

export const TrustedAdvisorCheckRefreshStatusListSchema = v.array(
  TrustedAdvisorCheckRefreshStatusSchema,
)

export type TrustedAdvisorCheckRefreshStatusList = v.InferOutput<
  typeof TrustedAdvisorCheckRefreshStatusListSchema
>

export const DescribeTrustedAdvisorCheckRefreshStatusesResponseSchema = v.pipe(
  v.object({
    statuses: v.intersect([
      TrustedAdvisorCheckRefreshStatusListSchema,
      v.pipe(v.any(), v.description('The refresh status of the specified Trusted Advisor checks.')),
    ]),
  }),
  v.description(
    'The statuses of the Trusted Advisor checks returned by the <a>DescribeTrustedAdvisorCheckRefreshStatuses</a> operation.',
  ),
)

export type DescribeTrustedAdvisorCheckRefreshStatusesResponse = v.InferOutput<
  typeof DescribeTrustedAdvisorCheckRefreshStatusesResponseSchema
>

export const StringListSchema = v.array(StringSchema)

export type StringList = v.InferOutput<typeof StringListSchema>

export const DescribeTrustedAdvisorCheckRefreshStatusesRequestSchema = v.object({
  checkIds: v.intersect([
    StringListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The IDs of the Trusted Advisor checks to get the status.</p> <note> <p>If you specify the check ID of a check that is automatically refreshed, you might see an <code>InvalidParameterValue</code> error.</p> </note>',
      ),
    ),
  ]),
})

export type DescribeTrustedAdvisorCheckRefreshStatusesRequest = v.InferOutput<
  typeof DescribeTrustedAdvisorCheckRefreshStatusesRequestSchema
>

export const TrustedAdvisorResourcesSummarySchema = v.pipe(
  v.object({
    resourcesProcessed: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of Amazon Web Services resources that were analyzed by the Trusted Advisor check.',
        ),
      ),
    ]),
    resourcesFlagged: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of Amazon Web Services resources that were flagged (listed) by the Trusted Advisor check.',
        ),
      ),
    ]),
    resourcesIgnored: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of Amazon Web Services resources ignored by Trusted Advisor because information was unavailable.',
        ),
      ),
    ]),
    resourcesSuppressed: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of Amazon Web Services resources ignored by Trusted Advisor because they were marked as suppressed by the user.',
        ),
      ),
    ]),
  }),
  v.description(
    'Details about Amazon Web Services resources that were analyzed in a call to Trusted Advisor <a>DescribeTrustedAdvisorCheckSummaries</a>.',
  ),
)

export type TrustedAdvisorResourcesSummary = v.InferOutput<
  typeof TrustedAdvisorResourcesSummarySchema
>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const TrustedAdvisorCostOptimizingSummarySchema = v.pipe(
  v.object({
    estimatedMonthlySavings: v.intersect([
      DoubleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The estimated monthly savings that might be realized if the recommended operations are taken.',
        ),
      ),
    ]),
    estimatedPercentMonthlySavings: v.intersect([
      DoubleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The estimated percentage of savings that might be realized if the recommended operations are taken.',
        ),
      ),
    ]),
  }),
  v.description(
    'The estimated cost savings that might be realized if the recommended operations are taken.',
  ),
)

export type TrustedAdvisorCostOptimizingSummary = v.InferOutput<
  typeof TrustedAdvisorCostOptimizingSummarySchema
>

export const TrustedAdvisorCategorySpecificSummarySchema = v.pipe(
  v.partial(
    v.object({
      costOptimizing: v.intersect([
        TrustedAdvisorCostOptimizingSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'The summary information about cost savings for a Trusted Advisor check that is in the Cost Optimizing category.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The container for summary information that relates to the category of the Trusted Advisor check.',
  ),
)

export type TrustedAdvisorCategorySpecificSummary = v.InferOutput<
  typeof TrustedAdvisorCategorySpecificSummarySchema
>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const TrustedAdvisorResourceDetailSchema = v.pipe(
  v.object({
    status: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The status code for the resource identified in the Trusted Advisor check.'),
      ),
    ]),
    region: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services Region in which the identified resource is located.',
          ),
        ),
      ]),
    ),
    resourceId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the identified resource.')),
    ]),
    isSuppressed: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the Amazon Web Services resource was ignored by Trusted Advisor because it was marked as suppressed by the user.',
          ),
        ),
      ]),
    ),
    metadata: v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Additional information about the identified resource. The exact metadata and its order can be obtained by inspecting the <a>TrustedAdvisorCheckDescription</a> object returned by the call to <a>DescribeTrustedAdvisorChecks</a>. <b>Metadata</b> contains all the data that is shown in the Excel download, even in those cases where the UI shows just summary data.',
        ),
      ),
    ]),
  }),
  v.description('Contains information about a resource identified by a Trusted Advisor check.'),
)

export type TrustedAdvisorResourceDetail = v.InferOutput<typeof TrustedAdvisorResourceDetailSchema>

export const TrustedAdvisorResourceDetailListSchema = v.array(TrustedAdvisorResourceDetailSchema)

export type TrustedAdvisorResourceDetailList = v.InferOutput<
  typeof TrustedAdvisorResourceDetailListSchema
>

export const TrustedAdvisorCheckResultSchema = v.pipe(
  v.object({
    checkId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the Trusted Advisor check.')),
    ]),
    timestamp: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The time of the last refresh of the check.')),
    ]),
    status: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The alert status of the check: "ok" (green), "warning" (yellow), "error" (red), or "not_available".',
        ),
      ),
    ]),
    resourcesSummary: TrustedAdvisorResourcesSummarySchema,
    categorySpecificSummary: v.intersect([
      TrustedAdvisorCategorySpecificSummarySchema,
      v.pipe(
        v.any(),
        v.description(
          'Summary information that relates to the category of the check. Cost Optimizing is the only category that is currently supported.',
        ),
      ),
    ]),
    flaggedResources: v.intersect([
      TrustedAdvisorResourceDetailListSchema,
      v.pipe(v.any(), v.description('The details about each resource listed in the check result.')),
    ]),
  }),
  v.description(
    'The results of a Trusted Advisor check returned by <a>DescribeTrustedAdvisorCheckResult</a>.',
  ),
)

export type TrustedAdvisorCheckResult = v.InferOutput<typeof TrustedAdvisorCheckResultSchema>

export const DescribeTrustedAdvisorCheckResultResponseSchema = v.pipe(
  v.partial(
    v.object({
      result: v.intersect([
        TrustedAdvisorCheckResultSchema,
        v.pipe(v.any(), v.description('The detailed results of the Trusted Advisor check.')),
      ]),
    }),
  ),
  v.description(
    'The result of the Trusted Advisor check returned by the <a>DescribeTrustedAdvisorCheckResult</a> operation.',
  ),
)

export type DescribeTrustedAdvisorCheckResultResponse = v.InferOutput<
  typeof DescribeTrustedAdvisorCheckResultResponseSchema
>

export const DescribeTrustedAdvisorCheckResultRequestSchema = v.pipe(
  v.object({
    checkId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the Trusted Advisor check.')),
    ]),
    language: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ISO 639-1 code for the language that you want your check results to appear in.</p> <p>The Amazon Web Services Support API currently supports the following languages for Trusted Advisor:</p> <ul> <li> <p>Chinese, Simplified - <code>zh</code> </p> </li> <li> <p>Chinese, Traditional - <code>zh_TW</code> </p> </li> <li> <p>English - <code>en</code> </p> </li> <li> <p>French - <code>fr</code> </p> </li> <li> <p>German - <code>de</code> </p> </li> <li> <p>Indonesian - <code>id</code> </p> </li> <li> <p>Italian - <code>it</code> </p> </li> <li> <p>Japanese - <code>ja</code> </p> </li> <li> <p>Korean - <code>ko</code> </p> </li> <li> <p>Portuguese, Brazilian - <code>pt_BR</code> </p> </li> <li> <p>Spanish - <code>es</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type DescribeTrustedAdvisorCheckResultRequest = v.InferOutput<
  typeof DescribeTrustedAdvisorCheckResultRequestSchema
>

export const TrustedAdvisorCheckSummarySchema = v.pipe(
  v.object({
    checkId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the Trusted Advisor check.')),
    ]),
    timestamp: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The time of the last refresh of the check.')),
    ]),
    status: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The alert status of the check: "ok" (green), "warning" (yellow), "error" (red), or "not_available".',
        ),
      ),
    ]),
    hasFlaggedResources: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether the Trusted Advisor check has flagged resources.'),
        ),
      ]),
    ),
    resourcesSummary: TrustedAdvisorResourcesSummarySchema,
    categorySpecificSummary: v.intersect([
      TrustedAdvisorCategorySpecificSummarySchema,
      v.pipe(
        v.any(),
        v.description(
          'Summary information that relates to the category of the check. Cost Optimizing is the only category that is currently supported.',
        ),
      ),
    ]),
  }),
  v.description(
    'A summary of a Trusted Advisor check result, including the alert status, last refresh, and number of resources examined.',
  ),
)

export type TrustedAdvisorCheckSummary = v.InferOutput<typeof TrustedAdvisorCheckSummarySchema>

export const TrustedAdvisorCheckSummaryListSchema = v.array(TrustedAdvisorCheckSummarySchema)

export type TrustedAdvisorCheckSummaryList = v.InferOutput<
  typeof TrustedAdvisorCheckSummaryListSchema
>

export const DescribeTrustedAdvisorCheckSummariesResponseSchema = v.pipe(
  v.object({
    summaries: v.intersect([
      TrustedAdvisorCheckSummaryListSchema,
      v.pipe(
        v.any(),
        v.description('The summary information for the requested Trusted Advisor checks.'),
      ),
    ]),
  }),
  v.description(
    'The summaries of the Trusted Advisor checks returned by the <a>DescribeTrustedAdvisorCheckSummaries</a> operation.',
  ),
)

export type DescribeTrustedAdvisorCheckSummariesResponse = v.InferOutput<
  typeof DescribeTrustedAdvisorCheckSummariesResponseSchema
>

export const DescribeTrustedAdvisorCheckSummariesRequestSchema = v.object({
  checkIds: v.intersect([
    StringListSchema,
    v.pipe(v.any(), v.description('The IDs of the Trusted Advisor checks.')),
  ]),
})

export type DescribeTrustedAdvisorCheckSummariesRequest = v.InferOutput<
  typeof DescribeTrustedAdvisorCheckSummariesRequestSchema
>

export const TrustedAdvisorCheckDescriptionSchema = v.pipe(
  v.object({
    id: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the Trusted Advisor check.')),
    ]),
    name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The display name for the Trusted Advisor check.')),
    ]),
    description: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The description of the Trusted Advisor check, which includes the alert criteria and recommended operations (contains HTML markup).',
        ),
      ),
    ]),
    category: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The category of the Trusted Advisor check.')),
    ]),
    metadata: v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The column headings for the data returned by the Trusted Advisor check. The order of the headings corresponds to the order of the data in the <b>Metadata</b> element of the <a>TrustedAdvisorResourceDetail</a> for the check. <b>Metadata</b> contains all the data that is shown in the Excel download, even in those cases where the UI shows just summary data. ',
        ),
      ),
    ]),
  }),
  v.description('The description and metadata for a Trusted Advisor check.'),
)

export type TrustedAdvisorCheckDescription = v.InferOutput<
  typeof TrustedAdvisorCheckDescriptionSchema
>

export const TrustedAdvisorCheckListSchema = v.array(TrustedAdvisorCheckDescriptionSchema)

export type TrustedAdvisorCheckList = v.InferOutput<typeof TrustedAdvisorCheckListSchema>

export const DescribeTrustedAdvisorChecksResponseSchema = v.pipe(
  v.object({
    checks: v.intersect([
      TrustedAdvisorCheckListSchema,
      v.pipe(v.any(), v.description('Information about all available Trusted Advisor checks.')),
    ]),
  }),
  v.description(
    'Information about the Trusted Advisor checks returned by the <a>DescribeTrustedAdvisorChecks</a> operation.',
  ),
)

export type DescribeTrustedAdvisorChecksResponse = v.InferOutput<
  typeof DescribeTrustedAdvisorChecksResponseSchema
>

export const DescribeTrustedAdvisorChecksRequestSchema = v.object({
  language: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ISO 639-1 code for the language that you want your checks to appear in.</p> <p>The Amazon Web Services Support API currently supports the following languages for Trusted Advisor:</p> <ul> <li> <p>Chinese, Simplified - <code>zh</code> </p> </li> <li> <p>Chinese, Traditional - <code>zh_TW</code> </p> </li> <li> <p>English - <code>en</code> </p> </li> <li> <p>French - <code>fr</code> </p> </li> <li> <p>German - <code>de</code> </p> </li> <li> <p>Indonesian - <code>id</code> </p> </li> <li> <p>Italian - <code>it</code> </p> </li> <li> <p>Japanese - <code>ja</code> </p> </li> <li> <p>Korean - <code>ko</code> </p> </li> <li> <p>Portuguese, Brazilian - <code>pt_BR</code> </p> </li> <li> <p>Spanish - <code>es</code> </p> </li> </ul>',
      ),
    ),
  ]),
})

export type DescribeTrustedAdvisorChecksRequest = v.InferOutput<
  typeof DescribeTrustedAdvisorChecksRequestSchema
>

export const RefreshTrustedAdvisorCheckResponseSchema = v.pipe(
  v.object({
    status: v.intersect([
      TrustedAdvisorCheckRefreshStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current refresh status for a check, including the amount of time until the check is eligible for refresh.',
        ),
      ),
    ]),
  }),
  v.description('The current refresh status of a Trusted Advisor check.'),
)

export type RefreshTrustedAdvisorCheckResponse = v.InferOutput<
  typeof RefreshTrustedAdvisorCheckResponseSchema
>

export const RefreshTrustedAdvisorCheckRequestSchema = v.pipe(
  v.object({
    checkId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier for the Trusted Advisor check to refresh.</p> <note> <p>Specifying the check ID of a check that is automatically refreshed causes an <code>InvalidParameterValue</code> error.</p> </note>',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type RefreshTrustedAdvisorCheckRequest = v.InferOutput<
  typeof RefreshTrustedAdvisorCheckRequestSchema
>

export const CaseStatusSchema = v.string()

export type CaseStatus = v.InferOutput<typeof CaseStatusSchema>

export const ResolveCaseResponseSchema = v.pipe(
  v.partial(
    v.object({
      initialCaseStatus: v.intersect([
        CaseStatusSchema,
        v.pipe(
          v.any(),
          v.description('The status of the case when the <a>ResolveCase</a> request was sent.'),
        ),
      ]),
      finalCaseStatus: v.intersect([
        CaseStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the case after the <a>ResolveCase</a> request was processed.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The status of the case returned by the <a>ResolveCase</a> operation.'),
)

export type ResolveCaseResponse = v.InferOutput<typeof ResolveCaseResponseSchema>

export const ResolveCaseRequestSchema = v.partial(
  v.object({
    caseId: v.intersect([
      CaseIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
        ),
      ),
    ]),
  }),
)

export type ResolveCaseRequest = v.InferOutput<typeof ResolveCaseRequestSchema>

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

export const postXAmzTargetAWSSupport20130415AddAttachmentsToSetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSSupport_20130415.AddAttachmentsToSet'),
  }),
  json: AddAttachmentsToSetRequestSchema,
  response: AddAttachmentsToSetResponseSchema,
})

export const postXAmzTargetAWSSupport20130415AddCommunicationToCaseHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSSupport_20130415.AddCommunicationToCase'),
  }),
  json: AddCommunicationToCaseRequestSchema,
  response: AddCommunicationToCaseResponseSchema,
})

export const postXAmzTargetAWSSupport20130415CreateCaseHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSSupport_20130415.CreateCase'),
  }),
  json: CreateCaseRequestSchema,
  response: CreateCaseResponseSchema,
})

export const postXAmzTargetAWSSupport20130415DescribeAttachmentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSSupport_20130415.DescribeAttachment'),
  }),
  json: DescribeAttachmentRequestSchema,
  response: DescribeAttachmentResponseSchema,
})

export const postXAmzTargetAWSSupport20130415DescribeCasesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSSupport_20130415.DescribeCases'),
  }),
  json: DescribeCasesRequestSchema,
  response: DescribeCasesResponseSchema,
})

export const postXAmzTargetAWSSupport20130415DescribeCommunicationsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSSupport_20130415.DescribeCommunications'),
  }),
  json: DescribeCommunicationsRequestSchema,
  response: DescribeCommunicationsResponseSchema,
})

export const postXAmzTargetAWSSupport20130415DescribeServicesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSSupport_20130415.DescribeServices'),
  }),
  json: DescribeServicesRequestSchema,
  response: DescribeServicesResponseSchema,
})

export const postXAmzTargetAWSSupport20130415DescribeSeverityLevelsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSSupport_20130415.DescribeSeverityLevels'),
  }),
  json: DescribeSeverityLevelsRequestSchema,
  response: DescribeSeverityLevelsResponseSchema,
})

export const postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatusesHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses'),
    }),
    json: DescribeTrustedAdvisorCheckRefreshStatusesRequestSchema,
    response: DescribeTrustedAdvisorCheckRefreshStatusesResponseSchema,
  })

export const postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckResultHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSSupport_20130415.DescribeTrustedAdvisorCheckResult'),
    }),
    json: DescribeTrustedAdvisorCheckResultRequestSchema,
    response: DescribeTrustedAdvisorCheckResultResponseSchema,
  })

export const postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummariesHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries'),
    }),
    json: DescribeTrustedAdvisorCheckSummariesRequestSchema,
    response: DescribeTrustedAdvisorCheckSummariesResponseSchema,
  })

export const postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorChecksHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSSupport_20130415.DescribeTrustedAdvisorChecks'),
  }),
  json: DescribeTrustedAdvisorChecksRequestSchema,
  response: DescribeTrustedAdvisorChecksResponseSchema,
})

export const postXAmzTargetAWSSupport20130415RefreshTrustedAdvisorCheckHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSSupport_20130415.RefreshTrustedAdvisorCheck'),
  }),
  json: RefreshTrustedAdvisorCheckRequestSchema,
  response: RefreshTrustedAdvisorCheckResponseSchema,
})

export const postXAmzTargetAWSSupport20130415ResolveCaseHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSSupport_20130415.ResolveCase'),
  }),
  json: ResolveCaseRequestSchema,
  response: ResolveCaseResponseSchema,
})
