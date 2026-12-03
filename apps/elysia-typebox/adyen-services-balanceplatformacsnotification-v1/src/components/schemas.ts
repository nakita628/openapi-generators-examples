import { t } from 'elysia'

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

export const AuthenticationDecisionSchema = t.Object(
  {
    status: t.UnionEnum(['proceed', 'refused'], {
      description:
        'The status of the authentication. \n\nPossible values: \n\n* **refused** \n\n* **proceed** \n\nFor more information, refer to [Authenticate cardholders using the Authentication SDK](https://docs.adyen.com/issuing/3d-secure/oob-auth-sdk/authenticate-cardholders/).',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const ChallengeInfoSchema = t.Object(
  {
    challengeCancel: t.Optional(
      t.UnionEnum(['00', '01', '02', '03', '04', '05', '06', '07', '08'], {
        description:
          'Indicator informing the Access Control Server (ACS) and the Directory Server (DS) that the authentication has been cancelled. Possible values:\n* **00**: Data element is absent or value has been sent back with the key `challengeCancel`.\n* **01**: Cardholder selected **Cancel**.\n* **02**: 3DS Requestor cancelled Authentication.\n* **03**: Transaction abandoned.\n* **04**: Transaction timed out at ACS — other timeouts.\n* **05**: Transaction timed out at ACS — first CReq not received by ACS.\n* **06**: Transaction error.\n* **07**: Unknown.\n* **08**: Transaction time out at SDK.',
        default: undefined,
      }),
    ),
    flow: t.UnionEnum(
      [
        'PWD_OTP_PHONE_FL',
        'PWD_OTP_EMAIL_FL',
        'OOB_TRIGGER_FL',
        'OTP_PHONE_FL',
        'PASSKEY_TRIGGER_FL',
      ],
      {
        description:
          'The flow used in the challenge. Possible values:\n\n* **PWD_OTP_PHONE_FL**: one-time password (OTP) flow via SMS\n* **PWD_OTP_EMAIL_FL**: one-time password (OTP) flow via email\n* **OOB_TRIGGER_FL**: out-of-band (OOB) flow\n* **OTP_PHONE_FL**: one-time password (OTP) flow via SMS with no passcode\n* **PASSKEY_TRIGGER_FL**: passkey flow',
        default: undefined,
      },
    ),
    lastInteraction: t.Date({ description: 'The last time of interaction with the challenge.' }),
    phoneNumber: t.Optional(
      t.String({ description: 'The last four digits of the phone number used in the challenge.' }),
    ),
    resends: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of times the one-time password (OTP) was resent during the challenge.',
      }),
    ),
    retries: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of retries used in the challenge.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AuthenticationInfoSchema = t.Object(
  {
    acsTransId: t.String({
      description:
        'Universally unique transaction identifier assigned by the Access Control Server (ACS) to identify a single transaction.',
    }),
    challenge: t.Optional(ChallengeInfoSchema),
    challengeIndicator: t.UnionEnum(['01', '02', '03', '04', '05', '07', '08', '09', '80', '82'], {
      description:
        'Specifies a preference for receiving a challenge. Possible values:\n\n* **01**: No preference\n* **02**: No challenge requested\n* **03**: Challenge requested (preference)\n* **04**: Challenge requested (mandate)\n* **05**: No challenge requested (transactional risk analysis is already performed)\n* **07**: No challenge requested (SCA is already performed)\n* **08**: No challenge requested (trusted beneficiaries exemption of no challenge required)\n* **09**: Challenge requested (trusted beneficiaries prompt requested if challenge required)\n* **80**: No challenge requested (secure corporate payment with Mastercard)\n* **82**: No challenge requested (secure corporate payment with Visa)\n',
      default: undefined,
    }),
    createdAt: t.Date({
      description:
        'Date and time in UTC of the cardholder authentication. \n\n[ISO 8601](https://www.w3.org/TR/NOTE-datetime) format: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
    }),
    deviceChannel: t.UnionEnum(['app', 'browser', 'ThreeDSRequestorInitiated'], {
      description:
        'Indicates the type of channel interface being used to initiate the transaction. Possible values:\n\n* **app**\n* **browser**\n* **3DSRequestorInitiated** (initiated by a merchant when the cardholder is not available)',
      default: undefined,
    }),
    dsTransID: t.String({
      description:
        'Universally unique transaction identifier assigned by the DS (card scheme) to identify a single transaction.',
    }),
    exemptionIndicator: t.Optional(
      t.UnionEnum(
        [
          'lowValue',
          'secureCorporate',
          'trustedBeneficiary',
          'transactionRiskAnalysis',
          'acquirerExemption',
          'noExemptionApplied',
          'visaDAFExemption',
        ],
        {
          description:
            'Indicates the exemption type that was applied to the authentication by the issuer, if exemption applied. Possible values:\n\n* **lowValue**\n* **secureCorporate**\n* **trustedBeneficiary**\n* **transactionRiskAnalysis**\n* **acquirerExemption**\n* **noExemptionApplied**\n* **visaDAFExemption**\n',
          default: undefined,
        },
      ),
    ),
    inPSD2Scope: t.Boolean({ description: 'Indicates if the purchase was in the PSD2 scope.' }),
    messageCategory: t.UnionEnum(['payment', 'nonPayment'], {
      description:
        'Identifies the category of the message for a specific use case. Possible values:\n\n* **payment**\n* **nonPayment**',
      default: undefined,
    }),
    messageVersion: t.String({
      description: 'The `messageVersion` value as defined in the 3D Secure 2 specification.',
    }),
    riskScore: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Risk score calculated from the transaction rules.',
      }),
    ),
    threeDSServerTransID: t.String({
      description: 'The `threeDSServerTransID` value as defined in the 3D Secure 2 specification.',
    }),
    transStatus: t.UnionEnum(['Y', 'N', 'R', 'I', 'U'], {
      description:
        'The `transStatus` value as defined in the 3D Secure 2 specification. Possible values:\n\n* **Y**: Authentication / Account verification successful.\n* **N**: Not Authenticated / Account not verified. Transaction denied.\n* **U**: Authentication / Account verification could not be performed.\n* **I**: Informational Only / 3D Secure Requestor challenge preference acknowledged.\n* **R**: Authentication / Account verification rejected by the Issuer.\n',
      default: undefined,
    }),
    transStatusReason: t.Optional(
      t.UnionEnum(
        [
          '01',
          '02',
          '03',
          '04',
          '05',
          '06',
          '07',
          '08',
          '09',
          '10',
          '11',
          '12',
          '13',
          '14',
          '15',
          '16',
          '17',
          '18',
          '19',
          '20',
          '21',
          '22',
          '23',
          '24',
          '25',
          '26',
          '80',
          '81',
          '82',
          '83',
          '84',
          '85',
          '86',
          '87',
          '88',
        ],
        {
          description:
            'Provides information on why the `transStatus` field has the specified value. For possible values, refer to [our docs](https://docs.adyen.com/online-payments/3d-secure/api-reference#possible-transstatusreason-values).',
          default: undefined,
        },
      ),
    ),
    type: t.UnionEnum(['frictionless', 'challenge'], {
      description:
        'The type of authentication performed. Possible values:\n\n* **frictionless**\n* **challenge**',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const PurchaseInfoSchema = t.Object(
  {
    date: t.String({ description: 'The date of the purchase.' }),
    merchantName: t.String({
      description: 'The name of the business that the cardholder purchased from.',
    }),
    originalAmount: AmountSchema,
  },
  { additionalProperties: false },
)

export const AuthenticationNotificationDataSchema = t.Object(
  {
    authentication: AuthenticationInfoSchema,
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    id: t.String({ description: 'The unique identifier of the authentication.' }),
    paymentInstrumentId: t.String({
      description:
        'The unique identifier of the payment instrument that was used for the authentication.',
    }),
    purchase: PurchaseInfoSchema,
    status: t.UnionEnum(['authenticated', 'rejected', 'error'], {
      description:
        'Outcome of the authentication.\nAllowed values:\n* authenticated\n* rejected\n* error',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const AuthenticationNotificationRequestSchema = t.Object(
  {
    data: AuthenticationNotificationDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.Literal('balancePlatform.authentication.created', {
      description: 'Type of notification.',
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

export const PurchaseSchema = t.Object(
  {
    date: t.Date({ description: 'The time of the purchase.' }),
    merchantName: t.String({ description: 'The name of the merchant.' }),
    originalAmount: AmountSchema,
  },
  { additionalProperties: false },
)

export const RelayedAuthenticationRequestSchema = t.Object(
  {
    environment: t.String({
      description:
        'The environment from which the webhook originated.\nPossible values: **test**, **live**.\n',
    }),
    id: t.String({ description: 'The unique identifier of the challenge.' }),
    paymentInstrumentId: t.String({
      description:
        'The unique identifier of the [payment instrument](https://docs.adyen.com/api-explorer/balanceplatform/latest/get/paymentInstruments/_id_) used for the purchase.',
    }),
    purchase: PurchaseSchema,
    threeDSRequestorAppURL: t.Optional(
      t.String({
        description:
          "URL for auto-switching to the threeDS Requestor App. If not present, the threeDS Requestor App doesn't support auto-switching.",
      }),
    ),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.Literal('balancePlatform.authentication.relayed', {
      description: 'Type of notification.',
    }),
  },
  { additionalProperties: false },
)

export const RelayedAuthenticationResponseSchema = t.Object(
  { authenticationDecision: AuthenticationDecisionSchema },
  { additionalProperties: false },
)

export const ResourceSchema = t.Object(
  {
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    creationDate: t.Optional(
      t.Date({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the resource.' })),
  },
  { additionalProperties: false },
)

export const ServiceErrorSchema = t.Object(
  {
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
  },
  { additionalProperties: false },
)
