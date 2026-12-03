import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AcceptDisputeRequestSchema = v.object({
  disputePspReference: v.pipe(
    v.string(),
    v.description('The PSP reference assigned to the dispute.'),
  ),
  merchantAccountCode: v.pipe(
    v.string(),
    v.description(
      'The merchant account identifier, for which you want to process the dispute transaction.',
    ),
  ),
})

export type AcceptDisputeRequest = v.InferOutput<typeof AcceptDisputeRequestSchema>

export const DisputeServiceResultSchema = v.object({
  errorMessage: v.optional(v.pipe(v.string(), v.description('The general error message.'))),
  success: v.pipe(v.boolean(), v.description('Indicates whether the request succeeded.')),
})

export type DisputeServiceResult = v.InferOutput<typeof DisputeServiceResultSchema>

export const AcceptDisputeResponseSchema = v.object({
  disputeServiceResult: v.pipe(
    DisputeServiceResultSchema,
    v.description('The result of the dispute service.'),
  ),
})

export type AcceptDisputeResponse = v.InferOutput<typeof AcceptDisputeResponseSchema>

export const DefendDisputeRequestSchema = v.object({
  defenseReasonCode: v.pipe(
    v.string(),
    v.description('The defense reason code that was selected to defend this dispute.'),
  ),
  disputePspReference: v.pipe(
    v.string(),
    v.description('The PSP reference assigned to the dispute.'),
  ),
  merchantAccountCode: v.pipe(
    v.string(),
    v.description(
      'The merchant account identifier, for which you want to process the dispute transaction.',
    ),
  ),
})

export type DefendDisputeRequest = v.InferOutput<typeof DefendDisputeRequestSchema>

export const DefendDisputeResponseSchema = v.object({
  disputeServiceResult: v.pipe(
    DisputeServiceResultSchema,
    v.description('The result of the dispute service.'),
  ),
})

export type DefendDisputeResponse = v.InferOutput<typeof DefendDisputeResponseSchema>

export const DefenseDocumentSchema = v.object({
  content: v.pipe(v.string(), v.description('The content of the defense document.')),
  contentType: v.pipe(v.string(), v.description('The content type of the defense document.')),
  defenseDocumentTypeCode: v.pipe(
    v.string(),
    v.description('The document type code of the defense document.'),
  ),
})

export type DefenseDocument = v.InferOutput<typeof DefenseDocumentSchema>

export const DefenseDocumentTypeSchema = v.object({
  available: v.pipe(
    v.boolean(),
    v.description(
      "When **true**, you've successfully uploaded this type of defense document. When **false**, you haven't uploaded this defense document type.",
    ),
  ),
  defenseDocumentTypeCode: v.pipe(
    v.string(),
    v.description('The document type code of the defense document.'),
  ),
  requirementLevel: v.pipe(
    v.string(),
    v.description(
      'Indicates to what extent the defense document is required in the defense process.\n\nPossible values: \n\n* **Required**: You must supply the document.\n\n * **OneOrMore**: You must supply at least one of the documents with this label.\n\n* **Optional**: You can choose to supply the document.\n\n* **AlternativeRequired**: You must supply a generic defense document. To enable this functionality, contact our Support Team. When enabled, you can supply a generic defense document for all schemes.',
    ),
  ),
})

export type DefenseDocumentType = v.InferOutput<typeof DefenseDocumentTypeSchema>

export const DefenseReasonSchema = v.object({
  defenseDocumentTypes: v.optional(
    v.pipe(
      v.array(DefenseDocumentTypeSchema),
      v.description(
        'Array of defense document types for a specific defense reason. Indicates the document types that you can submit to the schemes to defend this dispute, and whether they are required.',
      ),
    ),
  ),
  defenseReasonCode: v.pipe(
    v.string(),
    v.description('The defense reason code that was selected to defend this dispute.'),
  ),
  satisfied: v.pipe(
    v.boolean(),
    v.description('Indicates if sufficient defense material has been supplied.'),
  ),
})

export type DefenseReason = v.InferOutput<typeof DefenseReasonSchema>

