import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AttachmentSetIdSchema = z.string()

export type AttachmentSetId = z.infer<typeof AttachmentSetIdSchema>

export const ExpiryTimeSchema = z.string()

export type ExpiryTime = z.infer<typeof ExpiryTimeSchema>

export const AddAttachmentsToSetResponseSchema = z
  .object({
    attachmentSetId: z
      .intersection(
        AttachmentSetIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the attachment set. If an <code>attachmentSetId</code> was not specified, a new attachment set is created, and the ID of the set is returned in the response. If an <code>attachmentSetId</code> was specified, the attachments are added to the specified set, if it exists.',
          }),
      )
      .exactOptional(),
    expiryTime: z
      .intersection(
        ExpiryTimeSchema,
        z.any().meta({ description: 'The time and date when the attachment set expires.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The ID and expiry time of the attachment set returned by the <a>AddAttachmentsToSet</a> operation.',
  })

export type AddAttachmentsToSetResponse = z.infer<typeof AddAttachmentsToSetResponseSchema>

export const FileNameSchema = z.string()

export type FileName = z.infer<typeof FileNameSchema>

export const DataSchema = z.string()

export type Data = z.infer<typeof DataSchema>

export const AttachmentSchema = z
  .object({
    fileName: z
      .intersection(
        FileNameSchema,
        z.any().meta({ description: 'The name of the attachment file.' }),
      )
      .exactOptional(),
    data: z
      .intersection(
        DataSchema,
        z.any().meta({ description: 'The content of the attachment file.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An attachment to a case communication. The attachment consists of the file name and the content of the file.',
  })

export type Attachment = z.infer<typeof AttachmentSchema>

export const AttachmentsSchema = z.array(AttachmentSchema)

export type Attachments = z.infer<typeof AttachmentsSchema>

export const AddAttachmentsToSetRequestSchema = z.object({
  attachmentSetId: z
    .intersection(
      AttachmentSetIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the attachment set. If an <code>attachmentSetId</code> is not specified, a new attachment set is created, and the ID of the set is returned in the response. If an <code>attachmentSetId</code> is specified, the attachments are added to the specified set, if it exists.',
        }),
    )
    .exactOptional(),
  attachments: z.intersection(
    AttachmentsSchema,
    z
      .any()
      .meta({
        description:
          '<p>One or more attachments to add to the set. You can add up to three attachments per set. The size limit is 5 MB per attachment.</p> <p>In the <code>Attachment</code> object, use the <code>data</code> parameter to specify the contents of the attachment file. In the previous request syntax, the value for <code>data</code> appear as <code>blob</code>, which is represented as a base64-encoded string. The value for <code>fileName</code> is the name of the attachment, such as <code>troubleshoot-screenshot.png</code>.</p>',
      }),
  ),
})

export type AddAttachmentsToSetRequest = z.infer<typeof AddAttachmentsToSetRequestSchema>

export const InternalServerErrorSchema = z.any()

export type InternalServerError = z.infer<typeof InternalServerErrorSchema>

export const AttachmentSetIdNotFoundSchema = z.any()

export type AttachmentSetIdNotFound = z.infer<typeof AttachmentSetIdNotFoundSchema>

export const AttachmentSetExpiredSchema = z.any()

export type AttachmentSetExpired = z.infer<typeof AttachmentSetExpiredSchema>

export const AttachmentSetSizeLimitExceededSchema = z.any()

export type AttachmentSetSizeLimitExceeded = z.infer<typeof AttachmentSetSizeLimitExceededSchema>

export const AttachmentLimitExceededSchema = z.any()

export type AttachmentLimitExceeded = z.infer<typeof AttachmentLimitExceededSchema>

export const ResultSchema = z.boolean()

export type Result = z.infer<typeof ResultSchema>

export const AddCommunicationToCaseResponseSchema = z
  .object({
    result: z
      .intersection(
        ResultSchema,
        z
          .any()
          .meta({
            description:
              'True if <a>AddCommunicationToCase</a> succeeds. Otherwise, returns an error.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The result of the <a>AddCommunicationToCase</a> operation.' })

export type AddCommunicationToCaseResponse = z.infer<typeof AddCommunicationToCaseResponseSchema>

export const CaseIdSchema = z.string()

export type CaseId = z.infer<typeof CaseIdSchema>

export const CommunicationBodySchema = z.string().min(1).max(8000)

export type CommunicationBody = z.infer<typeof CommunicationBodySchema>

export const CcEmailAddressSchema = z.string()

export type CcEmailAddress = z.infer<typeof CcEmailAddressSchema>

export const CcEmailAddressListSchema = z.array(CcEmailAddressSchema).min(0).max(10)

export type CcEmailAddressList = z.infer<typeof CcEmailAddressListSchema>

export const AddCommunicationToCaseRequestSchema = z.object({
  caseId: z
    .intersection(
      CaseIdSchema,
      z
        .any()
        .meta({
          description:
            'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
        }),
    )
    .exactOptional(),
  communicationBody: z.intersection(
    CommunicationBodySchema,
    z.any().meta({ description: 'The body of an email communication to add to the support case.' }),
  ),
  ccEmailAddresses: z
    .intersection(
      CcEmailAddressListSchema,
      z
        .any()
        .meta({
          description:
            'The email addresses in the CC line of an email to be added to the support case.',
        }),
    )
    .exactOptional(),
  attachmentSetId: z
    .intersection(
      AttachmentSetIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of a set of one or more attachments for the communication to add to the case. Create the set by calling <a>AddAttachmentsToSet</a> ',
        }),
    )
    .exactOptional(),
})

export type AddCommunicationToCaseRequest = z.infer<typeof AddCommunicationToCaseRequestSchema>

export const CaseIdNotFoundSchema = z.any()

export type CaseIdNotFound = z.infer<typeof CaseIdNotFoundSchema>

export const CreateCaseResponseSchema = z
  .object({
    caseId: z
      .intersection(
        CaseIdSchema,
        z
          .any()
          .meta({
            description:
              'The support case ID requested or returned in the call. The case ID is an alphanumeric string in the following format: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The support case ID returned by a successful completion of the <a>CreateCase</a> operation.',
  })

export type CreateCaseResponse = z.infer<typeof CreateCaseResponseSchema>

export const SubjectSchema = z.string()

export type Subject = z.infer<typeof SubjectSchema>

export const ServiceCodeSchema = z.string()

export type ServiceCode = z.infer<typeof ServiceCodeSchema>

export const SeverityCodeSchema = z.string()

export type SeverityCode = z.infer<typeof SeverityCodeSchema>

export const CategoryCodeSchema = z.string()

export type CategoryCode = z.infer<typeof CategoryCodeSchema>

export const LanguageSchema = z.string()

export type Language = z.infer<typeof LanguageSchema>

export const IssueTypeSchema = z.string()

export type IssueType = z.infer<typeof IssueTypeSchema>

export const CreateCaseRequestSchema = z.object({
  subject: z.intersection(
    SubjectSchema,
    z
      .any()
      .meta({
        description:
          'The title of the support case. The title appears in the <b>Subject</b> field on the Amazon Web Services Support Center <a href="https://console.aws.amazon.com/support/home#/case/create">Create Case</a> page.',
      }),
  ),
  serviceCode: z
    .intersection(
      ServiceCodeSchema,
      z
        .any()
        .meta({
          description:
            'The code for the Amazon Web Services service. You can use the <a>DescribeServices</a> operation to get the possible <code>serviceCode</code> values.',
        }),
    )
    .exactOptional(),
  severityCode: z
    .intersection(
      SeverityCodeSchema,
      z
        .any()
        .meta({
          description:
            '<p>A value that indicates the urgency of the case. This value determines the response time according to your service level agreement with Amazon Web Services Support. You can use the <a>DescribeSeverityLevels</a> operation to get the possible values for <code>severityCode</code>. </p> <p>For more information, see <a>SeverityLevel</a> and <a href="https://docs.aws.amazon.com/awssupport/latest/user/getting-started.html#choosing-severity">Choosing a Severity</a> in the <i>Amazon Web Services Support User Guide</i>.</p> <note> <p>The availability of severity levels depends on the support plan for the Amazon Web Services account.</p> </note>',
        }),
    )
    .exactOptional(),
  categoryCode: z
    .intersection(
      CategoryCodeSchema,
      z
        .any()
        .meta({
          description:
            'The category of problem for the support case. You also use the <a>DescribeServices</a> operation to get the category code for a service. Each Amazon Web Services service defines its own set of category codes.',
        }),
    )
    .exactOptional(),
  communicationBody: z.intersection(
    CommunicationBodySchema,
    z
      .any()
      .meta({
        description:
          'The communication body text that describes the issue. This text appears in the <b>Description</b> field on the Amazon Web Services Support Center <a href="https://console.aws.amazon.com/support/home#/case/create">Create Case</a> page.',
      }),
  ),
  ccEmailAddresses: z
    .intersection(
      CcEmailAddressListSchema,
      z
        .any()
        .meta({
          description:
            'A list of email addresses that Amazon Web Services Support copies on case correspondence. Amazon Web Services Support identifies the account that creates the case when you specify your Amazon Web Services credentials in an HTTP POST method or use the <a href="http://aws.amazon.com/tools/">Amazon Web Services SDKs</a>. ',
        }),
    )
    .exactOptional(),
  language: z
    .intersection(
      LanguageSchema,
      z
        .any()
        .meta({
          description:
            'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
        }),
    )
    .exactOptional(),
  issueType: z
    .intersection(
      IssueTypeSchema,
      z
        .any()
        .meta({
          description:
            "The type of issue for the case. You can specify <code>customer-service</code> or <code>technical</code>. If you don't specify a value, the default is <code>technical</code>.",
        }),
    )
    .exactOptional(),
  attachmentSetId: z
    .intersection(
      AttachmentSetIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of a set of one or more attachments for the case. Create the set by using the <a>AddAttachmentsToSet</a> operation.',
        }),
    )
    .exactOptional(),
})

export type CreateCaseRequest = z.infer<typeof CreateCaseRequestSchema>

export const CaseCreationLimitExceededSchema = z.any()

export type CaseCreationLimitExceeded = z.infer<typeof CaseCreationLimitExceededSchema>

export const DescribeAttachmentResponseSchema = z
  .object({
    attachment: z
      .intersection(
        AttachmentSchema,
        z
          .any()
          .meta({
            description:
              '<p>This object includes the attachment content and file name.</p> <p>In the previous response syntax, the value for the <code>data</code> parameter appears as <code>blob</code>, which is represented as a base64-encoded string. The value for <code>fileName</code> is the name of the attachment, such as <code>troubleshoot-screenshot.png</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The content and file name of the attachment returned by the <a>DescribeAttachment</a> operation.',
  })

export type DescribeAttachmentResponse = z.infer<typeof DescribeAttachmentResponseSchema>

export const AttachmentIdSchema = z.string()

export type AttachmentId = z.infer<typeof AttachmentIdSchema>

export const DescribeAttachmentRequestSchema = z.object({
  attachmentId: z.intersection(
    AttachmentIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the attachment to return. Attachment IDs are returned by the <a>DescribeCommunications</a> operation.',
      }),
  ),
})

export type DescribeAttachmentRequest = z.infer<typeof DescribeAttachmentRequestSchema>

export const DescribeAttachmentLimitExceededSchema = z.any()

export type DescribeAttachmentLimitExceeded = z.infer<typeof DescribeAttachmentLimitExceededSchema>

export const AttachmentIdNotFoundSchema = z.any()

export type AttachmentIdNotFound = z.infer<typeof AttachmentIdNotFoundSchema>

export const DisplayIdSchema = z.string()

export type DisplayId = z.infer<typeof DisplayIdSchema>

export const StatusSchema = z.string()

export type Status = z.infer<typeof StatusSchema>

export const SubmittedBySchema = z.string()

export type SubmittedBy = z.infer<typeof SubmittedBySchema>

export const TimeCreatedSchema = z.string()

export type TimeCreated = z.infer<typeof TimeCreatedSchema>

export const AttachmentDetailsSchema = z
  .object({
    attachmentId: z
      .intersection(AttachmentIdSchema, z.any().meta({ description: 'The ID of the attachment.' }))
      .exactOptional(),
    fileName: z
      .intersection(
        FileNameSchema,
        z.any().meta({ description: 'The file name of the attachment.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The file name and ID of an attachment to a case communication. You can use the ID to retrieve the attachment with the <a>DescribeAttachment</a> operation.',
  })

export type AttachmentDetails = z.infer<typeof AttachmentDetailsSchema>

export const AttachmentSetSchema = z.array(AttachmentDetailsSchema)

export type AttachmentSet = z.infer<typeof AttachmentSetSchema>

export const CommunicationSchema = z
  .object({
    caseId: z
      .intersection(
        CaseIdSchema,
        z
          .any()
          .meta({
            description:
              'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
          }),
      )
      .exactOptional(),
    body: z
      .intersection(
        CommunicationBodySchema,
        z
          .any()
          .meta({
            description:
              'The text of the communication between the customer and Amazon Web Services Support.',
          }),
      )
      .exactOptional(),
    submittedBy: z
      .intersection(
        SubmittedBySchema,
        z
          .any()
          .meta({
            description:
              'The identity of the account that submitted, or responded to, the support case. Customer entries include the role or IAM user as well as the email address. For example, "AdminRole (Role) &lt;janedoe@example.com&gt;. Entries from the Amazon Web Services Support team display "Amazon Web Services," and don\'t show an email address. ',
          }),
      )
      .exactOptional(),
    timeCreated: z
      .intersection(
        TimeCreatedSchema,
        z.any().meta({ description: 'The time the communication was created.' }),
      )
      .exactOptional(),
    attachmentSet: z
      .intersection(
        AttachmentSetSchema,
        z
          .any()
          .meta({ description: 'Information about the attachments to the case communication.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A communication associated with a support case. The communication consists of the case ID, the message body, attachment information, the submitter of the communication, and the date and time of the communication.',
  })

export type Communication = z.infer<typeof CommunicationSchema>

export const CommunicationListSchema = z.array(CommunicationSchema)

export type CommunicationList = z.infer<typeof CommunicationListSchema>

export const NextTokenSchema = z.string()

export type NextToken = z.infer<typeof NextTokenSchema>

export const RecentCaseCommunicationsSchema = z
  .object({
    communications: z
      .intersection(
        CommunicationListSchema,
        z
          .any()
          .meta({ description: 'The five most recent communications associated with the case.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z.any().meta({ description: 'A resumption point for pagination.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The five most recent communications associated with the case.' })

export type RecentCaseCommunications = z.infer<typeof RecentCaseCommunicationsSchema>

export const CaseDetailsSchema = z
  .object({
    caseId: z
      .intersection(
        CaseIdSchema,
        z
          .any()
          .meta({
            description:
              'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
          }),
      )
      .exactOptional(),
    displayId: z
      .intersection(
        DisplayIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID displayed for the case in the Amazon Web Services Support Center. This is a numeric string.',
          }),
      )
      .exactOptional(),
    subject: z
      .intersection(
        SubjectSchema,
        z
          .any()
          .meta({
            description: 'The subject line for the case in the Amazon Web Services Support Center.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the case.</p> <p>Valid values:</p> <ul> <li> <p> <code>opened</code> </p> </li> <li> <p> <code>pending-customer-action</code> </p> </li> <li> <p> <code>reopened</code> </p> </li> <li> <p> <code>resolved</code> </p> </li> <li> <p> <code>unassigned</code> </p> </li> <li> <p> <code>work-in-progress</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    serviceCode: z
      .intersection(
        ServiceCodeSchema,
        z
          .any()
          .meta({
            description:
              'The code for the Amazon Web Services service. You can get a list of codes and the corresponding service names by calling <a>DescribeServices</a>.',
          }),
      )
      .exactOptional(),
    categoryCode: z
      .intersection(
        CategoryCodeSchema,
        z.any().meta({ description: 'The category of problem for the support case.' }),
      )
      .exactOptional(),
    severityCode: z
      .intersection(
        SeverityCodeSchema,
        z
          .any()
          .meta({
            description:
              'The code for the severity level returned by the call to <a>DescribeSeverityLevels</a>.',
          }),
      )
      .exactOptional(),
    submittedBy: z
      .intersection(
        SubmittedBySchema,
        z.any().meta({ description: 'The email address of the account that submitted the case.' }),
      )
      .exactOptional(),
    timeCreated: z
      .intersection(
        TimeCreatedSchema,
        z
          .any()
          .meta({
            description:
              'The time that the case was created in the Amazon Web Services Support Center.',
          }),
      )
      .exactOptional(),
    recentCommunications: z
      .intersection(
        RecentCaseCommunicationsSchema,
        z
          .any()
          .meta({
            description:
              'The five most recent communications between you and Amazon Web Services Support Center, including the IDs of any attachments to the communications. Also includes a <code>nextToken</code> that you can use to retrieve earlier communications.',
          }),
      )
      .exactOptional(),
    ccEmailAddresses: z
      .intersection(
        CcEmailAddressListSchema,
        z
          .any()
          .meta({
            description: 'The email addresses that receive copies of communication about the case.',
          }),
      )
      .exactOptional(),
    language: z
      .intersection(
        LanguageSchema,
        z
          .any()
          .meta({
            description:
              'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A JSON-formatted object that contains the metadata for a support case. It is contained in the response from a <a>DescribeCases</a> request. <b>CaseDetails</b> contains the following fields:</p> <ul> <li> <p> <b>caseId</b> - The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i>.</p> </li> <li> <p> <b>categoryCode</b> - The category of problem for the support case. Corresponds to the <code>CategoryCode</code> values returned by a call to <a>DescribeServices</a>.</p> </li> <li> <p> <b>displayId</b> - The identifier for the case on pages in the Amazon Web Services Support Center.</p> </li> <li> <p> <b>language</b> - The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.</p> </li> <li> <p> <b>nextToken</b> - A resumption point for pagination.</p> </li> <li> <p> <b>recentCommunications</b> - One or more <a>Communication</a> objects. Fields of these objects are <code>attachments</code>, <code>body</code>, <code>caseId</code>, <code>submittedBy</code>, and <code>timeCreated</code>.</p> </li> <li> <p> <b>serviceCode</b> - The identifier for the Amazon Web Services service that corresponds to the service code defined in the call to <a>DescribeServices</a>.</p> </li> <li> <p> <b>severityCode</b> - The severity code assigned to the case. Contains one of the values returned by the call to <a>DescribeSeverityLevels</a>. The possible values are: <code>low</code>, <code>normal</code>, <code>high</code>, <code>urgent</code>, and <code>critical</code>.</p> </li> <li> <p> <b>status</b> - The status of the case in the Amazon Web Services Support Center. Valid values:</p> <ul> <li> <p> <code>opened</code> </p> </li> <li> <p> <code>pending-customer-action</code> </p> </li> <li> <p> <code>reopened</code> </p> </li> <li> <p> <code>resolved</code> </p> </li> <li> <p> <code>unassigned</code> </p> </li> <li> <p> <code>work-in-progress</code> </p> </li> </ul> </li> <li> <p> <b>subject</b> - The subject line of the case.</p> </li> <li> <p> <b>submittedBy</b> - The email address of the account that submitted the case.</p> </li> <li> <p> <b>timeCreated</b> - The time the case was created, in ISO-8601 format.</p> </li> </ul>',
  })

export type CaseDetails = z.infer<typeof CaseDetailsSchema>

export const CaseListSchema = z.array(CaseDetailsSchema)

export type CaseList = z.infer<typeof CaseListSchema>

export const DescribeCasesResponseSchema = z
  .object({
    cases: z
      .intersection(
        CaseListSchema,
        z.any().meta({ description: 'The details for the cases that match the request.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z.any().meta({ description: 'A resumption point for pagination.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns an array of <a href="https://docs.aws.amazon.com/awssupport/latest/APIReference/API_CaseDetails.html">CaseDetails</a> objects and a <code>nextToken</code> that defines a point for pagination in the result set.',
  })

export type DescribeCasesResponse = z.infer<typeof DescribeCasesResponseSchema>

export const CaseIdListSchema = z.array(CaseIdSchema).min(0).max(100)

export type CaseIdList = z.infer<typeof CaseIdListSchema>

export const AfterTimeSchema = z.string()

export type AfterTime = z.infer<typeof AfterTimeSchema>

export const BeforeTimeSchema = z.string()

export type BeforeTime = z.infer<typeof BeforeTimeSchema>

export const IncludeResolvedCasesSchema = z.boolean()

export type IncludeResolvedCases = z.infer<typeof IncludeResolvedCasesSchema>

export const MaxResultsSchema = z.int().min(10).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const IncludeCommunicationsSchema = z.boolean()

export type IncludeCommunications = z.infer<typeof IncludeCommunicationsSchema>

export const DescribeCasesRequestSchema = z.object({
  caseIdList: z
    .intersection(
      CaseIdListSchema,
      z
        .any()
        .meta({
          description:
            'A list of ID numbers of the support cases you want returned. The maximum number of cases is 100.',
        }),
    )
    .exactOptional(),
  displayId: z
    .intersection(
      DisplayIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID displayed for a case in the Amazon Web Services Support Center user interface.',
        }),
    )
    .exactOptional(),
  afterTime: z
    .intersection(
      AfterTimeSchema,
      z
        .any()
        .meta({
          description:
            'The start date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
        }),
    )
    .exactOptional(),
  beforeTime: z
    .intersection(
      BeforeTimeSchema,
      z
        .any()
        .meta({
          description:
            'The end date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
        }),
    )
    .exactOptional(),
  includeResolvedCases: z
    .intersection(
      IncludeResolvedCasesSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether to include resolved support cases in the <code>DescribeCases</code> response. By default, resolved cases aren't included.",
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'A resumption point for pagination.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return before paginating.' }),
    )
    .exactOptional(),
  language: z
    .intersection(
      LanguageSchema,
      z
        .any()
        .meta({
          description:
            'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
        }),
    )
    .exactOptional(),
  includeCommunications: z
    .intersection(
      IncludeCommunicationsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether to include communications in the <code>DescribeCases</code> response. By default, communications are included.',
        }),
    )
    .exactOptional(),
})

export type DescribeCasesRequest = z.infer<typeof DescribeCasesRequestSchema>

export const DescribeCommunicationsResponseSchema = z
  .object({
    communications: z
      .intersection(
        CommunicationListSchema,
        z.any().meta({ description: 'The communications for the case.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z.any().meta({ description: 'A resumption point for pagination.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The communications returned by the <a>DescribeCommunications</a> operation.',
  })

export type DescribeCommunicationsResponse = z.infer<typeof DescribeCommunicationsResponseSchema>

export const DescribeCommunicationsRequestSchema = z.object({
  caseId: z.intersection(
    CaseIdSchema,
    z
      .any()
      .meta({
        description:
          'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
      }),
  ),
  beforeTime: z
    .intersection(
      BeforeTimeSchema,
      z
        .any()
        .meta({
          description:
            'The end date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
        }),
    )
    .exactOptional(),
  afterTime: z
    .intersection(
      AfterTimeSchema,
      z
        .any()
        .meta({
          description:
            'The start date for a filtered date search on support case communications. Case communications are available for 12 months after creation.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'A resumption point for pagination.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return before paginating.' }),
    )
    .exactOptional(),
})

export type DescribeCommunicationsRequest = z.infer<typeof DescribeCommunicationsRequestSchema>

export const ServiceNameSchema = z.string()

export type ServiceName = z.infer<typeof ServiceNameSchema>

export const CategoryNameSchema = z.string()

export type CategoryName = z.infer<typeof CategoryNameSchema>

export const CategorySchema = z
  .object({
    code: z
      .intersection(
        CategoryCodeSchema,
        z.any().meta({ description: 'The category code for the support case.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        CategoryNameSchema,
        z.any().meta({ description: 'The category name for the support case.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A JSON-formatted name/value pair that represents the category name and category code of the problem, selected from the <a>DescribeServices</a> response for each Amazon Web Services service.',
  })

export type Category = z.infer<typeof CategorySchema>

export const CategoryListSchema = z.array(CategorySchema)

export type CategoryList = z.infer<typeof CategoryListSchema>

export const ServiceSchema = z
  .object({
    code: z
      .intersection(
        ServiceCodeSchema,
        z
          .any()
          .meta({
            description:
              'The code for an Amazon Web Services service returned by the <a>DescribeServices</a> response. The <code>name</code> element contains the corresponding friendly name.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        ServiceNameSchema,
        z
          .any()
          .meta({
            description:
              'The friendly name for an Amazon Web Services service. The <code>code</code> element contains the corresponding code.',
          }),
      )
      .exactOptional(),
    categories: z
      .intersection(
        CategoryListSchema,
        z
          .any()
          .meta({
            description:
              'A list of categories that describe the type of support issue a case describes. Categories consist of a category name and a category code. Category names and codes are passed to Amazon Web Services Support when you call <a>CreateCase</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an Amazon Web Services service returned by the <a>DescribeServices</a> operation.',
  })

export type Service = z.infer<typeof ServiceSchema>

export const ServiceListSchema = z.array(ServiceSchema)

export type ServiceList = z.infer<typeof ServiceListSchema>

export const DescribeServicesResponseSchema = z
  .object({
    services: z
      .intersection(
        ServiceListSchema,
        z.any().meta({ description: 'A JSON-formatted list of Amazon Web Services services.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The list of Amazon Web Services services returned by the <a>DescribeServices</a> operation.',
  })

export type DescribeServicesResponse = z.infer<typeof DescribeServicesResponseSchema>

export const ServiceCodeListSchema = z.array(ServiceCodeSchema).min(0).max(100)

export type ServiceCodeList = z.infer<typeof ServiceCodeListSchema>

export const DescribeServicesRequestSchema = z.object({
  serviceCodeList: z
    .intersection(
      ServiceCodeListSchema,
      z
        .any()
        .meta({
          description:
            'A JSON-formatted list of service codes available for Amazon Web Services services.',
        }),
    )
    .exactOptional(),
  language: z
    .intersection(
      LanguageSchema,
      z
        .any()
        .meta({
          description:
            'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
        }),
    )
    .exactOptional(),
})

export type DescribeServicesRequest = z.infer<typeof DescribeServicesRequestSchema>

export const SeverityLevelCodeSchema = z.string()

export type SeverityLevelCode = z.infer<typeof SeverityLevelCodeSchema>

export const SeverityLevelNameSchema = z.string()

export type SeverityLevelName = z.infer<typeof SeverityLevelNameSchema>

export const SeverityLevelSchema = z
  .object({
    code: z
      .intersection(
        SeverityLevelCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The code for case severity level.</p> <p>Valid values: <code>low</code> | <code>normal</code> | <code>high</code> | <code>urgent</code> | <code>critical</code> </p>',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        SeverityLevelNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the severity level that corresponds to the severity level code.</p> <note> <p>The values returned by the API are different from the values that appear in the Amazon Web Services Support Center. For example, the API uses the code <code>low</code>, but the name appears as General guidance in Support Center. </p> <p>The following are the API code names and how they appear in the console:</p> <ul> <li> <p> <code>low</code> - General guidance</p> </li> <li> <p> <code>normal</code> - System impaired</p> </li> <li> <p> <code>high</code> - Production system impaired</p> </li> <li> <p> <code>urgent</code> - Production system down</p> </li> <li> <p> <code>critical</code> - Business-critical system down</p> </li> </ul> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/awssupport/latest/user/case-management.html#choosing-severity">Choosing a severity</a> in the <i>Amazon Web Services Support User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A code and name pair that represents the severity level of a support case. The available values depend on the support plan for the account. For more information, see <a href="https://docs.aws.amazon.com/awssupport/latest/user/case-management.html#choosing-severity">Choosing a severity</a> in the <i>Amazon Web Services Support User Guide</i>.',
  })

export type SeverityLevel = z.infer<typeof SeverityLevelSchema>

export const SeverityLevelsListSchema = z.array(SeverityLevelSchema)

export type SeverityLevelsList = z.infer<typeof SeverityLevelsListSchema>

export const DescribeSeverityLevelsResponseSchema = z
  .object({
    severityLevels: z
      .intersection(
        SeverityLevelsListSchema,
        z
          .any()
          .meta({
            description:
              'The available severity levels for the support case. Available severity levels are defined by your service level agreement with Amazon Web Services.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The list of severity levels returned by the <a>DescribeSeverityLevels</a> operation.',
  })

export type DescribeSeverityLevelsResponse = z.infer<typeof DescribeSeverityLevelsResponseSchema>

export const DescribeSeverityLevelsRequestSchema = z.object({
  language: z
    .intersection(
      LanguageSchema,
      z
        .any()
        .meta({
          description:
            'The language in which Amazon Web Services Support handles the case. Amazon Web Services Support currently supports English ("en") and Japanese ("ja"). You must specify the ISO 639-1 code for the <code>language</code> parameter if you want support in that language.',
        }),
    )
    .exactOptional(),
})

export type DescribeSeverityLevelsRequest = z.infer<typeof DescribeSeverityLevelsRequestSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const TrustedAdvisorCheckRefreshStatusSchema = z
  .object({
    checkId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the Trusted Advisor check.' }),
    ),
    status: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the Trusted Advisor check for which a refresh has been requested: </p> <ul> <li> <p> <code>none</code> - The check is not refreshed or the non-success status exceeds the timeout</p> </li> <li> <p> <code>enqueued</code> - The check refresh requests has entered the refresh queue</p> </li> <li> <p> <code>processing</code> - The check refresh request is picked up by the rule processing engine</p> </li> <li> <p> <code>success</code> - The check is successfully refreshed</p> </li> <li> <p> <code>abandoned</code> - The check refresh has failed</p> </li> </ul>',
        }),
    ),
    millisUntilNextRefreshable: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The amount of time, in milliseconds, until the Trusted Advisor check is eligible for refresh.',
        }),
    ),
  })
  .meta({ description: 'The refresh status of a Trusted Advisor check.' })

export type TrustedAdvisorCheckRefreshStatus = z.infer<
  typeof TrustedAdvisorCheckRefreshStatusSchema
>

export const TrustedAdvisorCheckRefreshStatusListSchema = z.array(
  TrustedAdvisorCheckRefreshStatusSchema,
)

export type TrustedAdvisorCheckRefreshStatusList = z.infer<
  typeof TrustedAdvisorCheckRefreshStatusListSchema
>

export const DescribeTrustedAdvisorCheckRefreshStatusesResponseSchema = z
  .object({
    statuses: z.intersection(
      TrustedAdvisorCheckRefreshStatusListSchema,
      z.any().meta({ description: 'The refresh status of the specified Trusted Advisor checks.' }),
    ),
  })
  .meta({
    description:
      'The statuses of the Trusted Advisor checks returned by the <a>DescribeTrustedAdvisorCheckRefreshStatuses</a> operation.',
  })

export type DescribeTrustedAdvisorCheckRefreshStatusesResponse = z.infer<
  typeof DescribeTrustedAdvisorCheckRefreshStatusesResponseSchema
>

export const StringListSchema = z.array(StringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const DescribeTrustedAdvisorCheckRefreshStatusesRequestSchema = z.object({
  checkIds: z.intersection(
    StringListSchema,
    z
      .any()
      .meta({
        description:
          '<p>The IDs of the Trusted Advisor checks to get the status.</p> <note> <p>If you specify the check ID of a check that is automatically refreshed, you might see an <code>InvalidParameterValue</code> error.</p> </note>',
      }),
  ),
})

export type DescribeTrustedAdvisorCheckRefreshStatusesRequest = z.infer<
  typeof DescribeTrustedAdvisorCheckRefreshStatusesRequestSchema
>

export const TrustedAdvisorResourcesSummarySchema = z
  .object({
    resourcesProcessed: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The number of Amazon Web Services resources that were analyzed by the Trusted Advisor check.',
        }),
    ),
    resourcesFlagged: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The number of Amazon Web Services resources that were flagged (listed) by the Trusted Advisor check.',
        }),
    ),
    resourcesIgnored: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The number of Amazon Web Services resources ignored by Trusted Advisor because information was unavailable.',
        }),
    ),
    resourcesSuppressed: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The number of Amazon Web Services resources ignored by Trusted Advisor because they were marked as suppressed by the user.',
        }),
    ),
  })
  .meta({
    description:
      'Details about Amazon Web Services resources that were analyzed in a call to Trusted Advisor <a>DescribeTrustedAdvisorCheckSummaries</a>.',
  })

export type TrustedAdvisorResourcesSummary = z.infer<typeof TrustedAdvisorResourcesSummarySchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const TrustedAdvisorCostOptimizingSummarySchema = z
  .object({
    estimatedMonthlySavings: z.intersection(
      DoubleSchema,
      z
        .any()
        .meta({
          description:
            'The estimated monthly savings that might be realized if the recommended operations are taken.',
        }),
    ),
    estimatedPercentMonthlySavings: z.intersection(
      DoubleSchema,
      z
        .any()
        .meta({
          description:
            'The estimated percentage of savings that might be realized if the recommended operations are taken.',
        }),
    ),
  })
  .meta({
    description:
      'The estimated cost savings that might be realized if the recommended operations are taken.',
  })

export type TrustedAdvisorCostOptimizingSummary = z.infer<
  typeof TrustedAdvisorCostOptimizingSummarySchema
>

export const TrustedAdvisorCategorySpecificSummarySchema = z
  .object({
    costOptimizing: z
      .intersection(
        TrustedAdvisorCostOptimizingSummarySchema,
        z
          .any()
          .meta({
            description:
              'The summary information about cost savings for a Trusted Advisor check that is in the Cost Optimizing category.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The container for summary information that relates to the category of the Trusted Advisor check.',
  })

export type TrustedAdvisorCategorySpecificSummary = z.infer<
  typeof TrustedAdvisorCategorySpecificSummarySchema
>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const TrustedAdvisorResourceDetailSchema = z
  .object({
    status: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The status code for the resource identified in the Trusted Advisor check.',
        }),
    ),
    region: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services Region in which the identified resource is located.',
          }),
      )
      .exactOptional(),
    resourceId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the identified resource.' }),
    ),
    isSuppressed: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the Amazon Web Services resource was ignored by Trusted Advisor because it was marked as suppressed by the user.',
          }),
      )
      .exactOptional(),
    metadata: z.intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            'Additional information about the identified resource. The exact metadata and its order can be obtained by inspecting the <a>TrustedAdvisorCheckDescription</a> object returned by the call to <a>DescribeTrustedAdvisorChecks</a>. <b>Metadata</b> contains all the data that is shown in the Excel download, even in those cases where the UI shows just summary data.',
        }),
    ),
  })
  .meta({
    description: 'Contains information about a resource identified by a Trusted Advisor check.',
  })

export type TrustedAdvisorResourceDetail = z.infer<typeof TrustedAdvisorResourceDetailSchema>

export const TrustedAdvisorResourceDetailListSchema = z.array(TrustedAdvisorResourceDetailSchema)

export type TrustedAdvisorResourceDetailList = z.infer<
  typeof TrustedAdvisorResourceDetailListSchema
>

export const TrustedAdvisorCheckResultSchema = z
  .object({
    checkId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the Trusted Advisor check.' }),
    ),
    timestamp: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The time of the last refresh of the check.' }),
    ),
    status: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The alert status of the check: "ok" (green), "warning" (yellow), "error" (red), or "not_available".',
        }),
    ),
    resourcesSummary: TrustedAdvisorResourcesSummarySchema,
    categorySpecificSummary: z.intersection(
      TrustedAdvisorCategorySpecificSummarySchema,
      z
        .any()
        .meta({
          description:
            'Summary information that relates to the category of the check. Cost Optimizing is the only category that is currently supported.',
        }),
    ),
    flaggedResources: z.intersection(
      TrustedAdvisorResourceDetailListSchema,
      z.any().meta({ description: 'The details about each resource listed in the check result.' }),
    ),
  })
  .meta({
    description:
      'The results of a Trusted Advisor check returned by <a>DescribeTrustedAdvisorCheckResult</a>.',
  })

export type TrustedAdvisorCheckResult = z.infer<typeof TrustedAdvisorCheckResultSchema>

export const DescribeTrustedAdvisorCheckResultResponseSchema = z
  .object({
    result: z
      .intersection(
        TrustedAdvisorCheckResultSchema,
        z.any().meta({ description: 'The detailed results of the Trusted Advisor check.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of the Trusted Advisor check returned by the <a>DescribeTrustedAdvisorCheckResult</a> operation.',
  })

export type DescribeTrustedAdvisorCheckResultResponse = z.infer<
  typeof DescribeTrustedAdvisorCheckResultResponseSchema
>

export const DescribeTrustedAdvisorCheckResultRequestSchema = z
  .object({
    checkId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the Trusted Advisor check.' }),
    ),
    language: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ISO 639-1 code for the language that you want your check results to appear in.</p> <p>The Amazon Web Services Support API currently supports the following languages for Trusted Advisor:</p> <ul> <li> <p>Chinese, Simplified - <code>zh</code> </p> </li> <li> <p>Chinese, Traditional - <code>zh_TW</code> </p> </li> <li> <p>English - <code>en</code> </p> </li> <li> <p>French - <code>fr</code> </p> </li> <li> <p>German - <code>de</code> </p> </li> <li> <p>Indonesian - <code>id</code> </p> </li> <li> <p>Italian - <code>it</code> </p> </li> <li> <p>Japanese - <code>ja</code> </p> </li> <li> <p>Korean - <code>ko</code> </p> </li> <li> <p>Portuguese, Brazilian - <code>pt_BR</code> </p> </li> <li> <p>Spanish - <code>es</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DescribeTrustedAdvisorCheckResultRequest = z.infer<
  typeof DescribeTrustedAdvisorCheckResultRequestSchema
>

export const TrustedAdvisorCheckSummarySchema = z
  .object({
    checkId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the Trusted Advisor check.' }),
    ),
    timestamp: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The time of the last refresh of the check.' }),
    ),
    status: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The alert status of the check: "ok" (green), "warning" (yellow), "error" (red), or "not_available".',
        }),
    ),
    hasFlaggedResources: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether the Trusted Advisor check has flagged resources.',
          }),
      )
      .exactOptional(),
    resourcesSummary: TrustedAdvisorResourcesSummarySchema,
    categorySpecificSummary: z.intersection(
      TrustedAdvisorCategorySpecificSummarySchema,
      z
        .any()
        .meta({
          description:
            'Summary information that relates to the category of the check. Cost Optimizing is the only category that is currently supported.',
        }),
    ),
  })
  .meta({
    description:
      'A summary of a Trusted Advisor check result, including the alert status, last refresh, and number of resources examined.',
  })

export type TrustedAdvisorCheckSummary = z.infer<typeof TrustedAdvisorCheckSummarySchema>

export const TrustedAdvisorCheckSummaryListSchema = z.array(TrustedAdvisorCheckSummarySchema)

export type TrustedAdvisorCheckSummaryList = z.infer<typeof TrustedAdvisorCheckSummaryListSchema>

export const DescribeTrustedAdvisorCheckSummariesResponseSchema = z
  .object({
    summaries: z.intersection(
      TrustedAdvisorCheckSummaryListSchema,
      z
        .any()
        .meta({ description: 'The summary information for the requested Trusted Advisor checks.' }),
    ),
  })
  .meta({
    description:
      'The summaries of the Trusted Advisor checks returned by the <a>DescribeTrustedAdvisorCheckSummaries</a> operation.',
  })

export type DescribeTrustedAdvisorCheckSummariesResponse = z.infer<
  typeof DescribeTrustedAdvisorCheckSummariesResponseSchema
>

export const DescribeTrustedAdvisorCheckSummariesRequestSchema = z.object({
  checkIds: z.intersection(
    StringListSchema,
    z.any().meta({ description: 'The IDs of the Trusted Advisor checks.' }),
  ),
})

export type DescribeTrustedAdvisorCheckSummariesRequest = z.infer<
  typeof DescribeTrustedAdvisorCheckSummariesRequestSchema
>

export const TrustedAdvisorCheckDescriptionSchema = z
  .object({
    id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the Trusted Advisor check.' }),
    ),
    name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The display name for the Trusted Advisor check.' }),
    ),
    description: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The description of the Trusted Advisor check, which includes the alert criteria and recommended operations (contains HTML markup).',
        }),
    ),
    category: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The category of the Trusted Advisor check.' }),
    ),
    metadata: z.intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            'The column headings for the data returned by the Trusted Advisor check. The order of the headings corresponds to the order of the data in the <b>Metadata</b> element of the <a>TrustedAdvisorResourceDetail</a> for the check. <b>Metadata</b> contains all the data that is shown in the Excel download, even in those cases where the UI shows just summary data. ',
        }),
    ),
  })
  .meta({ description: 'The description and metadata for a Trusted Advisor check.' })

