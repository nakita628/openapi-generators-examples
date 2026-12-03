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

export const AttachmentSetIdSchema = Type.String({ ref: 'AttachmentSetId' })

export type AttachmentSetId = Static<typeof AttachmentSetIdSchema>

export const ExpiryTimeSchema = Type.String({ ref: 'ExpiryTime' })

export type ExpiryTime = Static<typeof ExpiryTimeSchema>

export const AddAttachmentsToSetResponseSchema = Type.Object(
  {
    attachmentSetId: Type.Optional(
      Type.Intersect([
        AttachmentSetIdSchema,
        Type.Any({
          description:
            'The ID of the attachment set. If an <code>attachmentSetId</code> was not specified, a new attachment set is created, and the ID of the set is returned in the response. If an <code>attachmentSetId</code> was specified, the attachments are added to the specified set, if it exists.',
        }),
      ]),
    ),
    expiryTime: Type.Optional(
      Type.Intersect([
        ExpiryTimeSchema,
        Type.Any({ description: 'The time and date when the attachment set expires.' }),
      ]),
    ),
  },
  {
    ref: 'AddAttachmentsToSetResponse',
    description:
      'The ID and expiry time of the attachment set returned by the <a>AddAttachmentsToSet</a> operation.',
  },
)

export type AddAttachmentsToSetResponse = Static<typeof AddAttachmentsToSetResponseSchema>

export const FileNameSchema = Type.String({ ref: 'FileName' })

export type FileName = Static<typeof FileNameSchema>

export const DataSchema = Type.String({ ref: 'Data' })

export type Data = Static<typeof DataSchema>

export const AttachmentSchema = Type.Object(
  {
    fileName: Type.Optional(
      Type.Intersect([
        FileNameSchema,
        Type.Any({ description: 'The name of the attachment file.' }),
      ]),
    ),
    data: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({ description: 'The content of the attachment file.' }),
      ]),
    ),
  },
  {
    ref: 'Attachment',
    description:
      'An attachment to a case communication. The attachment consists of the file name and the content of the file.',
  },
)

export type Attachment = Static<typeof AttachmentSchema>

export const AttachmentsSchema = Type.Array(AttachmentSchema, { ref: 'Attachments' })

export type Attachments = Static<typeof AttachmentsSchema>

export const AddAttachmentsToSetRequestSchema = Type.Object(
  {
    attachmentSetId: Type.Optional(
      Type.Intersect([
        AttachmentSetIdSchema,
        Type.Any({
          description:
            'The ID of the attachment set. If an <code>attachmentSetId</code> is not specified, a new attachment set is created, and the ID of the set is returned in the response. If an <code>attachmentSetId</code> is specified, the attachments are added to the specified set, if it exists.',
        }),
      ]),
    ),
    attachments: Type.Intersect([
      AttachmentsSchema,
      Type.Any({
        description:
          '<p>One or more attachments to add to the set. You can add up to three attachments per set. The size limit is 5 MB per attachment.</p> <p>In the <code>Attachment</code> object, use the <code>data</code> parameter to specify the contents of the attachment file. In the previous request syntax, the value for <code>data</code> appear as <code>blob</code>, which is represented as a base64-encoded string. The value for <code>fileName</code> is the name of the attachment, such as <code>troubleshoot-screenshot.png</code>.</p>',
      }),
    ]),
  },
  { ref: 'AddAttachmentsToSetRequest' },
)

export type AddAttachmentsToSetRequest = Static<typeof AddAttachmentsToSetRequestSchema>

export const InternalServerErrorSchema = Type.Any({ ref: 'InternalServerError' })

export type InternalServerError = Static<typeof InternalServerErrorSchema>

export const AttachmentSetIdNotFoundSchema = Type.Any({ ref: 'AttachmentSetIdNotFound' })

export type AttachmentSetIdNotFound = Static<typeof AttachmentSetIdNotFoundSchema>

export const AttachmentSetExpiredSchema = Type.Any({ ref: 'AttachmentSetExpired' })

export type AttachmentSetExpired = Static<typeof AttachmentSetExpiredSchema>

export const AttachmentSetSizeLimitExceededSchema = Type.Any({
  ref: 'AttachmentSetSizeLimitExceeded',
})

export type AttachmentSetSizeLimitExceeded = Static<typeof AttachmentSetSizeLimitExceededSchema>

export const AttachmentLimitExceededSchema = Type.Any({ ref: 'AttachmentLimitExceeded' })

export type AttachmentLimitExceeded = Static<typeof AttachmentLimitExceededSchema>

export const ResultSchema = Type.Boolean({ ref: 'Result' })

export type Result = Static<typeof ResultSchema>

export const AddCommunicationToCaseResponseSchema = Type.Object(
  {
    result: Type.Optional(
      Type.Intersect([
        ResultSchema,
        Type.Any({
          description:
            'True if <a>AddCommunicationToCase</a> succeeds. Otherwise, returns an error.',
        }),
      ]),
    ),
  },
  {
    ref: 'AddCommunicationToCaseResponse',
    description: 'The result of the <a>AddCommunicationToCase</a> operation.',
  },
)

export type AddCommunicationToCaseResponse = Static<typeof AddCommunicationToCaseResponseSchema>

export const CaseIdSchema = Type.String({ ref: 'CaseId' })

export type CaseId = Static<typeof CaseIdSchema>

export const CommunicationBodySchema = Type.String({
  ref: 'CommunicationBody',
  minLength: 1,
  maxLength: 8000,
})

export type CommunicationBody = Static<typeof CommunicationBodySchema>

export const CcEmailAddressSchema = Type.String({ ref: 'CcEmailAddress' })

export type CcEmailAddress = Static<typeof CcEmailAddressSchema>

export const CcEmailAddressListSchema = Type.Array(CcEmailAddressSchema, {
  ref: 'CcEmailAddressList',
  minItems: 0,
  maxItems: 10,
})

export type CcEmailAddressList = Static<typeof CcEmailAddressListSchema>

