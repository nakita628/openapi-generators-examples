import { Schema } from 'effect'

export const AcceptDisputeRequestSchema = Schema.Struct({
  disputePspReference: Schema.String.annotate({
    description: 'The PSP reference assigned to the dispute.',
  }),
  merchantAccountCode: Schema.String.annotate({
    description:
      'The merchant account identifier, for which you want to process the dispute transaction.',
  }),
}).annotate({ identifier: 'AcceptDisputeRequest' })

export type AcceptDisputeRequest = Schema.Schema.Type<typeof AcceptDisputeRequestSchema>

export const DisputeServiceResultSchema = Schema.Struct({
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'The general error message.' }),
  ),
  success: Schema.Boolean.annotate({ description: 'Indicates whether the request succeeded.' }),
}).annotate({ identifier: 'DisputeServiceResult' })

export type DisputeServiceResult = Schema.Schema.Type<typeof DisputeServiceResultSchema>

export const AcceptDisputeResponseSchema = Schema.Struct({
  disputeServiceResult: DisputeServiceResultSchema.annotate({
    description: 'The result of the dispute service.',
  }),
}).annotate({ identifier: 'AcceptDisputeResponse' })

export type AcceptDisputeResponse = Schema.Schema.Type<typeof AcceptDisputeResponseSchema>

export const DefendDisputeRequestSchema = Schema.Struct({
  defenseReasonCode: Schema.String.annotate({
    description: 'The defense reason code that was selected to defend this dispute.',
  }),
  disputePspReference: Schema.String.annotate({
    description: 'The PSP reference assigned to the dispute.',
  }),
  merchantAccountCode: Schema.String.annotate({
    description:
      'The merchant account identifier, for which you want to process the dispute transaction.',
  }),
}).annotate({ identifier: 'DefendDisputeRequest' })

export type DefendDisputeRequest = Schema.Schema.Type<typeof DefendDisputeRequestSchema>

export const DefendDisputeResponseSchema = Schema.Struct({
  disputeServiceResult: DisputeServiceResultSchema.annotate({
    description: 'The result of the dispute service.',
  }),
}).annotate({ identifier: 'DefendDisputeResponse' })

export type DefendDisputeResponse = Schema.Schema.Type<typeof DefendDisputeResponseSchema>

export const DefenseDocumentSchema = Schema.Struct({
  content: Schema.String.annotate({ description: 'The content of the defense document.' }),
  contentType: Schema.String.annotate({ description: 'The content type of the defense document.' }),
  defenseDocumentTypeCode: Schema.String.annotate({
    description: 'The document type code of the defense document.',
  }),
}).annotate({ identifier: 'DefenseDocument' })

export type DefenseDocument = Schema.Schema.Type<typeof DefenseDocumentSchema>

export const DefenseDocumentTypeSchema = Schema.Struct({
  available: Schema.Boolean.annotate({
    description:
      "When **true**, you've successfully uploaded this type of defense document. When **false**, you haven't uploaded this defense document type.",
  }),
  defenseDocumentTypeCode: Schema.String.annotate({
    description: 'The document type code of the defense document.',
  }),
  requirementLevel: Schema.String.annotate({
    description:
      'Indicates to what extent the defense document is required in the defense process.\n\nPossible values: \n\n* **Required**: You must supply the document.\n\n * **OneOrMore**: You must supply at least one of the documents with this label.\n\n* **Optional**: You can choose to supply the document.\n\n* **AlternativeRequired**: You must supply a generic defense document. To enable this functionality, contact our Support Team. When enabled, you can supply a generic defense document for all schemes.',
  }),
}).annotate({ identifier: 'DefenseDocumentType' })

export type DefenseDocumentType = Schema.Schema.Type<typeof DefenseDocumentTypeSchema>

