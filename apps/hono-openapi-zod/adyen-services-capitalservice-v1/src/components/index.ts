import * as z from 'zod'

export const BankAccountIdentificationSchema = z
  .object({
    type: z
      .string()
      .meta({
        description:
          'The type of account, which depends on the country of the account and the currency of the transfer.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'BankAccountIdentification' })

export type BankAccountIdentification = z.infer<typeof BankAccountIdentificationSchema>

export const AULocalAccountIdentificationSchema = z
  .intersection(
    BankAccountIdentificationSchema,
    z.object({
      accountNumber: z
        .string()
        .min(5)
        .max(9)
        .meta({ description: 'The bank account number, without separators or whitespace.' })
        .exactOptional(),
      bsbCode: z
        .string()
        .length(6)
        .meta({
          description:
            'The 6-digit [Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or whitespace.',
        })
        .exactOptional(),
      type: z.string().default('auLocal').meta({ description: '**auLocal**' }).exactOptional(),
    }),
  )
  .meta({ ref: 'AULocalAccountIdentification' })

export type AULocalAccountIdentification = z.infer<typeof AULocalAccountIdentificationSchema>

export const ActionSchema = z
  .object({
    actionCode: z
      .string()
      .meta({ description: 'The code identifying the action that needs to be completed.' }),
    resolved: z
      .boolean()
      .meta({ description: 'Indicates whether this action has been successfully completed.' }),
  })
  .meta({ ref: 'Action' })

export type Action = z.infer<typeof ActionSchema>

export const AdditionalBankIdentificationSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The value of the additional bank identification.' })
      .exactOptional(),
    type: z
      .enum(['auBsbCode', 'caRoutingNumber', 'gbSortCode', 'usRoutingNumber'])
      .meta({
        description:
          'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdditionalBankIdentification' })

export type AdditionalBankIdentification = z.infer<typeof AdditionalBankIdentificationSchema>

export const AmountSchema = z
  .object({
    currency: z
      .string()
      .meta({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
      }),
    value: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
      }),
  })
  .meta({ ref: 'Amount' })

export type Amount = z.infer<typeof AmountSchema>

export const BRLocalAccountIdentificationSchema = z
  .intersection(
    BankAccountIdentificationSchema,
    z.object({
      accountNumber: z
        .string()
        .min(1)
        .max(10)
        .meta({ description: 'The bank account number, without separators or whitespace.' })
        .exactOptional(),
      bankCode: z
        .string()
        .length(3)
        .meta({ description: 'The 3-digit bank code, with leading zeros.' })
        .exactOptional(),
      branchNumber: z
        .string()
        .min(1)
        .max(4)
        .meta({ description: 'The bank account branch number, without separators or whitespace.' })
        .exactOptional(),
      ispb: z
        .string()
        .length(8)
        .meta({ description: 'The 8-digit ISPB, with leading zeros.' })
        .exactOptional(),
      type: z.string().default('brLocal').meta({ description: '**brLocal**' }).exactOptional(),
    }),
  )
  .meta({ ref: 'BRLocalAccountIdentification' })

export type BRLocalAccountIdentification = z.infer<typeof BRLocalAccountIdentificationSchema>

export const BalanceSchema = z
  .object({
    currency: z
      .string()
      .meta({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    fee: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The amount of the grant fee.' }),
    principal: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The grant amount that is paid out to the user for business financing.',
      }),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The total amount of the grant that the user must repay. It is the sum of the fee amount and the principal amount.',
      }),
  })
  .meta({ ref: 'Balance' })

export type Balance = z.infer<typeof BalanceSchema>

export const CALocalBankAccountTypeSchema = z
  .enum(['checking', 'savings'])
  .meta({ ref: 'CALocalBankAccountType' })

export type CALocalBankAccountType = z.infer<typeof CALocalBankAccountTypeSchema>