export const AddCommunicationToCaseRequestSchema = Type.Object(
  {
    caseId: Type.Optional(
      Type.Intersect([
        CaseIdSchema,
        Type.Any({
          description:
            'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
        }),
      ]),
    ),
    communicationBody: Type.Intersect([
      CommunicationBodySchema,
      Type.Any({ description: 'The body of an email communication to add to the support case.' }),
    ]),
    ccEmailAddresses: Type.Optional(
      Type.Intersect([
        CcEmailAddressListSchema,
        Type.Any({
          description:
            'The email addresses in the CC line of an email to be added to the support case.',
        }),
      ]),
    ),
    attachmentSetId: Type.Optional(
      Type.Intersect([
        AttachmentSetIdSchema,
        Type.Any({
          description:
            'The ID of a set of one or more attachments for the communication to add to the case. Create the set by calling <a>AddAttachmentsToSet</a> ',
        }),
      ]),
    ),
  },
  { ref: 'AddCommunicationToCaseRequest' },
)

export type AddCommunicationToCaseRequest = Static<typeof AddCommunicationToCaseRequestSchema>

export const CaseIdNotFoundSchema = Type.Any({ ref: 'CaseIdNotFound' })

export type CaseIdNotFound = Static<typeof CaseIdNotFoundSchema>