export type TrustedAdvisorCheckDescription = z.infer<typeof TrustedAdvisorCheckDescriptionSchema>

export const TrustedAdvisorCheckListSchema = z.array(TrustedAdvisorCheckDescriptionSchema)

export type TrustedAdvisorCheckList = z.infer<typeof TrustedAdvisorCheckListSchema>

export const DescribeTrustedAdvisorChecksResponseSchema = z
  .object({
    checks: z.intersection(
      TrustedAdvisorCheckListSchema,
      z.any().meta({ description: 'Information about all available Trusted Advisor checks.' }),
    ),
  })
  .meta({
    description:
      'Information about the Trusted Advisor checks returned by the <a>DescribeTrustedAdvisorChecks</a> operation.',
  })

export type DescribeTrustedAdvisorChecksResponse = z.infer<
  typeof DescribeTrustedAdvisorChecksResponseSchema
>

export const DescribeTrustedAdvisorChecksRequestSchema = z.object({
  language: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ISO 639-1 code for the language that you want your checks to appear in.</p> <p>The Amazon Web Services Support API currently supports the following languages for Trusted Advisor:</p> <ul> <li> <p>Chinese, Simplified - <code>zh</code> </p> </li> <li> <p>Chinese, Traditional - <code>zh_TW</code> </p> </li> <li> <p>English - <code>en</code> </p> </li> <li> <p>French - <code>fr</code> </p> </li> <li> <p>German - <code>de</code> </p> </li> <li> <p>Indonesian - <code>id</code> </p> </li> <li> <p>Italian - <code>it</code> </p> </li> <li> <p>Japanese - <code>ja</code> </p> </li> <li> <p>Korean - <code>ko</code> </p> </li> <li> <p>Portuguese, Brazilian - <code>pt_BR</code> </p> </li> <li> <p>Spanish - <code>es</code> </p> </li> </ul>',
      }),
  ),
})

