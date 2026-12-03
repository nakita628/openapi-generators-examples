import { Schema } from 'effect'

export const AcceptDisputeRequestSchema = Schema.Struct({
  disputePspReference: Schema.String.annotate({
    description: 'The PSP reference assigned to the dispute.',
  }),
  merchantAccountCode: Schema.String.annotate({
    description:
      'The merchant account identifier, for which you want to process the dispute transaction.',
  }),
})

export type AcceptDisputeRequestSchema = Schema.Schema.Type<typeof AcceptDisputeRequestSchema>

export const DisputeServiceResultSchema = Schema.Struct({
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'The general error message.' }),
  ),
  success: Schema.Boolean.annotate({ description: 'Indicates whether the request succeeded.' }),
})

export type DisputeServiceResultSchema = Schema.Schema.Type<typeof DisputeServiceResultSchema>

export const AcceptDisputeResponseSchema = Schema.Struct({
  disputeServiceResult: DisputeServiceResultSchema.annotate({
    description: 'The result of the dispute service.',
  }),
})

export type AcceptDisputeResponseSchema = Schema.Schema.Type<typeof AcceptDisputeResponseSchema>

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
})

export type DefendDisputeRequestSchema = Schema.Schema.Type<typeof DefendDisputeRequestSchema>

export const DefendDisputeResponseSchema = Schema.Struct({
  disputeServiceResult: DisputeServiceResultSchema.annotate({
    description: 'The result of the dispute service.',
  }),
})

export type DefendDisputeResponseSchema = Schema.Schema.Type<typeof DefendDisputeResponseSchema>

export const DefenseDocumentSchema = Schema.Struct({
  content: Schema.String.annotate({ description: 'The content of the defense document.' }),
  contentType: Schema.String.annotate({ description: 'The content type of the defense document.' }),
  defenseDocumentTypeCode: Schema.String.annotate({
    description: 'The document type code of the defense document.',
  }),
})

export type DefenseDocumentSchema = Schema.Schema.Type<typeof DefenseDocumentSchema>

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
})

export type DefenseDocumentTypeSchema = Schema.Schema.Type<typeof DefenseDocumentTypeSchema>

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
})

export type DefenseReasonSchema = Schema.Schema.Type<typeof DefenseReasonSchema>

export const DefenseReasonsRequestSchema = Schema.Struct({
  disputePspReference: Schema.String.annotate({
    description: 'The PSP reference assigned to the dispute.',
  }),
  merchantAccountCode: Schema.String.annotate({
    description:
      'The merchant account identifier, for which you want to process the dispute transaction.',
  }),
})

export type DefenseReasonsRequestSchema = Schema.Schema.Type<typeof DefenseReasonsRequestSchema>

export const DefenseReasonsResponseSchema = Schema.Struct({
  defenseReasons: Schema.optionalKey(
    Schema.Array(DefenseReasonSchema).annotate({
      description: 'The defense reasons that can be used to defend the dispute.',
    }),
  ),
  disputeServiceResult: DisputeServiceResultSchema.annotate({
    description: 'The result of the dispute service.',
  }),
})

export type DefenseReasonsResponseSchema = Schema.Schema.Type<typeof DefenseReasonsResponseSchema>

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
})

export type DeleteDefenseDocumentRequestSchema = Schema.Schema.Type<
  typeof DeleteDefenseDocumentRequestSchema
>

export const DeleteDefenseDocumentResponseSchema = Schema.Struct({
  disputeServiceResult: DisputeServiceResultSchema.annotate({
    description: 'The result of the dispute service.',
  }),
})

export type DeleteDefenseDocumentResponseSchema = Schema.Schema.Type<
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
})

export type ServiceErrorSchema = Schema.Schema.Type<typeof ServiceErrorSchema>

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
})

export type SupplyDefenseDocumentRequestSchema = Schema.Schema.Type<
  typeof SupplyDefenseDocumentRequestSchema
>

export const SupplyDefenseDocumentResponseSchema = Schema.Struct({
  disputeServiceResult: DisputeServiceResultSchema.annotate({
    description: 'The result of the dispute service.',
  }),
})

export type SupplyDefenseDocumentResponseSchema = Schema.Schema.Type<
  typeof SupplyDefenseDocumentResponseSchema
>