export const CreateCaseResponseSchema = Type.Object(
  {
    caseId: Type.Optional(
      Type.Intersect([
        CaseIdSchema,
        Type.Any({
          description:
            'The support case ID requested or returned in the call. The case ID is an alphanumeric string in the following format: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateCaseResponse',
    description:
      'The support case ID returned by a successful completion of the <a>CreateCase</a> operation.',
  },
)

export type CreateCaseResponse = Static<typeof CreateCaseResponseSchema>

export const SubjectSchema = Type.String({ ref: 'Subject' })

export type Subject = Static<typeof SubjectSchema>

export const ServiceCodeSchema = Type.String({ ref: 'ServiceCode' })

export type ServiceCode = Static<typeof ServiceCodeSchema>

export const SeverityCodeSchema = Type.String({ ref: 'SeverityCode' })

export type SeverityCode = Static<typeof SeverityCodeSchema>

export const CategoryCodeSchema = Type.String({ ref: 'CategoryCode' })

export type CategoryCode = Static<typeof CategoryCodeSchema>

export const LanguageSchema = Type.String({ ref: 'Language' })

export type Language = Static<typeof LanguageSchema>

export const IssueTypeSchema = Type.String({ ref: 'IssueType' })

export type IssueType = Static<typeof IssueTypeSchema>

export const CreateCaseRequestSchema = Type.Object(
  {
    subject: Type.Intersect([
      SubjectSchema,
      Type.Any({
        description:
          'The title of the support case. The title appears in the <b>Subject</b> field on the Amazon Web Services Support Center <a href="https://console.aws.amazon.com/support/home#/case/create">Create Case</a> page.',
      }),
    ]),
    serviceCode: Type.Optional(
      Type.Intersect([
        ServiceCodeSchema,
        Type.Any({
          description:
            'The code for the Amazon Web Services service. You can use the <a>DescribeServices</a> operation to get the possible <code>serviceCode</code> values.',
        }),
      ]),
    ),
    severityCode: Type.Optional(
      Type.Intersect([
        SeverityCodeSchema,
        Type.Any({
          description:
            '<p>A value that indicates the urgency of the case. This value determines the response time according to your service level agreement with Amazon Web Services Support. You can use the <a>DescribeSeverityLevels</a> operation to get the possible values for <code>severityCode</code>. </p> <p>For more information, see <a>SeverityLevel</a> and <a href="https://docs.aws.amazon.com/awssupport/latest/user/getting-started.html#choosing-severity">Choosing a Severity</a> in the <i>Amazon Web Services Support User Guide</i>.</p> <note> <p>The availability of severity levels depends on the support plan for the Amazon Web Services account.</p> </note>',
        }),
      ]),
    ),
    categoryCode: Type.Optional(
      Type.Intersect([
        CategoryCodeSchema,
        Type.Any({
          description:
            'The category of problem for the support case. You also use the <a>DescribeServices</a> operation to get the category code for a service. Each Amazon Web Services service defines its own set of category codes.',
        }),
      ]),
    ),
    communicationBody: Type.Intersect([
      CommunicationBodySchema,
      Type.Any({
        description:
          'The communication body text that describes the issue. This text appears in the <b>Description</b> field on the Amazon Web Services Support Center <a href="https://console.aws.amazon.com/support/home#/case/create">Create Case</a> page.',
      }),
    ]),
    ccEmailAddresses: Type.Optional(
      Type.Intersect([
        CcEmailAddressListSchema,
        Type.Any({
          description:
            'A list of email addresses that Amazon Web Services Support copies on case correspondence. Amazon Web Services Support identifies the account that creates the case when you specify your Amazon Web Services credentials in an HTTP POST method or use the <a href="http://aws.amazon.com/tools/">Amazon Web Services SDKs</a>. ',
        }),
      ]),
    ),
    language: Type.Optional(
      Type.Intersect([
        LanguageSchema,
        Type.Any({
          description:
            'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
        }),
      ]),
    ),
    issueType: Type.Optional(
      Type.Intersect([
        IssueTypeSchema,
        Type.Any({
          description:
            "The type of issue for the case. You can specify <code>customer-service</code> or <code>technical</code>. If you don't specify a value, the default is <code>technical</code>.",
        }),
      ]),
    ),
    attachmentSetId: Type.Optional(
      Type.Intersect([
        AttachmentSetIdSchema,
        Type.Any({
          description:
            'The ID of a set of one or more attachments for the case. Create the set by using the <a>AddAttachmentsToSet</a> operation.',
        }),
      ]),
    ),
  },
  { ref: 'CreateCaseRequest' },
)

export type CreateCaseRequest = Static<typeof CreateCaseRequestSchema>

export const CaseCreationLimitExceededSchema = Type.Any({ ref: 'CaseCreationLimitExceeded' })

export type CaseCreationLimitExceeded = Static<typeof CaseCreationLimitExceededSchema>

export const DescribeAttachmentResponseSchema = Type.Object(
  {
    attachment: Type.Optional(
      Type.Intersect([
        AttachmentSchema,
        Type.Any({
          description:
            '<p>This object includes the attachment content and file name.</p> <p>In the previous response syntax, the value for the <code>data</code> parameter appears as <code>blob</code>, which is represented as a base64-encoded string. The value for <code>fileName</code> is the name of the attachment, such as <code>troubleshoot-screenshot.png</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeAttachmentResponse',
    description:
      'The content and file name of the attachment returned by the <a>DescribeAttachment</a> operation.',
  },
)

export type DescribeAttachmentResponse = Static<typeof DescribeAttachmentResponseSchema>

export const AttachmentIdSchema = Type.String({ ref: 'AttachmentId' })

export type AttachmentId = Static<typeof AttachmentIdSchema>

export const DescribeAttachmentRequestSchema = Type.Object(
  {
    attachmentId: Type.Intersect([
      AttachmentIdSchema,
      Type.Any({
        description:
          'The ID of the attachment to return. Attachment IDs are returned by the <a>DescribeCommunications</a> operation.',
      }),
    ]),
  },
  { ref: 'DescribeAttachmentRequest' },
)

export type DescribeAttachmentRequest = Static<typeof DescribeAttachmentRequestSchema>

export const DescribeAttachmentLimitExceededSchema = Type.Any({
  ref: 'DescribeAttachmentLimitExceeded',
})

export type DescribeAttachmentLimitExceeded = Static<typeof DescribeAttachmentLimitExceededSchema>

export const AttachmentIdNotFoundSchema = Type.Any({ ref: 'AttachmentIdNotFound' })

export type AttachmentIdNotFound = Static<typeof AttachmentIdNotFoundSchema>

export const DisplayIdSchema = Type.String({ ref: 'DisplayId' })

export type DisplayId = Static<typeof DisplayIdSchema>

export const StatusSchema = Type.String({ ref: 'Status' })

export type Status = Static<typeof StatusSchema>

export const SubmittedBySchema = Type.String({ ref: 'SubmittedBy' })

export type SubmittedBy = Static<typeof SubmittedBySchema>

export const TimeCreatedSchema = Type.String({ ref: 'TimeCreated' })

export type TimeCreated = Static<typeof TimeCreatedSchema>

export const AttachmentDetailsSchema = Type.Object(
  {
    attachmentId: Type.Optional(
      Type.Intersect([AttachmentIdSchema, Type.Any({ description: 'The ID of the attachment.' })]),
    ),
    fileName: Type.Optional(
      Type.Intersect([
        FileNameSchema,
        Type.Any({ description: 'The file name of the attachment.' }),
      ]),
    ),
  },
  {
    ref: 'AttachmentDetails',
    description:
      'The file name and ID of an attachment to a case communication. You can use the ID to retrieve the attachment with the <a>DescribeAttachment</a> operation.',
  },
)

export type AttachmentDetails = Static<typeof AttachmentDetailsSchema>

export const AttachmentSetSchema = Type.Array(AttachmentDetailsSchema, { ref: 'AttachmentSet' })

export type AttachmentSet = Static<typeof AttachmentSetSchema>

export const CommunicationSchema = Type.Object(
  {
    caseId: Type.Optional(
      Type.Intersect([
        CaseIdSchema,
        Type.Any({
          description:
            'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
        }),
      ]),
    ),
    body: Type.Optional(
      Type.Intersect([
        CommunicationBodySchema,
        Type.Any({
          description:
            'The text of the communication between the customer and Amazon Web Services Support.',
        }),
      ]),
    ),
    submittedBy: Type.Optional(
      Type.Intersect([
        SubmittedBySchema,
        Type.Any({
          description:
            'The identity of the account that submitted, or responded to, the support case. Customer entries include the role or IAM user as well as the email address. For example, "AdminRole (Role) &lt;janedoe@example.com&gt;. Entries from the Amazon Web Services Support team display "Amazon Web Services," and don\'t show an email address. ',
        }),
      ]),
    ),
    timeCreated: Type.Optional(
      Type.Intersect([
        TimeCreatedSchema,
        Type.Any({ description: 'The time the communication was created.' }),
      ]),
    ),
    attachmentSet: Type.Optional(
      Type.Intersect([
        AttachmentSetSchema,
        Type.Any({ description: 'Information about the attachments to the case communication.' }),
      ]),
    ),
  },
  {
    ref: 'Communication',
    description:
      'A communication associated with a support case. The communication consists of the case ID, the message body, attachment information, the submitter of the communication, and the date and time of the communication.',
  },
)

export type Communication = Static<typeof CommunicationSchema>

export const CommunicationListSchema = Type.Array(CommunicationSchema, { ref: 'CommunicationList' })

export type CommunicationList = Static<typeof CommunicationListSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const RecentCaseCommunicationsSchema = Type.Object(
  {
    communications: Type.Optional(
      Type.Intersect([
        CommunicationListSchema,
        Type.Any({ description: 'The five most recent communications associated with the case.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'A resumption point for pagination.' }),
      ]),
    ),
  },
  {
    ref: 'RecentCaseCommunications',
    description: 'The five most recent communications associated with the case.',
  },
)

export type RecentCaseCommunications = Static<typeof RecentCaseCommunicationsSchema>

export const CaseDetailsSchema = Type.Object(
  {
    caseId: Type.Optional(
      Type.Intersect([
        CaseIdSchema,
        Type.Any({
          description:
            'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
        }),
      ]),
    ),
    displayId: Type.Optional(
      Type.Intersect([
        DisplayIdSchema,
        Type.Any({
          description:
            'The ID displayed for the case in the Amazon Web Services Support Center. This is a numeric string.',
        }),
      ]),
    ),
    subject: Type.Optional(
      Type.Intersect([
        SubjectSchema,
        Type.Any({
          description: 'The subject line for the case in the Amazon Web Services Support Center.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the case.</p> <p>Valid values:</p> <ul> <li> <p> <code>opened</code> </p> </li> <li> <p> <code>pending-customer-action</code> </p> </li> <li> <p> <code>reopened</code> </p> </li> <li> <p> <code>resolved</code> </p> </li> <li> <p> <code>unassigned</code> </p> </li> <li> <p> <code>work-in-progress</code> </p> </li> </ul>',
        }),
      ]),
    ),
    serviceCode: Type.Optional(
      Type.Intersect([
        ServiceCodeSchema,
        Type.Any({
          description:
            'The code for the Amazon Web Services service. You can get a list of codes and the corresponding service names by calling <a>DescribeServices</a>.',
        }),
      ]),
    ),
    categoryCode: Type.Optional(
      Type.Intersect([
        CategoryCodeSchema,
        Type.Any({ description: 'The category of problem for the support case.' }),
      ]),
    ),
    severityCode: Type.Optional(
      Type.Intersect([
        SeverityCodeSchema,
        Type.Any({
          description:
            'The code for the severity level returned by the call to <a>DescribeSeverityLevels</a>.',
        }),
      ]),
    ),
    submittedBy: Type.Optional(
      Type.Intersect([
        SubmittedBySchema,
        Type.Any({ description: 'The email address of the account that submitted the case.' }),
      ]),
    ),
    timeCreated: Type.Optional(
      Type.Intersect([
        TimeCreatedSchema,
        Type.Any({
          description:
            'The time that the case was created in the Amazon Web Services Support Center.',
        }),
      ]),
    ),
    recentCommunications: Type.Optional(
      Type.Intersect([
        RecentCaseCommunicationsSchema,
        Type.Any({
          description:
            'The five most recent communications between you and Amazon Web Services Support Center, including the IDs of any attachments to the communications. Also includes a <code>nextToken</code> that you can use to retrieve earlier communications.',
        }),
      ]),
    ),
    ccEmailAddresses: Type.Optional(
      Type.Intersect([
        CcEmailAddressListSchema,
        Type.Any({
          description: 'The email addresses that receive copies of communication about the case.',
        }),
      ]),
    ),
    language: Type.Optional(
      Type.Intersect([
        LanguageSchema,
        Type.Any({
          description:
            'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
        }),
      ]),
    ),
  },
  {
    ref: 'CaseDetails',
    description:
      '<p>A JSON-formatted object that contains the metadata for a support case. It is contained in the response from a <a>DescribeCases</a> request. <b>CaseDetails</b> contains the following fields:</p> <ul> <li> <p> <b>caseId</b> - The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i>.</p> </li> <li> <p> <b>categoryCode</b> - The category of problem for the support case. Corresponds to the <code>CategoryCode</code> values returned by a call to <a>DescribeServices</a>.</p> </li> <li> <p> <b>displayId</b> - The identifier for the case on pages in the Amazon Web Services Support Center.</p> </li> <li> <p> <b>language</b> - The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.</p> </li> <li> <p> <b>nextToken</b> - A resumption point for pagination.</p> </li> <li> <p> <b>recentCommunications</b> - One or more <a>Communication</a> objects. Fields of these objects are <code>attachments</code>, <code>body</code>, <code>caseId</code>, <code>submittedBy</code>, and <code>timeCreated</code>.</p> </li> <li> <p> <b>serviceCode</b> - The identifier for the Amazon Web Services service that corresponds to the service code defined in the call to <a>DescribeServices</a>.</p> </li> <li> <p> <b>severityCode</b> - The severity code assigned to the case. Contains one of the values returned by the call to <a>DescribeSeverityLevels</a>. The possible values are: <code>low</code>, <code>normal</code>, <code>high</code>, <code>urgent</code>, and <code>critical</code>.</p> </li> <li> <p> <b>status</b> - The status of the case in the Amazon Web Services Support Center. Valid values:</p> <ul> <li> <p> <code>opened</code> </p> </li> <li> <p> <code>pending-customer-action</code> </p> </li> <li> <p> <code>reopened</code> </p> </li> <li> <p> <code>resolved</code> </p> </li> <li> <p> <code>unassigned</code> </p> </li> <li> <p> <code>work-in-progress</code> </p> </li> </ul> </li> <li> <p> <b>subject</b> - The subject line of the case.</p> </li> <li> <p> <b>submittedBy</b> - The email address of the account that submitted the case.</p> </li> <li> <p> <b>timeCreated</b> - The time the case was created, in ISO-8601 format.</p> </li> </ul>',
  },
)

export type CaseDetails = Static<typeof CaseDetailsSchema>

export const CaseListSchema = Type.Array(CaseDetailsSchema, { ref: 'CaseList' })

export type CaseList = Static<typeof CaseListSchema>

export const DescribeCasesResponseSchema = Type.Object(
  {
    cases: Type.Optional(
      Type.Intersect([
        CaseListSchema,
        Type.Any({ description: 'The details for the cases that match the request.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'A resumption point for pagination.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeCasesResponse',
    description:
      'Returns an array of <a href="https://docs.aws.amazon.com/awssupport/latest/APIReference/API_CaseDetails.html">CaseDetails</a> objects and a <code>nextToken</code> that defines a point for pagination in the result set.',
  },
)

export type DescribeCasesResponse = Static<typeof DescribeCasesResponseSchema>

export const CaseIdListSchema = Type.Array(CaseIdSchema, {
  ref: 'CaseIdList',
  minItems: 0,
  maxItems: 100,
})

export type CaseIdList = Static<typeof CaseIdListSchema>

export const AfterTimeSchema = Type.String({ ref: 'AfterTime' })

export type AfterTime = Static<typeof AfterTimeSchema>

export const BeforeTimeSchema = Type.String({ ref: 'BeforeTime' })

export type BeforeTime = Static<typeof BeforeTimeSchema>

export const IncludeResolvedCasesSchema = Type.Boolean({ ref: 'IncludeResolvedCases' })

export type IncludeResolvedCases = Static<typeof IncludeResolvedCasesSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 10, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const IncludeCommunicationsSchema = Type.Boolean({ ref: 'IncludeCommunications' })

export type IncludeCommunications = Static<typeof IncludeCommunicationsSchema>

export const DescribeCasesRequestSchema = Type.Object(
  {
    caseIdList: Type.Optional(
      Type.Intersect([
        CaseIdListSchema,
        Type.Any({
          description:
            'A list of ID numbers of the support cases you want returned. The maximum number of cases is 100.',
        }),
      ]),
    ),
    displayId: Type.Optional(
      Type.Intersect([
        DisplayIdSchema,
        Type.Any({
          description:
            'The ID displayed for a case in the Amazon Web Services Support Center user interface.',
        }),
      ]),
    ),
    afterTime: Type.Optional(
      Type.Intersect([
        AfterTimeSchema,
        Type.Any({
          description:
            'The start date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
        }),
      ]),
    ),
    beforeTime: Type.Optional(
      Type.Intersect([
        BeforeTimeSchema,
        Type.Any({
          description:
            'The end date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
        }),
      ]),
    ),
    includeResolvedCases: Type.Optional(
      Type.Intersect([
        IncludeResolvedCasesSchema,
        Type.Any({
          description:
            "Specifies whether to include resolved support cases in the <code>DescribeCases</code> response. By default, resolved cases aren't included.",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'A resumption point for pagination.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return before paginating.' }),
      ]),
    ),
    language: Type.Optional(
      Type.Intersect([
        LanguageSchema,
        Type.Any({
          description:
            'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
        }),
      ]),
    ),
    includeCommunications: Type.Optional(
      Type.Intersect([
        IncludeCommunicationsSchema,
        Type.Any({
          description:
            'Specifies whether to include communications in the <code>DescribeCases</code> response. By default, communications are included.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeCasesRequest' },
)

export type DescribeCasesRequest = Static<typeof DescribeCasesRequestSchema>

export const DescribeCommunicationsResponseSchema = Type.Object(
  {
    communications: Type.Optional(
      Type.Intersect([
        CommunicationListSchema,
        Type.Any({ description: 'The communications for the case.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'A resumption point for pagination.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeCommunicationsResponse',
    description: 'The communications returned by the <a>DescribeCommunications</a> operation.',
  },
)

export type DescribeCommunicationsResponse = Static<typeof DescribeCommunicationsResponseSchema>

export const DescribeCommunicationsRequestSchema = Type.Object(
  {
    caseId: Type.Intersect([
      CaseIdSchema,
      Type.Any({
        description:
          'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
      }),
    ]),
    beforeTime: Type.Optional(
      Type.Intersect([
        BeforeTimeSchema,
        Type.Any({
          description:
            'The end date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
        }),
      ]),
    ),
    afterTime: Type.Optional(
      Type.Intersect([
        AfterTimeSchema,
        Type.Any({
          description:
            'The start date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'A resumption point for pagination.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return before paginating.' }),
      ]),
    ),
  },
  { ref: 'DescribeCommunicationsRequest' },
)

export type DescribeCommunicationsRequest = Static<typeof DescribeCommunicationsRequestSchema>

export const ServiceNameSchema = Type.String({ ref: 'ServiceName' })

export type ServiceName = Static<typeof ServiceNameSchema>

export const CategoryNameSchema = Type.String({ ref: 'CategoryName' })

export type CategoryName = Static<typeof CategoryNameSchema>

export const CategorySchema = Type.Object(
  {
    code: Type.Optional(
      Type.Intersect([
        CategoryCodeSchema,
        Type.Any({ description: 'The category code for the support case.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        CategoryNameSchema,
        Type.Any({ description: 'The category name for the support case.' }),
      ]),
    ),
  },
  {
    ref: 'Category',
    description:
      'A JSON-formatted name/value pair that represents the category name and category code of the problem, selected from the <a>DescribeServices</a> response for each Amazon Web Services service.',
  },
)

export type Category = Static<typeof CategorySchema>

export const CategoryListSchema = Type.Array(CategorySchema, { ref: 'CategoryList' })

export type CategoryList = Static<typeof CategoryListSchema>

export const ServiceSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Intersect([
        ServiceCodeSchema,
        Type.Any({
          description:
            'The code for an Amazon Web Services service returned by the <a>DescribeServices</a> response. The <code>name</code> element contains the corresponding friendly name.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ServiceNameSchema,
        Type.Any({
          description:
            'The friendly name for an Amazon Web Services service. The <code>code</code> element contains the corresponding code.',
        }),
      ]),
    ),
    categories: Type.Optional(
      Type.Intersect([
        CategoryListSchema,
        Type.Any({
          description:
            'A list of categories that describe the type of support issue a case describes. Categories consist of a category name and a category code. Category names and codes are passed to Amazon Web Services Support when you call <a>CreateCase</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Service',
    description:
      'Information about an Amazon Web Services service returned by the <a>DescribeServices</a> operation.',
  },
)

export type Service = Static<typeof ServiceSchema>

export const ServiceListSchema = Type.Array(ServiceSchema, { ref: 'ServiceList' })

export type ServiceList = Static<typeof ServiceListSchema>

export const DescribeServicesResponseSchema = Type.Object(
  {
    services: Type.Optional(
      Type.Intersect([
        ServiceListSchema,
        Type.Any({ description: 'A JSON-formatted list of Amazon Web Services services.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeServicesResponse',
    description:
      'The list of Amazon Web Services services returned by the <a>DescribeServices</a> operation.',
  },
)

export type DescribeServicesResponse = Static<typeof DescribeServicesResponseSchema>

export const ServiceCodeListSchema = Type.Array(ServiceCodeSchema, {
  ref: 'ServiceCodeList',
  minItems: 0,
  maxItems: 100,
})

export type ServiceCodeList = Static<typeof ServiceCodeListSchema>

export const DescribeServicesRequestSchema = Type.Object(
  {
    serviceCodeList: Type.Optional(
      Type.Intersect([
        ServiceCodeListSchema,
        Type.Any({
          description:
            'A JSON-formatted list of service codes available for Amazon Web Services services.',
        }),
      ]),
    ),
    language: Type.Optional(
      Type.Intersect([
        LanguageSchema,
        Type.Any({
          description:
            'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeServicesRequest' },
)

export type DescribeServicesRequest = Static<typeof DescribeServicesRequestSchema>

export const SeverityLevelCodeSchema = Type.String({ ref: 'SeverityLevelCode' })

export type SeverityLevelCode = Static<typeof SeverityLevelCodeSchema>

export const SeverityLevelNameSchema = Type.String({ ref: 'SeverityLevelName' })

export type SeverityLevelName = Static<typeof SeverityLevelNameSchema>

export const SeverityLevelSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Intersect([
        SeverityLevelCodeSchema,
        Type.Any({
          description:
            '<p>The code for case severity level.</p> <p>Valid values: <code>low</code> | <code>normal</code> | <code>high</code> | <code>urgent</code> | <code>critical</code> </p>',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        SeverityLevelNameSchema,
        Type.Any({
          description:
            '<p>The name of the severity level that corresponds to the severity level code.</p> <note> <p>The values returned by the API are different from the values that appear in the Amazon Web Services Support Center. For example, the API uses the code <code>low</code>, but the name appears as General guidance in Support Center. </p> <p>The following are the API code names and how they appear in the console:</p> <ul> <li> <p> <code>low</code> - General guidance</p> </li> <li> <p> <code>normal</code> - System impaired</p> </li> <li> <p> <code>high</code> - Production system impaired</p> </li> <li> <p> <code>urgent</code> - Production system down</p> </li> <li> <p> <code>critical</code> - Business-critical system down</p> </li> </ul> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/awssupport/latest/user/case-management.html#choosing-severity">Choosing a severity</a> in the <i>Amazon Web Services Support User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'SeverityLevel',
    description:
      'A code and name pair that represents the severity level of a support case. The available values depend on the support plan for the account. For more information, see <a href="https://docs.aws.amazon.com/awssupport/latest/user/case-management.html#choosing-severity">Choosing a severity</a> in the <i>Amazon Web Services Support User Guide</i>.',
  },
)

export type SeverityLevel = Static<typeof SeverityLevelSchema>

export const SeverityLevelsListSchema = Type.Array(SeverityLevelSchema, {
  ref: 'SeverityLevelsList',
})

export type SeverityLevelsList = Static<typeof SeverityLevelsListSchema>

export const DescribeSeverityLevelsResponseSchema = Type.Object(
  {
    severityLevels: Type.Optional(
      Type.Intersect([
        SeverityLevelsListSchema,
        Type.Any({
          description:
            'The available severity levels for the support case. Available severity levels are defined by your service level agreement with Amazon Web Services.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeSeverityLevelsResponse',
    description:
      'The list of severity levels returned by the <a>DescribeSeverityLevels</a> operation.',
  },
)

export type DescribeSeverityLevelsResponse = Static<typeof DescribeSeverityLevelsResponseSchema>

export const DescribeSeverityLevelsRequestSchema = Type.Object(
  {
    language: Type.Optional(
      Type.Intersect([
        LanguageSchema,
        Type.Any({
          description:
            'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSeverityLevelsRequest' },
)

export type DescribeSeverityLevelsRequest = Static<typeof DescribeSeverityLevelsRequestSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const TrustedAdvisorCheckRefreshStatusSchema = Type.Object(
  {
    checkId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the Trusted Advisor check.' }),
    ]),
    status: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The status of the Trusted Advisor check for which a refresh has been requested: </p> <ul> <li> <p> <code>none</code> - The check is not refreshed or the non-success status exceeds the timeout</p> </li> <li> <p> <code>enqueued</code> - The check refresh requests has entered the refresh queue</p> </li> <li> <p> <code>processing</code> - The check refresh request is picked up by the rule processing engine</p> </li> <li> <p> <code>success</code> - The check is successfully refreshed</p> </li> <li> <p> <code>abandoned</code> - The check refresh has failed</p> </li> </ul>',
      }),
    ]),
    millisUntilNextRefreshable: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          'The amount of time, in milliseconds, until the Trusted Advisor check is eligible for refresh.',
      }),
    ]),
  },
  {
    ref: 'TrustedAdvisorCheckRefreshStatus',
    description: 'The refresh status of a Trusted Advisor check.',
  },
)

export type TrustedAdvisorCheckRefreshStatus = Static<typeof TrustedAdvisorCheckRefreshStatusSchema>

export const TrustedAdvisorCheckRefreshStatusListSchema = Type.Array(
  TrustedAdvisorCheckRefreshStatusSchema,
  { ref: 'TrustedAdvisorCheckRefreshStatusList' },
)

export type TrustedAdvisorCheckRefreshStatusList = Static<
  typeof TrustedAdvisorCheckRefreshStatusListSchema
>

export const DescribeTrustedAdvisorCheckRefreshStatusesResponseSchema = Type.Object(
  {
    statuses: Type.Intersect([
      TrustedAdvisorCheckRefreshStatusListSchema,
      Type.Any({ description: 'The refresh status of the specified Trusted Advisor checks.' }),
    ]),
  },
  {
    ref: 'DescribeTrustedAdvisorCheckRefreshStatusesResponse',
    description:
      'The statuses of the Trusted Advisor checks returned by the <a>DescribeTrustedAdvisorCheckRefreshStatuses</a> operation.',
  },
)

export type DescribeTrustedAdvisorCheckRefreshStatusesResponse = Static<
  typeof DescribeTrustedAdvisorCheckRefreshStatusesResponseSchema
>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const DescribeTrustedAdvisorCheckRefreshStatusesRequestSchema = Type.Object(
  {
    checkIds: Type.Intersect([
      StringListSchema,
      Type.Any({
        description:
          '<p>The IDs of the Trusted Advisor checks to get the status.</p> <note> <p>If you specify the check ID of a check that is automatically refreshed, you might see an <code>InvalidParameterValue</code> error.</p> </note>',
      }),
    ]),
  },
  { ref: 'DescribeTrustedAdvisorCheckRefreshStatusesRequest' },
)

export type DescribeTrustedAdvisorCheckRefreshStatusesRequest = Static<
  typeof DescribeTrustedAdvisorCheckRefreshStatusesRequestSchema
>

export const TrustedAdvisorResourcesSummarySchema = Type.Object(
  {
    resourcesProcessed: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          'The number of Amazon Web Services resources that were analyzed by the Trusted Advisor check.',
      }),
    ]),
    resourcesFlagged: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          'The number of Amazon Web Services resources that were flagged (listed) by the Trusted Advisor check.',
      }),
    ]),
    resourcesIgnored: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          'The number of Amazon Web Services resources ignored by Trusted Advisor because information was unavailable.',
      }),
    ]),
    resourcesSuppressed: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          'The number of Amazon Web Services resources ignored by Trusted Advisor because they were marked as suppressed by the user.',
      }),
    ]),
  },
  {
    ref: 'TrustedAdvisorResourcesSummary',
    description:
      'Details about Amazon Web Services resources that were analyzed in a call to Trusted Advisor <a>DescribeTrustedAdvisorCheckSummaries</a>.',
  },
)

export type TrustedAdvisorResourcesSummary = Static<typeof TrustedAdvisorResourcesSummarySchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const TrustedAdvisorCostOptimizingSummarySchema = Type.Object(
  {
    estimatedMonthlySavings: Type.Intersect([
      DoubleSchema,
      Type.Any({
        description:
          'The estimated monthly savings that might be realized if the recommended operations are taken.',
      }),
    ]),
    estimatedPercentMonthlySavings: Type.Intersect([
      DoubleSchema,
      Type.Any({
        description:
          'The estimated percentage of savings that might be realized if the recommended operations are taken.',
      }),
    ]),
  },
  {
    ref: 'TrustedAdvisorCostOptimizingSummary',
    description:
      'The estimated cost savings that might be realized if the recommended operations are taken.',
  },
)

export type TrustedAdvisorCostOptimizingSummary = Static<
  typeof TrustedAdvisorCostOptimizingSummarySchema
>

export const TrustedAdvisorCategorySpecificSummarySchema = Type.Object(
  {
    costOptimizing: Type.Optional(
      Type.Intersect([
        TrustedAdvisorCostOptimizingSummarySchema,
        Type.Any({
          description:
            'The summary information about cost savings for a Trusted Advisor check that is in the Cost Optimizing category.',
        }),
      ]),
    ),
  },
  {
    ref: 'TrustedAdvisorCategorySpecificSummary',
    description:
      'The container for summary information that relates to the category of the Trusted Advisor check.',
  },
)

export type TrustedAdvisorCategorySpecificSummary = Static<
  typeof TrustedAdvisorCategorySpecificSummarySchema
>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const TrustedAdvisorResourceDetailSchema = Type.Object(
  {
    status: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The status code for the resource identified in the Trusted Advisor check.',
      }),
    ]),
    region: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Web Services Region in which the identified resource is located.',
        }),
      ]),
    ),
    resourceId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the identified resource.' }),
    ]),
    isSuppressed: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the Amazon Web Services resource was ignored by Trusted Advisor because it was marked as suppressed by the user.',
        }),
      ]),
    ),
    metadata: Type.Intersect([
      StringListSchema,
      Type.Any({
        description:
          'Additional information about the identified resource. The exact metadata and its order can be obtained by inspecting the <a>TrustedAdvisorCheckDescription</a> object returned by the call to <a>DescribeTrustedAdvisorChecks</a>. <b>Metadata</b> contains all the data that is shown in the Excel download, even in those cases where the UI shows just summary data.',
      }),
    ]),
  },
  {
    ref: 'TrustedAdvisorResourceDetail',
    description: 'Contains information about a resource identified by a Trusted Advisor check.',
  },
)

export type TrustedAdvisorResourceDetail = Static<typeof TrustedAdvisorResourceDetailSchema>

export const TrustedAdvisorResourceDetailListSchema = Type.Array(
  TrustedAdvisorResourceDetailSchema,
  { ref: 'TrustedAdvisorResourceDetailList' },
)

export type TrustedAdvisorResourceDetailList = Static<typeof TrustedAdvisorResourceDetailListSchema>

export const TrustedAdvisorCheckResultSchema = Type.Object(
  {
    checkId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the Trusted Advisor check.' }),
    ]),
    timestamp: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The time of the last refresh of the check.' }),
    ]),
    status: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The alert status of the check: "ok" (green), "warning" (yellow), "error" (red), or "not_available".',
      }),
    ]),
    resourcesSummary: TrustedAdvisorResourcesSummarySchema,
    categorySpecificSummary: Type.Intersect([
      TrustedAdvisorCategorySpecificSummarySchema,
      Type.Any({
        description:
          'Summary information that relates to the category of the check. Cost Optimizing is the only category that is currently supported.',
      }),
    ]),
    flaggedResources: Type.Intersect([
      TrustedAdvisorResourceDetailListSchema,
      Type.Any({ description: 'The details about each resource listed in the check result.' }),
    ]),
  },
  {
    ref: 'TrustedAdvisorCheckResult',
    description:
      'The results of a Trusted Advisor check returned by <a>DescribeTrustedAdvisorCheckResult</a>.',
  },
)

export type TrustedAdvisorCheckResult = Static<typeof TrustedAdvisorCheckResultSchema>

export const DescribeTrustedAdvisorCheckResultResponseSchema = Type.Object(
  {
    result: Type.Optional(
      Type.Intersect([
        TrustedAdvisorCheckResultSchema,
        Type.Any({ description: 'The detailed results of the Trusted Advisor check.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeTrustedAdvisorCheckResultResponse',
    description:
      'The result of the Trusted Advisor check returned by the <a>DescribeTrustedAdvisorCheckResult</a> operation.',
  },
)

export type DescribeTrustedAdvisorCheckResultResponse = Static<
  typeof DescribeTrustedAdvisorCheckResultResponseSchema
>

export const DescribeTrustedAdvisorCheckResultRequestSchema = Type.Object(
  {
    checkId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the Trusted Advisor check.' }),
    ]),
    language: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The ISO 639-1 code for the language that you want your check results to appear in.</p> <p>The Amazon Web Services Support API currently supports the following languages for Trusted Advisor:</p> <ul> <li> <p>Chinese, Simplified - <code>zh</code> </p> </li> <li> <p>Chinese, Traditional - <code>zh_TW</code> </p> </li> <li> <p>English - <code>en</code> </p> </li> <li> <p>French - <code>fr</code> </p> </li> <li> <p>German - <code>de</code> </p> </li> <li> <p>Indonesian - <code>id</code> </p> </li> <li> <p>Italian - <code>it</code> </p> </li> <li> <p>Japanese - <code>ja</code> </p> </li> <li> <p>Korean - <code>ko</code> </p> </li> <li> <p>Portuguese, Brazilian - <code>pt_BR</code> </p> </li> <li> <p>Spanish - <code>es</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeTrustedAdvisorCheckResultRequest', description: '<p/>' },
)

export type DescribeTrustedAdvisorCheckResultRequest = Static<
  typeof DescribeTrustedAdvisorCheckResultRequestSchema
>

export const TrustedAdvisorCheckSummarySchema = Type.Object(
  {
    checkId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the Trusted Advisor check.' }),
    ]),
    timestamp: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The time of the last refresh of the check.' }),
    ]),
    status: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The alert status of the check: "ok" (green), "warning" (yellow), "error" (red), or "not_available".',
      }),
    ]),
    hasFlaggedResources: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether the Trusted Advisor check has flagged resources.',
        }),
      ]),
    ),
    resourcesSummary: TrustedAdvisorResourcesSummarySchema,
    categorySpecificSummary: Type.Intersect([
      TrustedAdvisorCategorySpecificSummarySchema,
      Type.Any({
        description:
          'Summary information that relates to the category of the check. Cost Optimizing is the only category that is currently supported.',
      }),
    ]),
  },
  {
    ref: 'TrustedAdvisorCheckSummary',
    description:
      'A summary of a Trusted Advisor check result, including the alert status, last refresh, and number of resources examined.',
  },
)