export type DescribeTrustedAdvisorChecksRequest = z.infer<
  typeof DescribeTrustedAdvisorChecksRequestSchema
>

export const RefreshTrustedAdvisorCheckResponseSchema = z
  .object({
    status: z.intersection(
      TrustedAdvisorCheckRefreshStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current refresh status for a check, including the amount of time until the check is eligible for refresh.',
        }),
    ),
  })
  .meta({ description: 'The current refresh status of a Trusted Advisor check.' })

export type RefreshTrustedAdvisorCheckResponse = z.infer<
  typeof RefreshTrustedAdvisorCheckResponseSchema
>

export const RefreshTrustedAdvisorCheckRequestSchema = z
  .object({
    checkId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The unique identifier for the Trusted Advisor check to refresh.</p> <note> <p>Specifying the check ID of a check that is automatically refreshed causes an <code>InvalidParameterValue</code> error.</p> </note>',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type RefreshTrustedAdvisorCheckRequest = z.infer<
  typeof RefreshTrustedAdvisorCheckRequestSchema
>

export const CaseStatusSchema = z.string()

export type CaseStatus = z.infer<typeof CaseStatusSchema>

export const ResolveCaseResponseSchema = z
  .object({
    initialCaseStatus: z
      .intersection(
        CaseStatusSchema,
        z
          .any()
          .meta({
            description: 'The status of the case when the <a>ResolveCase</a> request was sent.',
          }),
      )
      .exactOptional(),
    finalCaseStatus: z
      .intersection(
        CaseStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the case after the <a>ResolveCase</a> request was processed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The status of the case returned by the <a>ResolveCase</a> operation.' })

export type ResolveCaseResponse = z.infer<typeof ResolveCaseResponseSchema>

export const ResolveCaseRequestSchema = z.object({
  caseId: z
    .intersection(
      CaseIdSchema,
      z
        .any()
        .meta({
          description:
            'The support case ID requested or returned in the call. The case ID is an alphanumeric string formatted as shown in this example: case-<i>12345678910-2013-c4c1d2bf33c5cf47</i> ',
        }),
    )
    .exactOptional(),
})

export type ResolveCaseRequest = z.infer<typeof ResolveCaseRequestSchema>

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

export const postXAmzTargetAWSSupport20130415AddAttachmentsToSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSupport_20130415.AddAttachmentsToSet'),
  }),
  json: AddAttachmentsToSetRequestSchema,
  response: AddAttachmentsToSetResponseSchema,
})

export const postXAmzTargetAWSSupport20130415AddCommunicationToCaseHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSupport_20130415.AddCommunicationToCase'),
  }),
  json: AddCommunicationToCaseRequestSchema,
  response: AddCommunicationToCaseResponseSchema,
})

