import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AcceptDisputeRequestSchema = type({
  disputePspReference: type('string').describe('The PSP reference assigned to the dispute.'),
  merchantAccountCode: type('string').describe(
    'The merchant account identifier, for which you want to process the dispute transaction.',
  ),
})

export type AcceptDisputeRequest = typeof AcceptDisputeRequestSchema.infer

export const DisputeServiceResultSchema = type({
  'errorMessage?': type('string').describe('The general error message.'),
  success: type('boolean').describe('Indicates whether the request succeeded.'),
})

export type DisputeServiceResult = typeof DisputeServiceResultSchema.infer

export const AcceptDisputeResponseSchema = type({
  disputeServiceResult: DisputeServiceResultSchema.describe('The result of the dispute service.'),
})

export type AcceptDisputeResponse = typeof AcceptDisputeResponseSchema.infer

export const DefendDisputeRequestSchema = type({
  defenseReasonCode: type('string').describe(
    'The defense reason code that was selected to defend this dispute.',
  ),
  disputePspReference: type('string').describe('The PSP reference assigned to the dispute.'),
  merchantAccountCode: type('string').describe(
    'The merchant account identifier, for which you want to process the dispute transaction.',
  ),
})

export type DefendDisputeRequest = typeof DefendDisputeRequestSchema.infer

export const DefendDisputeResponseSchema = type({
  disputeServiceResult: DisputeServiceResultSchema.describe('The result of the dispute service.'),
})

export type DefendDisputeResponse = typeof DefendDisputeResponseSchema.infer

export const DefenseDocumentSchema = type({
  content: type('string').describe('The content of the defense document.'),
  contentType: type('string').describe('The content type of the defense document.'),
  defenseDocumentTypeCode: type('string').describe(
    'The document type code of the defense document.',
  ),
})

export type DefenseDocument = typeof DefenseDocumentSchema.infer

export const DefenseDocumentTypeSchema = type({
  available: type('boolean').describe(
    "When **true**, you've successfully uploaded this type of defense document. When **false**, you haven't uploaded this defense document type.",
  ),
  defenseDocumentTypeCode: type('string').describe(
    'The document type code of the defense document.',
  ),
  requirementLevel: type('string').describe(
    'Indicates to what extent the defense document is required in the defense process.\n\nPossible values: \n\n* **Required**: You must supply the document.\n\n * **OneOrMore**: You must supply at least one of the documents with this label.\n\n* **Optional**: You can choose to supply the document.\n\n* **AlternativeRequired**: You must supply a generic defense document. To enable this functionality, contact our Support Team. When enabled, you can supply a generic defense document for all schemes.',
  ),
})

export type DefenseDocumentType = typeof DefenseDocumentTypeSchema.infer

export const DefenseReasonSchema = type({
  'defenseDocumentTypes?': type(DefenseDocumentTypeSchema)
    .array()
    .describe(
      'Array of defense document types for a specific defense reason. Indicates the document types that you can submit to the schemes to defend this dispute, and whether they are required.',
    ),
  defenseReasonCode: type('string').describe(
    'The defense reason code that was selected to defend this dispute.',
  ),
  satisfied: type('boolean').describe(
    'Indicates if sufficient defense material has been supplied.',
  ),
})

export type DefenseReason = typeof DefenseReasonSchema.infer

export const DefenseReasonsRequestSchema = type({
  disputePspReference: type('string').describe('The PSP reference assigned to the dispute.'),
  merchantAccountCode: type('string').describe(
    'The merchant account identifier, for which you want to process the dispute transaction.',
  ),
})

export type DefenseReasonsRequest = typeof DefenseReasonsRequestSchema.infer

export const DefenseReasonsResponseSchema = type({
  'defenseReasons?': type(DefenseReasonSchema)
    .array()
    .describe('The defense reasons that can be used to defend the dispute.'),
  disputeServiceResult: DisputeServiceResultSchema.describe('The result of the dispute service.'),
})

export type DefenseReasonsResponse = typeof DefenseReasonsResponseSchema.infer

export const DeleteDefenseDocumentRequestSchema = type({
  defenseDocumentType: type('string').describe('The document type code of the defense document.'),
  disputePspReference: type('string').describe('The PSP reference assigned to the dispute.'),
  merchantAccountCode: type('string').describe(
    'The merchant account identifier, for which you want to process the dispute transaction.',
  ),
})

export type DeleteDefenseDocumentRequest = typeof DeleteDefenseDocumentRequestSchema.infer

export const DeleteDefenseDocumentResponseSchema = type({
  disputeServiceResult: DisputeServiceResultSchema.describe('The result of the dispute service.'),
})

export type DeleteDefenseDocumentResponse = typeof DeleteDefenseDocumentResponseSchema.infer

export const ServiceErrorSchema = type({
  'errorCode?': type('string').describe('The error code mapped to the error message.'),
  'errorType?': type('string').describe('The category of the error.'),
  'message?': type('string').describe('A short explanation of the issue.'),
  'pspReference?': type('string').describe('The PSP reference of the payment.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP response status.',
  ),
})

export type ServiceError = typeof ServiceErrorSchema.infer

export const SupplyDefenseDocumentRequestSchema = type({
  defenseDocuments: type(DefenseDocumentSchema)
    .array()
    .describe('An array containing a list of the defense documents.'),
  disputePspReference: type('string').describe('The PSP reference assigned to the dispute.'),
  merchantAccountCode: type('string').describe(
    'The merchant account identifier, for which you want to process the dispute transaction.',
  ),
})

export type SupplyDefenseDocumentRequest = typeof SupplyDefenseDocumentRequestSchema.infer