export type TrustedAdvisorCheckSummary = Static<typeof TrustedAdvisorCheckSummarySchema>

export const TrustedAdvisorCheckSummaryListSchema = Type.Array(TrustedAdvisorCheckSummarySchema, {
  ref: 'TrustedAdvisorCheckSummaryList',
})

export type TrustedAdvisorCheckSummaryList = Static<typeof TrustedAdvisorCheckSummaryListSchema>

export const DescribeTrustedAdvisorCheckSummariesResponseSchema = Type.Object(
  {
    summaries: Type.Intersect([
      TrustedAdvisorCheckSummaryListSchema,
      Type.Any({
        description: 'The summary information for the requested Trusted Advisor checks.',
      }),
    ]),
  },
  {
    ref: 'DescribeTrustedAdvisorCheckSummariesResponse',
    description:
      'The summaries of the Trusted Advisor checks returned by the <a>DescribeTrustedAdvisorCheckSummaries</a> operation.',
  },
)

export type DescribeTrustedAdvisorCheckSummariesResponse = Static<
  typeof DescribeTrustedAdvisorCheckSummariesResponseSchema
>

export const DescribeTrustedAdvisorCheckSummariesRequestSchema = Type.Object(
  {
    checkIds: Type.Intersect([
      StringListSchema,
      Type.Any({ description: 'The IDs of the Trusted Advisor checks.' }),
    ]),
  },
  { ref: 'DescribeTrustedAdvisorCheckSummariesRequest' },
)