export const postXAmzTargetAWSSupport20130415CreateCaseHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSupport_20130415.CreateCase'),
  }),
  json: CreateCaseRequestSchema,
  response: CreateCaseResponseSchema,
})

export const postXAmzTargetAWSSupport20130415DescribeAttachmentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSupport_20130415.DescribeAttachment'),
  }),
  json: DescribeAttachmentRequestSchema,
  response: DescribeAttachmentResponseSchema,
})

export const postXAmzTargetAWSSupport20130415DescribeCasesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSupport_20130415.DescribeCases'),
  }),
  json: DescribeCasesRequestSchema,
  response: DescribeCasesResponseSchema,
})

export const postXAmzTargetAWSSupport20130415DescribeCommunicationsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSupport_20130415.DescribeCommunications'),
  }),
  json: DescribeCommunicationsRequestSchema,
  response: DescribeCommunicationsResponseSchema,
})

export const postXAmzTargetAWSSupport20130415DescribeServicesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSupport_20130415.DescribeServices'),
  }),
  json: DescribeServicesRequestSchema,
  response: DescribeServicesResponseSchema,
})

export const postXAmzTargetAWSSupport20130415DescribeSeverityLevelsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSupport_20130415.DescribeSeverityLevels'),
  }),
  json: DescribeSeverityLevelsRequestSchema,
  response: DescribeSeverityLevelsResponseSchema,
})