export const SupplyDefenseDocumentResponseSchema = type({
  disputeServiceResult: DisputeServiceResultSchema.describe('The result of the dispute service.'),
})

export type SupplyDefenseDocumentResponse = typeof SupplyDefenseDocumentResponseSchema.infer

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const PostAcceptDisputeAcceptDisputeExample = {
  summary: 'Accept a dispute',
  value: { disputePspReference: 'DZ4DPSHB4WD2WN82', merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT' },
}
export const PostAcceptDisputeAcceptDispute200Example = {
  summary: 'Dispute accepted',
  value: { disputeServiceResult: { success: true } },
}
export const PostDefendDisputeDefendDisputeExample = {
  summary: 'Defend a dispute',
  value: {
    defenseReasonCode: 'SupplyDefenseMaterial',
    disputePspReference: 'DZ4DPSHB4WD2WN82',
    merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostDefendDisputeDefendDispute200Example = {
  summary: 'Dispute defended',
  value: { disputeServiceResult: { success: true } },
}
export const PostDeleteDisputeDefenseDocumentDeleteDisputeDefenseDocumentExample = {
  summary: 'Delete a dispute defense document',
  value: {
    defenseDocumentType: 'DefenseMaterial',
    disputePspReference: 'DZ4DPSHB4WD2WN82',
    merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostDeleteDisputeDefenseDocumentDeleteDisputeDefenseDocument200Example = {
  summary: 'Dispute defense document deleted',
  value: { disputeServiceResult: { success: true } },
}
export const PostRetrieveApplicableDefenseReasonsRetrieveDefenseReasonsExample = {
  summary: 'Retrieve applicable defense reasons',
  value: { disputePspReference: 'DZ4DPSHB4WD2WN82', merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT' },
}
export const PostRetrieveApplicableDefenseReasonsRetrieveDefenseReasons200Example = {
  summary: 'Applicable dispute defense reasons retrieved',
  value: {
    defenseReasons: [
      {
        defenseDocumentTypes: [
          {
            available: false,
            defenseDocumentTypeCode: 'TIDorInvoice',
            requirementLevel: 'Optional',
          },
          {
            available: false,
            defenseDocumentTypeCode: 'GoodsNotReturned',
            requirementLevel: 'Required',
          },
        ],
        defenseReasonCode: 'GoodsNotReturned',
        satisfied: false,
      },
      {
        defenseDocumentTypes: [
          {
            available: false,
            defenseDocumentTypeCode: 'TIDorInvoice',
            requirementLevel: 'Optional',
          },
          {
            available: false,
            defenseDocumentTypeCode: 'GoodsRepairedOrReplaced',
            requirementLevel: 'Required',
          },
        ],
        defenseReasonCode: 'GoodsRepairedOrReplaced',
        satisfied: false,
      },
      {
        defenseDocumentTypes: [
          {
            available: false,
            defenseDocumentTypeCode: 'GoodsWereAsDescribed',
            requirementLevel: 'Required',
          },
          {
            available: false,
            defenseDocumentTypeCode: 'TIDorInvoice',
            requirementLevel: 'Required',
          },
        ],
        defenseReasonCode: 'GoodsWereAsDescribed',
        satisfied: false,
      },
      {
        defenseDocumentTypes: [
          {
            available: false,
            defenseDocumentTypeCode: 'TIDorInvoice',
            requirementLevel: 'Optional',
          },
          {
            available: false,
            defenseDocumentTypeCode: 'DefenseMaterial',
            requirementLevel: 'Required',
          },
        ],
        defenseReasonCode: 'SupplyDefenseMaterial',
        satisfied: false,
      },
    ],
    disputeServiceResult: { success: true },
  },
}
export const PostSupplyDefenseDocumentSupplyDefenseDocumentExample = {
  summary: 'Supply dispute defense documents',
  value: {
    defenseDocuments: [
      {
        content: 'JVBERi0xLjQKJcOkw7zDtsOfCjIgMCBv+f/ub0j6JPRX+E3EmC==',
        contentType: 'application/pdf',
        defenseDocumentTypeCode: 'DefenseMaterial',
      },
    ],
    disputePspReference: 'DZ4DPSHB4WD2WN82',
    merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
  },
}
export const PostSupplyDefenseDocumentSupplyDefenseDocument200Example = {
  summary: 'Dispute defense documents supplied',
  value: { disputeServiceResult: { success: true } },
}

export const postAcceptDisputeHandler = defineHandler({
  json: { '~standard': AcceptDisputeRequestSchema['~standard'] },
  response: { '~standard': AcceptDisputeResponseSchema['~standard'] },
})

export const postDefendDisputeHandler = defineHandler({
  json: { '~standard': DefendDisputeRequestSchema['~standard'] },
  response: { '~standard': DefendDisputeResponseSchema['~standard'] },
})

export const postDeleteDisputeDefenseDocumentHandler = defineHandler({
  json: { '~standard': DeleteDefenseDocumentRequestSchema['~standard'] },
  response: { '~standard': DeleteDefenseDocumentResponseSchema['~standard'] },
})

export const postRetrieveApplicableDefenseReasonsHandler = defineHandler({
  json: { '~standard': DefenseReasonsRequestSchema['~standard'] },
  response: { '~standard': DefenseReasonsResponseSchema['~standard'] },
})

export const postSupplyDefenseDocumentHandler = defineHandler({
  json: { '~standard': SupplyDefenseDocumentRequestSchema['~standard'] },
  response: { '~standard': SupplyDefenseDocumentResponseSchema['~standard'] },
})