export type DescribeTrustedAdvisorCheckSummariesRequest = Static<
  typeof DescribeTrustedAdvisorCheckSummariesRequestSchema
>

export const TrustedAdvisorCheckDescriptionSchema = Type.Object(
  {
    id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the Trusted Advisor check.' }),
    ]),
    name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The display name for the Trusted Advisor check.' }),
    ]),
    description: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The description of the Trusted Advisor check, which includes the alert criteria and recommended operations (contains HTML markup).',
      }),
    ]),
    category: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The category of the Trusted Advisor check.' }),
    ]),
    metadata: Type.Intersect([
      StringListSchema,
      Type.Any({
        description:
          'The column headings for the data returned by the Trusted Advisor check. The order of the headings corresponds to the order of the data in the <b>Metadata</b> element of the <a>TrustedAdvisorResourceDetail</a> for the check. <b>Metadata</b> contains all the data that is shown in the Excel download, even in those cases where the UI shows just summary data. ',
      }),
    ]),
  },
  {
    ref: 'TrustedAdvisorCheckDescription',
    description: 'The description and metadata for a Trusted Advisor check.',
  },
)

export type TrustedAdvisorCheckDescription = Static<typeof TrustedAdvisorCheckDescriptionSchema>

export const TrustedAdvisorCheckListSchema = Type.Array(TrustedAdvisorCheckDescriptionSchema, {
  ref: 'TrustedAdvisorCheckList',
})

