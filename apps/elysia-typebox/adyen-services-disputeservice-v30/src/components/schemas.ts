import { t } from 'elysia'

export const AcceptDisputeRequestSchema = t.Object({
  disputePspReference: t.String({ description: 'The PSP reference assigned to the dispute.' }),
  merchantAccountCode: t.String({
    description:
      'The merchant account identifier, for which you want to process the dispute transaction.',
  }),
})

export const DisputeServiceResultSchema = t.Object({
  errorMessage: t.Optional(t.String({ description: 'The general error message.' })),
  success: t.Boolean({ description: 'Indicates whether the request succeeded.' }),
})

export const AcceptDisputeResponseSchema = t.Object({
  disputeServiceResult: DisputeServiceResultSchema,
})

export const DefendDisputeRequestSchema = t.Object({
  defenseReasonCode: t.String({
    description: 'The defense reason code that was selected to defend this dispute.',
  }),
  disputePspReference: t.String({ description: 'The PSP reference assigned to the dispute.' }),
  merchantAccountCode: t.String({
    description:
      'The merchant account identifier, for which you want to process the dispute transaction.',
  }),
})

export const DefendDisputeResponseSchema = t.Object({
  disputeServiceResult: DisputeServiceResultSchema,
})

export const DefenseDocumentSchema = t.Object({
  content: t.String({ format: 'byte', description: 'The content of the defense document.' }),
  contentType: t.String({ description: 'The content type of the defense document.' }),
  defenseDocumentTypeCode: t.String({
    description: 'The document type code of the defense document.',
  }),
})

export const DefenseDocumentTypeSchema = t.Object({
  available: t.Boolean({
    description:
      "When **true**, you've successfully uploaded this type of defense document. When **false**, you haven't uploaded this defense document type.",
  }),
  defenseDocumentTypeCode: t.String({
    description: 'The document type code of the defense document.',
  }),
  requirementLevel: t.String({
    description:
      'Indicates to what extent the defense document is required in the defense process.\n\nPossible values: \n\n* **Required**: You must supply the document.\n\n * **OneOrMore**: You must supply at least one of the documents with this label.\n\n* **Optional**: You can choose to supply the document.\n\n* **AlternativeRequired**: You must supply a generic defense document. To enable this functionality, contact our Support Team. When enabled, you can supply a generic defense document for all schemes.',
  }),
})

export const DefenseReasonSchema = t.Object({
  defenseDocumentTypes: t.Optional(
    t.Array(DefenseDocumentTypeSchema, {
      description:
        'Array of defense document types for a specific defense reason. Indicates the document types that you can submit to the schemes to defend this dispute, and whether they are required.',
    }),
  ),
  defenseReasonCode: t.String({
    description: 'The defense reason code that was selected to defend this dispute.',
  }),
  satisfied: t.Boolean({
    description: 'Indicates if sufficient defense material has been supplied.',
  }),
})

export const DefenseReasonsRequestSchema = t.Object({
  disputePspReference: t.String({ description: 'The PSP reference assigned to the dispute.' }),
  merchantAccountCode: t.String({
    description:
      'The merchant account identifier, for which you want to process the dispute transaction.',
  }),
})

export const DefenseReasonsResponseSchema = t.Object({
  defenseReasons: t.Optional(
    t.Array(DefenseReasonSchema, {
      description: 'The defense reasons that can be used to defend the dispute.',
    }),
  ),
  disputeServiceResult: DisputeServiceResultSchema,
})

export const DeleteDefenseDocumentRequestSchema = t.Object({
  defenseDocumentType: t.String({ description: 'The document type code of the defense document.' }),
  disputePspReference: t.String({ description: 'The PSP reference assigned to the dispute.' }),
  merchantAccountCode: t.String({
    description:
      'The merchant account identifier, for which you want to process the dispute transaction.',
  }),
})

export const DeleteDefenseDocumentResponseSchema = t.Object({
  disputeServiceResult: DisputeServiceResultSchema,
})

export const ServiceErrorSchema = t.Object({
  errorCode: t.Optional(t.String({ description: 'The error code mapped to the error message.' })),
  errorType: t.Optional(t.String({ description: 'The category of the error.' })),
  message: t.Optional(t.String({ description: 'A short explanation of the issue.' })),
  pspReference: t.Optional(t.String({ description: 'The PSP reference of the payment.' })),
  status: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The HTTP response status.',
    }),
  ),
})

export const SupplyDefenseDocumentRequestSchema = t.Object({
  defenseDocuments: t.Array(DefenseDocumentSchema, {
    description: 'An array containing a list of the defense documents.',
  }),
  disputePspReference: t.String({ description: 'The PSP reference assigned to the dispute.' }),
  merchantAccountCode: t.String({
    description:
      'The merchant account identifier, for which you want to process the dispute transaction.',
  }),
})

export const SupplyDefenseDocumentResponseSchema = t.Object({
  disputeServiceResult: DisputeServiceResultSchema,
})