export const postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatusesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses'),
    }),
    json: DescribeTrustedAdvisorCheckRefreshStatusesRequestSchema,
    response: DescribeTrustedAdvisorCheckRefreshStatusesResponseSchema,
  })

export const postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckResultHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSupport_20130415.DescribeTrustedAdvisorCheckResult'),
    }),
    json: DescribeTrustedAdvisorCheckResultRequestSchema,
    response: DescribeTrustedAdvisorCheckResultResponseSchema,
  })

export const postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummariesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries'),
    }),
    json: DescribeTrustedAdvisorCheckSummariesRequestSchema,
    response: DescribeTrustedAdvisorCheckSummariesResponseSchema,
  })

export const postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorChecksHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSupport_20130415.DescribeTrustedAdvisorChecks'),
  }),
  json: DescribeTrustedAdvisorChecksRequestSchema,
  response: DescribeTrustedAdvisorChecksResponseSchema,
})

export const postXAmzTargetAWSSupport20130415RefreshTrustedAdvisorCheckHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSupport_20130415.RefreshTrustedAdvisorCheck'),
  }),
  json: RefreshTrustedAdvisorCheckRequestSchema,
  response: RefreshTrustedAdvisorCheckResponseSchema,
})

export const postXAmzTargetAWSSupport20130415ResolveCaseHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSupport_20130415.ResolveCase'),
  }),
  json: ResolveCaseRequestSchema,
  response: ResolveCaseResponseSchema,
})