export const DefenseReasonsRequestSchema = v.object({
  disputePspReference: v.pipe(
    v.string(),
    v.description('The PSP reference assigned to the dispute.'),
  ),
  merchantAccountCode: v.pipe(
    v.string(),
    v.description(
      'The merchant account identifier, for which you want to process the dispute transaction.',
    ),
  ),
})

export type DefenseReasonsRequest = v.InferOutput<typeof DefenseReasonsRequestSchema>

export const DefenseReasonsResponseSchema = v.object({
  defenseReasons: v.optional(
    v.pipe(
      v.array(DefenseReasonSchema),
      v.description('The defense reasons that can be used to defend the dispute.'),
    ),
  ),
  disputeServiceResult: v.pipe(
    DisputeServiceResultSchema,
    v.description('The result of the dispute service.'),
  ),
})

export type DefenseReasonsResponse = v.InferOutput<typeof DefenseReasonsResponseSchema>

export const DeleteDefenseDocumentRequestSchema = v.object({
  defenseDocumentType: v.pipe(
    v.string(),
    v.description('The document type code of the defense document.'),
  ),
  disputePspReference: v.pipe(
    v.string(),
    v.description('The PSP reference assigned to the dispute.'),
  ),
  merchantAccountCode: v.pipe(
    v.string(),
    v.description(
      'The merchant account identifier, for which you want to process the dispute transaction.',
    ),
  ),
})

export type DeleteDefenseDocumentRequest = v.InferOutput<typeof DeleteDefenseDocumentRequestSchema>

export const DeleteDefenseDocumentResponseSchema = v.object({
  disputeServiceResult: v.pipe(
    DisputeServiceResultSchema,
    v.description('The result of the dispute service.'),
  ),
})

export type DeleteDefenseDocumentResponse = v.InferOutput<
  typeof DeleteDefenseDocumentResponseSchema
>

export const ServiceErrorSchema = v.partial(
  v.object({
    errorCode: v.pipe(v.string(), v.description('The error code mapped to the error message.')),
    errorType: v.pipe(v.string(), v.description('The category of the error.')),
    message: v.pipe(v.string(), v.description('A short explanation of the issue.')),
    pspReference: v.pipe(v.string(), v.description('The PSP reference of the payment.')),
    status: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The HTTP response status.'),
    ),
  }),
)

export type ServiceError = v.InferOutput<typeof ServiceErrorSchema>

export const SupplyDefenseDocumentRequestSchema = v.object({
  defenseDocuments: v.pipe(
    v.array(DefenseDocumentSchema),
    v.description('An array containing a list of the defense documents.'),
  ),
  disputePspReference: v.pipe(
    v.string(),
    v.description('The PSP reference assigned to the dispute.'),
  ),
  merchantAccountCode: v.pipe(
    v.string(),
    v.description(
      'The merchant account identifier, for which you want to process the dispute transaction.',
    ),
  ),
})

export type SupplyDefenseDocumentRequest = v.InferOutput<typeof SupplyDefenseDocumentRequestSchema>

export const SupplyDefenseDocumentResponseSchema = v.object({
  disputeServiceResult: v.pipe(
    DisputeServiceResultSchema,
    v.description('The result of the dispute service.'),
  ),
})

export type SupplyDefenseDocumentResponse = v.InferOutput<
  typeof SupplyDefenseDocumentResponseSchema
>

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
  json: AcceptDisputeRequestSchema,
  response: AcceptDisputeResponseSchema,
})

export const postDefendDisputeHandler = defineHandler({
  json: DefendDisputeRequestSchema,
  response: DefendDisputeResponseSchema,
})

export const postDeleteDisputeDefenseDocumentHandler = defineHandler({
  json: DeleteDefenseDocumentRequestSchema,
  response: DeleteDefenseDocumentResponseSchema,
})

export const postRetrieveApplicableDefenseReasonsHandler = defineHandler({
  json: DefenseReasonsRequestSchema,
  response: DefenseReasonsResponseSchema,
})

export const postSupplyDefenseDocumentHandler = defineHandler({
  json: SupplyDefenseDocumentRequestSchema,
  response: SupplyDefenseDocumentResponseSchema,
})
