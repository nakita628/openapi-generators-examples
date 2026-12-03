import { Type, type Static } from 'typebox'

export const AcceptDisputeRequestSchema = Type.Object(
  {
    disputePspReference: Type.String({ description: 'The PSP reference assigned to the dispute.' }),
    merchantAccountCode: Type.String({
      description:
        'The merchant account identifier, for which you want to process the dispute transaction.',
    }),
  },
  { ref: 'AcceptDisputeRequest' },
)

export type AcceptDisputeRequest = Static<typeof AcceptDisputeRequestSchema>

export const DisputeServiceResultSchema = Type.Object(
  {
    errorMessage: Type.Optional(Type.String({ description: 'The general error message.' })),
    success: Type.Boolean({ description: 'Indicates whether the request succeeded.' }),
  },
  { ref: 'DisputeServiceResult' },
)

export type DisputeServiceResult = Static<typeof DisputeServiceResultSchema>

export const AcceptDisputeResponseSchema = Type.Object(
  { disputeServiceResult: DisputeServiceResultSchema },
  { ref: 'AcceptDisputeResponse' },
)

export type AcceptDisputeResponse = Static<typeof AcceptDisputeResponseSchema>

export const DefendDisputeRequestSchema = Type.Object(
  {
    defenseReasonCode: Type.String({
      description: 'The defense reason code that was selected to defend this dispute.',
    }),
    disputePspReference: Type.String({ description: 'The PSP reference assigned to the dispute.' }),
    merchantAccountCode: Type.String({
      description:
        'The merchant account identifier, for which you want to process the dispute transaction.',
    }),
  },
  { ref: 'DefendDisputeRequest' },
)

export type DefendDisputeRequest = Static<typeof DefendDisputeRequestSchema>

export const DefendDisputeResponseSchema = Type.Object(
  { disputeServiceResult: DisputeServiceResultSchema },
  { ref: 'DefendDisputeResponse' },
)

export type DefendDisputeResponse = Static<typeof DefendDisputeResponseSchema>

export const DefenseDocumentSchema = Type.Object(
  {
    content: Type.String({ description: 'The content of the defense document.' }),
    contentType: Type.String({ description: 'The content type of the defense document.' }),
    defenseDocumentTypeCode: Type.String({
      description: 'The document type code of the defense document.',
    }),
  },
  { ref: 'DefenseDocument' },
)

export type DefenseDocument = Static<typeof DefenseDocumentSchema>

export const DefenseDocumentTypeSchema = Type.Object(
  {
    available: Type.Boolean({
      description:
        "When **true**, you've successfully uploaded this type of defense document. When **false**, you haven't uploaded this defense document type.",
    }),
    defenseDocumentTypeCode: Type.String({
      description: 'The document type code of the defense document.',
    }),
    requirementLevel: Type.String({
      description:
        'Indicates to what extent the defense document is required in the defense process.\n\nPossible values: \n\n* **Required**: You must supply the document.\n\n * **OneOrMore**: You must supply at least one of the documents with this label.\n\n* **Optional**: You can choose to supply the document.\n\n* **AlternativeRequired**: You must supply a generic defense document. To enable this functionality, contact our Support Team. When enabled, you can supply a generic defense document for all schemes.',
    }),
  },
  { ref: 'DefenseDocumentType' },
)

export type DefenseDocumentType = Static<typeof DefenseDocumentTypeSchema>

export const DefenseReasonSchema = Type.Object(
  {
    defenseDocumentTypes: Type.Optional(
      Type.Array(DefenseDocumentTypeSchema, {
        description:
          'Array of defense document types for a specific defense reason. Indicates the document types that you can submit to the schemes to defend this dispute, and whether they are required.',
      }),
    ),
    defenseReasonCode: Type.String({
      description: 'The defense reason code that was selected to defend this dispute.',
    }),
    satisfied: Type.Boolean({
      description: 'Indicates if sufficient defense material has been supplied.',
    }),
  },
  { ref: 'DefenseReason' },
)

export type DefenseReason = Static<typeof DefenseReasonSchema>

export const DefenseReasonsRequestSchema = Type.Object(
  {
    disputePspReference: Type.String({ description: 'The PSP reference assigned to the dispute.' }),
    merchantAccountCode: Type.String({
      description:
        'The merchant account identifier, for which you want to process the dispute transaction.',
    }),
  },
  { ref: 'DefenseReasonsRequest' },
)

export type DefenseReasonsRequest = Static<typeof DefenseReasonsRequestSchema>

export const DefenseReasonsResponseSchema = Type.Object(
  {
    defenseReasons: Type.Optional(
      Type.Array(DefenseReasonSchema, {
        description: 'The defense reasons that can be used to defend the dispute.',
      }),
    ),
    disputeServiceResult: DisputeServiceResultSchema,
  },
  { ref: 'DefenseReasonsResponse' },
)

export type DefenseReasonsResponse = Static<typeof DefenseReasonsResponseSchema>

export const DeleteDefenseDocumentRequestSchema = Type.Object(
  {
    defenseDocumentType: Type.String({
      description: 'The document type code of the defense document.',
    }),
    disputePspReference: Type.String({ description: 'The PSP reference assigned to the dispute.' }),
    merchantAccountCode: Type.String({
      description:
        'The merchant account identifier, for which you want to process the dispute transaction.',
    }),
  },
  { ref: 'DeleteDefenseDocumentRequest' },
)

export type DeleteDefenseDocumentRequest = Static<typeof DeleteDefenseDocumentRequestSchema>

export const DeleteDefenseDocumentResponseSchema = Type.Object(
  { disputeServiceResult: DisputeServiceResultSchema },
  { ref: 'DeleteDefenseDocumentResponse' },
)

export type DeleteDefenseDocumentResponse = Static<typeof DeleteDefenseDocumentResponseSchema>

export const ServiceErrorSchema = Type.Object(
  {
    errorCode: Type.Optional(
      Type.String({ description: 'The error code mapped to the error message.' }),
    ),
    errorType: Type.Optional(Type.String({ description: 'The category of the error.' })),
    message: Type.Optional(Type.String({ description: 'A short explanation of the issue.' })),
    pspReference: Type.Optional(Type.String({ description: 'The PSP reference of the payment.' })),
    status: Type.Optional(Type.Integer({ description: 'The HTTP response status.' })),
  },
  { ref: 'ServiceError' },
)

export type ServiceError = Static<typeof ServiceErrorSchema>

export const SupplyDefenseDocumentRequestSchema = Type.Object(
  {
    defenseDocuments: Type.Array(DefenseDocumentSchema, {
      description: 'An array containing a list of the defense documents.',
    }),
    disputePspReference: Type.String({ description: 'The PSP reference assigned to the dispute.' }),
    merchantAccountCode: Type.String({
      description:
        'The merchant account identifier, for which you want to process the dispute transaction.',
    }),
  },
  { ref: 'SupplyDefenseDocumentRequest' },
)

export type SupplyDefenseDocumentRequest = Static<typeof SupplyDefenseDocumentRequestSchema>

export const SupplyDefenseDocumentResponseSchema = Type.Object(
  { disputeServiceResult: DisputeServiceResultSchema },
  { ref: 'SupplyDefenseDocumentResponse' },
)

export type SupplyDefenseDocumentResponse = Static<typeof SupplyDefenseDocumentResponseSchema>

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
