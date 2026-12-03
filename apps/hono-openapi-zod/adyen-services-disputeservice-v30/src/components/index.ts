import * as z from 'zod'

export const AcceptDisputeRequestSchema = z
  .object({
    disputePspReference: z
      .string()
      .meta({ description: 'The PSP reference assigned to the dispute.' }),
    merchantAccountCode: z
      .string()
      .meta({
        description:
          'The merchant account identifier, for which you want to process the dispute transaction.',
      }),
  })
  .meta({ ref: 'AcceptDisputeRequest' })

export type AcceptDisputeRequest = z.infer<typeof AcceptDisputeRequestSchema>

export const DisputeServiceResultSchema = z
  .object({
    errorMessage: z.string().meta({ description: 'The general error message.' }).exactOptional(),
    success: z.boolean().meta({ description: 'Indicates whether the request succeeded.' }),
  })
  .meta({ ref: 'DisputeServiceResult' })

export type DisputeServiceResult = z.infer<typeof DisputeServiceResultSchema>

export const AcceptDisputeResponseSchema = z
  .object({
    disputeServiceResult: DisputeServiceResultSchema.meta({
      description: 'The result of the dispute service.',
    }),
  })
  .meta({ ref: 'AcceptDisputeResponse' })

export type AcceptDisputeResponse = z.infer<typeof AcceptDisputeResponseSchema>

export const DefendDisputeRequestSchema = z
  .object({
    defenseReasonCode: z
      .string()
      .meta({ description: 'The defense reason code that was selected to defend this dispute.' }),
    disputePspReference: z
      .string()
      .meta({ description: 'The PSP reference assigned to the dispute.' }),
    merchantAccountCode: z
      .string()
      .meta({
        description:
          'The merchant account identifier, for which you want to process the dispute transaction.',
      }),
  })
  .meta({ ref: 'DefendDisputeRequest' })

export type DefendDisputeRequest = z.infer<typeof DefendDisputeRequestSchema>

export const DefendDisputeResponseSchema = z
  .object({
    disputeServiceResult: DisputeServiceResultSchema.meta({
      description: 'The result of the dispute service.',
    }),
  })
  .meta({ ref: 'DefendDisputeResponse' })

export type DefendDisputeResponse = z.infer<typeof DefendDisputeResponseSchema>

export const DefenseDocumentSchema = z
  .object({
    content: z.string().meta({ description: 'The content of the defense document.' }),
    contentType: z.string().meta({ description: 'The content type of the defense document.' }),
    defenseDocumentTypeCode: z
      .string()
      .meta({ description: 'The document type code of the defense document.' }),
  })
  .meta({ ref: 'DefenseDocument' })

export type DefenseDocument = z.infer<typeof DefenseDocumentSchema>

export const DefenseDocumentTypeSchema = z
  .object({
    available: z
      .boolean()
      .meta({
        description:
          "When **true**, you've successfully uploaded this type of defense document. When **false**, you haven't uploaded this defense document type.",
      }),
    defenseDocumentTypeCode: z
      .string()
      .meta({ description: 'The document type code of the defense document.' }),
    requirementLevel: z
      .string()
      .meta({
        description:
          'Indicates to what extent the defense document is required in the defense process.\n\nPossible values: \n\n* **Required**: You must supply the document.\n\n * **OneOrMore**: You must supply at least one of the documents with this label.\n\n* **Optional**: You can choose to supply the document.\n\n* **AlternativeRequired**: You must supply a generic defense document. To enable this functionality, contact our Support Team. When enabled, you can supply a generic defense document for all schemes.',
      }),
  })
  .meta({ ref: 'DefenseDocumentType' })

export type DefenseDocumentType = z.infer<typeof DefenseDocumentTypeSchema>

export const DefenseReasonSchema = z
  .object({
    defenseDocumentTypes: z
      .array(DefenseDocumentTypeSchema)
      .meta({
        description:
          'Array of defense document types for a specific defense reason. Indicates the document types that you can submit to the schemes to defend this dispute, and whether they are required.',
      })
      .exactOptional(),
    defenseReasonCode: z
      .string()
      .meta({ description: 'The defense reason code that was selected to defend this dispute.' }),
    satisfied: z
      .boolean()
      .meta({ description: 'Indicates if sufficient defense material has been supplied.' }),
  })
  .meta({ ref: 'DefenseReason' })