export const CALocalAccountIdentificationSchema = z
  .intersection(
    BankAccountIdentificationSchema,
    z.object({
      accountNumber: z
        .string()
        .min(5)
        .max(12)
        .meta({
          description: 'The 5- to 12-digit bank account number, without separators or whitespace.',
        })
        .exactOptional(),
      accountType: CALocalBankAccountTypeSchema.default('checking')
        .meta({
          description:
            'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
        })
        .exactOptional(),
      institutionNumber: z
        .string()
        .length(3)
        .meta({ description: 'The 3-digit institution number, without separators or whitespace.' })
        .exactOptional(),
      transitNumber: z
        .string()
        .length(5)
        .meta({ description: 'The 5-digit transit number, without separators or whitespace.' })
        .exactOptional(),
      type: z.string().default('caLocal').meta({ description: '**caLocal**' }).exactOptional(),
    }),
  )
  .meta({ ref: 'CALocalAccountIdentification' })

export type CALocalAccountIdentification = z.infer<typeof CALocalAccountIdentificationSchema>

export const CZLocalAccountIdentificationSchema = z
  .intersection(
    BankAccountIdentificationSchema,
    z.object({
      accountNumber: z
        .string()
        .min(2)
        .max(17)
        .meta({
          description:
            'The 2- to 16-digit bank account number (Číslo účtu) in the following format:\n\n- The optional prefix (předčíslí).\n\n- The required second part (základní část) which must be at least two non-zero digits.\n\nExamples:\n\n- **19-123457** (with prefix)\n\n- **123457** (without prefix)\n\n- **000019-0000123457** (with prefix, normalized)\n\n- **000000-0000123457** (without prefix, normalized)',
        })
        .exactOptional(),
      bankCode: z
        .string()
        .length(4)
        .meta({
          description: 'The 4-digit bank code (Kód banky), without separators or whitespace.',
        })
        .exactOptional(),
      type: z.string().default('czLocal').meta({ description: '**czLocal**' }).exactOptional(),
    }),
  )
  .meta({ ref: 'CZLocalAccountIdentification' })

export type CZLocalAccountIdentification = z.infer<typeof CZLocalAccountIdentificationSchema>

export const CalculateGrantOfferRequestSchema = z
  .object({
    amount: AmountSchema.meta({
      description:
        'The financing amount that the user selected from a dynamic offer. Adyen uses this amount to calculate a preliminary offer.',
    }),
  })
  .meta({ ref: 'CalculateGrantOfferRequest' })

export type CalculateGrantOfferRequest = z.infer<typeof CalculateGrantOfferRequestSchema>

export const GrantOfferFeeSchema = z
  .object({
    amount: AmountSchema.meta({ description: 'Contains the amount of the offer fee.' }),
    aprBasisPoints: z
      .int32()
      .meta({
        description:
          'Annual Percentage Rate (APR) of the offer. The percentage is expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).',
      })
      .exactOptional(),
  })
  .meta({ ref: 'GrantOfferFee' })

export type GrantOfferFee = z.infer<typeof GrantOfferFeeSchema>