export type TrustedAdvisorCheckList = Static<typeof TrustedAdvisorCheckListSchema>

export const DescribeTrustedAdvisorChecksResponseSchema = Type.Object(
  {
    checks: Type.Intersect([
      TrustedAdvisorCheckListSchema,
      Type.Any({ description: 'Information about all available Trusted Advisor checks.' }),
    ]),
  },
  {
    ref: 'DescribeTrustedAdvisorChecksResponse',
    description:
      'Information about the Trusted Advisor checks returned by the <a>DescribeTrustedAdvisorChecks</a> operation.',
  },
)

export type DescribeTrustedAdvisorChecksResponse = Static<
  typeof DescribeTrustedAdvisorChecksResponseSchema
>

export const DescribeTrustedAdvisorChecksRequestSchema = Type.Object(
  {
    language: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The ISO 639-1 code for the language that you want your checks to appear in.</p> <p>The Amazon Web Services Support API currently supports the following languages for Trusted Advisor:</p> <ul> <li> <p>Chinese, Simplified - <code>zh</code> </p> </li> <li> <p>Chinese, Traditional - <code>zh_TW</code> </p> </li> <li> <p>English - <code>en</code> </p> </li> <li> <p>French - <code>fr</code> </p> </li> <li> <p>German - <code>de</code> </p> </li> <li> <p>Indonesian - <code>id</code> </p> </li> <li> <p>Italian - <code>it</code> </p> </li> <li> <p>Japanese - <code>ja</code> </p> </li> <li> <p>Korean - <code>ko</code> </p> </li> <li> <p>Portuguese, Brazilian - <code>pt_BR</code> </p> </li> <li> <p>Spanish - <code>es</code> </p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'DescribeTrustedAdvisorChecksRequest' },
)