export type DefenseReason = z.infer<typeof DefenseReasonSchema>

export const DefenseReasonsRequestSchema = z
  .object({
    disputePspReference: z
      .string()
      .meta({ description: 'The PSP reference assigned to the dispute.' }),
    merchantAccountCode: z
      .string()
      .meta({
        description:
          'The merchant account identifier, for which you want to process the dispute transaction.',
      }),
  })
  .meta({ ref: 'DefenseReasonsRequest' })

export type DefenseReasonsRequest = z.infer<typeof DefenseReasonsRequestSchema>

export const DefenseReasonsResponseSchema = z
  .object({
    defenseReasons: z
      .array(DefenseReasonSchema)
      .meta({ description: 'The defense reasons that can be used to defend the dispute.' })
      .exactOptional(),
    disputeServiceResult: DisputeServiceResultSchema.meta({
      description: 'The result of the dispute service.',
    }),
  })
  .meta({ ref: 'DefenseReasonsResponse' })

export type DefenseReasonsResponse = z.infer<typeof DefenseReasonsResponseSchema>

export const DeleteDefenseDocumentRequestSchema = z
  .object({
    defenseDocumentType: z
      .string()
      .meta({ description: 'The document type code of the defense document.' }),
    disputePspReference: z
      .string()
      .meta({ description: 'The PSP reference assigned to the dispute.' }),
    merchantAccountCode: z
      .string()
      .meta({
        description:
          'The merchant account identifier, for which you want to process the dispute transaction.',
      }),
  })
  .meta({ ref: 'DeleteDefenseDocumentRequest' })

export type DeleteDefenseDocumentRequest = z.infer<typeof DeleteDefenseDocumentRequestSchema>

export const DeleteDefenseDocumentResponseSchema = z
  .object({
    disputeServiceResult: DisputeServiceResultSchema.meta({
      description: 'The result of the dispute service.',
    }),
  })
  .meta({ ref: 'DeleteDefenseDocumentResponse' })

export type DeleteDefenseDocumentResponse = z.infer<typeof DeleteDefenseDocumentResponseSchema>

export const ServiceErrorSchema = z
  .object({
    errorCode: z
      .string()
      .meta({ description: 'The error code mapped to the error message.' })
      .exactOptional(),
    errorType: z.string().meta({ description: 'The category of the error.' }).exactOptional(),
    message: z.string().meta({ description: 'A short explanation of the issue.' }).exactOptional(),
    pspReference: z
      .string()
      .meta({ description: 'The PSP reference of the payment.' })
      .exactOptional(),
    status: z.int32().meta({ description: 'The HTTP response status.' }).exactOptional(),
  })
  .meta({ ref: 'ServiceError' })

export type ServiceError = z.infer<typeof ServiceErrorSchema>

export const SupplyDefenseDocumentRequestSchema = z
  .object({
    defenseDocuments: z
      .array(DefenseDocumentSchema)
      .meta({ description: 'An array containing a list of the defense documents.' }),
    disputePspReference: z
      .string()
      .meta({ description: 'The PSP reference assigned to the dispute.' }),
    merchantAccountCode: z
      .string()
      .meta({
        description:
          'The merchant account identifier, for which you want to process the dispute transaction.',
      }),
  })
  .meta({ ref: 'SupplyDefenseDocumentRequest' })

export type SupplyDefenseDocumentRequest = z.infer<typeof SupplyDefenseDocumentRequestSchema>

export const SupplyDefenseDocumentResponseSchema = z
  .object({
    disputeServiceResult: DisputeServiceResultSchema.meta({
      description: 'The result of the dispute service.',
    }),
  })
  .meta({ ref: 'SupplyDefenseDocumentResponse' })

export type SupplyDefenseDocumentResponse = z.infer<typeof SupplyDefenseDocumentResponseSchema>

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
