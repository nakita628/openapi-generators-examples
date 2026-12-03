import { t } from 'elysia'

export const ActionSchema = t.Object(
  {
    actionCode: t.String({
      description: 'The code identifying the action that needs to be completed.',
    }),
    resolved: t.Boolean({
      description: 'Indicates whether this action has been successfully completed.',
    }),
  },
  { additionalProperties: false },
)

export const AmountSchema = t.Object(
  {
    currency: t.String({
      minLength: 3,
      maxLength: 3,
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
    value: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
  },
  { additionalProperties: false },
)

export const BalanceSchema = t.Object(
  {
    currency: t.String({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    }),
    fee: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The amount of the grant fee.',
    }),
    principal: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The grant amount that is paid out to the user for business financing.',
    }),
    total: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The total amount of the grant that the user must repay. It is the sum of the fee amount and the principal amount.',
    }),
  },
  { additionalProperties: false },
)

export const BalancePlatformNotificationResponseSchema = t.Object(
  {
    notificationResponse: t.Optional(
      t.String({
        description:
          'Respond with any **2xx** HTTP status code to [accept the webhook](https://docs.adyen.com/development-resources/webhooks/#accept-webhooks).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RepaymentTermSchema = t.Object(
  {
    estimatedDays: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The estimated duration of the repayment term, in days.',
    }),
    maximumDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum duration of the repayment term, in days. Only applies when `contractType` is **loan**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const DynamicOfferRepaymentSchema = t.Object(
  { term: RepaymentTermSchema },
  { additionalProperties: false },
)

export const DynamicOfferSchema = t.Object(
  {
    accountHolderId: t.String({
      description: 'The unique identifier of the account holder that the dynamic offer is for.',
    }),
    contractType: t.UnionEnum(['cashAdvance', 'loan'], {
      description:
        'The contract type of the offer.\n\nPossible values:\n* **loan**\n* **cashAdvance**',
      default: undefined,
    }),
    expiresAt: t.Date({
      description: 'The expiration date and time of the offer validity period.',
    }),
    financingType: t.UnionEnum(['businessFinancing', 'hardwareFinancing'], {
      description:
        'The type of financing that the offer is for.\n\nPossible values: **businessFinancing**.',
      default: undefined,
    }),
    id: t.String({ description: 'The unique identifier of the dynamic offer.' }),
    maximumAmount: AmountSchema,
    minimumAmount: AmountSchema,
    repayment: DynamicOfferRepaymentSchema,
    startsAt: t.Date({ description: 'The starting date and time of the offer validity period.' }),
  },
  { additionalProperties: false },
)

export const GrantCounterpartySchema = t.Object(
  {
    accountHolderId: t.Optional(
      t.String({
        description: 'The unique identifier of the account holder that receives the grant.',
      }),
    ),
    balanceAccountId: t.Optional(
      t.String({
        description:
          'The unique identifier of the balance account where the funds are disbursed. The balance account must belong to the specified account holder.',
      }),
    ),
    transferInstrumentId: t.Optional(
      t.String({
        description:
          'The unique identifier of the transfer instrument where the funds are disbursed. The transfer instrument must belong to the legal entity of the specified account holder.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const StatusSchema = t.Object(
  {
    actions: t.Optional(
      t.Array(ActionSchema, {
        description: 'A list of actions that need to be completed to proceed with the grant. ',
      }),
    ),
    code: t.UnionEnum(
      [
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
      ],
      {
        description:
          'The code for the status of the grant. Possible values:\n- **Pending**\n- **Active**\n- **Repaid**\n- **WrittenOff**\n- **Failed**\n- **Revoked**\n- **Requested**\n- **Reviewing**\n- **Approved**\n- **Rejected**\n- **Cancelled**',
        default: undefined,
      },
    ),
  },
  { additionalProperties: false },
)

export const GrantSchema = t.Object(
  {
    balances: BalanceSchema,
    counterparty: t.Optional(GrantCounterpartySchema),
    grantAccountId: t.String({
      description: 'The unique identifier of the grant account that tracks this grant.',
    }),
    grantOfferId: t.String({
      description:
        'The unique identifier of the selected offer. Adyen uses the details of the selected offer to create a grant.',
    }),
    id: t.String({ description: 'The unique identifier of the grant reference.' }),
    status: StatusSchema,
  },
  { additionalProperties: false },
)

export const GrantInfoCounterpartySchema = t.Object(
  {
    balanceAccountId: t.Optional(
      t.String({
        description:
          'The unique identifier of the balance account where the funds are disbursed. The balance account must belong to the specified account holder.',
      }),
    ),
    transferInstrumentId: t.Optional(
      t.String({
        description:
          'The unique identifier of the transfer instrument where the funds are disbursed. The transfer instrument must belong to the legal entity of the specified account holder.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const GrantOfferFeeSchema = t.Object(
  {
    amount: AmountSchema,
    aprBasisPoints: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Annual Percentage Rate (APR) of the offer. The percentage is expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ThresholdRepaymentSchema = t.Object(
  { amount: AmountSchema },
  { additionalProperties: false },
)

export const RepaymentSchema = t.Object(
  {
    basisPoints: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "The percentage of your user's incoming net volume that is deducted for repaying the grant. The percentage expressed in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).",
    }),
    term: t.Optional(RepaymentTermSchema),
    threshold: t.Optional(ThresholdRepaymentSchema),
  },
  { additionalProperties: false },
)

export const GrantOfferSchema = t.Object(
  {
    accountHolderId: t.String({
      description: 'The unique identifier of the account holder to which the grant is offered.',
    }),
    amount: t.Optional(AmountSchema),
    contractType: t.Optional(
      t.UnionEnum(['cashAdvance', 'loan'], {
        description:
          'The contract type of the offer.\n\nPossible values:\n* **loan**\n* **cashAdvance**',
        default: undefined,
      }),
    ),
    expiresAt: t.Optional(
      t.Date({ description: 'The expiration date and time of the offer validity period.' }),
    ),
    fee: t.Optional(GrantOfferFeeSchema),
    id: t.Optional(t.String({ description: 'The unique identifier of the offer.' })),
    repayment: t.Optional(RepaymentSchema),
    startsAt: t.Optional(
      t.Date({ description: 'The starting date and time of the offer validity period.' }),
    ),
  },
  { additionalProperties: false },
)