export type DescribeTrustedAdvisorChecksRequest = Static<
  typeof DescribeTrustedAdvisorChecksRequestSchema
>

export const RefreshTrustedAdvisorCheckResponseSchema = Type.Object(
  {
    status: Type.Intersect([
      TrustedAdvisorCheckRefreshStatusSchema,
      Type.Any({
        description:
          'The current refresh status for a check, including the amount of time until the check is eligible for refresh.',
      }),
    ]),
  },
  {
    ref: 'RefreshTrustedAdvisorCheckResponse',
    description: 'The current refresh status of a Trusted Advisor check.',
  },
)

export type RefreshTrustedAdvisorCheckResponse = Static<
  typeof RefreshTrustedAdvisorCheckResponseSchema
>

export const RefreshTrustedAdvisorCheckRequestSchema = Type.Object(
  {
    checkId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The unique identifier for the Trusted Advisor check to refresh.</p> <note> <p>Specifying the check ID of a check that is automatically refreshed causes an <code>InvalidParameterValue</code> error.</p> </note>',
      }),
    ]),
  },
  { ref: 'RefreshTrustedAdvisorCheckRequest', description: '<p/>' },
)

export type RefreshTrustedAdvisorCheckRequest = Static<
  typeof RefreshTrustedAdvisorCheckRequestSchema
>

export const CaseStatusSchema = Type.String({ ref: 'CaseStatus' })

export type CaseStatus = Static<typeof CaseStatusSchema>

export const ResolveCaseResponseSchema = Type.Object(
  {
    initialCaseStatus: Type.Optional(
      Type.Intersect([
        CaseStatusSchema,
        Type.Any({
          description: 'The status of the case when the <a>ResolveCase</a> request was sent.',
        }),
      ]),
    ),
    finalCaseStatus: Type.Optional(
      Type.Intersect([
        CaseStatusSchema,
        Type.Any({
          description: 'The status of the case after the <a>ResolveCase</a> request was processed.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResolveCaseResponse',
    description: 'The status of the case returned by the <a>ResolveCase</a> operation.',
  },
)

export type ResolveCaseResponse = Static<typeof ResolveCaseResponseSchema>

export const ResolveCaseRequestSchema = Type.Object(
  {
    caseId: Type.Optional(
      Type.Intersect([
        CaseIdSchema,
        Type.Any({
          description:
            'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
        }),
      ]),
    ),
  },
  { ref: 'ResolveCaseRequest' },
)

export type ResolveCaseRequest = Static<typeof ResolveCaseRequestSchema>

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