export const DefenseReasonSchema = Schema.Struct({
  defenseDocumentTypes: Schema.optionalKey(
    Schema.Array(DefenseDocumentTypeSchema).annotate({
      description:
        'Array of defense document types for a specific defense reason. Indicates the document types that you can submit to the schemes to defend this dispute, and whether they are required.',
    }),
  ),
  defenseReasonCode: Schema.String.annotate({
    description: 'The defense reason code that was selected to defend this dispute.',
  }),
  satisfied: Schema.Boolean.annotate({
    description: 'Indicates if sufficient defense material has been supplied.',
  }),
}).annotate({ identifier: 'DefenseReason' })

export type DefenseReason = Schema.Schema.Type<typeof DefenseReasonSchema>

export const DefenseReasonsRequestSchema = Schema.Struct({
  disputePspReference: Schema.String.annotate({
    description: 'The PSP reference assigned to the dispute.',
  }),
  merchantAccountCode: Schema.String.annotate({
    description:
      'The merchant account identifier, for which you want to process the dispute transaction.',
  }),
}).annotate({ identifier: 'DefenseReasonsRequest' })

export type DefenseReasonsRequest = Schema.Schema.Type<typeof DefenseReasonsRequestSchema>

export const DefenseReasonsResponseSchema = Schema.Struct({
  defenseReasons: Schema.optionalKey(
    Schema.Array(DefenseReasonSchema).annotate({
      description: 'The defense reasons that can be used to defend the dispute.',
    }),
  ),
  disputeServiceResult: DisputeServiceResultSchema.annotate({
    description: 'The result of the dispute service.',
  }),
}).annotate({ identifier: 'DefenseReasonsResponse' })

export type DefenseReasonsResponse = Schema.Schema.Type<typeof DefenseReasonsResponseSchema>

export const DeleteDefenseDocumentRequestSchema = Schema.Struct({
  defenseDocumentType: Schema.String.annotate({
    description: 'The document type code of the defense document.',
  }),
  disputePspReference: Schema.String.annotate({
    description: 'The PSP reference assigned to the dispute.',
  }),
  merchantAccountCode: Schema.String.annotate({
    description:
      'The merchant account identifier, for which you want to process the dispute transaction.',
  }),
}).annotate({ identifier: 'DeleteDefenseDocumentRequest' })

export type DeleteDefenseDocumentRequest = Schema.Schema.Type<
  typeof DeleteDefenseDocumentRequestSchema
>

export const DeleteDefenseDocumentResponseSchema = Schema.Struct({
  disputeServiceResult: DisputeServiceResultSchema.annotate({
    description: 'The result of the dispute service.',
  }),
}).annotate({ identifier: 'DeleteDefenseDocumentResponse' })

export type DeleteDefenseDocumentResponse = Schema.Schema.Type<
  typeof DeleteDefenseDocumentResponseSchema
>

export const ServiceErrorSchema = Schema.Struct({
  errorCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The error code mapped to the error message.' }),
  ),
  errorType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The category of the error.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short explanation of the issue.' }),
  ),
  pspReference: Schema.optionalKey(
    Schema.String.annotate({ description: 'The PSP reference of the payment.' }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP response status.' }),
  ),
}).annotate({ identifier: 'ServiceError' })

export type ServiceError = Schema.Schema.Type<typeof ServiceErrorSchema>

export const SupplyDefenseDocumentRequestSchema = Schema.Struct({
  defenseDocuments: Schema.Array(DefenseDocumentSchema).annotate({
    description: 'An array containing a list of the defense documents.',
  }),
  disputePspReference: Schema.String.annotate({
    description: 'The PSP reference assigned to the dispute.',
  }),
  merchantAccountCode: Schema.String.annotate({
    description:
      'The merchant account identifier, for which you want to process the dispute transaction.',
  }),
}).annotate({ identifier: 'SupplyDefenseDocumentRequest' })

export type SupplyDefenseDocumentRequest = Schema.Schema.Type<
  typeof SupplyDefenseDocumentRequestSchema
>

export const SupplyDefenseDocumentResponseSchema = Schema.Struct({
  disputeServiceResult: DisputeServiceResultSchema.annotate({
    description: 'The result of the dispute service.',
  }),
}).annotate({ identifier: 'SupplyDefenseDocumentResponse' })

export type SupplyDefenseDocumentResponse = Schema.Schema.Type<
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