export const RepaymentTermSchema = z
  .object({
    estimatedDays: z
      .int32()
      .meta({ description: 'The estimated duration of the repayment term, in days.' }),
    maximumDays: z
      .int32()
      .meta({
        description:
          'The maximum duration of the repayment term, in days. Only applies when `contractType` is **loan**.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'RepaymentTerm' })

export type RepaymentTerm = z.infer<typeof RepaymentTermSchema>

export const ThresholdRepaymentSchema = z
  .object({
    amount: AmountSchema.meta({
      description: 'The minimum threshold amount that your user must repay on every 30-day period.',
    }),
  })
  .meta({ ref: 'ThresholdRepayment' })

export type ThresholdRepayment = z.infer<typeof ThresholdRepaymentSchema>

export const RepaymentSchema = z
  .object({
    basisPoints: z
      .int32()
      .meta({
        description:
          "The percentage of your user's incoming net volume that is deducted for repaying the grant. The percentage expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).",
      }),
    term: RepaymentTermSchema.meta({
      description:
        'Contains information about the time period in which your user must repay the total amount of the grant.',
    }).exactOptional(),
    threshold: ThresholdRepaymentSchema.meta({
      description:
        'Contains the minimum threshold amount that your user must repay every 30-day period.',
    }).exactOptional(),
  })
  .meta({ ref: 'Repayment' })

export type Repayment = z.infer<typeof RepaymentSchema>

export const CalculatedGrantOfferSchema = z
  .object({
    accountHolderId: z
      .string()
      .meta({
        description: 'The unique identifier of the account holder that the dynamic offer is for.',
      }),
    amount: AmountSchema.meta({
      description: 'The financing amount that would be paid out to your user.',
    }),
    contractType: z
      .enum(['cashAdvance', 'loan'])
      .meta({
        description:
          'The contract type of the offer.\n\nPossible values:\n* **loan**\n* **cashAdvance**',
      }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The expiration date and time of the offer validity period.' }),
    fee: GrantOfferFeeSchema.meta({
      description: 'Contains information about the fee that your user would pay for the grant.',
    }),
    repayment: RepaymentSchema.meta({
      description: 'Contains information about the repayment configuration of the grant.',
    }),
    startsAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The starting date and time of the offer validity period.' }),
  })
  .meta({ ref: 'CalculatedGrantOffer' })

export type CalculatedGrantOffer = z.infer<typeof CalculatedGrantOfferSchema>

export const CreateGrantOfferRequestSchema = z
  .object({
    amount: AmountSchema.meta({
      description:
        'The financing amount that the user selected from the dynamic offer. Adyen uses this amount to create a static offer.',
    }),
  })
  .meta({ ref: 'CreateGrantOfferRequest' })

export type CreateGrantOfferRequest = z.infer<typeof CreateGrantOfferRequestSchema>

export const DKLocalAccountIdentificationSchema = z
  .intersection(
    BankAccountIdentificationSchema,
    z.object({
      accountNumber: z
        .string()
        .min(4)
        .max(10)
        .meta({
          description:
            'The 4-10 digits bank account number (Kontonummer) (without separators or whitespace).',
        })
        .exactOptional(),
      bankCode: z
        .string()
        .length(4)
        .meta({
          description:
            'The 4-digit bank code (Registreringsnummer) (without separators or whitespace).',
        })
        .exactOptional(),
      type: z.string().default('dkLocal').meta({ description: '**dkLocal**' }).exactOptional(),
    }),
  )
  .meta({ ref: 'DKLocalAccountIdentification' })

export type DKLocalAccountIdentification = z.infer<typeof DKLocalAccountIdentificationSchema>

export const InvalidFieldSchema = z
  .object({
    message: z.string().meta({ description: 'Description of the validation error.' }),
    name: z.string().meta({ description: 'The field that has an invalid value.' }),
    value: z.string().meta({ description: 'The invalid value.' }),
  })
  .meta({ ref: 'InvalidField' })

export type InvalidField = z.infer<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      })
      .exactOptional(),
    errorCode: z.string().meta({ description: 'Unique business error code.' }).exactOptional(),
    instance: z
      .string()
      .meta({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      })
      .exactOptional(),
    invalidFields: z
      .array(InvalidFieldSchema)
      .meta({ description: 'Array of fields with validation errors when applicable.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'The unique reference for the request.' })
      .exactOptional(),
    status: z.int32().meta({ description: 'The HTTP status code.' }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'A short, human-readable summary of the problem type.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Standardized error response following RFC-7807 format',
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
  })
  .meta({ ref: 'DefaultErrorResponseEntity' })

export type DefaultErrorResponseEntity = z.infer<typeof DefaultErrorResponseEntitySchema>

export const FeeSchema = z
  .object({ amount: AmountSchema.meta({ description: 'Contains the amount of the grant fee.' }) })
  .meta({ ref: 'Fee' })

export type Fee = z.infer<typeof FeeSchema>

export const FundsCollectionTypeSchema = z
  .enum(['UnscheduledRepayment', 'Revocation'])
  .meta({ ref: 'FundsCollectionType' })

export type FundsCollectionType = z.infer<typeof FundsCollectionTypeSchema>

export const FundsCollectionSchema = z
  .object({
    accountIdentification: BankAccountIdentificationSchema.meta({
      description:
        'Contains the identification information of the account to which you can transfer funds related to repayments.',
    }).exactOptional(),
    fundsCollectionType: FundsCollectionTypeSchema.meta({
      description:
        'The type of funds collection.\n\nPossible values: **UnscheduledRepayment**, **Revocation**.',
    }).exactOptional(),
  })
  .meta({ ref: 'FundsCollection' })

export type FundsCollection = z.infer<typeof FundsCollectionSchema>

export const DisbursementRepaymentSchema = z
  .object({
    basisPoints: z
      .int32()
      .min(0)
      .max(10000)
      .meta({
        description:
          "The percentage of your user's incoming net volume that is deducted for repaying the grant. The percentage expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).",
      }),
    updateDescription: z.string().min(1).max(240).meta({ deprecated: true }),
  })
  .meta({ ref: 'DisbursementRepayment' })

export type DisbursementRepayment = z.infer<typeof DisbursementRepaymentSchema>

export const DisbursementSchema = z
  .object({
    accountHolderId: z
      .string()
      .meta({
        description: 'The unique identifier of the account holder that received the disbursement.',
      }),
    amount: AmountSchema.meta({
      description: 'Contains information about the amount of the disbursement.',
    }),
    balanceAccountId: z
      .string()
      .meta({
        description: 'The unique identifier of the balance account that received the disbursement.',
      }),
    balances: BalanceSchema.meta({
      description: 'Contains information about the balances of the disbursement.',
    }),
    fee: FeeSchema.meta({
      description:
        'Contains information about the fee that your user must pay for the disbursement.',
    }),
    fundsCollections: z
      .array(FundsCollectionSchema)
      .meta({
        description:
          'Contains information about the accounts that Adyen uses to collect funds related to repayments.',
      })
      .exactOptional(),
    grantId: z
      .string()
      .meta({ description: 'The unique identifier of the grant related to the disbursement.' }),
    id: z.string().meta({ description: 'The unique identifier of the disbursement.' }),
    repayment: DisbursementRepaymentSchema.meta({
      description:
        'Contains information about the basis points configured for repaying the disbursement.',
    }),
  })
  .meta({ ref: 'Disbursement' })

export type Disbursement = z.infer<typeof DisbursementSchema>

export const DisbursementRepaymentInfoUpdateSchema = z
  .object({
    basisPoints: z
      .int32()
      .min(0)
      .max(10000)
      .meta({
        description:
          "The percentage of your user's incoming net volume that is deducted for repaying the grant. The percentage expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).",
      })
      .exactOptional(),
    updateDescription: z.string().min(0).max(240).meta({ deprecated: true }).exactOptional(),
  })
  .meta({ ref: 'DisbursementRepaymentInfoUpdate' })

export type DisbursementRepaymentInfoUpdate = z.infer<typeof DisbursementRepaymentInfoUpdateSchema>

export const DisbursementInfoUpdateSchema = z
  .object({
    repayment: DisbursementRepaymentInfoUpdateSchema.meta({
      description:
        'Contains information about the basis points configured for repaying the disbursement.',
    }).exactOptional(),
  })
  .meta({ ref: 'DisbursementInfoUpdate' })

export type DisbursementInfoUpdate = z.infer<typeof DisbursementInfoUpdateSchema>

export const DisbursementsSchema = z
  .object({
    disbursements: z
      .array(DisbursementSchema)
      .meta({
        description: 'Contains a list of all disbursements related to the specified grant.',
      }),
  })
  .meta({ ref: 'Disbursements' })

export type Disbursements = z.infer<typeof DisbursementsSchema>

export const FinancingTypeSchema = z
  .enum(['hardwareFinancing', 'businessFinancing'])
  .meta({ ref: 'FinancingType' })

export type FinancingType = z.infer<typeof FinancingTypeSchema>

export const DynamicOfferRepaymentSchema = z
  .object({
    term: RepaymentTermSchema.meta({
      description:
        'Contains information about the time period in which your user must repay the total amount of the grant.',
    }),
  })
  .meta({ ref: 'DynamicOfferRepayment' })

export type DynamicOfferRepayment = z.infer<typeof DynamicOfferRepaymentSchema>

export const DynamicOfferSchema = z
  .object({
    accountHolderId: z
      .string()
      .meta({
        description: 'The unique identifier of the account holder that the dynamic offer is for.',
      }),
    contractType: z
      .enum(['cashAdvance', 'loan'])
      .meta({
        description:
          'The contract type of the offer.\n\nPossible values:\n* **loan**\n* **cashAdvance**',
      }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The expiration date and time of the offer validity period.' }),
    financingType: FinancingTypeSchema.meta({
      description:
        'The type of financing that the offer is for.\n\nPossible values: **businessFinancing**.',
    }),
    id: z.string().meta({ description: 'The unique identifier of the dynamic offer.' }),
    maximumAmount: AmountSchema.meta({
      description: 'The maximum financing amount available to the account holder under this offer.',
    }),
    minimumAmount: AmountSchema.meta({
      description: 'The minimum financing amount available to the account holder under this offer.',
    }),
    repayment: DynamicOfferRepaymentSchema.meta({
      description: 'Contains information about the repayment configuration of the grant.',
    }),
    startsAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The starting date and time of the offer validity period.' }),
  })
  .meta({ ref: 'DynamicOffer' })

export type DynamicOffer = z.infer<typeof DynamicOfferSchema>

export const GetDynamicOffersResponseSchema = z
  .object({
    dynamicOffers: z
      .array(DynamicOfferSchema)
      .meta({
        description:
          'Contains a list of available dynamic offers for the specified account holder.',
      }),
  })
  .meta({ ref: 'GetDynamicOffersResponse' })

export type GetDynamicOffersResponse = z.infer<typeof GetDynamicOffersResponseSchema>

export const GrantCounterpartySchema = z
  .object({
    accountHolderId: z
      .string()
      .meta({ description: 'The unique identifier of the account holder that receives the grant.' })
      .exactOptional(),
    balanceAccountId: z
      .string()
      .meta({
        description:
          'The unique identifier of the balance account where the funds are disbursed. The balance account must belong to the specified account holder.',
      })
      .exactOptional(),
    transferInstrumentId: z
      .string()
      .meta({
        description:
          'The unique identifier of the transfer instrument where the funds are disbursed. The transfer instrument must belong to the legal entity of the specified account holder.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'GrantCounterparty' })

export type GrantCounterparty = z.infer<typeof GrantCounterpartySchema>

export const StatusSchema = z
  .object({
    actions: z
      .array(ActionSchema)
      .meta({
        description: 'A list of actions that need to be completed to proceed with the grant. ',
      })
      .exactOptional(),
    code: z
      .enum([
        'Pending',
        'Active',
        'Repaid',
        'WrittenOff',
        'Failed',
        'Revoked',
        'Requested',
        'Reviewing',
        'Approved',
        'Rejected',
        'Cancelled',
      ])
      .meta({
        description:
          'The code for the status of the grant. Possible values:\n- **Pending**\n- **Active**\n- **Repaid**\n- **WrittenOff**\n- **Failed**\n- **Revoked**\n- **Requested**\n- **Reviewing**\n- **Approved**\n- **Rejected**\n- **Cancelled**',
      }),
  })
  .meta({ ref: 'Status' })

export type Status = z.infer<typeof StatusSchema>

export const GrantSchema = z
  .object({
    balances: BalanceSchema.meta({
      description: 'Contains information about the balances of the grant.',
    }),
    counterparty: GrantCounterpartySchema.meta({
      description: 'Contains the details of the party that receives the grant.',
    }).exactOptional(),
    grantAccountId: z
      .string()
      .meta({ description: 'The unique identifier of the grant account that tracks this grant.' }),
    grantOfferId: z
      .string()
      .meta({
        description:
          'The unique identifier of the selected offer. Adyen uses the details of the selected offer to create a grant.',
      }),
    id: z.string().meta({ description: 'The unique identifier of the grant reference.' }),
    status: StatusSchema.meta({ description: 'Contains the status of the grant.' }),
  })
  .meta({ ref: 'Grant' })

export type Grant = z.infer<typeof GrantSchema>

export const GrantLimitSchema = z
  .object({
    amount: AmountSchema.meta({
      description: 'The limit amount of the grant account.',
    }).exactOptional(),
  })
  .meta({ ref: 'GrantLimit' })

export type GrantLimit = z.infer<typeof GrantLimitSchema>

export const GrantAccountSchema = z
  .object({
    balances: z
      .array(BalanceSchema)
      .meta({
        description:
          'Contains the sum of the balances of all grants tracked by this grant account. The balances are separated by currency.',
      })
      .exactOptional(),
    fundingBalanceAccountId: z
      .string()
      .meta({ description: 'The unique identifier of the balance account used to fund the grant.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier of the grant account.' })
      .exactOptional(),
    limits: z
      .array(GrantLimitSchema)
      .meta({
        description: 'Contains the maximum amount of funds that you can disburse for grants.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'GrantAccount' })

export type GrantAccount = z.infer<typeof GrantAccountSchema>

export const GrantInfoCounterpartySchema = z
  .object({
    balanceAccountId: z
      .string()
      .meta({
        description:
          'The unique identifier of the balance account where the funds are disbursed. The balance account must belong to the specified account holder.',
      })
      .exactOptional(),
    transferInstrumentId: z
      .string()
      .meta({
        description:
          'The unique identifier of the transfer instrument where the funds are disbursed. The transfer instrument must belong to the legal entity of the specified account holder.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'GrantInfoCounterparty' })

export type GrantInfoCounterparty = z.infer<typeof GrantInfoCounterpartySchema>

export const GrantInfoSchema = z
  .object({
    counterparty: GrantInfoCounterpartySchema.meta({
      description: 'Contains the details of the party that receives the grant.',
    }).exactOptional(),
    grantAccountId: z
      .string()
      .meta({ description: 'The unique identifier of the grant account that tracks this grant.' }),
    grantOfferId: z
      .string()
      .meta({
        description:
          'The unique identifier of the selected offer. Adyen uses the details of the selected offer to create a grant.',
      }),
  })
  .meta({ ref: 'GrantInfo' })

export type GrantInfo = z.infer<typeof GrantInfoSchema>

export const GrantOfferSchema = z
  .object({
    accountHolderId: z
      .string()
      .meta({
        description: 'The unique identifier of the account holder to which the grant is offered.',
      }),
    amount: AmountSchema.meta({
      description: 'The amount that would be paid out to the user for business financing.',
    }).exactOptional(),
    contractType: z
      .enum(['cashAdvance', 'loan'])
      .meta({
        description:
          'The contract type of the offer.\n\nPossible values:\n* **loan**\n* **cashAdvance**',
      })
      .exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The expiration date and time of the offer validity period.' })
      .exactOptional(),
    fee: GrantOfferFeeSchema.meta({
      description: 'Contains information about the fee that your user would pay for the grant.',
    }).exactOptional(),
    id: z.string().meta({ description: 'The unique identifier of the offer.' }).exactOptional(),
    repayment: RepaymentSchema.meta({
      description: 'Contains information about the repayment configuration of the grant.',
    }).exactOptional(),
    startsAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The starting date and time of the offer validity period.' })
      .exactOptional(),
  })
  .meta({ ref: 'GrantOffer' })

export type GrantOffer = z.infer<typeof GrantOfferSchema>

export const GrantOffersSchema = z
  .object({
    grantOffers: z
      .array(GrantOfferSchema)
      .meta({
        description: 'Contains a list of available offers for the specified account holder.',
      }),
  })
  .meta({ ref: 'GrantOffers' })

export type GrantOffers = z.infer<typeof GrantOffersSchema>

export const GrantsSchema = z
  .object({
    grants: z
      .array(GrantSchema)
      .meta({ description: 'Contains a list of the grants that the account holder has received.' }),
  })
  .meta({ ref: 'Grants' })

export type Grants = z.infer<typeof GrantsSchema>

export const HKLocalAccountIdentificationSchema = z
  .intersection(
    BankAccountIdentificationSchema,
    z.object({
      accountNumber: z
        .string()
        .min(9)
        .max(17)
        .meta({
          description:
            'The 9- to 17-digit bank account number, without separators or whitespace. Starts with the 3-digit branch code.',
        })
        .exactOptional(),
      clearingCode: z
        .string()
        .length(3)
        .meta({ description: 'The 3-digit clearing code, without separators or whitespace.' })
        .exactOptional(),
      type: z.string().default('hkLocal').meta({ description: '**hkLocal**' }).exactOptional(),
    }),
  )
  .meta({ ref: 'HKLocalAccountIdentification' })

export type HKLocalAccountIdentification = z.infer<typeof HKLocalAccountIdentificationSchema>

export const HULocalAccountIdentificationSchema = z
  .intersection(
    BankAccountIdentificationSchema,
    z.object({
      accountNumber: z
        .string()
        .length(24)
        .meta({
          description: 'The 24-digit bank account number, without separators or whitespace.',
        })
        .exactOptional(),
      type: z.string().default('huLocal').meta({ description: '**huLocal**' }).exactOptional(),
    }),
  )
  .meta({ ref: 'HULocalAccountIdentification' })

export type HULocalAccountIdentification = z.infer<typeof HULocalAccountIdentificationSchema>

export const IbanAccountIdentificationSchema = z
  .intersection(
    BankAccountIdentificationSchema,
    z.object({
      bic: z
        .string()
        .meta({ description: "The bank's 8- or 11-character BIC or SWIFT code." })
        .exactOptional(),
      iban: z
        .string()
        .meta({
          description:
            'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
        })
        .exactOptional(),
      type: z.string().default('iban').meta({ description: '**iban**' }).exactOptional(),
    }),
  )
  .meta({ ref: 'IbanAccountIdentification' })

export type IbanAccountIdentification = z.infer<typeof IbanAccountIdentificationSchema>

export const NOLocalAccountIdentificationSchema = z
  .intersection(
    BankAccountIdentificationSchema,
    z.object({
      accountNumber: z
        .string()
        .length(11)
        .meta({
          description: 'The 11-digit bank account number, without separators or whitespace.',
        })
        .exactOptional(),
      type: z.string().default('noLocal').meta({ description: '**noLocal**' }).exactOptional(),
    }),
  )
  .meta({ ref: 'NOLocalAccountIdentification' })

export type NOLocalAccountIdentification = z.infer<typeof NOLocalAccountIdentificationSchema>

export const NZLocalAccountIdentificationSchema = z
  .intersection(
    BankAccountIdentificationSchema,
    z.object({
      accountNumber: z
        .string()
        .min(15)
        .max(16)
        .meta({
          description:
            'The 15-16 digit bank account number. The first 2 digits are the bank number, the next 4 digits are the branch number, the next 7 digits are the account number, and the final 2-3 digits are the suffix.',
        })
        .exactOptional(),
      type: z.string().default('nzLocal').meta({ description: '**nzLocal**' }).exactOptional(),
    }),
  )
  .meta({ ref: 'NZLocalAccountIdentification' })

export type NZLocalAccountIdentification = z.infer<typeof NZLocalAccountIdentificationSchema>

export const NumberAndBicAccountIdentificationSchema = z
  .intersection(
    BankAccountIdentificationSchema,
    z.object({
      accountNumber: z
        .string()
        .max(34)
        .meta({
          description:
            'The bank account number, without separators or whitespace. The length and format depends on the bank or country.',
        })
        .exactOptional(),
      additionalBankIdentification: AdditionalBankIdentificationSchema.meta({
        description:
          'Additional identification codes of the bank. Some banks may require these identifiers for cross-border transfers.',
      }).exactOptional(),
      bic: z
        .string()
        .min(8)
        .max(11)
        .meta({ description: "The bank's 8- or 11-character BIC or SWIFT code." })
        .exactOptional(),
      type: z
        .string()
        .default('numberAndBic')
        .meta({ description: '**numberAndBic**' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'NumberAndBicAccountIdentification' })

export type NumberAndBicAccountIdentification = z.infer<
  typeof NumberAndBicAccountIdentificationSchema
>

export const PLLocalAccountIdentificationSchema = z
  .intersection(
    BankAccountIdentificationSchema,
    z.object({
      accountNumber: z
        .string()
        .length(26)
        .meta({
          description:
            'The 26-digit bank account number ([Numer rachunku](https://pl.wikipedia.org/wiki/Numer_Rachunku_Bankowego)), without separators or whitespace.',
        })
        .exactOptional(),
      type: z.string().default('plLocal').meta({ description: '**plLocal**' }).exactOptional(),
    }),
  )
  .meta({ ref: 'PLLocalAccountIdentification' })

export type PLLocalAccountIdentification = z.infer<typeof PLLocalAccountIdentificationSchema>

export const SELocalAccountIdentificationSchema = z
  .intersection(
    BankAccountIdentificationSchema,
    z.object({
      accountNumber: z
        .string()
        .min(7)
        .max(10)
        .meta({
          description:
            'The 7- to 10-digit bank account number ([Bankkontonummer](https://sv.wikipedia.org/wiki/Bankkonto)), without the clearing number, separators, or whitespace.',
        })
        .exactOptional(),
      clearingNumber: z
        .string()
        .min(4)
        .max(5)
        .meta({
          description:
            'The 4- to 5-digit clearing number ([Clearingnummer](https://sv.wikipedia.org/wiki/Clearingnummer)), without separators or whitespace.',
        })
        .exactOptional(),
      type: z.string().default('seLocal').meta({ description: '**seLocal**' }).exactOptional(),
    }),
  )
  .meta({ ref: 'SELocalAccountIdentification' })

export type SELocalAccountIdentification = z.infer<typeof SELocalAccountIdentificationSchema>

export const SGLocalAccountIdentificationSchema = z
  .intersection(
    BankAccountIdentificationSchema,
    z.object({
      accountNumber: z
        .string()
        .min(4)
        .max(19)
        .meta({
          description: 'The 4- to 19-digit bank account number, without separators or whitespace.',
        })
        .exactOptional(),
      bic: z
        .string()
        .min(8)
        .max(11)
        .meta({ description: "The bank's 8- or 11-character BIC or SWIFT code." })
        .exactOptional(),
      type: z.string().default('sgLocal').meta({ description: '**sgLocal**' }).exactOptional(),
    }),
  )
  .meta({ ref: 'SGLocalAccountIdentification' })

export type SGLocalAccountIdentification = z.infer<typeof SGLocalAccountIdentificationSchema>

export const UKLocalAccountIdentificationSchema = z
  .intersection(
    BankAccountIdentificationSchema,
    z.object({
      accountNumber: z
        .string()
        .length(8)
        .meta({ description: 'The 8-digit bank account number, without separators or whitespace.' })
        .exactOptional(),
      sortCode: z
        .string()
        .length(6)
        .meta({
          description:
            'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
        })
        .exactOptional(),
      type: z.string().default('ukLocal').meta({ description: '**ukLocal**' }).exactOptional(),
    }),
  )
  .meta({ ref: 'UKLocalAccountIdentification' })

export type UKLocalAccountIdentification = z.infer<typeof UKLocalAccountIdentificationSchema>

export const USLocalBankAccountTypeSchema = z
  .enum(['checking', 'savings'])
  .meta({ ref: 'USLocalBankAccountType' })

export type USLocalBankAccountType = z.infer<typeof USLocalBankAccountTypeSchema>

export const USLocalAccountIdentificationSchema = z
  .intersection(
    BankAccountIdentificationSchema,
    z.object({
      accountNumber: z
        .string()
        .min(2)
        .max(18)
        .meta({ description: 'The bank account number, without separators or whitespace.' })
        .exactOptional(),
      accountType: USLocalBankAccountTypeSchema.default('checking')
        .meta({
          description:
            'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
        })
        .exactOptional(),
      routingNumber: z
        .string()
        .length(9)
        .meta({
          description:
            'The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
        })
        .exactOptional(),
      type: z.string().default('usLocal').meta({ description: '**usLocal**' }).exactOptional(),
    }),
  )
  .meta({ ref: 'USLocalAccountIdentification' })

export type USLocalAccountIdentification = z.infer<typeof USLocalAccountIdentificationSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
