import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const LinkSchema = z.object({ href: z.string().meta({ description: 'The link URL.' }) })

export type Link = z.infer<typeof LinkSchema>

export const SelfLinkSchema = LinkSchema

export type SelfLink = z.infer<typeof SelfLinkSchema>

export const OnBoardingUrlLinkSchema = LinkSchema

export type OnBoardingUrlLink = z.infer<typeof OnBoardingUrlLinkSchema>

export const DynamicIpnLinkSchema = LinkSchema

export type DynamicIpnLink = z.infer<typeof DynamicIpnLinkSchema>

export const StaticIpnLinkSchema = LinkSchema

export type StaticIpnLink = z.infer<typeof StaticIpnLinkSchema>

export const AcquirerNameSchema = z
  .enum([
    'Adyen',
    'Alipay',
    'AIB',
    'Airpay',
    'ApcoPay',
    'AsiaPaymentGateway',
    'AstroPay Card',
    'Ipay Options',
    'B+S',
    'Bambora',
    'BitPay',
    'Bank of America',
    'Bank of Moscow',
    'Bank of Rebilly',
    'Bank One',
    'BMO Harris Bank',
    'Borgun',
    'BraintreePayments',
    'Cardknox',
    'CASHlib',
    'CashToCode',
    'Catalunya Caixa',
    'CCAvenue',
    'Chase',
    'ChinaUnionPay',
    'CIM',
    'Circle',
    'Citadel',
    'Clearhaus',
    'CODVoucher',
    'CoinPayments',
    'Conekta',
    'Coppr',
    'Credorax',
    'Cryptonator',
    'CyberSource',
    'dLocal',
    'Dragonphoenix',
    'EBANX',
    'ecoPayz',
    'EcorePay',
    'Elavon',
    'EMS',
    'EPG',
    'Euteller',
    'eZeeWallet',
    'ezyEFT',
    'Fifth Third Bank',
    'Finrax',
    'First Data Buypass',
    'First Data Nashville',
    'First Data North',
    'First Data Omaha',
    'FinTecSystems',
    'Flexepin',
    'Forte',
    'FundSend',
    'Gigadat',
    'Global East',
    'Gooney',
    'Gpaysafe',
    'Heartland',
    'HiPay',
    'HSBC',
    'iCanPay',
    'ICEPAY',
    'iCheque',
    'Ilixium',
    'Ingenico',
    'INOVAPAY',
    'Intuit',
    'Jeton',
    'Khelocard',
    'Konnektive',
    'loonie',
    'LPG',
    'Masapay',
    'Merrick',
    'Mission Valley Bank',
    'MiFinity',
    'Moneris',
    'MuchBetter',
    'MyFatoorah',
    'NATWEST',
    'Neosurf',
    'Netbanking',
    'Neteller',
    'NinjaWallet',
    'NMI',
    'NuaPay',
    'OchaPay',
    'Onlineueberweisen',
    'OnRamp',
    'Other',
    'Panamerican',
    'Panda Bank',
    'Paramount',
    'ParamountEft',
    'ParamountInterac',
    'Pay4fun',
    'PayCash',
    'PayClub',
    'PaymentAsia',
    'PaymenTechnologies',
    'PaymentsOS',
    'Paymero',
    'Paynetics',
    'PayPal',
    'Payr',
    'PayTabs',
    'PayULatam',
    'Payvision',
    'Piastrix',
    'Peoples Trust Company',
    'PostFinance',
    'Privatbank',
    'Prosa',
    'QQPay',
    'Rapyd',
    'RBC',
    'RBS WorldPay',
    'RealTime',
    'Rotessa',
    'SaltarPay',
    'SecureTrading',
    'SecurionPay',
    'Skrill',
    'SmartInvoice',
    'SMSVoucher',
    'Sofort',
    'SparkPay',
    'State Bank of Mauritius',
    'Stripe',
    'TBI',
    'TestProcessor',
    'ToditoCash',
    'Trustly',
    'TrustPay',
    'TrustsPay',
    'TSYS',
    'TWINT',
    'UPayCard',
    'Vantiv',
    'VCreditos',
    'VoicePay',
    'Wallet88',
    'WeChat Pay',
    'Wells Fargo',
    'Wing Hang Bank',
    'Wirecard',
    'WorldPay',
    'XPay',
    'Zimpler',
    'Zotapay',
  ])
  .meta({ description: 'The acquirer name.' })

export type AcquirerName = z.infer<typeof AcquirerNameSchema>

export const ServerTimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'Read-only timestamp, automatically assigned on back-end.', readOnly: true })

export type ServerTimestamp = z.infer<typeof ServerTimestampSchema>

export const DigitalWalletsSchema = z
  .object({
    applePay: z
      .object({
        isEnabled: z
          .boolean()
          .default(false)
          .meta({ description: 'Set true if Apple Pay is enabled.' }),
      })
      .meta({
        description: 'The Apple Pay digital wallet configuration. Skip if not using Apple Pay.',
      })
      .exactOptional(),
    googlePay: z
      .object({
        isEnabled: z
          .boolean()
          .default(false)
          .meta({ description: 'Set true if Google Pay is enabled.' }),
        merchantName: z
          .string()
          .meta({
            description: 'The merchant name in Google Pay. Leave blank if using FramePay.',
            examples: ['Test Merchant'],
          })
          .exactOptional(),
        merchantOrigin: z
          .string()
          .meta({
            description:
              'The merchant origin in Google Pay. The fully qualified domain name. Leave blank if using FramePay.',
            examples: ['www.example.com'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The Google Pay™ digital wallet configuration. Skip if not using Google Pay™.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configure which digital wallets are enabled.' })

export type DigitalWallets = z.infer<typeof DigitalWalletsSchema>

export const GatewayNameSchema = z
  .enum([
    'A1Gateway',
    'Adyen',
    'Airpay',
    'AmexVPC',
    'ApcoPay',
    'AsiaPaymentGateway',
    'AstroPayCard',
    'AuthorizeNet',
    'Bambora',
    'BitPay',
    'BlueSnap',
    'BraintreePayments',
    'Cardknox',
    'Cashflows',
    'CASHlib',
    'CashToCode',
    'CauriPayment',
    'Cayan',
    'CCAvenue',
    'Chase',
    'Circle',
    'Citadel',
    'Clearhaus',
    'CODVoucher',
    'CoinPayments',
    'Conekta',
    'Coppr',
    'Credorax',
    'Cryptonator',
    'CyberSource',
    'DataCash',
    'Dengi',
    'Dragonphoenix',
    'Directa24',
    'dLocal',
    'EBANX',
    'ecoPayz',
    'EcorePay',
    'Elavon',
    'Euteller',
    'eMerchantPay',
    'EMS',
    'EPG',
    'EPro',
    'eZeeWallet',
    'ezyEFT',
    'Finrax',
    'Flexepin',
    'FinTecSystems',
    'FundSend',
    'Forte',
    'GET',
    'Gigadat',
    'GlobalOnePay',
    'Gooney',
    'Gpaysafe',
    'Greenbox',
    'HiPay',
    'iCanPay',
    'ICEPAY',
    'iCheque',
    'iDebit',
    'Ilixium',
    'Ingenico',
    'INOVAPAY',
    'Inovio',
    'Intuit',
    'InstaDebit',
    'IpayOptions',
    'JetPay',
    'Jeton',
    'Khelocard',
    'Konnektive',
    'loonie',
    'LPG',
    'MiFinity',
    'Moneris',
    'MtaPay',
    'MuchBetter',
    'MyFatoorah',
    'Neosurf',
    'Netbanking',
    'Neteller',
    'NGenius',
    'NinjaWallet',
    'NMI',
    'NuaPay',
    'OchaPay',
    'Onlineueberweisen',
    'OnRamp',
    'Pagsmile',
    'Panamerican',
    'ParamountEft',
    'ParamountInterac',
    'PandaGateway',
    'Pay4Fun',
    'PayCash',
    'PayClub',
    'Payeezy',
    'Payflow',
    'PaymentAsia',
    'PaymenTechnologies',
    'PaymentsOS',
    'Paymero',
    'PayPal',
    'Payr',
    'Paysafe',
    'Paysafecash',
    'PayTabs',
    'PayULatam',
    'Payvision',
    'Piastrix',
    'Plugnpay',
    'PostFinance',
    'Prosa',
    'Rapyd',
    'Realex',
    'Realtime',
    'Redsys',
    'Rotessa',
    'RPN',
    'SaltarPay',
    'Sagepay',
    'SeamlessChex',
    'SecureTrading',
    'SecurionPay',
    'Skrill',
    'SmartInvoice',
    'SMSVoucher',
    'Sofort',
    'SparkPay',
    'StaticGateway',
    'Stripe',
    'TestProcessor',
    'ToditoCash',
    'TrustPay',
    'TrustsPay',
    'Trustly',
    'TWINT',
    'UPayCard',
    'USAePay',
    'VantivLitle',
    'vegaaH',
    'VCreditos',
    'Wallet88',
    'Walpay',
    'Wirecard',
    'WorldlineAtosFrankfurt',
    'Worldpay',
    'XPay',
    'Zimpler',
    'Zotapay',
  ])
  .meta({ description: 'The payment gateway name.' })

export type GatewayName = z.infer<typeof GatewayNameSchema>

export const ResourceIdSchema = z
  .string()
  .max(50)
  .meta({
    description: 'The resource ID. Defaults to UUID v4.',
    examples: ['4f6cf35x-2c4y-483z-a0a9-158621f77a21'],
  })

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const PaymentMethodSchema = z
  .enum([
    'payment-card',
    'ach',
    'cash',
    'check',
    'paypal',
    'AdvCash',
    'Airpay',
    'Alfa-click',
    'Alipay',
    'Apple Pay',
    'AstroPay Card',
    'AstroPay-GO',
    'bank-transfer',
    'bank-transfer-2',
    'bank-transfer-3',
    'bank-transfer-4',
    'bank-transfer-5',
    'bank-transfer-6',
    'bank-transfer-7',
    'bank-transfer-8',
    'bank-transfer-9',
    'Beeline',
    'Belfius-direct-net',
    'bitcoin',
    'Boleto',
    'Boleto-2',
    'Boleto-3',
    'cash-deposit',
    'CASHlib',
    'CashToCode',
    'CCAvenue',
    'China UnionPay',
    'CODVoucher',
    'Conekta-oxxo',
    'Conekta-spei',
    'cryptocurrency',
    'Cupon-de-pagos',
    'CyberSource',
    'domestic-cards',
    'echeck',
    'ecoPayz',
    'ecoVoucher',
    'EPS',
    'ePay.bg',
    'Ethereum',
    'e-wallet',
    'ezyEFT',
    'eZeeWallet',
    'Flexepin',
    'Giropay',
    'Google Pay',
    'Gpaysafe',
    'iDebit',
    'iDEAL',
    'ING-homepay',
    'INOVAPAY-pin',
    'INOVAPAY-wallet',
    'InstaDebit',
    'instant-bank-transfer',
    'Interac-online',
    'Interac-eTransfer',
    'Interac-express-connect',
    'Interac',
    'invoice',
    'iWallet',
    'Jeton',
    'jpay',
    'Khelocard',
    'Klarna',
    'Litecoin',
    'loonie',
    'LPG-online',
    'LPG-payment-card',
    'Megafon',
    'MiFinity-eWallet',
    'miscellaneous',
    'Bancontact',
    'MTS',
    'MuchBetter',
    'MyFatoorah',
    'Neosurf',
    'Netbanking',
    'Neteller',
    'Nordea-Solo',
    'OchaPay',
    'online-bank-transfer',
    'Onlineueberweisen',
    'oriental-wallet',
    'OXXO',
    'Pagsmile-lottery',
    'Pagsmile-deposit-express',
    'PayCash',
    'Payeer',
    'PaymentAsia-crypto',
    'Paysafecard',
    'PayTabs',
    'Pay4Fun',
    'Paymero',
    'Paymero-QR',
    'PayULatam',
    'Perfect-money',
    'Piastrix',
    'PIX',
    'PinPay',
    'phone',
    'PhonePe',
    'POLi',
    'PostFinance-card',
    'PostFinance-e-finance',
    'Przelewy24',
    'QIWI',
    'QQPay',
    'Resurs',
    'SEPA',
    'Siirto',
    'Skrill',
    'Skrill Rapid Transfer',
    'SMSVoucher',
    'Sofort',
    'SparkPay',
    'swift-dbt',
    'Tele2',
    'Terminaly-RF',
    'Tether',
    'ToditoCash-card',
    'Trustly',
    'TWINT',
    'UniCrypt',
    'UPayCard',
    'UPI',
    'VCreditos',
    'VenusPoint',
    'voucher',
    'voucher-2',
    'voucher-3',
    'voucher-4',
    'Webmoney',
    'Webpay',
    'Webpay-2',
    'Webpay Card',
    'WeChat Pay',
    'XPay-P2P',
    'XPay-QR',
    'Yandex-money',
    'Zotapay',
    'Zimpler',
  ])
  .meta({ description: 'The payment method.' })

export type PaymentMethod = z.infer<typeof PaymentMethodSchema>

export const PaymentCardBrandSchema = z
  .enum([
    'Visa',
    'MasterCard',
    'American Express',
    'Discover',
    'Maestro',
    'Solo',
    'Electron',
    'JCB',
    'Voyager',
    'Diners Club',
    'Switch',
    'Laser',
    'China UnionPay',
    'AstroPay Card',
  ])
  .meta({ description: 'Payment Card brand.' })

export type PaymentCardBrand = z.infer<typeof PaymentCardBrandSchema>

export const GatewayAccountSchema = z.object({
  _links: z
    .array(
      z.union([SelfLinkSchema, OnBoardingUrlLinkSchema, DynamicIpnLinkSchema, StaticIpnLinkSchema]),
    )
    .min(1)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  acceptedCurrencies: z
    .array(z.string())
    .meta({ description: 'Accepted currencies (array of the currency three letter codes).' }),
  acquirerName: AcquirerNameSchema.default('Other').exactOptional(),
  additionalFilters: z
    .string()
    .meta({
      description:
        "The additional filters are used to determine whether the gateway account can be selected for the transaction to be processed.\nFor example, the filter may put a maximum amount value. If the transaction is above that amount, this gateway account wouldn't be used.\nThis follows our standard filter format.\n",
      examples: ['amount:1..100;bin:411111,444433'],
    })
    .exactOptional(),
  approvalWindowTtl: z
    .int()
    .min(300)
    .max(16777215)
    .default(3600)
    .meta({
      description:
        'The time window (in seconds) allotted for approving an offsite transaction before it is automatically `abandoned`.',
    })
    .exactOptional(),
  cityField: z
    .string()
    .meta({ description: "The gateway account's city field (also known as line 2 descriptor)." })
    .exactOptional(),
  createdTime: ServerTimestampSchema.meta({
    description: 'Gateway Account created time.',
  }).exactOptional(),
  dccForceCurrency: z
    .string()
    .meta({
      description:
        'Force dynamic currency conversion to the specified currency on each sale.\nLeave it empty to disable force DCC.\n',
    })
    .exactOptional(),
  dccMarkup: z
    .int()
    .min(-10000)
    .max(10000)
    .meta({ description: 'Dynamic currency conversion markup in basis points.' })
    .exactOptional(),
  descriptor: z.string().meta({ description: "The gateway account's descriptor." }).exactOptional(),
  digitalWallets: DigitalWalletsSchema.exactOptional(),
  dynamicDescriptor: z
    .boolean()
    .default(false)
    .meta({ description: 'True, if Gateway Account allows dynamic descriptor.' })
    .exactOptional(),
  excludedDccQuoteCurrencies: z
    .array(z.string())
    .meta({ description: 'Excluded Dynamic Currency Conversion Quote Currencies.' })
    .exactOptional(),
  gatewayName: GatewayNameSchema,
  id: ResourceIdSchema.meta({
    description: 'The gateway identifier string.',
    readOnly: true,
  }).exactOptional(),
  isDown: z
    .boolean()
    .meta({ description: 'True if gateway is currently in downtime period.', readOnly: true })
    .exactOptional(),
  merchantCategoryCode: z
    .string()
    .regex(/^[0-9]{4}$/)
    .default('0000')
    .meta({ description: "The gateway account's merchant category code." })
    .exactOptional(),
  method: PaymentMethodSchema,
  monthlyLimit: z.number().min(0).meta({ description: 'Monthly Limit.' }).exactOptional(),
  organizationId: ResourceIdSchema.meta({
    description: 'Organization ID.',
    deprecated: true,
    readOnly: true,
  }).exactOptional(),
  paymentCardSchemes: z
    .array(PaymentCardBrandSchema)
    .meta({ description: 'Accepted payment card brands.' })
    .exactOptional(),
  reconciliationWindowEnabled: z
    .boolean()
    .default(false)
    .meta({
      description:
        'If a transaction is not reconciled within the `reconciliationWindowTtl` time, then the transaction is marked as `abandoned`.',
    })
    .exactOptional(),
  reconciliationWindowTtl: z
    .int()
    .min(300)
    .max(16777215)
    .meta({
      description:
        'The time window (in seconds) allotted for a reconciliation to occur. If it is not reconciled in that time, then the transaction is marked as `abandoned`.',
    })
    .exactOptional(),
  status: z
    .enum(['active', 'inactive', 'pending', 'closed'])
    .meta({ description: "The gateway account's status.", readOnly: true })
    .exactOptional(),
  sticky: z
    .boolean()
    .default(true)
    .meta({
      description:
        'Customer\'s payment instrument will "stick" to the gateway account for future transactions when enabled.',
    })
    .exactOptional(),
  threeDSecure: z
    .boolean()
    .default(false)
    .meta({ description: 'True, if Gateway Account allows 3DSecure.' })
    .exactOptional(),
  timeout: z
    .int()
    .min(10)
    .max(120)
    .nullable()
    .meta({ description: 'Gateway Account request timeout in seconds.' })
    .exactOptional(),
  token: z
    .string()
    .meta({
      description: 'Gateway Account token.',
      examples: ['TwiX3f92k4AiBE27BzTbQ38hHjicBz_w'],
      readOnly: true,
    })
    .exactOptional(),
  updatedTime: ServerTimestampSchema.meta({
    description: 'Gateway Account updated time.',
  }).exactOptional(),
})

export type GatewayAccount = z.infer<typeof GatewayAccountSchema>

export const ThreeDSecureServerNameSchema = z
  .enum([
    'Payvision3dsServer',
    'Wirecard3dsServer',
    'Ilixium3dsServer',
    'DataCash3dsServer',
    'Paysafe3dsServer',
    'Ingenico3dsServer',
    'CardinalCommerce3dsServer',
    'Paay3dsServer',
    'Panamerican3dsServer',
    'eMerchantPay3dsServer',
    'SecureTrading3dsServer',
    'Clearhaus3dsServer',
    'Other',
    'ThreeDSecureIO3dsServer',
    'WorldlineAtosFrankfurt3dsServer',
    'Piastrix3dsServer',
    'NGenius3dsServer',
    'Stripe3dsServer',
  ])
  .meta({ description: 'The Merchant plug-in Name.' })

export type ThreeDSecureServerName = z.infer<typeof ThreeDSecureServerNameSchema>

export const A1Gateway3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'A1Gateway 3DS Servers.' })

export type A1Gateway3dsServers = z.infer<typeof A1Gateway3dsServersSchema>

export const A1GatewaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          accountId: z.string().meta({ description: 'A1Gateway account ID.' }),
          password: z.string().meta({ description: 'A1Gateway password.' }),
        })
        .meta({ description: 'A1Gateway credentials object.' }),
      threeDSecureServer: A1Gateway3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'A1Gateway config.' })

export type A1Gateway = z.infer<typeof A1GatewaySchema>

export const AMLSchema = z.object({
  _links: z
    .array(SelfLinkSchema)
    .min(1)
    .meta({
      description: 'The links related to resource, including links provided by the list.',
      readOnly: true,
    })
    .exactOptional(),
  address: z
    .array(
      z.object({
        address: z
          .string()
          .nullable()
          .meta({ description: 'Street Address Line 1.', readOnly: true })
          .exactOptional(),
        address2: z
          .string()
          .nullable()
          .meta({ description: 'Street Address Line 2.', readOnly: true })
          .exactOptional(),
        birthplace: z
          .boolean()
          .default(false)
          .meta({ description: 'This address is their birth place.', readOnly: true })
          .exactOptional(),
        city: z.string().nullable().meta({ description: 'City.', readOnly: true }).exactOptional(),
        country: z
          .string()
          .nullable()
          .meta({ description: 'Country.', readOnly: true })
          .exactOptional(),
        region: z
          .string()
          .nullable()
          .meta({ description: 'State/Province/Region.', readOnly: true })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Addresses related to the identity.', readOnly: true })
    .exactOptional(),
  aliases: z
    .array(
      z.object({
        authenticity: z
          .enum(['strong', 'weak', 'unknown'])
          .meta({ description: 'The level of confidence in the alias.', readOnly: true })
          .exactOptional(),
        firstName: z
          .string()
          .meta({ description: 'First name of alias.', readOnly: true })
          .exactOptional(),
        lastName: z
          .string()
          .meta({ description: 'Last name of alias.', readOnly: true })
          .exactOptional(),
      }),
    )
    .meta({ description: 'List of aliases, if any.', readOnly: true })
    .exactOptional(),
  comments: z
    .string()
    .nullable()
    .meta({ description: 'Extra information (the content varies per list).', readOnly: true })
    .exactOptional(),
  confidence: z
    .enum(['weak', 'medium', 'strong', 'very-strong'])
    .meta({ description: "The source list's confidence in information.", readOnly: true })
    .exactOptional(),
  dob: z
    .array(
      z.iso
        .date()
        .meta({
          description: 'Date of birth.',
          examples: ['1706-01-17T00:00:00.000Z'],
          readOnly: true,
        }),
    )
    .meta({ description: 'One or more possible dates of birth.', readOnly: true })
    .exactOptional(),
  firstName: z
    .string()
    .meta({ description: 'First Name.', examples: ['Benjamin'], readOnly: true })
    .exactOptional(),
  gender: z
    .string()
    .nullable()
    .meta({
      description: 'Gender of returned identity (if `type` is `individual`).',
      readOnly: true,
    })
    .exactOptional(),
  lastName: z
    .string()
    .nullable()
    .meta({
      description: 'Last Name. `null` if it is a single-name entity.',
      examples: ['Franklin'],
      readOnly: true,
    })
    .exactOptional(),
  legalBasis: z
    .array(z.string())
    .meta({ description: 'List of references to legal documents if they exist.', readOnly: true })
    .exactOptional(),
  nationality: z
    .string()
    .meta({ description: 'The nationality of the identity.', readOnly: true })
    .exactOptional(),
  passport: z
    .array(
      z.object({
        number: z
          .string()
          .meta({ description: 'Passport number.', readOnly: true })
          .exactOptional(),
        registrationDate: z.iso
          .date()
          .meta({ description: 'Passport registration date.', readOnly: true })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Passport information.', readOnly: true })
    .exactOptional(),
  regime: z
    .string()
    .nullable()
    .meta({ description: 'Regime.', examples: ['United States Government'], readOnly: true })
    .exactOptional(),
  source: z
    .string()
    .meta({ description: 'Which list this came from.', readOnly: true })
    .exactOptional(),
  sourceType: z
    .enum(['pep', 'sanctions', 'adverse-media'])
    .meta({ description: 'The list type.', readOnly: true })
    .exactOptional(),
  title: z
    .array(z.string())
    .nullable()
    .meta({
      description: 'The title of their position.',
      examples: [
        [
          'Postmaster General',
          'Ambassador to France',
          'Ambassador to Sweden',
          'Supreme Executive Council of Commonwealth of Pennsylvania',
        ],
      ],
      readOnly: true,
    })
    .exactOptional(),
  type: z
    .enum(['individual', 'entity'])
    .meta({ description: 'The record type.', readOnly: true })
    .exactOptional(),
})

export type AML = z.infer<typeof AMLSchema>

export const AchPlaidFeatureSchema = z.object({
  expirationTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The expiration time of a `linkToken`.' })
    .exactOptional(),
  linkToken: z
    .string()
    .meta({ description: 'The Plaid `linkToken` for frontend integrations.' })
    .exactOptional(),
  name: z.literal('Plaid').meta({ description: 'The feature name.' }).exactOptional(),
})

export type AchPlaidFeature = z.infer<typeof AchPlaidFeatureSchema>

export const AclPermissionsSchema = z
  .array(z.string())
  .meta({
    examples: [
      [
        'PostFile',
        'StorefrontGetAccount',
        'StorefrontGetWebsite',
        'StorefrontGetKycDocumentCollection',
        'StorefrontGetKycDocument',
        'StorefrontPostKycDocument',
      ],
    ],
  })

export type AclPermissions = z.infer<typeof AclPermissionsSchema>

export const ApiKeyScopeSchema = z
  .object({
    customFieldName: z
      .array(
        z
          .string()
          .regex(/^[\w-]+$/)
          .max(60),
      )
      .meta({ description: 'The array of custom field names.' })
      .exactOptional(),
    organizationId: z
      .array(ResourceIdSchema)
      .meta({ description: 'The array of account identifier strings.' })
      .exactOptional(),
    planId: z
      .array(ResourceIdSchema)
      .meta({ description: 'The array of plan identifier strings.' })
      .exactOptional(),
    productId: z
      .array(ResourceIdSchema)
      .meta({ description: 'The array of product identifier strings.' })
      .exactOptional(),
  })
  .meta({ examples: [{ organizationId: ['organizationId-id-1'] }] })

export type ApiKeyScope = z.infer<typeof ApiKeyScopeSchema>

export const AclSchema = z.array(
  z.object({
    permissions: AclPermissionsSchema.meta({
      description:
        'Specify individual permission here if creating a restricted API key. Use wildcard `*` for full access.',
    }),
    scope: ApiKeyScopeSchema.meta({ description: 'Api Key scope.' }),
  }),
)

export type Acl = z.infer<typeof AclSchema>

export const AddressMatchesSchema = z.object({
  city: z
    .string()
    .meta({
      description: 'The customer city if it was matched, null otherwise.',
      examples: ['London'],
    })
    .exactOptional(),
  date: z.iso
    .date()
    .meta({
      description: 'The date on the document proving the document is recent.',
      examples: ['2021-01-01T00:00:00.000Z'],
    })
    .exactOptional(),
  firstName: z
    .string()
    .meta({
      description: 'The customer first name if it was matched, null otherwise.',
      examples: ['John'],
    })
    .exactOptional(),
  lastName: z
    .string()
    .meta({
      description: 'The customer last name if it was matched, null otherwise.',
      examples: ['Doe'],
    })
    .exactOptional(),
  line1: z
    .string()
    .meta({
      description: 'The customer address if it was matched, null otherwise.',
      examples: ['36 Craven St'],
    })
    .exactOptional(),
  phone: z
    .string()
    .meta({
      description: 'The phone of the company or agency that sent the document.',
      examples: ['(123) 456-7890'],
    })
    .exactOptional(),
  postalCode: z
    .string()
    .meta({
      description: 'The customer postal code if it was matched, null otherwise.',
      examples: ['WC2N 5NF'],
    })
    .exactOptional(),
  region: z
    .string()
    .meta({
      description: 'The customer region if it was matched, null otherwise.',
      examples: ['London'],
    })
    .exactOptional(),
  uniqueWords: z
    .int()
    .meta({ description: 'The number of unique words in the document.', examples: [175] })
    .exactOptional(),
  uniqueWordsResult: z
    .boolean()
    .meta({
      description: 'Flag that indicates if the unique words passed the threshold.',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  wordCount: z
    .int()
    .meta({ description: 'The number of words in the document.', examples: [350] })
    .exactOptional(),
  wordCountResult: z
    .boolean()
    .meta({
      description: 'Flag that indicates if the word count passed the threshold.',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
})

export type AddressMatches = z.infer<typeof AddressMatchesSchema>

export const AdyenSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          apiKey: z.string().meta({ description: 'Adyen api key.' }),
          merchantAccount: z.string().meta({ description: 'Adyen merchant account.' }),
        })
        .meta({ description: 'Adyen credentials object.' }),
      settings: z
        .object({ url: z.string().meta({ description: 'Adyen post URL.' }) })
        .meta({ description: 'Adyen settings object.' }),
    }),
  )
  .meta({ description: 'Adyen config.' })

export type Adyen = z.infer<typeof AdyenSchema>

export const AirpaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          apiKey: z.string().meta({ description: 'Airpay api key.' }),
          merchantId: z.string().meta({ description: 'Airpay merchant ID.' }),
          password: z.string().meta({ description: 'Airpay password.' }),
          username: z.string().meta({ description: 'Airpay username.' }),
        })
        .meta({ description: 'Airpay credentials object.' }),
    }),
  )
  .meta({ description: 'Airpay config.' })

export type Airpay = z.infer<typeof AirpaySchema>

export const AlternativePaymentInstrumentSchema = z
  .object({
    method: PaymentMethodSchema,
    paymentInstrumentId: z
      .any()
      .meta({ description: 'The payment instrument ID.' })
      .exactOptional(),
  })
  .meta({ description: 'Alternative payment method instrument.' })

export type AlternativePaymentInstrument = z.infer<typeof AlternativePaymentInstrumentSchema>

export const CustomerLinkSchema = LinkSchema

export type CustomerLink = z.infer<typeof CustomerLinkSchema>

export const LeadSourceDataSchema = z.object({
  _links: z
    .array(z.union([SelfLinkSchema, CustomerLinkSchema]))
    .min(1)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  affiliate: z
    .string()
    .meta({ description: 'Lead source affiliate (eg 123, Bob Smith).' })
    .exactOptional(),
  campaign: z
    .string()
    .meta({ description: 'Lead source campaign (eg go-big-123).' })
    .exactOptional(),
  clickId: z
    .string()
    .meta({ description: 'Lead source click id (may come from an ad server).' })
    .exactOptional(),
  content: z
    .string()
    .meta({ description: 'Lead source content (eg smiley faces).' })
    .exactOptional(),
  createdTime: ServerTimestampSchema.meta({
    description: 'Lead source created time.',
  }).exactOptional(),
  medium: z
    .string()
    .meta({ description: 'Lead source medium (eg search, display).' })
    .exactOptional(),
  path: z
    .string()
    .meta({ description: 'Lead source path url (eg www.example.com/some/landing/path).' })
    .exactOptional(),
  referrer: z
    .string()
    .meta({
      description:
        'Lead source [`referer` url](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referer) as determined (eg www.example.com/some/landing/path).',
    })
    .exactOptional(),
  salesAgent: z
    .string()
    .meta({ description: 'Lead source sales agent (eg James Bond).' })
    .exactOptional(),
  source: z
    .string()
    .meta({ description: 'Lead source origin (eg google, yahoo).' })
    .exactOptional(),
  subAffiliate: z
    .string()
    .meta({
      description:
        'Lead source sub-affiliate also called a sub-id or click id in some circles (eg 123456).',
    })
    .exactOptional(),
  term: z.string().meta({ description: 'Lead source term (eg salt shakers).' }).exactOptional(),
})

export type LeadSourceData = z.infer<typeof LeadSourceDataSchema>

export const LeadSourceSchema = z.intersection(
  LeadSourceDataSchema,
  z.object({ original: LeadSourceDataSchema.meta({ readOnly: true }).exactOptional() }),
)

export type LeadSource = z.infer<typeof LeadSourceSchema>

export const LeadSourceEmbedSchema = z
  .object({ leadSource: LeadSourceSchema.exactOptional() })
  .meta({ description: 'Lead Source object.', readOnly: true })

export type LeadSourceEmbed = z.infer<typeof LeadSourceEmbedSchema>

export const DefaultPaymentInstrumentLinkSchema = LinkSchema

export type DefaultPaymentInstrumentLink = z.infer<typeof DefaultPaymentInstrumentLinkSchema>

export const LeadSourceLinkSchema = LinkSchema

export type LeadSourceLink = z.infer<typeof LeadSourceLinkSchema>

export const WebsiteLinkSchema = LinkSchema

export type WebsiteLink = z.infer<typeof WebsiteLinkSchema>

export const CurrencyCodeSchema = z
  .string()
  .length(3)
  .meta({ description: 'ISO 4217 alphabetic currency code.', examples: ['USD'] })

export type CurrencyCode = z.infer<typeof CurrencyCodeSchema>

export const CustomerAverageValueSchema = z
  .object({
    amount: z
      .number()
      .meta({ description: "Average approved payment amount in Merchant's reporting currency." })
      .exactOptional(),
    amountUsd: z
      .number()
      .meta({ description: 'Average approved payment amount in USD.' })
      .exactOptional(),
    currency: CurrencyCodeSchema.meta({
      description: "Merchant's reporting currency.",
    }).exactOptional(),
  })
  .meta({ readOnly: true })

export type CustomerAverageValue = z.infer<typeof CustomerAverageValueSchema>

export const ResourceCustomFieldsSchema = z
  .object({})
  .default({})
  .meta({
    description:
      'Custom Fields list as a map `{"custom field name": "custom field value", ...}`. The format must follow the saved format (see Custom Fields section for the formats).\n',
    examples: [{ foo: 'bar' }],
  })

export type ResourceCustomFields = z.infer<typeof ResourceCustomFieldsSchema>

export const VaultedInstrumentSchema = z
  .object({
    method: PaymentMethodSchema.meta({
      description:
        'The payment method supported vault.\nSee [Payment Instruments API](https://api-reference.rebilly.com/tag/Payment-Instruments).\n',
    }),
    paymentInstrumentId: ResourceIdSchema.meta({
      description: 'The payment instrument identifier.',
    }),
  })
  .meta({ description: 'Vaulted payment instrument.' })

export type VaultedInstrument = z.infer<typeof VaultedInstrumentSchema>

export const CashInstrumentSchema = z
  .object({
    method: z.literal('cash'),
    receivedBy: z.string().meta({ description: "The receiver's name." }).exactOptional(),
  })
  .meta({ description: 'Cash payment instrument object.' })

export type CashInstrument = z.infer<typeof CashInstrumentSchema>

export const CheckInstrumentSchema = z
  .object({
    method: z.literal('cash'),
    reference: z.string().meta({ description: 'Reference data.' }).exactOptional(),
  })
  .meta({ description: 'Check payment instrument object.' })

export type CheckInstrument = z.infer<typeof CheckInstrumentSchema>

export const PaymentInstrumentSchema = z.xor([
  VaultedInstrumentSchema,
  AlternativePaymentInstrumentSchema,
  CashInstrumentSchema,
  CheckInstrumentSchema,
])

export type PaymentInstrument = z.infer<typeof PaymentInstrumentSchema>

export const CustomerLifetimeRevenueSchema = z
  .object({
    amount: z
      .number()
      .meta({ description: "Revenue amount in Merchant's reporting currency." })
      .exactOptional(),
    amountUsd: z.number().meta({ description: 'Revenue amount in USD.' }).exactOptional(),
    currency: CurrencyCodeSchema.meta({
      description: "Merchant's reporting currency.",
    }).exactOptional(),
  })
  .meta({ readOnly: true })

export type CustomerLifetimeRevenue = z.infer<typeof CustomerLifetimeRevenueSchema>

export const ContactEmailsSchema = z
  .array(
    z.object({
      label: z
        .string()
        .max(45)
        .meta({ description: 'The email label.', examples: ['main'] }),
      primary: z
        .boolean()
        .meta({ description: 'True if email is primary.', examples: [true] })
        .exactOptional(),
      value: z
        .email()
        .max(255)
        .meta({ description: 'The email value.', examples: ['rebilly@example.com'] }),
    }),
  )
  .meta({ description: 'The list of emails.' })

export type ContactEmails = z.infer<typeof ContactEmailsSchema>

export const ContactPhoneNumbersSchema = z
  .array(
    z.object({
      label: z
        .string()
        .max(45)
        .meta({ description: 'The phone label.', examples: ['main'] }),
      primary: z
        .boolean()
        .meta({ description: 'True if phone is primary.', examples: [true] })
        .exactOptional(),
      value: z
        .string()
        .max(50)
        .meta({ description: 'The phone value.', examples: ['512-710-1640'] }),
    }),
  )
  .meta({ description: 'The list of phone numbers.' })

export type ContactPhoneNumbers = z.infer<typeof ContactPhoneNumbersSchema>

export const ContactObjectSchema = z.object({
  address: z
    .string()
    .regex(/^[\w\s\-\/\pL,.#;:()']+$/)
    .max(60)
    .nullable()
    .meta({ description: 'The contact street address.', examples: ['36 Craven St'] })
    .exactOptional(),
  address2: z
    .string()
    .regex(/^[\w\s\-\/\pL,.#;:()']+$/)
    .max(60)
    .nullable()
    .meta({ description: 'The contact street address (second line).' })
    .exactOptional(),
  city: z
    .string()
    .regex(/^[\w\s\-\pL,.']+$/)
    .max(45)
    .nullable()
    .meta({ description: 'The contact city.', examples: ['London'] })
    .exactOptional(),
  country: z
    .string()
    .regex(/^[A-Z]{2}$/)
    .max(2)
    .nullable()
    .meta({ description: 'The contact country ISO Alpha-2 code.', examples: ['GB'] })
    .exactOptional(),
  emails: ContactEmailsSchema.exactOptional(),
  firstName: z
    .string()
    .regex(/^[\w\s\-\pL,.']+$/)
    .max(45)
    .nullable()
    .meta({ description: 'The contact first name.', examples: ['Benjamin'] })
    .exactOptional(),
  hash: z
    .string()
    .max(40)
    .meta({
      description:
        'A hash that can be used to compare multiple contacts for identical attribute values.',
      examples: ['056ae6d97c788b9e98b049ebafd7b229bf852221'],
      readOnly: true,
    })
    .exactOptional(),
  lastName: z
    .string()
    .regex(/^[\w\s\-\pL,.']+$/)
    .max(45)
    .nullable()
    .meta({ description: 'The contact last name.', examples: ['Franklin'] })
    .exactOptional(),
  organization: z
    .string()
    .regex(/^[\w\s\-\pL,.']+$/)
    .max(255)
    .nullable()
    .meta({
      description: 'The contact organization.',
      examples: [{ $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' }],
    })
    .exactOptional(),
  phoneNumbers: ContactPhoneNumbersSchema.exactOptional(),
  postalCode: z
    .string()
    .regex(/^[\w\s\-]+$/)
    .max(10)
    .nullable()
    .meta({ description: 'The contact postal code.', examples: ['WC2N 5NF'] })
    .exactOptional(),
  region: z
    .string()
    .regex(/^[\w\s\-\/\pL,.#;:()']+$/)
    .max(45)
    .nullable()
    .meta({ description: 'The contact region (state).', examples: ['London'] })
    .exactOptional(),
})

export type ContactObject = z.infer<typeof ContactObjectSchema>

export const TagSchema = z
  .object({
    _links: z
      .array(z.union([SelfLinkSchema]))
      .min(1)
      .meta({ description: 'The links related to resource.', readOnly: true })
      .exactOptional(),
    createdTime: ServerTimestampSchema.meta({
      description: "The tag's created time.",
    }).exactOptional(),
    id: ResourceIdSchema.meta({
      description: "The tag's identifier string.",
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .regex(/^[@~\-\.\w\s]+$/)
      .max(255)
      .meta({
        description: 'The tag is unique name, which is case-insensitive.',
        examples: ['New'],
      }),
    updatedTime: ServerTimestampSchema.meta({
      description: "The tag's updated time.",
    }).exactOptional(),
  })
  .meta({ description: 'Tag.' })

export type Tag = z.infer<typeof TagSchema>

export const CustomerSchema = z.object({
  _embedded: z
    .array(z.union([LeadSourceEmbedSchema]))
    .min(1)
    .meta({
      description:
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .array(
      z.union([
        SelfLinkSchema,
        DefaultPaymentInstrumentLinkSchema,
        LeadSourceLinkSchema,
        WebsiteLinkSchema,
      ]),
    )
    .min(3)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  averageValue: CustomerAverageValueSchema.exactOptional(),
  createdTime: ServerTimestampSchema.meta({
    description: 'The customer created time.',
  }).exactOptional(),
  customFields: ResourceCustomFieldsSchema.exactOptional(),
  defaultPaymentInstrument: PaymentInstrumentSchema.exactOptional(),
  email: z.email().meta({ description: "The customer's email.", readOnly: true }).exactOptional(),
  firstName: z
    .string()
    .meta({ description: "The customer's first name.", readOnly: true })
    .exactOptional(),
  id: ResourceIdSchema.meta({
    description: 'The customer identifier string.',
    readOnly: true,
  }).exactOptional(),
  invoiceCount: z
    .int()
    .meta({
      description:
        'An auto-incrementing number based on the sequence of invoices. If set to 0, then this record is a Lead, otherwise is a Customer.',
      readOnly: true,
    })
    .exactOptional(),
  lastName: z
    .string()
    .meta({ description: "The customer's last name.", readOnly: true })
    .exactOptional(),
  lastPaymentTime: ServerTimestampSchema.meta({
    description: 'The most recent time of an approved payment for the customer.',
  }).exactOptional(),
  lifetimeRevenue: CustomerLifetimeRevenueSchema.exactOptional(),
  paymentCount: z
    .int()
    .meta({ description: 'The number of approved payments for the customer.', readOnly: true })
    .exactOptional(),
  paymentToken: z
    .string()
    .meta({
      description:
        'A write-only payment token; if supplied, it will be converted into a\npayment instrument and be set as the `defaultPaymentInstrument`. The\nvalue of this property will override the `defaultPaymentInstrument`\nin the case that both are supplied. The token may only be used once\nbefore it is expired.\n',
      writeOnly: true,
    })
    .exactOptional(),
  primaryAddress: ContactObjectSchema.exactOptional(),
  revision: z
    .int()
    .meta({
      description:
        'The number of times the customer data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      readOnly: true,
    })
    .exactOptional(),
  tags: z
    .array(TagSchema)
    .meta({ description: "A list of customer's tags.", readOnly: true })
    .exactOptional(),
  updatedTime: ServerTimestampSchema.meta({
    description: 'The customer updated time.',
  }).exactOptional(),
  websiteId: ResourceIdSchema.meta({ description: "The website's ID." }).exactOptional(),
})

export type Customer = z.infer<typeof CustomerSchema>

export const CustomerEmbedSchema = z
  .object({ customer: CustomerSchema.exactOptional() })
  .meta({ description: 'Customer object.', readOnly: true })

export type CustomerEmbed = z.infer<typeof CustomerEmbedSchema>

export const AlternativePaymentMethodsSchema = z.enum([
  'cash',
  'check',
  'paypal',
  'AdvCash',
  'Alfa-click',
  'Alipay',
  'AstroPay Card',
  'AstroPay-GO',
  'bank-transfer',
  'bank-transfer-2',
  'bank-transfer-3',
  'bank-transfer-4',
  'bank-transfer-5',
  'bank-transfer-6',
  'bank-transfer-7',
  'bank-transfer-8',
  'bank-transfer-9',
  'Beeline',
  'Belfius-direct-net',
  'bitcoin',
  'Boleto',
  'cash-deposit',
  'CASHlib',
  'CashToCode',
  'China UnionPay',
  'CODVoucher',
  'Conekta-oxxo',
  'Cupon-de-pagos',
  'cryptocurrency',
  'domestic-cards',
  'echeck',
  'ecoPayz',
  'ecoVoucher',
  'EPS',
  'ePay.bg',
  'eZeeWallet',
  'Flexepin',
  'Giropay',
  'Gpaysafe',
  'Google Pay',
  'iDebit',
  'iDEAL',
  'ING-homepay',
  'INOVAPAY-pin',
  'INOVAPAY-wallet',
  'InstaDebit',
  'instant-bank-transfer',
  'Interac',
  'Interac-online',
  'Interac-eTransfer',
  'invoice',
  'iWallet',
  'Jeton',
  'jpay',
  'Khelocard',
  'Klarna',
  'loonie',
  'Megafon',
  'MiFinity-eWallet',
  'miscellaneous',
  'Bancontact',
  'MTS',
  'MuchBetter',
  'Neosurf',
  'Netbanking',
  'Neteller',
  'Nordea-Solo',
  'OchaPay',
  'online-bank-transfer',
  'Onlineueberweisen',
  'oriental-wallet',
  'OXXO',
  'Pagsmile-deposit-express',
  'Pagsmile-lottery',
  'PayCash',
  'Payeer',
  'PaymentAsia-crypto',
  'Paymero',
  'Perfect-money',
  'Piastrix',
  'plaid-account',
  'PayTabs',
  'Paysafecard',
  'Paysafecash',
  'Pay4Fun',
  'PinPay',
  'phone',
  'PhonePe',
  'POLi',
  'PostFinance-card',
  'PostFinance-e-finance',
  'Przelewy24',
  'QIWI',
  'QQPay',
  'Resurs',
  'SEPA',
  'Skrill',
  'Skrill Rapid Transfer',
  'SMSVoucher',
  'Sofort',
  'SparkPay',
  'swift-dbt',
  'Tele2',
  'Terminaly-RF',
  'ToditoCash-card',
  'Trustly',
  'UPayCard',
  'UPI',
  'VCreditos',
  'VenusPoint',
  'voucher',
  'voucher-2',
  'voucher-3',
  'voucher-4',
  'Webmoney',
  'Webpay',
  'Webpay-2',
  'Webpay Card',
  'WeChat Pay',
  'XPay-P2P',
  'XPay-QR',
  'Yandex-money',
  'Zotapay',
  'Zimpler',
])

export type AlternativePaymentMethods = z.infer<typeof AlternativePaymentMethodsSchema>

export const BrowserDataSchema = z
  .object({
    colorDepth: z
      .int()
      .min(1)
      .max(48)
      .meta({
        description:
          "The browser's color depth in bits per pixel obtained using the `screen.colorDepth` property.",
        examples: [24],
      }),
    isJavaEnabled: z
      .boolean()
      .meta({
        description:
          'Whether Java is enabled in a browser or not. Value is returned from the `navigator.javaEnabled` property.',
      }),
    language: z
      .string()
      .max(8)
      .meta({
        description:
          "The browser's language settings returned from the `navigator.language` property.",
        examples: ['en-US'],
      }),
    screenHeight: z
      .int()
      .min(0)
      .max(65535)
      .meta({
        description: "The browser's screen height returned from the `screen.height` property.",
        examples: [1080],
      }),
    screenWidth: z
      .int()
      .min(0)
      .max(65535)
      .meta({
        description: "The browser's screen width returned from the `screen.width` property.",
        examples: [1920],
      }),
    timeZoneOffset: z
      .int()
      .min(-1410)
      .max(1410)
      .meta({
        description:
          "The browser's time zone offset in minutes from UTC.\nA positive offset indicates the local time is behind UTC, and negative is ahead.\nCan find it with `(new Date()).getTimezoneOffset()` property.\n",
        examples: [300],
      }),
  })
  .meta({ description: 'Browser data used for 3DS and risk scoring.' })

export type BrowserData = z.infer<typeof BrowserDataSchema>

export const HttpHeadersSchema = z
  .record(z.string(), z.string())
  .meta({
    description: 'The HTTP headers.',
    examples: [
      {
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Content-Type': 'application/json',
      },
    ],
  })

export type HttpHeaders = z.infer<typeof HttpHeadersSchema>

export const RiskMetadataSchema = z
  .object({
    accuracyRadius: z
      .int()
      .meta({
        description: 'Accuracy radius for specified ipAddress (kilometers).',
        readOnly: true,
      })
      .exactOptional(),
    browserData: BrowserDataSchema.exactOptional(),
    city: z
      .string()
      .meta({
        description: 'City for specified ipAddress.',
        examples: ['New York'],
        readOnly: true,
      })
      .exactOptional(),
    country: z
      .string()
      .max(2)
      .meta({
        description: 'Country ISO Alpha-2 code for specified ipAddress.',
        examples: ['US'],
        readOnly: true,
      })
      .exactOptional(),
    deviceVelocity: z
      .int()
      .meta({
        description:
          'Number of transactions for this device (based on fingerprint) in the last 24 hours.',
        readOnly: true,
      })
      .exactOptional(),
    distance: z
      .int()
      .meta({
        description: 'Distance between IP Address and Billing Address geolocation (kilometers).',
        readOnly: true,
      })
      .exactOptional(),
    fingerprint: z
      .string()
      .max(50)
      .meta({ description: 'The fingerprint.', examples: ['pIUt3xbgX3l9g3YDiLbx'] })
      .exactOptional(),
    hasMismatchedBankCountry: z
      .boolean()
      .meta({
        description: 'True if the bank country and geo-IP address are not the same.',
        readOnly: true,
      })
      .exactOptional(),
    hasMismatchedBillingAddressCountry: z
      .boolean()
      .meta({
        description: 'True if the billing address country and geo-IP address are not the same.',
        readOnly: true,
      })
      .exactOptional(),
    hasMismatchedHolderName: z
      .boolean()
      .meta({
        description:
          "True if the customer's name from billing address and from customer's primary address are not the same.",
        readOnly: true,
      })
      .exactOptional(),
    hasMismatchedTimeZone: z
      .boolean()
      .meta({
        description:
          'True if the browser time zone and IP address associated time zone are not the same.',
        readOnly: true,
      })
      .exactOptional(),
    httpHeaders: HttpHeadersSchema.exactOptional(),
    ipAddress: z
      .string()
      .meta({ description: "The customer's IP.", examples: ['93.92.91.90'] })
      .exactOptional(),
    isHosting: z
      .boolean()
      .meta({ description: "True if customer's ip address is related to hosting.", readOnly: true })
      .exactOptional(),
    isProxy: z
      .boolean()
      .meta({ description: "True if customer's ip address is related to proxy.", readOnly: true })
      .exactOptional(),
    isTor: z
      .boolean()
      .meta({ description: "True if customer's ip address is related to TOR.", readOnly: true })
      .exactOptional(),
    isVpn: z
      .boolean()
      .meta({ description: "True if customer's ip address is related to VPN.", readOnly: true })
      .exactOptional(),
    isp: z
      .string()
      .meta({ description: 'Internet Service Provider name, if available.', readOnly: true })
      .exactOptional(),
    latitude: z
      .number()
      .meta({ description: 'Latitude for specified ipAddress.', readOnly: true })
      .exactOptional(),
    longitude: z
      .number()
      .meta({ description: 'Longitude for specified ipAddress.', readOnly: true })
      .exactOptional(),
    paymentInstrumentVelocity: z
      .int()
      .meta({
        description:
          'Number of transactions for this payment instrument (based on fingerprint) in the last 24 hours.',
        readOnly: true,
      })
      .exactOptional(),
    postalCode: z
      .string()
      .max(10)
      .meta({ description: 'Postal code for specified ipAddress.', readOnly: true })
      .exactOptional(),
    region: z
      .string()
      .meta({ description: 'Region for specified ipAddress.', examples: ['NY'], readOnly: true })
      .exactOptional(),
    score: z
      .int()
      .meta({ description: 'Risk score computed per all the factors.', readOnly: true })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description: 'Time zone for specified ipAddress.',
        examples: ['America/New_York'],
        readOnly: true,
      })
      .exactOptional(),
    vpnServiceName: z
      .string()
      .meta({ description: 'VPN service name, if available.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Risk metadata used for 3DS and risk scoring.' })

export type RiskMetadata = z.infer<typeof RiskMetadataSchema>

export const AlternativePaymentInstrument2Schema = z.object({
  _embedded: z
    .array(z.union([CustomerEmbedSchema]))
    .min(1)
    .meta({
      description:
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .array(z.union([SelfLinkSchema, CustomerLinkSchema]))
    .min(1)
    .meta({ description: 'Links related to the resource.', readOnly: true })
    .exactOptional(),
  billingAddress: ContactObjectSchema.meta({ description: 'The billing address.' }).exactOptional(),
  createdTime: ServerTimestampSchema.meta({
    description: 'The payment instrument created time.',
  }).exactOptional(),
  customFields: ResourceCustomFieldsSchema.exactOptional(),
  customerId: ResourceIdSchema.meta({ description: "Customer's ID." }).exactOptional(),
  id: ResourceIdSchema.meta({ description: 'The payment instrument ID.' }).exactOptional(),
  method: AlternativePaymentMethodsSchema.meta({
    description: 'The method of payment instrument.',
  }).exactOptional(),
  riskMetadata: RiskMetadataSchema.exactOptional(),
  status: z
    .enum(['active', 'deactivated'])
    .meta({ description: 'The payment instrument status.' })
    .exactOptional(),
  updatedTime: ServerTimestampSchema.meta({
    description: 'The payment instrument updated time.',
  }).exactOptional(),
})

export type AlternativePaymentInstrument2 = z.infer<typeof AlternativePaymentInstrument2Schema>

export const CommonPaymentTokenSchema = z.object({
  _links: z
    .array(SelfLinkSchema)
    .min(1)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  createdTime: ServerTimestampSchema.meta({ description: 'Token created time.' }).exactOptional(),
  expirationTime: ServerTimestampSchema.meta({
    description: 'Token expiration time.',
  }).exactOptional(),
  id: ResourceIdSchema.meta({
    description: 'The token identifier string.',
    readOnly: true,
  }).exactOptional(),
  isUsed: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the token was already used.', readOnly: true })
    .exactOptional(),
  leadSource: LeadSourceSchema.meta({ writeOnly: true }).exactOptional(),
  method: z.string(),
  riskMetadata: RiskMetadataSchema.exactOptional(),
  updatedTime: ServerTimestampSchema.meta({ description: 'Token updated time.' }).exactOptional(),
  usageTime: ServerTimestampSchema.meta({ description: 'Token usage time.' }).exactOptional(),
})

export type CommonPaymentToken = z.infer<typeof CommonPaymentTokenSchema>

export const AlternativePaymentTokenSchema = CommonPaymentTokenSchema

export type AlternativePaymentToken = z.infer<typeof AlternativePaymentTokenSchema>

export const AmexVPCSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          accessCode: z.string().meta({ description: 'Access Code.' }),
          merchantId: z.string().meta({ description: 'Merchant ID.' }),
          password: z
            .string()
            .meta({ description: 'Password (used for refund, void and capture).' }),
          user: z.string().meta({ description: 'User (used for refund, void and capture).' }),
        })
        .meta({ description: 'AmexVPC credentials object.' }),
      settings: z
        .object({ url: z.string().meta({ description: 'Virtual Payment Client URL.' }) })
        .meta({ description: 'AmexVPC settings object.' }),
    }),
  )
  .meta({ description: 'AmexVPC config.' })

export type AmexVPC = z.infer<typeof AmexVPCSchema>

export const AmountAdjustmentSchema = z.object({ method: z.enum(['none', 'partial', 'discount']) })

export type AmountAdjustment = z.infer<typeof AmountAdjustmentSchema>

export const AmountAdjustmentToleranceSchema = z
  .int()
  .min(0)
  .max(5)
  .meta({ description: 'Tolerance percentage for settled amount.', examples: [5] })

export type AmountAdjustmentTolerance = z.infer<typeof AmountAdjustmentToleranceSchema>

export const ApcoPaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          MerchantID: z.string().meta({ description: 'ApcoPay merchant ID.' }),
          MerchantPassword: z.string().meta({ description: 'ApcoPay merchant password.' }),
          profileID: z.string().meta({ description: 'ApcoPay profile ID.' }),
          secretWord: z.string().meta({ description: 'ApcoPay secret word.' }),
        })
        .meta({ description: 'ApcoPay credentials object.' }),
      settings: z
        .object({
          method: z
            .enum(['AFTERPAY', 'IDEAL', 'CREDITCLICK', 'BANCONTACT', 'ONLINEUBERWEISEN'])
            .meta({ description: "ApcoPay's method." }),
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'ApcoPay config.' })

export type ApcoPay = z.infer<typeof ApcoPaySchema>

export const DigitalWalletValidationSchema = z.object({
  type: z.literal('Apple Pay').meta({ description: 'Type of the digital wallet to validate.' }),
})

export type DigitalWalletValidation = z.infer<typeof DigitalWalletValidationSchema>

export const ApplePayValidationSchema = z
  .intersection(
    DigitalWalletValidationSchema,
    z.object({
      type: z.string().exactOptional(),
      validationRequest: z
        .object({
          displayName: z
            .string()
            .meta({
              description: 'A name of your store, suitable for display.',
              examples: ['My Store'],
            })
            .exactOptional(),
          domainName: z
            .string()
            .meta({
              description:
                'The domain where the client code like FramePay is executed. Should be registered in the Apple Pay console by Rebilly before using.\n',
              examples: ['www.example.com'],
            })
            .exactOptional(),
          validationURL: z
            .string()
            .meta({
              description: 'The URL provided by the Apple Pay SDK to perform the validation.',
            })
            .exactOptional(),
        })
        .meta({ description: 'The validation request.', writeOnly: true }),
      validationResponse: z
        .object({})
        .meta({
          description: 'The validation response to use by the Apple Pay SDK to proceed.',
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Apple Pay session validation.' })

export type ApplePayValidation = z.infer<typeof ApplePayValidationSchema>

export const ApprovalUrlLinkSchema = LinkSchema

export type ApprovalUrlLink = z.infer<typeof ApprovalUrlLinkSchema>

export const AsiaPaymentGatewaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          merchantNumber: z.string().meta({ description: 'AsiaPaymentGateway merchant number.' }),
          secretKey: z.string().meta({ description: 'AsiaPaymentGateway secret key for hash.' }),
        })
        .meta({ description: 'AsiaPaymentGateway credentials object.' }),
    }),
  )
  .meta({ description: 'AsiaPaymentGateway config.' })

export type AsiaPaymentGateway = z.infer<typeof AsiaPaymentGatewaySchema>

export const AstroPayCardSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          api_key: z.string().meta({ description: 'One Touch Astropay API key.' }).exactOptional(),
          secret_key: z.string().meta({ description: 'AstroPay Card secret key.' }),
          x_login: z.string().meta({ description: 'AstroPay Card login.' }),
          x_tran_key: z.string().meta({ description: 'AstroPay Card transaction key.' }),
        })
        .meta({ description: 'AstroPay Card credentials object.' }),
      settings: z
        .object({
          oneTouchApi: z
            .boolean()
            .default(false)
            .meta({ description: 'Use One Touch Astropay API.' })
            .exactOptional(),
        })
        .meta({ description: 'AstroPay Card settings object.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'AstroPay Card config.' })

export type AstroPayCard = z.infer<typeof AstroPayCardSchema>

export const FileDownloadLinkSchema = LinkSchema

export type FileDownloadLink = z.infer<typeof FileDownloadLinkSchema>

export const SignedLinkLinkSchema = LinkSchema

export type SignedLinkLink = z.infer<typeof SignedLinkLinkSchema>

export const PermalinkLinkSchema = LinkSchema

export type PermalinkLink = z.infer<typeof PermalinkLinkSchema>

export const FileSchema = z.object({
  _links: z
    .array(
      z.union([SelfLinkSchema, FileDownloadLinkSchema, SignedLinkLinkSchema, PermalinkLinkSchema]),
    )
    .min(3)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  createdTime: ServerTimestampSchema.meta({ description: 'The upload date/time.' }).exactOptional(),
  description: z.string().meta({ description: 'The File description.' }).exactOptional(),
  extension: z.string().meta({ description: 'The File extension.' }).exactOptional(),
  height: z
    .int()
    .meta({ description: 'Image height, applicable to images only.', readOnly: true })
    .exactOptional(),
  id: ResourceIdSchema.meta({ readOnly: true }).exactOptional(),
  isPublic: z
    .boolean()
    .meta({
      description:
        'Is the file available publicly (without authentication). If true, the permalink in the _links section contains the public URL.',
    })
    .exactOptional(),
  mime: z
    .enum(['image/png', 'image/jpeg', 'image/gif', 'application/pdf', 'audio/mpeg'])
    .meta({ description: 'The mime type.', readOnly: true })
    .exactOptional(),
  name: z.string().meta({ description: 'Original File name.' }).exactOptional(),
  sha1: z.string().meta({ description: 'Hash sum of the file.', readOnly: true }).exactOptional(),
  size: z.int().meta({ description: 'The File size in bytes.', readOnly: true }).exactOptional(),
  tags: z.array(z.string()).meta({ description: 'The tags list.' }).exactOptional(),
  updatedTime: ServerTimestampSchema.meta({
    description: 'The latest update date/time.',
  }).exactOptional(),
  width: z
    .int()
    .meta({ description: 'Image width, applicable to images only.', readOnly: true })
    .exactOptional(),
})

export type File = z.infer<typeof FileSchema>

export const FileEmbedSchema = z
  .object({ file: FileSchema.exactOptional() })
  .meta({ description: 'File object.', readOnly: true })

export type FileEmbed = z.infer<typeof FileEmbedSchema>

export const FileLinkSchema = LinkSchema

export type FileLink = z.infer<typeof FileLinkSchema>

export const AttachmentResourceLinkSchema = LinkSchema

export type AttachmentResourceLink = z.infer<typeof AttachmentResourceLinkSchema>

export const AttachmentSchema = z.object({
  _embedded: z
    .array(z.union([FileEmbedSchema]))
    .min(1)
    .meta({
      description:
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .array(z.union([SelfLinkSchema, FileLinkSchema, AttachmentResourceLinkSchema]))
    .min(3)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  createdTime: ServerTimestampSchema.meta({ description: 'Creation date/time.' }).exactOptional(),
  description: z.string().meta({ description: 'The Attachment description.' }).exactOptional(),
  fileId: z.string().meta({ description: 'Linked File object id.' }),
  id: ResourceIdSchema.meta({ readOnly: true }).exactOptional(),
  name: z.string().meta({ description: 'The Original Attachment name.' }).exactOptional(),
  relatedId: z.string().meta({ description: 'Linked object Id.' }),
  relatedType: z
    .enum([
      'customer',
      'dispute',
      'gateway-timeline-comment',
      'invoice',
      'organization',
      'payment',
      'plan',
      'product',
      'subscription',
      'transaction',
      'customer-timeline-comment',
      'transaction-timeline-comment',
      'order-timeline-comment',
    ])
    .meta({ description: 'Linked object type.' }),
  updatedTime: ServerTimestampSchema.meta({
    description: 'Latest update date/time.',
  }).exactOptional(),
})

export type Attachment = z.infer<typeof AttachmentSchema>

export const ThreeDSecureResultSchema = z
  .object({
    authenticated: z
      .enum(['yes', 'no', 'not applicable', 'attempted'])
      .meta({ description: '3D Secure authentication response status.' }),
    enrolled: z
      .enum(['yes', 'no', 'invalid card/timeout', 'unavailable'])
      .meta({ description: 'Is the cardholder enrolled in 3D Secure.' }),
    flow: z
      .enum(['frictionless', 'challenge'])
      .meta({ description: '3D Secure 2 authentication flow.' })
      .exactOptional(),
    isDowngraded: z
      .boolean()
      .default(false)
      .meta({ description: 'If 3D Secure 2 was attempted but downgraded to 3D Secure 1.' }),
    liability: z.enum(['protected', 'not protected', 'protected (attempt)']),
    version: z
      .enum(['1.0.2', '2.1.0', '2.2.0'])
      .meta({ description: '3D Secure version.' })
      .exactOptional(),
  })
  .meta({ readOnly: true })

export type ThreeDSecureResult = z.infer<typeof ThreeDSecureResultSchema>

export const InstrumentReferenceSchema = z.object({
  method: PaymentMethodSchema,
  paymentInstrumentId: ResourceIdSchema.meta({
    description: 'The payment instrument ID.',
  }).exactOptional(),
})

export type InstrumentReference = z.infer<typeof InstrumentReferenceSchema>

export const CommonTransactionSchema = z.object({
  '3ds': ThreeDSecureResultSchema.exactOptional(),
  amount: z
    .number()
    .meta({ description: "The transaction's amount.", readOnly: true })
    .exactOptional(),
  billingAddress: ContactObjectSchema.meta({ description: 'Billing address.' }).exactOptional(),
  billingDescriptor: z
    .string()
    .meta({
      description:
        'The billing descriptor that appears on the periodic billing statement. Commonly\n12 or fewer characters for a credit card statement.\n',
      readOnly: true,
    })
    .exactOptional(),
  childTransactions: z
    .array(ResourceIdSchema)
    .meta({ description: 'The child transaction IDs.', readOnly: true })
    .exactOptional(),
  createdTime: ServerTimestampSchema.meta({
    description: 'Transaction created time.',
  }).exactOptional(),
  currency: CurrencyCodeSchema.meta({ readOnly: true }).exactOptional(),
  customFields: ResourceCustomFieldsSchema.exactOptional(),
  customerId: ResourceIdSchema.meta({ description: "The сustomer's ID." }).exactOptional(),
  description: z
    .string()
    .max(255)
    .meta({ description: 'The payment description.' })
    .exactOptional(),
  gatewayName: GatewayNameSchema.meta({
    description:
      'Payment Gateway name, available only after the gateway is selected for the transaction.\n',
    readOnly: true,
  }).exactOptional(),
  has3ds: z.boolean().meta({ readOnly: true }).exactOptional(),
  hasAmountAdjustment: z
    .boolean()
    .meta({ description: 'True if transaction has amount adjustment.', readOnly: true })
    .exactOptional(),
  id: ResourceIdSchema.meta({ description: 'The transaction ID.', readOnly: true }).exactOptional(),
  invoiceIds: z
    .array(ResourceIdSchema)
    .meta({ description: 'The invoice IDs related to transaction.', readOnly: true })
    .exactOptional(),
  isRebill: z.boolean().meta({ readOnly: true }).exactOptional(),
  isRetry: z
    .boolean()
    .meta({ description: 'True if this transaction is retry.', readOnly: true })
    .exactOptional(),
  parentTransactionId: ResourceIdSchema.meta({
    description: "The parent's transaction ID.",
    readOnly: true,
  }).exactOptional(),
  paymentInstrument: InstrumentReferenceSchema.exactOptional(),
  planIds: z
    .array(ResourceIdSchema)
    .meta({ description: "The plan IDs related to transaction's order(s).", readOnly: true })
    .exactOptional(),
  processedTime: ServerTimestampSchema.meta({
    description: 'Transaction processed time.',
  }).exactOptional(),
  purchaseAmount: z
    .number()
    .meta({
      description:
        'The amount actually purchased which may have differed from the originally requested amount in case of an adjustment.',
      readOnly: true,
    })
    .exactOptional(),
  purchaseCurrency: CurrencyCodeSchema.meta({ readOnly: true }).exactOptional(),
  rebillNumber: z
    .int()
    .meta({ description: "The transaction's rebill number.", readOnly: true })
    .exactOptional(),
  redirectUrl: z
    .url()
    .meta({
      description:
        "The URL to redirect the end-user when an offsite transaction is completed. Defaults to the website's configured URL.",
    })
    .exactOptional(),
  requestAmount: z
    .number()
    .meta({
      description:
        'The amount in the payment request. If adjusted, the purchase amount and billing amount may vary from it.',
      readOnly: true,
    })
    .exactOptional(),
  requestCurrency: CurrencyCodeSchema.meta({ readOnly: true }).exactOptional(),
  requestId: z
    .string()
    .meta({
      description:
        "The transaction's request ID.  This ID must be unique within a 24 hour period. Use this field to prevent duplicated transactions.",
    })
    .exactOptional(),
  result: z
    .enum(['abandoned', 'approved', 'canceled', 'declined', 'unknown'])
    .meta({ description: 'Transaction result.', readOnly: true })
    .exactOptional(),
  retryNumber: z
    .int()
    .meta({ description: 'The position in the sequence of retries.', readOnly: true })
    .exactOptional(),
  status: z
    .enum([
      'completed',
      'conn-error',
      'disputed',
      'never-sent',
      'offsite',
      'partially-refunded',
      'pending',
      'refunded',
      'sending',
      'suspended',
      'timeout',
      'voided',
      'waiting-approval',
      'waiting-capture',
      'waiting-gateway',
      'waiting-refund',
    ])
    .meta({ description: 'Transaction status.', readOnly: true })
    .exactOptional(),
  subscriptionIds: z
    .array(ResourceIdSchema)
    .meta({ description: "The orders IDs related to transaction's invoice(s).", readOnly: true })
    .exactOptional(),
  type: z
    .enum(['3ds-authentication', 'authorize', 'capture', 'credit', 'refund', 'sale', 'void'])
    .meta({ description: 'Transaction type.', readOnly: true })
    .exactOptional(),
  updatedTime: ServerTimestampSchema.meta({
    description: 'Transaction updated time.',
  }).exactOptional(),
  websiteId: ResourceIdSchema.meta({
    description: 'The website ID.',
    readOnly: true,
  }).exactOptional(),
})

export type CommonTransaction = z.infer<typeof CommonTransactionSchema>

export const GatewayAccountEmbedSchema = z
  .object({ gatewayAccount: GatewayAccountSchema.exactOptional() })
  .meta({ description: 'Gateway Account object.', readOnly: true })

export type GatewayAccountEmbed = z.infer<typeof GatewayAccountEmbedSchema>

export const WebsiteEmbedSchema = z
  .object({ website: z.object({}).exactOptional() })
  .meta({ description: 'Website object.', readOnly: true })

export type WebsiteEmbed = z.infer<typeof WebsiteEmbedSchema>

export const CommonPaymentCardSchema = z.object({
  bankCountry: z
    .string()
    .meta({ description: 'Payment instrument bank country.', readOnly: true })
    .exactOptional(),
  bankName: z
    .string()
    .meta({ description: 'Payment instrument bank name.', readOnly: true })
    .exactOptional(),
  billingAddress: ContactObjectSchema.meta({ description: 'The billing address.' }).exactOptional(),
  bin: z
    .string()
    .meta({ description: "The card's bin (the PAN's first 6 digits).", readOnly: true })
    .exactOptional(),
  brand: PaymentCardBrandSchema.meta({ readOnly: true }).exactOptional(),
  createdTime: ServerTimestampSchema.meta({
    description: 'Payment instrument created time.',
  }).exactOptional(),
  customFields: ResourceCustomFieldsSchema.exactOptional(),
  customerId: ResourceIdSchema.meta({ description: "The сustomer's ID." }).exactOptional(),
  cvv: z
    .string()
    .meta({ description: "Card's cvv (card verification value).", writeOnly: true })
    .exactOptional(),
  expMonth: z.int().meta({ description: "Card's expiration month." }).exactOptional(),
  expYear: z.int().meta({ description: "Card's expiration year." }).exactOptional(),
  fingerprint: z
    .string()
    .meta({
      description:
        'A unique value to identify the payment instrument regardless of variable values. It contains alphanumeric values.',
      readOnly: true,
    })
    .exactOptional(),
  id: ResourceIdSchema.meta({
    description: 'The payment instrument ID.',
    readOnly: true,
  }).exactOptional(),
  last4: z
    .string()
    .meta({ description: "The PAN's last 4 digits.", readOnly: true })
    .exactOptional(),
  method: z
    .literal('payment-card')
    .meta({ description: 'The method of payment instrument.', readOnly: true })
    .exactOptional(),
  pan: z
    .string()
    .meta({ description: 'The card PAN (primary account number).', writeOnly: true })
    .exactOptional(),
  riskMetadata: RiskMetadataSchema.exactOptional(),
  status: z
    .enum(['active', 'inactive', 'expired', 'deactivated', 'verification-needed'])
    .meta({
      description:
        'Payment instrument status. When an instrument is `active` it means it has been used at least once for an approved transaction.\nTo remove an instrument from being in use, set it as `deactivated` (see the deactivation endpoint).\n',
    })
    .exactOptional(),
  updatedTime: ServerTimestampSchema.meta({
    description: 'Payment instrument updated time.',
  }).exactOptional(),
})

export type CommonPaymentCard = z.infer<typeof CommonPaymentCardSchema>

export const AuthTransactionLinkSchema = LinkSchema

export type AuthTransactionLink = z.infer<typeof AuthTransactionLinkSchema>

export const CommonBankAccountSchema = z.object({
  accountNumberType: z
    .enum(['BBAN', 'IBAN'])
    .default('BBAN')
    .meta({
      description:
        "Bank's account number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).",
    })
    .exactOptional(),
  accountType: z
    .enum(['checking', 'savings', 'other'])
    .meta({ description: "Bank's account type." })
    .exactOptional(),
  bankName: z.string().meta({ description: "Bank's name." }).exactOptional(),
  bic: z.string().meta({ description: 'Bank Identifier Code.' }).exactOptional(),
  billingAddress: ContactObjectSchema.meta({ description: 'The billing address.' }).exactOptional(),
  createdTime: ServerTimestampSchema.meta({
    description: 'Bank account created time.',
  }).exactOptional(),
  customFields: ResourceCustomFieldsSchema.exactOptional(),
  customerId: ResourceIdSchema.meta({ description: "The customer's ID." }).exactOptional(),
  fingerprint: z
    .string()
    .meta({
      description: 'A unique value to identify the bank account. It contains alphanumeric values.',
      readOnly: true,
    })
    .exactOptional(),
  id: ResourceIdSchema.meta({
    description: 'The payment instrument ID.',
    readOnly: true,
  }).exactOptional(),
  last4: z
    .string()
    .meta({ description: 'The last 4 digits of the bank account.', readOnly: true })
    .exactOptional(),
  method: z
    .literal('ach')
    .meta({ description: 'The method of payment instrument.', readOnly: true })
    .exactOptional(),
  riskMetadata: RiskMetadataSchema.exactOptional(),
  routingNumber: z.string().meta({ description: "Bank's routing number." }).exactOptional(),
  status: z
    .enum(['active', 'deactivated'])
    .meta({ description: 'Bank account status.', readOnly: true })
    .exactOptional(),
  updatedTime: ServerTimestampSchema.meta({
    description: 'Bank account updated time.',
  }).exactOptional(),
})

export type CommonBankAccount = z.infer<typeof CommonBankAccountSchema>

export const BankAccountSchema = z.intersection(
  CommonBankAccountSchema,
  z.object({
    _embedded: z
      .array(z.union([CustomerEmbedSchema]))
      .min(1)
      .meta({
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      })
      .exactOptional(),
    _links: z
      .array(z.union([SelfLinkSchema, CustomerLinkSchema]))
      .min(1)
      .meta({ description: 'The links related to resource.', readOnly: true })
      .exactOptional(),
  }),
)

export type BankAccount = z.infer<typeof BankAccountSchema>

export const BankAccountEmbedSchema = z
  .object({ bankAccount: BankAccountSchema.exactOptional() })
  .meta({ description: 'Bank Account object.', readOnly: true })

export type BankAccountEmbed = z.infer<typeof BankAccountEmbedSchema>

export const InvoiceDiscountSchema = z
  .object({
    amount: z
      .number()
      .meta({ description: 'Total amount that was discounted by this Coupon.' })
      .exactOptional(),
    couponId: ResourceIdSchema.meta({ description: "Coupon's ID." }).exactOptional(),
    description: z.string().meta({ description: 'Discount description.' }).exactOptional(),
    redemptionId: ResourceIdSchema.meta({ description: 'Redemption ID.' }).exactOptional(),
  })
  .meta({ readOnly: true })

export type InvoiceDiscount = z.infer<typeof InvoiceDiscountSchema>

export const CommonProductSchema = z
  .object({
    createdTime: ServerTimestampSchema.meta({
      description: 'The product created time.',
    }).exactOptional(),
    customFields: ResourceCustomFieldsSchema.exactOptional(),
    description: z
      .string()
      .max(512)
      .meta({ description: 'The product description.' })
      .exactOptional(),
    id: ResourceIdSchema.meta({
      description: 'The product ID.',
      examples: ['membership'],
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .max(255)
      .meta({ description: 'The product name.', examples: ['Premium membership'] }),
    options: z
      .array(z.string())
      .meta({
        description:
          'The product options such as color, size, etc. The product options definition does\nnot include option values. Those are defined within the plans.\n',
      })
      .exactOptional(),
    requiresShipping: z
      .boolean()
      .meta({
        description: 'If the product requires shipping, shipping calculations will be applied.',
        examples: [false],
      })
      .exactOptional(),
    unitLabel: z
      .string()
      .max(50)
      .default('unit')
      .meta({
        description: 'The unit label, such as per `seat` or per `unit`.',
        examples: ['seat'],
      })
      .exactOptional(),
    updatedTime: ServerTimestampSchema.meta({
      description: 'The product updated time.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Products include digital goods, services, and physical goods.\nProducts appear on invoice line items. If you set a tax category identifier,\ntaxes will be calculated upon invoice generation. If it is shippable,\nshipping will be calculated upon invoice generation. Pricing and\nvariations are set within Plans.\n',
  })

export type CommonProduct = z.infer<typeof CommonProductSchema>

export const ProductSchema = z.intersection(
  CommonProductSchema,
  z.object({
    _links: z
      .array(SelfLinkSchema)
      .min(1)
      .meta({ description: 'The links related to resource.', readOnly: true })
      .exactOptional(),
    accountingCode: z
      .string()
      .meta({ description: 'The product accounting code.', examples: ['4010'] })
      .exactOptional(),
    taxCategoryId: z
      .enum(['00000', '99999', '20010', '40030', '51020', '51010', '31000', '30070'])
      .meta({ description: "The product's tax category identifier string." })
      .exactOptional(),
  }),
)

export type Product = z.infer<typeof ProductSchema>

export const ProductEmbedSchema = z
  .object({ product: ProductSchema.exactOptional() })
  .meta({ description: 'Product object.', readOnly: true })

export type ProductEmbed = z.infer<typeof ProductEmbedSchema>

export const PlanPriceFormulaSchema = z.object({
  formula: z
    .enum(['fixed-fee', 'flat-rate', 'stairstep', 'tiered', 'volume'])
    .meta({
      description:
        'The price formula determines what algorithm is used to calculate the invoice price based on a few factors,\n- the quantity in the order (which may be variable if usage pricing, otherwise determined when creating the order)\n- the price brackets data\n\nTo determine which formula is correct, please see the price formula documentation.\n',
    }),
})

export type PlanPriceFormula = z.infer<typeof PlanPriceFormulaSchema>

export const PlanPeriodSchema = z.object({
  length: z.int().meta({ description: 'The length of time.' }),
  unit: z.enum(['day', 'week', 'month', 'year']).meta({ description: 'The unit of time.' }),
})

export type PlanPeriod = z.infer<typeof PlanPeriodSchema>

export const PlanBillingTimingSchema = z
  .enum(['prepaid', 'postpaid'])
  .default('prepaid')
  .meta({
    description:
      'The billing timing in relation to the service period.\nFor `prepaid` plans the customer pays when the service period starts,\nwhereas, for `postpaid` plans, the customer pays when the service period ends.\n',
  })

export type PlanBillingTiming = z.infer<typeof PlanBillingTimingSchema>

export const CommonPlanSchema = z.object({
  createdTime: ServerTimestampSchema.meta({ description: 'Plan created time.' }).exactOptional(),
  currency: CurrencyCodeSchema,
  currencySign: z.string().meta({ description: 'Currency sign.', readOnly: true }).exactOptional(),
  customFields: ResourceCustomFieldsSchema.exactOptional(),
  id: ResourceIdSchema.meta({ description: 'The plan ID.', readOnly: true }).exactOptional(),
  isTrialOnly: z
    .boolean()
    .meta({
      description: 'Whether a plan has a trial without recurring instructions.',
      readOnly: true,
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The plan name, displayed on invoices and receipts.' }),
  pricing: PlanPriceFormulaSchema,
  productId: ResourceIdSchema.meta({ description: 'The related product ID.' }),
  productOptions: z
    .record(z.string(), z.string())
    .meta({
      description: 'Name-value pairs to specify the product options.',
      examples: [{ color: 'red', size: 'xxl' }],
    })
    .exactOptional(),
  recurringInterval: z
    .intersection(
      PlanPeriodSchema,
      z.object({
        billingTiming: PlanBillingTimingSchema.exactOptional(),
        limit: z
          .int()
          .meta({
            description:
              'The number of invoices this subscription order will generate\n(if 1, it will not generate any beyond the initial order creation).\nFor example, set this property to `12`, when the `periodUnit` is month and the\n`periodDuration` is 1, for a 1 year contract billed monthly.\n',
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'The service interval. For a one-time item, use `null`.' })
    .exactOptional(),
  revision: z
    .int()
    .meta({
      description:
        'Increments when the plan is modified. \nCompare to materialized subscription items revision.\n',
      readOnly: true,
    })
    .exactOptional(),
  setup: z
    .object({
      price: z
        .number()
        .meta({ description: 'The price of a setup - 0 is a valid value (for free).' }),
    })
    .meta({ description: 'The setup. Set `null` if no setup.' })
    .exactOptional(),
  trial: z
    .object({
      period: PlanPeriodSchema,
      price: z.number().meta({ description: 'The price of the trial. For a free trial, use `0`.' }),
    })
    .meta({ description: 'The trial. Set `null` if no trial.' })
    .exactOptional(),
  updatedTime: ServerTimestampSchema.meta({ description: 'Plan updated time.' }).exactOptional(),
})

export type CommonPlan = z.infer<typeof CommonPlanSchema>

export const TimeUnitSchema = z.enum(['second', 'minute', 'hour', 'day', 'month', 'year'])

export type TimeUnit = z.infer<typeof TimeUnitSchema>

export const TimePluralUnitSchema = z.enum([
  'seconds',
  'minutes',
  'hours',
  'days',
  'months',
  'years',
])

export type TimePluralUnit = z.infer<typeof TimePluralUnitSchema>

export const DueTimeShiftInstructionSchema = z
  .object({
    duration: z.int().min(1).meta({ description: 'The number of the units.' }),
    unit: z.xor([TimeUnitSchema, TimePluralUnitSchema]),
  })
  .default({ duration: 1, unit: 'hour' })
  .meta({
    description:
      'The calculation instruction of due time.\nThis is used in conjunction with the **billing anchor** to calculate due time of invoice.\nThe chronology of due time shift is always **after**.\n',
  })

export type DueTimeShiftInstruction = z.infer<typeof DueTimeShiftInstructionSchema>

export const IssueTimeShiftInstructionSchema = z
  .object({
    chronology: z
      .literal('before')
      .meta({
        description: 'The chronology of the billing time relatively to the service period start.',
      }),
    duration: z.int().min(1).meta({ description: 'The number of the units.' }),
    unit: z.xor([TimeUnitSchema, TimePluralUnitSchema]),
  })
  .meta({
    description:
      'The calculation instruction of billing time.\nThis is used in conjunction with the **service period anchor** to calculate the time the invoice is issued.\n',
  })

export type IssueTimeShiftInstruction = z.infer<typeof IssueTimeShiftInstructionSchema>

export const InvoiceTimeShiftSchema = z
  .object({
    dueTimeShift: DueTimeShiftInstructionSchema.exactOptional(),
    issueTimeShift: IssueTimeShiftInstructionSchema.exactOptional(),
  })
  .meta({
    description:
      'The invoice time shift in conjunction with `billingTiming` allows to setup different billing use cases such as:\n- Bill immediately when the service period _starts_\n- Bill immediately after the service period _ends_\n- Bill _interval of time_ before the service period _starts_\n- Bill _interval of time_ after the service period _starts_\n- Bill _interval of time_ before the service period _ends_\n- Bill _interval of time_ after the service period _ends_\nIt allows to control the billing time.\n',
  })

export type InvoiceTimeShift = z.infer<typeof InvoiceTimeShiftSchema>

export const PlanSchema = z.intersection(
  CommonPlanSchema,
  z.object({
    _links: z
      .array(SelfLinkSchema)
      .min(1)
      .meta({ description: 'The links related to resource.', readOnly: true })
      .exactOptional(),
    invoiceTimeShift: InvoiceTimeShiftSchema.meta({
      description: 'You can shift issue time and due time of invoices for this plan.',
    }).exactOptional(),
  }),
)

export type Plan = z.infer<typeof PlanSchema>

export const PlanEmbedSchema = z
  .object({ plan: PlanSchema.exactOptional() })
  .meta({ description: 'Plan object.', readOnly: true })

export type PlanEmbed = z.infer<typeof PlanEmbedSchema>

export const ProductLinkSchema = LinkSchema

export type ProductLink = z.infer<typeof ProductLinkSchema>

export const InvoiceItemSchema = z.object({
  _embedded: z
    .array(z.union([ProductEmbedSchema, PlanEmbedSchema]))
    .min(1)
    .meta({
      description:
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .array(z.union([SelfLinkSchema, ProductLinkSchema]))
    .min(1)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  createdTime: ServerTimestampSchema.meta({
    description: 'Invoice item created time.',
  }).exactOptional(),
  description: z.string().meta({ description: "Invoice item's description." }).exactOptional(),
  discountAmount: z
    .number()
    .meta({ description: 'Invoice item discount amount.', readOnly: true })
    .exactOptional(),
  id: ResourceIdSchema.meta({
    description: 'The website identifier string.',
    readOnly: true,
  }).exactOptional(),
  periodEndTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'End time.' })
    .exactOptional(),
  periodNumber: z
    .int()
    .meta({ description: 'Invoice item subscription order period number.' })
    .exactOptional(),
  periodStartTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Start time.' })
    .exactOptional(),
  price: z
    .number()
    .meta({ description: "Invoice item's total price.", readOnly: true })
    .exactOptional(),
  productId: ResourceIdSchema.meta({ description: "The product's ID." }).exactOptional(),
  quantity: z.int().meta({ description: "Invoice item's quantity." }).exactOptional(),
  type: z.enum(['debit', 'credit']).meta({ description: "Invoice item's type." }),
  unitPrice: z.number().meta({ description: "Invoice item's price." }),
  updatedTime: ServerTimestampSchema.meta({
    description: 'Invoice item updated time.',
  }).exactOptional(),
})

export type InvoiceItem = z.infer<typeof InvoiceItemSchema>

export const InvoiceShippingSchema = z
  .object({
    calculator: z.enum(['manual', 'rebilly']).meta({ description: 'Shipping calculator.' }),
  })
  .meta({ description: 'Invoice shipping.' })

export type InvoiceShipping = z.infer<typeof InvoiceShippingSchema>

export const InvoiceTaxSchema = z
  .object({
    amount: z.int().meta({ description: 'A sum of all invoice taxes.' }).exactOptional(),
    calculator: z.enum(['manual', 'rebilly-taxjar']).meta({ description: 'Tax calculator.' }),
  })
  .meta({ description: 'Invoice taxes.' })

export type InvoiceTax = z.infer<typeof InvoiceTaxSchema>

export const CommonInvoiceSchema = z.object({
  abandonedTime: ServerTimestampSchema.meta({
    description: 'Invoice abandoned time.',
  }).exactOptional(),
  amount: z.number().meta({ description: "The invoice's amount.", readOnly: true }).exactOptional(),
  amountDue: z
    .number()
    .meta({ description: "The invoice's due amount.", readOnly: true })
    .exactOptional(),
  autopayRetryNumber: z
    .int()
    .min(0)
    .default(0)
    .meta({ description: 'Invoice autopay retry number.', readOnly: true })
    .exactOptional(),
  autopayScheduledTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Invoice autopay scheduled time.' })
    .exactOptional(),
  billingAddress: ContactObjectSchema.meta({
    description: "Invoice's billing address.",
  }).exactOptional(),
  collectionPeriod: z
    .int()
    .meta({
      description: 'Collection period - difference between paidTime and issuedTime in days.',
      readOnly: true,
    })
    .exactOptional(),
  createdTime: ServerTimestampSchema.meta({ description: 'Invoice created time.' }).exactOptional(),
  currency: CurrencyCodeSchema,
  delinquentCollectionPeriod: z
    .int()
    .meta({
      description:
        'Delinquent collection period - difference between paidTime and dueTime in days.',
      readOnly: true,
    })
    .exactOptional(),
  deliveryAddress: ContactObjectSchema.meta({
    description: "Invoice's delivery address.",
  }).exactOptional(),
  discountAmount: z
    .number()
    .meta({ description: "The invoice's discounts amount.", readOnly: true })
    .exactOptional(),
  discounts: z
    .array(InvoiceDiscountSchema)
    .meta({ description: 'Discounts applied.', readOnly: true })
    .exactOptional(),
  dueTime: ServerTimestampSchema.meta({ description: 'Invoice due time.' }).exactOptional(),
  id: ResourceIdSchema.meta({ description: 'The invoice ID.', readOnly: true }).exactOptional(),
  invoiceNumber: z
    .int()
    .meta({
      description:
        'An auto-incrementing number based on the sequence of invoices for any particular customer.',
      readOnly: true,
    })
    .exactOptional(),
  issuedTime: ServerTimestampSchema.meta({ description: 'Invoice issued time.' }).exactOptional(),
  items: z
    .array(InvoiceItemSchema)
    .meta({ description: 'Invoice items array.', readOnly: true })
    .exactOptional(),
  notes: z
    .string()
    .meta({ description: 'Notes for the customer which will be displayed on the invoice.' })
    .exactOptional(),
  paidTime: ServerTimestampSchema.meta({ description: 'Invoice paid time.' }).exactOptional(),
  paymentFormUrl: z
    .url()
    .meta({
      description:
        "URL where the customer can be redirected to pay for the invoice\nwith one of the methods which are available for this customer.\nIt's an alternative to creating a new transaction with empty `methods`.\n",
      readOnly: true,
    })
    .exactOptional(),
  poNumber: z
    .string()
    .nullable()
    .meta({
      description: 'Purchase order number which will be displayed on the invoice.',
      examples: ['PO123456'],
    })
    .exactOptional(),
  shipping: InvoiceShippingSchema.exactOptional(),
  status: z
    .enum([
      'draft',
      'unpaid',
      'paid',
      'past-due',
      'delinquent',
      'abandoned',
      'voided',
      'partially-refunded',
      'refunded',
      'disputed',
    ])
    .meta({ description: 'Invoice status.', readOnly: true })
    .exactOptional(),
  subscriptionId: ResourceIdSchema.meta({
    description: "The related order's ID if available, otherwise null.",
    readOnly: true,
  }).exactOptional(),
  subtotalAmount: z
    .number()
    .meta({ description: "The invoice's subtotal amount.", readOnly: true })
    .exactOptional(),
  tax: InvoiceTaxSchema.exactOptional(),
  updatedTime: ServerTimestampSchema.meta({ description: 'Invoice updated time.' }).exactOptional(),
  voidedTime: ServerTimestampSchema.meta({ description: 'Invoice voided time.' }).exactOptional(),
  websiteId: ResourceIdSchema.meta({ description: 'The website ID.' }),
})

export type CommonInvoice = z.infer<typeof CommonInvoiceSchema>

export const OrganizationQuestionnaireSchema = z.object({
  integrationType: z
    .string()
    .meta({ description: 'What kind of integration organization looks for.' })
    .exactOptional(),
  launchTiming: z.string().meta({ description: 'Desired time to go live.' }).exactOptional(),
  monthlyTransactions: z
    .string()
    .meta({ description: 'The amount of monthly processed transaction.' })
    .exactOptional(),
  products: z
    .array(z.string())
    .meta({ description: 'The list of products organization is interested in.' })
    .exactOptional(),
  role: z.string().meta({ description: 'The role of the owner.' }).exactOptional(),
})

export type OrganizationQuestionnaire = z.infer<typeof OrganizationQuestionnaireSchema>

export const OrganizationSchema = z.object({
  _links: z
    .array(SelfLinkSchema)
    .min(1)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  address: z
    .string()
    .max(60)
    .meta({ description: 'The organization street address.' })
    .exactOptional(),
  address2: z
    .string()
    .max(60)
    .meta({ description: 'The organization street address.' })
    .exactOptional(),
  city: z.string().max(45).meta({ description: 'The organization city.' }).exactOptional(),
  country: z
    .string()
    .regex(/^[A-Z]{2}$/)
    .meta({ description: 'The organization country ISO Alpha-2 code.' }),
  createdTime: ServerTimestampSchema.meta({
    description: 'The organization created time.',
  }).exactOptional(),
  emails: ContactEmailsSchema.exactOptional(),
  id: ResourceIdSchema.meta({
    description: 'The organization identifier string.',
    readOnly: true,
  }).exactOptional(),
  invoiceTimeZone: z
    .string()
    .max(50)
    .meta({
      description:
        'Invoice will use this time zone to display time otherwise UTC will be used. Example "America/New_York".',
    })
    .exactOptional(),
  isPrimary: z
    .boolean()
    .meta({
      description:
        'True, if Organization is primary (available to set as true only, other organizations will become as isPrimary=false).',
    })
    .exactOptional(),
  name: z.string().max(60).meta({ description: 'The organization name.' }),
  phoneNumbers: ContactPhoneNumbersSchema.exactOptional(),
  postalCode: z
    .string()
    .max(10)
    .meta({ description: 'The organization postal code.' })
    .exactOptional(),
  questionnaire: OrganizationQuestionnaireSchema.exactOptional(),
  region: z
    .string()
    .max(45)
    .meta({ description: 'The organization region (state).' })
    .exactOptional(),
  taxDescriptor: z
    .string()
    .max(255)
    .meta({ description: "The organization's tax label. This will be displayed on the invoice." })
    .exactOptional(),
  updatedTime: ServerTimestampSchema.meta({
    description: 'The organization updated time.',
  }).exactOptional(),
})

export type Organization = z.infer<typeof OrganizationSchema>

export const OrganizationEmbedSchema = z
  .object({ organization: OrganizationSchema.exactOptional() })
  .meta({ description: 'Organization object.', readOnly: true })

export type OrganizationEmbed = z.infer<typeof OrganizationEmbedSchema>

export const OrganizationLinkSchema = LinkSchema

export type OrganizationLink = z.infer<typeof OrganizationLinkSchema>

export const TransactionAllocationsLinkSchema = LinkSchema

export type TransactionAllocationsLink = z.infer<typeof TransactionAllocationsLinkSchema>

export const RecalculateInvoiceLinkSchema = LinkSchema

export type RecalculateInvoiceLink = z.infer<typeof RecalculateInvoiceLinkSchema>

export const SubscriptionLinkSchema = LinkSchema

export type SubscriptionLink = z.infer<typeof SubscriptionLinkSchema>

export const InvoiceRetryScheduleInstructionSchema = z
  .object({
    method: z.enum(['intelligent', 'immediately', 'date-interval', 'day-of-month', 'day-of-week']),
  })
  .meta({ description: 'The calculation instruction of scheduled time.' })

export type InvoiceRetryScheduleInstruction = z.infer<typeof InvoiceRetryScheduleInstructionSchema>

export const GatewayAccountLinkSchema = LinkSchema

export type GatewayAccountLink = z.infer<typeof GatewayAccountLinkSchema>

export const PaymentCardLinkSchema = LinkSchema

export type PaymentCardLink = z.infer<typeof PaymentCardLinkSchema>

export const ParentTransactionLinkSchema = LinkSchema

export type ParentTransactionLink = z.infer<typeof ParentTransactionLinkSchema>

export const RetriedTransactionLinkSchema = LinkSchema

export type RetriedTransactionLink = z.infer<typeof RetriedTransactionLinkSchema>

export const RefundUrlLinkSchema = LinkSchema

export type RefundUrlLink = z.infer<typeof RefundUrlLinkSchema>

export const TransactionUpdateUrlLinkSchema = LinkSchema

export type TransactionUpdateUrlLink = z.infer<typeof TransactionUpdateUrlLinkSchema>

export const DisputeLinkSchema = LinkSchema

export type DisputeLink = z.infer<typeof DisputeLinkSchema>

export const InvoicesLinkSchema = LinkSchema

export type InvoicesLink = z.infer<typeof InvoicesLinkSchema>

export const QueryUrlLinkSchema = LinkSchema

export type QueryUrlLink = z.infer<typeof QueryUrlLinkSchema>

export const LanguageIsoCodeSchema = z
  .string()
  .regex(/[a-zA-Z]{2}/)
  .meta({ description: 'Language (two letter ISO 639-1 code).', examples: ['US'] })

export type LanguageIsoCode = z.infer<typeof LanguageIsoCodeSchema>

export const MoneyAmountSchema = z.number().meta({ examples: [10] })

export type MoneyAmount = z.infer<typeof MoneyAmountSchema>

export const MoneySchema = z.object({ amount: MoneyAmountSchema, currency: CurrencyCodeSchema })

export type Money = z.infer<typeof MoneySchema>

export const PurchaseBumpStatusSchema = z
  .enum(['presented', 'rejected', 'selected', 'unknown'])
  .meta({ description: 'Bump offer status.' })

export type PurchaseBumpStatus = z.infer<typeof PurchaseBumpStatusSchema>

export const PurchaseBumpOfferSchema = z.object({
  bumpAmount: MoneyAmountSchema.meta({ description: 'Bump amount.' }),
  bumpAmountInUsd: MoneyAmountSchema.meta({
    description: 'Bump amount in USD.',
    readOnly: true,
  }).exactOptional(),
  customFields: ResourceCustomFieldsSchema.exactOptional(),
  offerId: z.string().meta({ description: 'Offer ID.' }),
  offerType: z.string().meta({ description: 'Offer Type.', examples: ['bonus'] }),
})

export type PurchaseBumpOffer = z.infer<typeof PurchaseBumpOfferSchema>

export const PurchaseBumpOfferListSchema = z.array(PurchaseBumpOfferSchema).min(1)

export type PurchaseBumpOfferList = z.infer<typeof PurchaseBumpOfferListSchema>

export const PurchaseBumpSplitVersionNameSchema = z
  .string()
  .meta({ description: 'The name of bump offer version, useful to make split tests.' })

export type PurchaseBumpSplitVersionName = z.infer<typeof PurchaseBumpSplitVersionNameSchema>

export const TransactionNotificationUrlSchema = z
  .url()
  .meta({
    description:
      "The URL where a server-to-server POST notification will be sent.  It  will be sent when the\ntransaction's result is finalized after a timeout or an offsite interaction. Do not trust the\nnotification; follow with a GET request to confirm the result of the transaction. Please\nrespond with a 2xx HTTP status code, or we will reattempt the request again.\nThe 2 placeholders are available to use in this URI: `{id}` and `{result}`.\n",
  })

export type TransactionNotificationUrl = z.infer<typeof TransactionNotificationUrlSchema>

export const CommonScheduleInstructionSchema = z
  .object({
    method: z.enum([
      'auto',
      'intelligent',
      'immediately',
      'date-interval',
      'day-of-month',
      'day-of-week',
    ]),
  })
  .meta({ description: 'The calculation instruction of scheduled time.' })

export type CommonScheduleInstruction = z.infer<typeof CommonScheduleInstructionSchema>

export const PaymentRetrySchema = z.object({
  afterAttemptPolicy: z
    .enum(['none', 'change-subscription-renewal-time'])
    .meta({ description: 'The policy on the attempt finishes.' }),
  afterRetryEndPolicy: z
    .enum(['none', 'cancel-subscription'])
    .meta({ description: 'The policy on the retry ends.' }),
  attempts: z
    .array(
      z.object({
        paymentInstruction: AmountAdjustmentSchema,
        scheduleInstruction: CommonScheduleInstructionSchema,
      }),
    )
    .min(1),
})

export type PaymentRetry = z.infer<typeof PaymentRetrySchema>

type AuthTransactionEmbedType = { authTransaction?: z.infer<typeof TransactionSchema> }

export const AuthTransactionEmbedSchema: z.ZodType<AuthTransactionEmbedType> = z
  .object({ authTransaction: z.lazy(() => TransactionSchema).exactOptional() })
  .meta({ description: 'Auth Transaction object.', readOnly: true })

export type AuthTransactionEmbed = z.infer<typeof AuthTransactionEmbedSchema>

type TransactionType = z.infer<typeof CommonTransactionSchema> & {
  _embedded?: (
    | z.infer<typeof ParentTransactionEmbedSchema>
    | z.infer<typeof RetriedTransactionEmbedSchema>
    | z.infer<typeof GatewayAccountEmbedSchema>
    | z.infer<typeof CustomerEmbedSchema>
    | z.infer<typeof LeadSourceEmbedSchema>
    | z.infer<typeof WebsiteEmbedSchema>
    | z.infer<typeof PaymentCardEmbedSchema>
    | z.infer<typeof BankAccountEmbedSchema>
    | z.infer<typeof InvoicesEmbedSchema>
  )[]
  _links?: (
    | z.infer<typeof SelfLinkSchema>
    | z.infer<typeof WebsiteLinkSchema>
    | z.infer<typeof CustomerLinkSchema>
    | z.infer<typeof GatewayAccountLinkSchema>
    | z.infer<typeof PaymentCardLinkSchema>
    | z.infer<typeof ParentTransactionLinkSchema>
    | z.infer<typeof RetriedTransactionLinkSchema>
    | z.infer<typeof LeadSourceLinkSchema>
    | z.infer<typeof ApprovalUrlLinkSchema>
    | z.infer<typeof RefundUrlLinkSchema>
    | z.infer<typeof TransactionUpdateUrlLinkSchema>
    | z.infer<typeof DisputeLinkSchema>
    | z.infer<typeof InvoicesLinkSchema>
    | z.infer<typeof QueryUrlLinkSchema>
  )[]
  acquirerName?: z.infer<typeof AcquirerNameSchema>
  arn?: string
  bin?: string
  bumpOffer?: {
    language?: z.infer<typeof LanguageIsoCodeSchema>
    order?: z.infer<typeof MoneySchema>
    outcome?: z.infer<typeof PurchaseBumpStatusSchema>
    presentedOffers?: z.infer<typeof PurchaseBumpOfferListSchema>
    selectedOffer?: z.infer<typeof PurchaseBumpOfferSchema>
    version?: z.infer<typeof PurchaseBumpSplitVersionNameSchema>
  }
  dcc?: {
    base?: z.infer<typeof MoneySchema>
    outcome?: 'rejected' | 'selected' | 'unknown'
    quote?: z.infer<typeof MoneySchema>
    usdMarkup?: z.infer<typeof MoneyAmountSchema>
  }
  discrepancyTime?: string | null
  disputeStatus?: 'response-needed' | 'under-review' | 'forfeited' | 'won' | 'lost' | 'unknown'
  disputeTime?: string | null
  gateway?: {
    avsResponse?: {
      code?: string
      message?: string
      originalCode?: string
      originalMessage?: string
    }
    cvvResponse?: {
      code?: string
      message?: string
      originalCode?: string
      originalMessage?: string
    }
    response?: {
      code?: string
      message?: string
      originalCode?: string
      originalMessage?: string
      type?: string
    }
  }
  gatewayAccountId?: z.infer<typeof ResourceIdSchema>
  gatewayTransactionId?: z.infer<typeof ResourceIdSchema>
  hadDiscrepancy?: boolean
  hasBumpOffer?: boolean
  hasDcc?: boolean
  isDisputed?: boolean
  isMerchantInitiated?: boolean
  isProcessedOutside?: boolean
  isReconciled?: boolean
  method?: z.infer<typeof PaymentMethodSchema>
  notificationUrl?: z.infer<typeof TransactionNotificationUrlSchema>
  orderId?: string
  paymentInstrument?: z.infer<typeof PaymentInstrumentSchema>
  referenceData?: { [key: string]: string } | null
  reportAmount?: number
  reportCurrency?: z.infer<typeof CurrencyCodeSchema>
  retriedTransactionId?: z.infer<typeof ResourceIdSchema>
  retriesResult?: 'approved' | 'canceled' | 'declined' | 'scheduled'
  retryInstruction?: z.infer<typeof PaymentRetrySchema>
  revision?: number
  riskMetadata?: z.infer<typeof RiskMetadataSchema>
  riskScore?: number
  scheduledTime?: string
  settlementTime?: string | null
  velocity?: number
}

export const TransactionSchema: z.ZodType<TransactionType> = z.intersection(
  CommonTransactionSchema,
  z.object({
    _embedded: z
      .array(
        z.union([
          z.lazy(() => ParentTransactionEmbedSchema),
          z.lazy(() => RetriedTransactionEmbedSchema),
          GatewayAccountEmbedSchema,
          CustomerEmbedSchema,
          LeadSourceEmbedSchema,
          WebsiteEmbedSchema,
          z.lazy(() => PaymentCardEmbedSchema),
          BankAccountEmbedSchema,
          z.lazy(() => InvoicesEmbedSchema),
        ]),
      )
      .min(1)
      .meta({
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      })
      .exactOptional(),
    _links: z
      .array(
        z.union([
          SelfLinkSchema,
          WebsiteLinkSchema,
          CustomerLinkSchema,
          GatewayAccountLinkSchema,
          PaymentCardLinkSchema,
          ParentTransactionLinkSchema,
          RetriedTransactionLinkSchema,
          LeadSourceLinkSchema,
          ApprovalUrlLinkSchema,
          RefundUrlLinkSchema,
          TransactionUpdateUrlLinkSchema,
          DisputeLinkSchema,
          InvoicesLinkSchema,
          QueryUrlLinkSchema,
        ]),
      )
      .min(1)
      .meta({ description: 'The links related to resource.', readOnly: true })
      .exactOptional(),
    acquirerName: AcquirerNameSchema.meta({
      description: 'Acquirer name, available only when transaction use gateway, else null.',
      readOnly: true,
    }).exactOptional(),
    arn: z
      .string()
      .meta({
        description: 'The acquirer reference number.',
        examples: ['74836950144358910018150'],
        readOnly: true,
      })
      .exactOptional(),
    bin: z.string().meta({ description: 'Payment Card BIN.', readOnly: true }).exactOptional(),
    bumpOffer: z
      .object({
        language: LanguageIsoCodeSchema.meta({
          description:
            'The language of the bump offer that was displayed to user (useful for finding any translation problems).',
        }).exactOptional(),
        order: MoneySchema.meta({ description: 'Initial amount and currency.' }).exactOptional(),
        outcome: PurchaseBumpStatusSchema.exactOptional(),
        presentedOffers: PurchaseBumpOfferListSchema.meta({
          description: 'Offers presented to a customer.',
        }).exactOptional(),
        selectedOffer: PurchaseBumpOfferSchema.meta({
          description:
            'Offer selected by a customer. Null if bump offer outcome is not `selected`.',
        }).exactOptional(),
        version: PurchaseBumpSplitVersionNameSchema.meta({
          description:
            'The name of the version that was picked (useful for measuring split tests).',
        }).exactOptional(),
      })
      .meta({
        description: 'Bump offer information. Null if hasBumpOffer is false.',
        readOnly: true,
      })
      .exactOptional(),
    dcc: z
      .object({
        base: MoneySchema.meta({
          description: 'Initial amount and currency to convert from.',
        }).exactOptional(),
        outcome: z
          .enum(['rejected', 'selected', 'unknown'])
          .meta({ description: 'Dynamic Currency Conversion outcome.' })
          .exactOptional(),
        quote: MoneySchema.meta({
          description: 'Suggested amount and currency to convert to.',
        }).exactOptional(),
        usdMarkup: MoneyAmountSchema.meta({
          description: 'The amount of markup translated to USD.',
        }).exactOptional(),
      })
      .meta({
        description: 'Dynamic Currency Conversion detailed information. Null if hasDcc is false.',
        readOnly: true,
      })
      .exactOptional(),
    discrepancyTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The time of the most recent discrepancy on the transaction.',
        readOnly: true,
      })
      .exactOptional(),
    disputeStatus: z
      .enum(['response-needed', 'under-review', 'forfeited', 'won', 'lost', 'unknown'])
      .nullable()
      .meta({ description: "The dispute's status, else null.", readOnly: true })
      .exactOptional(),
    disputeTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Time the dispute was created, else null.', readOnly: true })
      .exactOptional(),
    gateway: z
      .object({
        avsResponse: z
          .object({
            code: z.string().meta({ description: 'The response code.' }).exactOptional(),
            message: z.string().meta({ description: 'The response message.' }).exactOptional(),
            originalCode: z
              .string()
              .meta({ description: 'The raw response code.' })
              .exactOptional(),
            originalMessage: z
              .string()
              .meta({ description: 'The raw response message.' })
              .exactOptional(),
          })
          .meta({ description: "The AVS gateway's response." })
          .exactOptional(),
        cvvResponse: z
          .object({
            code: z.string().meta({ description: 'The response code.' }).exactOptional(),
            message: z.string().meta({ description: 'The response message.' }).exactOptional(),
            originalCode: z
              .string()
              .meta({ description: 'The raw response code.' })
              .exactOptional(),
            originalMessage: z
              .string()
              .meta({ description: 'The raw response message.' })
              .exactOptional(),
          })
          .meta({ description: "The CVV gateway's response." })
          .exactOptional(),
        response: z
          .object({
            code: z.string().meta({ description: "The gateway's response code." }).exactOptional(),
            message: z
              .string()
              .meta({ description: "The gateway's response message." })
              .exactOptional(),
            originalCode: z
              .string()
              .meta({ description: "The raw, unmapped gateway's response code." })
              .exactOptional(),
            originalMessage: z
              .string()
              .meta({ description: "The raw, unmapped gateway's response message." })
              .exactOptional(),
            type: z.string().meta({ description: "The gateway's response type." }).exactOptional(),
          })
          .meta({ description: "The gateway's response." })
          .exactOptional(),
      })
      .meta({ description: 'The related gateway information.', readOnly: true })
      .exactOptional(),
    gatewayAccountId: ResourceIdSchema.meta({
      description: "The transaction's Gateway Account ID.",
      readOnly: true,
    }).exactOptional(),
    gatewayTransactionId: ResourceIdSchema.meta({
      description: "The gateway's transaction ID.",
      readOnly: true,
    }).exactOptional(),
    hadDiscrepancy: z
      .boolean()
      .meta({
        description:
          'True if the transaction has been updated due to a discrepancy with its. source of truth.',
        readOnly: true,
      })
      .exactOptional(),
    hasBumpOffer: z
      .boolean()
      .meta({ description: 'True if transaction has a Bump offer.', readOnly: true })
      .exactOptional(),
    hasDcc: z
      .boolean()
      .meta({
        description: 'True if transaction has Dynamic Currency Conversion applied.',
        readOnly: true,
      })
      .exactOptional(),
    isDisputed: z
      .boolean()
      .meta({ description: 'True if transaction is disputed.', readOnly: true })
      .exactOptional(),
    isMerchantInitiated: z
      .boolean()
      .meta({ description: 'True if the transaction was initiated by the merchant.' })
      .exactOptional(),
    isProcessedOutside: z
      .boolean()
      .meta({ description: 'True if the transaction was processed outside of Rebilly.' })
      .exactOptional(),
    isReconciled: z
      .boolean()
      .meta({
        description: 'True if the transaction has been verified with gateway batch data.',
        readOnly: true,
      })
      .exactOptional(),
    method: PaymentMethodSchema.meta({
      description: 'Payment Method. Use `paymentInstrument.method` instead.',
      deprecated: true,
    }).exactOptional(),
    notificationUrl: TransactionNotificationUrlSchema.exactOptional(),
    orderId: z
      .string()
      .meta({
        description:
          "The transaction's order ID.  This ID must be unique within a 24 hour period. This field was renamed to the `requestId`.",
        deprecated: true,
      })
      .exactOptional(),
    paymentInstrument: PaymentInstrumentSchema.exactOptional(),
    referenceData: z
      .record(z.string(), z.string())
      .nullable()
      .meta({
        description: 'Transaction reference data.',
        examples: [{ gatewayTransactionId: 'GAT123' }],
        readOnly: true,
      })
      .exactOptional(),
    reportAmount: z
      .number()
      .meta({
        description: 'Transaction amount converted to organization&nbsp;selected report currency.',
        readOnly: true,
      })
      .exactOptional(),
    reportCurrency: CurrencyCodeSchema.meta({ readOnly: true }).exactOptional(),
    retriedTransactionId: ResourceIdSchema.meta({
      description: 'The retried transaction ID.',
      readOnly: true,
    }).exactOptional(),
    retriesResult: z
      .enum(['approved', 'canceled', 'declined', 'scheduled'])
      .meta({ description: 'Retries sequence result.', readOnly: true })
      .exactOptional(),
    retryInstruction: PaymentRetrySchema.exactOptional(),
    revision: z
      .int()
      .meta({
        description:
          'The number of times the transaction data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
        readOnly: true,
      })
      .exactOptional(),
    riskMetadata: RiskMetadataSchema.meta({ description: 'Risk metadata.' }).exactOptional(),
    riskScore: z
      .int()
      .meta({ description: "The transaction's risk score.", readOnly: true })
      .exactOptional(),
    scheduledTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time the transaction is scheduled for collection.' })
      .exactOptional(),
    settlementTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The time that the transaction was settled by the banking instuition.',
        readOnly: true,
      })
      .exactOptional(),
    velocity: z
      .int()
      .meta({
        description: 'The number of transactions by the same customer in the past 24 hours.',
      })
      .exactOptional(),
  }),
)

export type Transaction = z.infer<typeof TransactionSchema>

type ParentTransactionEmbedType = { parentTransaction?: z.infer<typeof TransactionSchema> }

export const ParentTransactionEmbedSchema: z.ZodType<ParentTransactionEmbedType> = z
  .object({ parentTransaction: z.lazy(() => TransactionSchema).exactOptional() })
  .meta({ description: 'Retried Transaction object.', readOnly: true })

export type ParentTransactionEmbed = z.infer<typeof ParentTransactionEmbedSchema>

type RetriedTransactionEmbedType = { retriedTransaction?: z.infer<typeof TransactionSchema> }

export const RetriedTransactionEmbedSchema: z.ZodType<RetriedTransactionEmbedType> = z
  .object({ retriedTransaction: z.lazy(() => TransactionSchema).exactOptional() })
  .meta({ description: 'Parent Transaction object.', readOnly: true })

export type RetriedTransactionEmbed = z.infer<typeof RetriedTransactionEmbedSchema>

type PaymentCardEmbedType = { paymentCard?: z.infer<typeof PaymentCardSchema> }

export const PaymentCardEmbedSchema: z.ZodType<PaymentCardEmbedType> = z
  .object({ paymentCard: z.lazy(() => PaymentCardSchema).exactOptional() })
  .meta({ description: 'Payment Card object.', readOnly: true })

export type PaymentCardEmbed = z.infer<typeof PaymentCardEmbedSchema>

type PaymentCardType = z.infer<typeof CommonPaymentCardSchema> & {
  _embedded?: (z.infer<typeof AuthTransactionEmbedSchema> | z.infer<typeof CustomerEmbedSchema>)[]
  _links?: (
    | z.infer<typeof SelfLinkSchema>
    | z.infer<typeof CustomerLinkSchema>
    | z.infer<typeof AuthTransactionLinkSchema>
    | z.infer<typeof ApprovalUrlLinkSchema>
  )[]
  expirationReminderNumber?: number
  expirationReminderTime?: z.infer<typeof ServerTimestampSchema>
  stickyGatewayAccountId?: string
}

export const PaymentCardSchema: z.ZodType<PaymentCardType> = z.intersection(
  CommonPaymentCardSchema,
  z.object({
    _embedded: z
      .array(z.union([z.lazy(() => AuthTransactionEmbedSchema), CustomerEmbedSchema]))
      .min(1)
      .meta({
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      })
      .exactOptional(),
    _links: z
      .array(
        z.union([
          SelfLinkSchema,
          CustomerLinkSchema,
          AuthTransactionLinkSchema,
          ApprovalUrlLinkSchema,
        ]),
      )
      .min(1)
      .meta({ description: 'The links related to resource.', readOnly: true })
      .exactOptional(),
    expirationReminderNumber: z
      .int()
      .meta({ description: 'Number of expiration reminder events triggered.', readOnly: true })
      .exactOptional(),
    expirationReminderTime: ServerTimestampSchema.nullable()
      .meta({ description: 'Time expiration reminder event will be triggered.' })
      .exactOptional(),
    stickyGatewayAccountId: z
      .string()
      .meta({ description: 'Default gateway account ID used for transactions.', readOnly: true })
      .exactOptional(),
  }),
)

export type PaymentCard = z.infer<typeof PaymentCardSchema>

type InvoicesEmbedType = { invoices?: z.infer<typeof InvoiceSchema>[] }

export const InvoicesEmbedSchema: z.ZodType<InvoicesEmbedType> = z
  .object({ invoices: z.array(z.lazy(() => InvoiceSchema)).exactOptional() })
  .meta({ description: 'Invoices collection.', readOnly: true })

export type InvoicesEmbed = z.infer<typeof InvoicesEmbedSchema>

type InvoiceType = z.infer<typeof CommonInvoiceSchema> & { [key: string]: unknown } & {
  _embedded?: (
    | z.infer<typeof CustomerEmbedSchema>
    | z.infer<typeof WebsiteEmbedSchema>
    | z.infer<typeof OrganizationEmbedSchema>
    | z.infer<typeof LeadSourceEmbedSchema>
  )[]
  _links?: (
    | z.infer<typeof SelfLinkSchema>
    | z.infer<typeof CustomerLinkSchema>
    | z.infer<typeof WebsiteLinkSchema>
    | z.infer<typeof OrganizationLinkSchema>
    | z.infer<typeof LeadSourceLinkSchema>
    | z.infer<typeof TransactionAllocationsLinkSchema>
    | z.infer<typeof RecalculateInvoiceLinkSchema>
    | z.infer<typeof SubscriptionLinkSchema>
  )[]
  customerId?: z.infer<typeof ResourceIdSchema>
  dueReminderNumber?: number
  dueReminderTime?: z.infer<typeof ServerTimestampSchema>
  retryInstruction?: {
    afterAttemptPolicies: 'change-subscription-renewal-time'[]
    afterRetryEndPolicies: ('abandon-invoice' | 'cancel-subscription')[]
    attempts: { scheduleInstruction: z.infer<typeof InvoiceRetryScheduleInstructionSchema> }[]
  }
  revision?: number
  transactions?: z.infer<typeof TransactionSchema>[]
  type?: 'initial' | 'renewal' | 'interim' | 'cancellation' | 'one-time' | 'refund' | 'charge'
}

export const InvoiceSchema: z.ZodType<InvoiceType> = z.intersection(
  z.intersection(CommonInvoiceSchema, z.any()),
  z.object({
    _embedded: z
      .array(
        z.union([
          CustomerEmbedSchema,
          WebsiteEmbedSchema,
          OrganizationEmbedSchema,
          LeadSourceEmbedSchema,
        ]),
      )
      .min(1)
      .meta({
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      })
      .exactOptional(),
    _links: z
      .array(
        z.union([
          SelfLinkSchema,
          CustomerLinkSchema,
          WebsiteLinkSchema,
          OrganizationLinkSchema,
          LeadSourceLinkSchema,
          TransactionAllocationsLinkSchema,
          RecalculateInvoiceLinkSchema,
          SubscriptionLinkSchema,
        ]),
      )
      .min(1)
      .meta({ description: 'The links related to resource.', readOnly: true })
      .exactOptional(),
    customerId: ResourceIdSchema.meta({ description: "The сustomer's ID." }).exactOptional(),
    dueReminderNumber: z
      .int()
      .meta({ description: 'Number of past due reminder events triggered.', readOnly: true })
      .exactOptional(),
    dueReminderTime: ServerTimestampSchema.nullable()
      .meta({ description: 'Time past due reminder event will be triggered.' })
      .exactOptional(),
    retryInstruction: z
      .object({
        afterAttemptPolicies: z
          .array(z.literal('change-subscription-renewal-time'))
          .meta({ description: 'The policy on the attempt finishes.' }),
        afterRetryEndPolicies: z
          .array(z.enum(['abandon-invoice', 'cancel-subscription']))
          .meta({ description: 'The policy on the retry ends.' }),
        attempts: z
          .array(z.object({ scheduleInstruction: InvoiceRetryScheduleInstructionSchema }))
          .min(1),
      })
      .meta({ description: 'The invoice retry instruction.' })
      .exactOptional(),
    revision: z
      .int()
      .meta({
        description:
          'The number of times the invoice data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
        readOnly: true,
      })
      .exactOptional(),
    transactions: z
      .array(z.lazy(() => TransactionSchema))
      .meta({ description: 'Invoice transactions array.', readOnly: true })
      .exactOptional(),
    type: z
      .enum(['initial', 'renewal', 'interim', 'cancellation', 'one-time', 'refund', 'charge'])
      .meta({ description: 'Invoice type.', readOnly: true })
      .exactOptional(),
  }),
)

export type Invoice = z.infer<typeof InvoiceSchema>

export const AuthenticationOptionsSchema = z.object({
  authTokenTtl: z
    .int()
    .meta({ description: 'The default lifetime of the auth-token in seconds.' })
    .exactOptional(),
  credentialTtl: z
    .int()
    .meta({ description: 'The default lifetime of the credential in seconds.' })
    .exactOptional(),
  otpRequired: z
    .boolean()
    .meta({ description: 'Should OTP be required to exchange token.' })
    .exactOptional(),
  passwordPattern: z.string().meta({ description: 'Allowed password pattern.' }).exactOptional(),
  resetTokenTtl: z
    .int()
    .meta({ description: 'The default lifetime of the reset-token in seconds.' })
    .exactOptional(),
})

export type AuthenticationOptions = z.infer<typeof AuthenticationOptionsSchema>

export const AuthenticationTokenSchema = z.object({
  credentialId: ResourceIdSchema.meta({
    description: "The credential's ID.",
    readOnly: true,
  }).exactOptional(),
  mode: z
    .enum(['password', 'passwordless'])
    .default('password')
    .meta({ description: "The token's generation mode.", writeOnly: true })
    .exactOptional(),
  otpRequired: z
    .boolean()
    .meta({ description: 'Should OTP be required to exchange this token.' })
    .exactOptional(),
  token: z
    .string()
    .meta({ description: 'The token identifier string.', readOnly: true })
    .exactOptional(),
})

export type AuthenticationToken = z.infer<typeof AuthenticationTokenSchema>

export const AuthenticationTokenMetadataSchema = z.object({
  _links: z
    .array(SelfLinkSchema)
    .min(1)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  expiredTime: z.iso
    .datetime({ offset: true })
    .meta({ description: "Token's expired time." })
    .exactOptional(),
})

export type AuthenticationTokenMetadata = z.infer<typeof AuthenticationTokenMetadataSchema>

export const AuthorizeNetSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        apiLoginId: z.string().meta({ description: 'AuthorizeNet Gateway api login ID.' }),
        transactionKey: z.string().meta({ description: 'AuthorizeNet Gateway Transaction Key.' }),
      }),
    }),
  )
  .meta({ description: 'AuthorizeNet Gateway config.' })

export type AuthorizeNet = z.infer<typeof AuthorizeNetSchema>

export const BankAccountInstrumentSchema = z
  .object({
    accountNumberType: z
      .enum(['IBAN', 'BBAN'])
      .default('BBAN')
      .meta({
        description:
          "Bank's Account Number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).",
      }),
  })
  .meta({ description: 'The bank account BBAN or IBAN instrument.' })

export type BankAccountInstrument = z.infer<typeof BankAccountInstrumentSchema>

export const BBANInstrumentSchema = z
  .intersection(
    BankAccountInstrumentSchema,
    z.object({
      accountNumber: z
        .string()
        .regex(/^[0-9]+$/)
        .meta({ description: 'Bank Account Number.', writeOnly: true }),
      accountType: z
        .enum(['checking', 'savings', 'other'])
        .meta({ description: 'Bank Account Type.' }),
      bankName: z.string().meta({ description: 'Bank name.' }).exactOptional(),
      bic: z.string().meta({ description: 'Bank Identifier Code.' }).exactOptional(),
      last4: z
        .string()
        .meta({ description: "Bank Account Number's last 4 digits.", readOnly: true })
        .exactOptional(),
      routingNumber: z
        .string()
        .regex(/^[0-9]+$/)
        .meta({ description: 'Bank Routing Number.' }),
    }),
  )
  .meta({ description: 'Bank account BBAN instrument.' })

export type BBANInstrument = z.infer<typeof BBANInstrumentSchema>

export const BBANTypeSchema = z
  .object({
    accountNumber: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({ description: "Bank's account number." }),
    accountNumberType: z
      .enum(['IBAN', 'BBAN'])
      .default('BBAN')
      .meta({
        description:
          "Bank's Account Number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).\nThis is the object for the BBAN.",
      }),
    accountType: z
      .enum(['checking', 'savings', 'other'])
      .meta({ description: "Bank's account type." }),
    bankName: z.string().meta({ description: "Bank's name." }).exactOptional(),
    bic: z.string().meta({ description: 'Bank Identifier Code.' }).exactOptional(),
    billingAddress: ContactObjectSchema.meta({ description: 'The billing address.' }),
    customFields: ResourceCustomFieldsSchema.exactOptional(),
    customerId: ResourceIdSchema.meta({ description: "Customer's ID." }),
    method: z.literal('ach').meta({ description: 'The method of payment instrument.' }),
    riskMetadata: RiskMetadataSchema.exactOptional(),
    routingNumber: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({ description: "Bank's routing number." }),
  })
  .meta({ description: 'BBAN type object.' })

export type BBANType = z.infer<typeof BBANTypeSchema>

export const BamboraSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        apiPasscode: z.string().meta({ description: 'Bambora Gateway API Passcode.' }),
        merchantId: z.string().meta({ description: 'Bambora Gateway merchant ID.' }),
      }),
    }),
  )
  .meta({ description: 'Bambora Gateway config.' })

export type Bambora = z.infer<typeof BamboraSchema>

export const IBANTypeSchema = z
  .object({
    accountNumber: z
      .string()
      .meta({
        description:
          "Bank's account number. Detailed information about all ISO 13616-compliant national IBAN formats is available in the [SWIFT IBAN Registry](https://www.swift.com/standards/data-standards/iban).\n",
      }),
    accountNumberType: z
      .enum(['IBAN', 'BBAN'])
      .default('BBAN')
      .meta({
        description:
          "Bank's Account Number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).\nThis is the object for the IBAN.",
      }),
    bankName: z.string().meta({ description: "Bank's name." }).exactOptional(),
    bic: z.string().meta({ description: 'Bank Identifier Code.' }).exactOptional(),
    billingAddress: ContactObjectSchema.meta({ description: 'The billing address.' }),
    customFields: ResourceCustomFieldsSchema.exactOptional(),
    customerId: ResourceIdSchema.meta({ description: "Customer's ID." }),
    method: z.literal('ach').meta({ description: 'The method of payment instrument.' }),
    riskMetadata: RiskMetadataSchema.exactOptional(),
  })
  .meta({ description: 'IBAN type object.' })

export type IBANType = z.infer<typeof IBANTypeSchema>

export const BankAccountCreatePlainSchema = z.union([BBANTypeSchema, IBANTypeSchema])

export type BankAccountCreatePlain = z.infer<typeof BankAccountCreatePlainSchema>

export const BankAccountCreateTokenSchema = z.object({
  customFields: ResourceCustomFieldsSchema.exactOptional(),
  customerId: ResourceIdSchema.meta({ description: "The Customer's ID." }),
  token: z.string().meta({ description: 'BankAccountToken ID.' }),
})

export type BankAccountCreateToken = z.infer<typeof BankAccountCreateTokenSchema>

export const BankAccountTokenSchema = CommonPaymentTokenSchema

export type BankAccountToken = z.infer<typeof BankAccountTokenSchema>

export const BankAccountUpdatePlainSchema = z.object({
  accountType: z
    .enum(['checking', 'savings', 'other'])
    .meta({ description: "Bank's account type." })
    .exactOptional(),
  bankName: z.string().meta({ description: "Bank's name." }).exactOptional(),
  billingAddress: ContactObjectSchema.meta({ description: 'The billing address.' }).exactOptional(),
  customFields: ResourceCustomFieldsSchema.exactOptional(),
})

export type BankAccountUpdatePlain = z.infer<typeof BankAccountUpdatePlainSchema>

export const BitPaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({ token: z.string().meta({ description: 'BitPay merchant API token.' }) })
        .meta({ description: 'BitPay credentials object.' }),
    }),
  )
  .meta({ description: 'BitPay Gateway config.' })

export type BitPay = z.infer<typeof BitPaySchema>

export const BlankProblemSchema = z
  .looseObject({
    status: z
      .int()
      .min(400)
      .max(599)
      .meta({ description: 'The HTTP status code.' })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'A short, human-readable summary of the problem type. It SHOULD NOT change from occurrence to occurrence of the problem, except for purposes of localization.',
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({
    description:
      'The Problem Details JSON Object [[RFC7807](https://tools.ietf.org/html/rfc7807)].',
  })

export type BlankProblem = z.infer<typeof BlankProblemSchema>

export const BlocklistSchema = z.object({
  _links: z
    .array(SelfLinkSchema)
    .min(1)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  createdTime: ServerTimestampSchema.meta({
    description: 'The blocklist created time.',
  }).exactOptional(),
  expirationTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The blocklist expiration time.' })
    .exactOptional(),
  id: ResourceIdSchema.meta({
    description: 'The blocklist identifier string.',
    readOnly: true,
  }).exactOptional(),
  type: z
    .enum([
      'payment-card',
      'bank-account',
      'customer-id',
      'email',
      'email-domain',
      'ip-address',
      'country',
      'fingerprint',
      'bin',
      'address',
    ])
    .meta({ description: 'The blocklist type.' }),
  updatedTime: ServerTimestampSchema.meta({
    description: 'The blocklist updated time.',
  }).exactOptional(),
  value: z.string().meta({ description: 'The blocklist value.' }),
})

export type Blocklist = z.infer<typeof BlocklistSchema>

export const BlueSnapSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          password: z.string().meta({ description: "BlueSnap merchant's api password." }),
          username: z.string().meta({ description: "BlueSnap merchant's api username." }),
        })
        .meta({ description: 'BlueSnap credentials object.' }),
    }),
  )
  .meta({ description: 'BlueSnap config.' })

export type BlueSnap = z.infer<typeof BlueSnapSchema>

export const BraintreePaymentsSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        merchantAccountId: z
          .string()
          .meta({ description: 'BraintreePayments merchant account ID.' }),
        merchantId: z.string().meta({ description: 'BraintreePayments merchant ID.' }),
        privateKey: z.string().meta({ description: 'BraintreePayments Private Key.' }),
        publicKey: z.string().meta({ description: 'BraintreePayments Public Key.' }),
      }),
    }),
  )
  .meta({ description: 'BraintreePayments Gateway config.' })

export type BraintreePayments = z.infer<typeof BraintreePaymentsSchema>

export const CASHlibSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          apiKey: z.string().meta({ description: 'CASHlib API Key.' }),
          merchantId: z.string().meta({ description: 'CASHlib merchant id.' }),
        })
        .meta({ description: 'CASHlib credentials object.' }),
    }),
  )
  .meta({ description: 'CASHlib config.' })

export type CASHlib = z.infer<typeof CASHlibSchema>

export const CCAvenueSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          accessCode: z.string().meta({ description: 'CCAvenue access code.' }),
          merchantId: z.string().meta({ description: 'CCAvenue merchant id.' }),
          workingKey: z.string().meta({ description: 'CCAvenue working key.' }),
        })
        .meta({ description: 'CCAvenue credentials object.' }),
    }),
  )
  .meta({ description: 'CCAvenue config.' })

export type CCAvenue = z.infer<typeof CCAvenueSchema>

export const CODVoucherSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          apiKey: z.string().meta({ description: 'COD Voucher API key.' }),
          apiSecret: z.string().meta({ description: 'COD Voucher API secret.' }),
        })
        .meta({ description: 'COD Voucher credentials object.' }),
    }),
  )
  .meta({ description: 'COD Voucher config.' })

export type CODVoucher = z.infer<typeof CODVoucherSchema>

export const Payvision3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'Payvision 3DS Servers.' })

export type Payvision3dsServers = z.infer<typeof Payvision3dsServersSchema>

export const CardinalCommerce3dsServerSchema = z
  .intersection(
    Payvision3dsServersSchema,
    z.object({
      merchantId: z.string().meta({ description: 'Cardinal MerchantId.' }),
      processorId: z.string().meta({ description: 'Cardinal ProcessorId.' }),
      transactionPwd: z.string().meta({ description: 'Cardinal TransactionPwd.' }),
    }),
  )
  .meta({ description: 'CardinalCommerce 3DS Server Credentials.' })

export type CardinalCommerce3dsServer = z.infer<typeof CardinalCommerce3dsServerSchema>

export const CardknoxSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({ xKey: z.string().meta({ description: 'Cardknox xKey.' }) }),
    }),
  )
  .meta({ description: 'Cardknox Gateway config.' })

export type Cardknox = z.infer<typeof CardknoxSchema>

export const CashToCodeSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          cashToCodePassword: z.string().meta({ description: 'CashToCode credentials password.' }),
          cashToCodeUsername: z.string().meta({ description: 'CashToCode credentials Username.' }),
          merchantPassword: z.string().meta({ description: 'Merchant credentials password.' }),
          merchantUsername: z.string().meta({ description: 'Merchant credentials Username.' }),
        })
        .meta({ description: 'CashToCode credentials object.' }),
      settings: z
        .object({
          amounts: z
            .array(z.number().min(0))
            .meta({ description: 'Amounts for which to allow transactions.' })
            .exactOptional(),
          skipAmountSelection: z
            .boolean()
            .default(false)
            .meta({ description: 'Skip amount selection screen.' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'CashToCode config.' })

export type CashToCode = z.infer<typeof CashToCodeSchema>

export const CashflowsSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        authId: z.string().meta({ description: 'Cashflows Gateway auth ID.' }),
        authPassword: z.string().meta({ description: 'Cashflows Gateway auth password.' }),
      }),
    }),
  )
  .meta({ description: 'Cashflows Gateway config.' })

export type Cashflows = z.infer<typeof CashflowsSchema>

export const CauriPaymentSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          privateKey: z.string().meta({ description: "CauriPayment merchant's private key." }),
          publicKey: z.string().meta({ description: "CauriPayment merchant's public key." }),
        })
        .meta({ description: 'CauriPayment credentials object.' }),
    }),
  )
  .meta({ description: 'CauriPayment config.' })

export type CauriPayment = z.infer<typeof CauriPaymentSchema>

export const CayanSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        merchantKey: z.string().meta({ description: 'Cayan Gateway merchant key.' }),
        merchantName: z.string().meta({ description: 'Cayan Gateway merchant name.' }),
        merchantSiteId: z.string().meta({ description: 'Cayan Gateway merchant site ID.' }),
      }),
    }),
  )
  .meta({ description: 'Cayan Gateway config.' })

export type Cayan = z.infer<typeof CayanSchema>

export const ChaseSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        coNumber: z
          .string()
          .meta({ description: 'Chase Gateway CO Number used for delimited file reports.' }),
        divisionId: z.string().meta({ description: 'Chase Gateway division ID.' }),
        partialAuth: z.boolean().default(false).meta({ description: 'Support for Partial Auths.' }),
        password: z.string().meta({ description: 'Chase Gateway Net Connect password.' }),
        username: z.string().meta({ description: 'Chase Gateway Net Connect username.' }),
      }),
    }),
  )
  .meta({ description: 'Chase Gateway config.' })

export type Chase = z.infer<typeof ChaseSchema>

export const CircleSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({ apiKey: z.string() })
        .meta({ description: 'Circle credentials object.' }),
    }),
  )
  .meta({ description: 'Circle config.' })

export type Circle = z.infer<typeof CircleSchema>

export const CitadelSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          password: z.string().meta({ description: 'Password.' }),
          storeId: z.string().meta({ description: 'Store ID.' }),
          storeName: z.string().meta({ description: 'Store name.' }),
          username: z.string().meta({ description: 'Username.' }),
        })
        .meta({ description: 'Citadel credentials object.' }),
    }),
  )
  .meta({ description: 'Citadel config.' })

export type Citadel = z.infer<typeof CitadelSchema>

export const Clearhaus3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'Clearhaus 3DS Servers.' })

export type Clearhaus3dsServers = z.infer<typeof Clearhaus3dsServersSchema>

export const ClearhausSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({ apiKey: z.string().meta({ description: 'Clearhaus api key.' }) }),
      threeDSecureServer: Clearhaus3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Clearhaus Gateway config.' })

export type Clearhaus = z.infer<typeof ClearhausSchema>

export const Clearhaus3dsServerSchema = z
  .intersection(
    Clearhaus3dsServersSchema,
    z.object({
      acquirerBin: z.string().meta({ description: 'Acquiring institution identification code.' }),
      apiKey: z.string().meta({ description: '3DS Server Api key.' }),
      merchantId: z
        .string()
        .meta({
          description: 'Merchant account ID or Card Acceptor ID provided by the acquiring bank.',
        }),
    }),
  )
  .meta({ description: 'Clearhaus 3DS Server Credentials.' })

export type Clearhaus3dsServer = z.infer<typeof Clearhaus3dsServerSchema>

export const CoinPaymentsSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({ ipnSecret: z.string(), privateKey: z.string(), publicKey: z.string() })
        .meta({ description: 'CoinPayments credentials object.' }),
    }),
  )
  .meta({ description: 'CoinPayments config.' })

export type CoinPayments = z.infer<typeof CoinPaymentsSchema>

export const KycDocumentSubtypesSchema = z.enum([
  'passport',
  'id-card',
  'driver-license',
  'birth-certificate',
  'utility-bill',
  'rental-receipt',
  'lease-agreement',
  'copy-credit-card',
  'credit-card-statement',
  'bank-statement',
  'inheritance-documentation',
  'tax-return',
  'salary-slip',
  'sale-of-assets',
  'public-health-card',
  'proof-of-age-card',
  'reverse-of-id',
  'public-service',
  'ewallet-holder-details',
  'ewallet-transaction-statement',
  'other',
])

export type KycDocumentSubtypes = z.infer<typeof KycDocumentSubtypesSchema>

export const KycDocumentTypesSchema = z.enum([
  'identity-proof',
  'address-proof',
  'funds-proof',
  'purchase-proof',
])

export type KycDocumentTypes = z.infer<typeof KycDocumentTypesSchema>

export const KycDocumentRejectionSchema = z
  .object({
    message: z
      .string()
      .meta({
        description: 'The rejection message.',
        examples: ['Provided document is unreadable'],
      })
      .exactOptional(),
    type: z
      .enum([
        'document-unreadable',
        'document-expired',
        'document-not-matching',
        'underage-person',
        'other',
      ])
      .exactOptional(),
  })
  .meta({ readOnly: true })

export type KycDocumentRejection = z.infer<typeof KycDocumentRejectionSchema>

export const CommonKycDocumentSchema = z
  .looseObject({
    _links: z
      .array(z.union([SelfLinkSchema]))
      .min(1)
      .meta({ description: 'The links related to resource.', readOnly: true })
      .exactOptional(),
    createdTime: ServerTimestampSchema.meta({ description: 'Creation date/time.' }).exactOptional(),
    documentSubtype: KycDocumentSubtypesSchema.meta({
      description: 'Document subtype submitted for validation.',
    }).exactOptional(),
    documentType: KycDocumentTypesSchema.meta({
      description:
        'Document type submitted for validation, only identity-proof type is analyzed in an automated manner.',
    }),
    fileId: ResourceIdSchema.meta({
      description: 'Linked file object id.',
      deprecated: true,
    }).exactOptional(),
    fileIds: z
      .array(ResourceIdSchema)
      .meta({ description: "Linked file object id's." })
      .exactOptional(),
    id: ResourceIdSchema.meta({ readOnly: true }).exactOptional(),
    processedTime: ServerTimestampSchema.meta({
      description: 'Processing date/time.',
    }).exactOptional(),
    rejectionReason: KycDocumentRejectionSchema.exactOptional(),
    requestId: ResourceIdSchema.nullable()
      .meta({ description: 'KYC request identifier string.', readOnly: true })
      .exactOptional(),
    status: z
      .enum(['pending', 'in-progress', 'accepted', 'rejected'])
      .meta({ description: 'Status of the validation.', readOnly: true }),
    updatedTime: ServerTimestampSchema.meta({
      description: 'Latest update date/time.',
    }).exactOptional(),
  })
  .refine((val) => ['customerId'].every((key) => key in val))

export type CommonKycDocument = z.infer<typeof CommonKycDocumentSchema>

export const CommonKycRequestSchema = z.object({
  createdTime: ServerTimestampSchema.meta({ description: 'Creation date/time.' }).exactOptional(),
  documents: z
    .array(
      z.object({
        maxAttempts: z
          .int()
          .min(0)
          .max(100)
          .default(3)
          .meta({
            description: 'The number of document upload attempts. `0` treated as unlimited.',
          })
          .exactOptional(),
        subtypes: z
          .array(KycDocumentSubtypesSchema)
          .meta({ description: 'Document subtype allowed for customer.' })
          .exactOptional(),
        type: KycDocumentTypesSchema.meta({
          description: 'Document type to be requested from customer.',
        }),
      }),
    )
    .meta({ description: 'Documents to be requested from customer.' }),
  expirationTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Expiration date/time.' })
    .exactOptional(),
  id: ResourceIdSchema.meta({ readOnly: true }).exactOptional(),
  redirectUrl: z
    .url()
    .meta({ description: 'The URL to redirect the customer when an upload is completed.' })
    .exactOptional(),
  updatedTime: ServerTimestampSchema.meta({
    description: 'Latest update date/time.',
  }).exactOptional(),
})

export type CommonKycRequest = z.infer<typeof CommonKycRequestSchema>

export const FlexiblePlanSchema = CommonPlanSchema

export type FlexiblePlan = z.infer<typeof FlexiblePlanSchema>

export const CommonSubscriptionSchema = z.object({
  activationTime: ServerTimestampSchema.meta({
    description: 'Order activation time.',
  }).exactOptional(),
  billingAddress: ContactObjectSchema.nullable()
    .meta({ description: 'Order billing address.' })
    .exactOptional(),
  billingStatus: z
    .enum(['unpaid', 'past-due', 'delinquent', 'paid', 'voided', 'refunded', 'disputed', 'voided'])
    .meta({
      description:
        'The billing status of the most recent invoice.  It may\nhelp you determine if you should change the service status\nsuch as suspending the service.\n',
      readOnly: true,
    })
    .exactOptional(),
  couponIds: z
    .array(z.string().meta({ description: 'Coupon ID.' }))
    .nullable()
    .meta({
      description:
        'A list of coupons to redeem on the customer and restrict to this subscription.\nRead more about [coupons here](https://docs.rebilly.com/docs/dashboard/marketing/coupons-and-discounts/).\n\nThis parameter respects the following logic:\n\n- When not passed then applied coupons will not be changed.\n\n- When empty array passed then all applied coupon redemptions will be canceled.\n\n- When list of coupons is passed then not applied yet coupons will be applied, already applied coupons\nwill not change their state, applied coupons that are not presented in passed list will be canceled.\n\nIf list of applied coupons on pending order will be changed due to this param during update order,\n Invoice for the order will be reissued.\n',
      writeOnly: true,
    })
    .exactOptional(),
  deliveryAddress: ContactObjectSchema.nullable()
    .meta({ description: 'Order delivery address.' })
    .exactOptional(),
  id: ResourceIdSchema.meta({
    description: 'The order identifier string.',
    readOnly: true,
  }).exactOptional(),
  initialInvoiceId: ResourceIdSchema.meta({
    description: 'The initial invoice identifier string.',
    readOnly: true,
  }).exactOptional(),
  items: z
    .array(
      z.object({
        isGrandfathered: z
          .boolean()
          .meta({
            description:
              "Indicates if the plan's current revision is greater than this item's plan revision.",
            readOnly: true,
          })
          .exactOptional(),
        isModified: z
          .boolean()
          .meta({
            description: 'Indicates if the plan information was modified for this subscription.',
            readOnly: true,
          })
          .exactOptional(),
        plan: FlexiblePlanSchema,
        planId: ResourceIdSchema.meta({
          description: 'The plan identifier string.',
          deprecated: true,
        }).exactOptional(),
        quantity: z
          .int()
          .meta({ description: 'Number of units of the product on the given plan.' })
          .exactOptional(),
        revision: z
          .int()
          .meta({
            description: 'Increments with each override change to this specific item.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .min(1)
    .exactOptional(),
  orderType: z
    .enum(['subscription-order', 'one-time-order'])
    .default('subscription-order')
    .meta({ description: 'Specifies the type of order, a subscription or a one-time purchase.\n' })
    .exactOptional(),
  poNumber: z
    .string()
    .nullable()
    .meta({
      description: 'Purchase order number, will be displayed on the issued invoices.',
      examples: ['PO123456'],
    })
    .exactOptional(),
  recentInvoiceId: ResourceIdSchema.meta({
    description: 'Most recently issued invoice identifier string. It might not be `paid` yet.',
    readOnly: true,
  }).exactOptional(),
  voidTime: ServerTimestampSchema.meta({ description: 'Order void time.' }).exactOptional(),
  websiteId: ResourceIdSchema.meta({
    description: 'The website identifier string.',
  }).exactOptional(),
})

export type CommonSubscription = z.infer<typeof CommonSubscriptionSchema>

export const CommonOneTimeOrderSchema = z.intersection(
  CommonSubscriptionSchema,
  z.object({
    status: z
      .enum(['pending', 'completed', 'abandoned'])
      .meta({ description: 'One-time order status.', readOnly: true })
      .exactOptional(),
  }),
)

export type CommonOneTimeOrder = z.infer<typeof CommonOneTimeOrderSchema>

export const CommonPayPalAccountSchema = z.object({
  billingAddress: ContactObjectSchema.meta({ description: 'The billing address.' }),
  createdTime: ServerTimestampSchema.meta({
    description: 'PayPal account created time.',
  }).exactOptional(),
  customFields: ResourceCustomFieldsSchema.exactOptional(),
  customerId: ResourceIdSchema.meta({ description: "The customer's ID." }),
  id: ResourceIdSchema.meta({
    description: 'The payment instrument ID.',
    readOnly: true,
  }).exactOptional(),
  method: z.literal('paypal').meta({ description: 'The method of payment instrument.' }),
  riskMetadata: RiskMetadataSchema.exactOptional(),
  status: z
    .enum(['inactive', 'active', 'deactivated'])
    .meta({ description: 'PayPal account status.', readOnly: true })
    .exactOptional(),
  updatedTime: ServerTimestampSchema.meta({
    description: 'PayPal account updated time.',
  }).exactOptional(),
  username: z.string().meta({ description: 'PayPal username.', readOnly: true }).exactOptional(),
})

export type CommonPayPalAccount = z.infer<typeof CommonPayPalAccountSchema>

export const UpcomingInvoiceItemSchema = z
  .object({
    createdTime: ServerTimestampSchema.meta({
      description: 'Date-time when the item was added to the subscription.',
    }).exactOptional(),
    description: z.string().meta({ description: 'Description of line item.' }).exactOptional(),
    periodEndTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date-time when the period ends for this item.' })
      .exactOptional(),
    periodStartTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date-time when the period begins for this item.' })
      .exactOptional(),
    quantity: z.int().meta({ description: 'Quantity of line item.', examples: [1] }),
    type: z.enum(['debit', 'credit']).meta({ description: 'Type of line item.' }),
    unitPriceAmount: z
      .number()
      .meta({ description: 'Unit price of the line item.', examples: [49.95] }),
    unitPriceCurrency: CurrencyCodeSchema,
  })
  .meta({ description: 'Line item.' })

export type UpcomingInvoiceItem = z.infer<typeof UpcomingInvoiceItemSchema>

export const UpcomingInvoiceItemCollectionSchema = z.array(UpcomingInvoiceItemSchema)

export type UpcomingInvoiceItemCollection = z.infer<typeof UpcomingInvoiceItemCollectionSchema>

export const ServicePeriodAnchorInstructionSchema = z
  .object({ method: z.enum(['immediately', 'day-of-month', 'day-of-week']).default('immediately') })
  .default({ method: 'immediately' })
  .meta({
    description:
      'Instruction for calculating the service period anchor.\nThis is used in conjunction with the **subscription start** to calculate the time the service period starts and ends.\n',
  })

export type ServicePeriodAnchorInstruction = z.infer<typeof ServicePeriodAnchorInstructionSchema>

export const CommonSubscriptionOrderSchema = z.intersection(
  CommonSubscriptionSchema,
  z.object({
    autopay: z
      .boolean()
      .default(true)
      .meta({ description: 'Autopay determines if a payment attempt will be automatic.' })
      .exactOptional(),
    endTime: ServerTimestampSchema.meta({ description: 'Subscription end time.' }).exactOptional(),
    inTrial: z
      .boolean()
      .meta({
        description: 'True if the subscription is currently in a trial period.',
        readOnly: true,
      })
      .exactOptional(),
    invoiceTimeShift: InvoiceTimeShiftSchema.nullable()
      .meta({
        description:
          'You can shift issue time and due time of invoices for this subscription.\nThis setting overrides plan settings. To use plan settings, set `null`.\nTo use multiple plans in one subscription they all must have the same billing period,\nthis property allows to subscribe to different plans.\n',
        examples: [{ $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' }],
      })
      .exactOptional(),
    isTrialOnly: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Whether a subscription ends after a trial period. Recurring settings are ignored if it's `true`.",
      })
      .exactOptional(),
    lineItemSubtotal: z
      .object({
        amount: z
          .number()
          .meta({ examples: [49.95] })
          .exactOptional(),
        currency: CurrencyCodeSchema.exactOptional(),
      })
      .meta({
        description:
          'Subtotal of line items in this subscription (signed value). If credits exceed debits, it will be a negative number.',
        readOnly: true,
      })
      .exactOptional(),
    lineItems: UpcomingInvoiceItemCollectionSchema.meta({
      description:
        'Subscription line items which queue until the next renewal (or interim) invoice is issued for the subscription.',
      readOnly: true,
    }).exactOptional(),
    rebillNumber: z
      .int()
      .meta({ description: 'The current period number.', readOnly: true })
      .exactOptional(),
    recurringInterval: z
      .object({ periodAnchorInstruction: ServicePeriodAnchorInstructionSchema.exactOptional() })
      .nullable()
      .meta({
        description:
          'The recurring interval to override plan settings. To use plan settings, set `null`.\nTo use multiple plans in one subscription they all must have the same recurring period length,\nthis property allows to subscribe to different plans.\n',
        examples: [{ $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' }],
      })
      .exactOptional(),
    renewalTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Subscription renewal time.' })
      .exactOptional(),
    startTime: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          "Subscription start time.  When the value is sent as null, it will use the current time. This value can't be in past more than one service period.",
        examples: [{ $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' }],
      })
      .exactOptional(),
    status: z
      .enum([
        'pending',
        'active',
        'canceled',
        'churned',
        'suspended',
        'paused',
        'abandoned',
        'trial-ended',
      ])
      .meta({
        description:
          'The status of the subscription service. A subscription starts\nin the `pending` status, and will become `active` when the\nservice period begins.\n',
        readOnly: true,
      })
      .exactOptional(),
    trial: z
      .object({
        enabled: z
          .boolean()
          .meta({
            description:
              'Enable or disable the trial for this subscription. If enabled for plans without trial prices, the trial will be free.',
          })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The time the trial should end.' }),
      })
      .meta({
        description:
          'To use plan defaults do not send the `trial` key, or send a `null`. value with it.',
      })
      .exactOptional(),
  }),
)

export type CommonSubscriptionOrder = z.infer<typeof CommonSubscriptionOrderSchema>

export const PaymentTokenSchema = z.object({
  token: z.string().meta({ description: 'Payment Token ID.' }),
})

export type PaymentToken = z.infer<typeof PaymentTokenSchema>

export const PaymentInstrument3Schema = z.object({
  paymentInstrumentId: ResourceIdSchema.meta({
    description: 'The Payment Instrument identifier string.',
  }),
})

export type PaymentInstrument3 = z.infer<typeof PaymentInstrument3Schema>

export const PaymentMethodsSchema = z.object({
  methods: z
    .array(PaymentMethodSchema)
    .meta({
      description:
        'The list of available payment methods.\nOnly payment methods with at least one active gateway account are allowed.\n\nIf not specified all available payment methods will be displayed.\n\nCustomer can choose any of those as well as the payment instrument for them.\nAdditional steps will occur via a redirect to `approvalUrl`.\n',
    })
    .exactOptional(),
})

export type PaymentMethods = z.infer<typeof PaymentMethodsSchema>

export const PaymentInstructionSchema = z.xor([
  PaymentTokenSchema,
  PaymentInstrument3Schema,
  PaymentMethodsSchema,
])

export type PaymentInstruction = z.infer<typeof PaymentInstructionSchema>

export const CommonTransactionRequestSchema = z.object({
  amount: z.number().meta({ description: 'The transaction amount.', examples: [97.97] }),
  billingAddress: ContactObjectSchema.nullable()
    .meta({
      description:
        'Billing address. If not supplied, we use the billing address associated with the payment instrument, and then customer.',
    })
    .exactOptional(),
  currency: CurrencyCodeSchema,
  customFields: ResourceCustomFieldsSchema.exactOptional(),
  customerId: ResourceIdSchema.meta({ description: 'The customer identifier string.' }),
  description: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: 'The payment description.' })
    .exactOptional(),
  gatewayAccountId: ResourceIdSchema.nullable()
    .meta({
      description:
        'Rebilly will select the appropriate payment gateway account for the transaction based on the properties of the transaction and the `gateway-account-requested` event rules configurations. If you wish to prevent Rebilly from making the gateway account selection, you may supply a gateway account id here, and it will be used instead. Only use this field if you intend to override the settings.',
    })
    .exactOptional(),
  invoiceIds: z
    .array(ResourceIdSchema)
    .nullable()
    .meta({ description: 'The array of invoice identifiers.' })
    .exactOptional(),
  isMerchantInitiated: z
    .boolean()
    .default(false)
    .meta({ description: 'True if the transaction was initiated by the merchant.' })
    .exactOptional(),
  isProcessedOutside: z
    .boolean()
    .default(false)
    .meta({ description: 'True if transaction was processed outside Rebilly.' })
    .exactOptional(),
  notificationUrl: z
    .url()
    .nullable()
    .meta({
      description:
        "The URL where a server-to-server notification request type `POST` with a transaction payload will be sent when the transaction's result is finalized. Do not trust the notification; follow with a `GET` request to confirm the result of the transaction. Please respond with a `2xx` HTTP status code, or we will reattempt the request again. You may use `{id}` or `{result}` as placeholders in the URL and we will replace them with the transaction's id and result accordingly.\n",
    })
    .exactOptional(),
  paymentInstruction: PaymentInstructionSchema.meta({
    description:
      "Payment instruction. If not supplied, customer's default payment instrument will be used.",
  }).exactOptional(),
  paymentInstrument: PaymentInstrumentSchema.meta({ deprecated: true }).exactOptional(),
  processedTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time the transaction was processed. Can be specified only if transaction was processed outside Rebilly.',
    })
    .exactOptional(),
  redirectUrl: z
    .url()
    .nullable()
    .meta({
      description:
        "The URL to redirect the end-user when an offsite transaction is completed. Defaults to the website's configured URL. You may use `{id}` or `{result}` as placeholders in the URL and we will replace them with the transaction's id and result accordingly.",
    })
    .exactOptional(),
  requestId: z
    .string()
    .regex(/^[\-\w]+$/)
    .max(50)
    .nullable()
    .meta({
      description:
        'The request id is **recommended**. It prevents duplicate transaction requests within a short period of time. If a duplicate request is sent with the same `requestId` it will be ignored to prevent double-billing anyone.  It must be unique within a 24-hour period.  We recommend generating a UUID v4 as its value.',
      examples: ['44433322-2c4y-483z-a0a9-158621f77a21'],
    })
    .exactOptional(),
  riskMetadata: RiskMetadataSchema.exactOptional(),
  websiteId: ResourceIdSchema.meta({ description: 'The website identifier string.' }),
})

export type CommonTransactionRequest = z.infer<typeof CommonTransactionRequestSchema>

export const PaymentCardTokenSchema = CommonPaymentTokenSchema

export type PaymentCardToken = z.infer<typeof PaymentCardTokenSchema>

export const DigitalWalletTokenSchema = CommonPaymentTokenSchema

export type DigitalWalletToken = z.infer<typeof DigitalWalletTokenSchema>

export const PlaidAccountTokenSchema = CommonPaymentTokenSchema

export type PlaidAccountToken = z.infer<typeof PlaidAccountTokenSchema>

export const KhelocardCardTokenSchema = CommonPaymentTokenSchema

export type KhelocardCardToken = z.infer<typeof KhelocardCardTokenSchema>

export const CompositeTokenSchema = z.xor([
  PaymentCardTokenSchema,
  BankAccountTokenSchema,
  DigitalWalletTokenSchema,
  PlaidAccountTokenSchema,
  KhelocardCardTokenSchema,
  AlternativePaymentTokenSchema,
])

export type CompositeToken = z.infer<typeof CompositeTokenSchema>

export const ConektaSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({ apiKey: z.string().meta({ description: 'Conekta private API key.' }) })
        .meta({ description: 'Conekta credentials object.' }),
    }),
  )
  .meta({ description: 'Conekta config.' })

export type Conekta = z.infer<typeof ConektaSchema>

export const CopprSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          apiKey: z.string().meta({ description: 'Coppr api key.' }),
          organizationId: z.string().meta({ description: "Coppr Organization's ID." }),
        })
        .meta({ description: 'Coppr credentials object.' }),
      settings: z
        .object({
          rebillyPublishableKey: z
            .string()
            .meta({
              description:
                'Rebilly publishable api key. If provided a payment token will be created for each transaction.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Coppr settings object.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Coppr config.' })

export type Coppr = z.infer<typeof CopprSchema>

export const ReadyToPayAmountSchema = z.object({
  amount: z.number().meta({ description: 'The amount.' }),
  currency: CurrencyCodeSchema,
})

export type ReadyToPayAmount = z.infer<typeof ReadyToPayAmountSchema>

export const ReadyToPayItemsSchema = z.object({
  items: z
    .array(
      z.object({
        planId: ResourceIdSchema.meta({ description: 'The plan identifier string.' }),
        quantity: z
          .int()
          .meta({ description: 'Number of units of the product on the given plan.' }),
      }),
    )
    .min(1),
})

export type ReadyToPayItems = z.infer<typeof ReadyToPayItemsSchema>

export const ReadyToPaySchema = z.xor([ReadyToPayAmountSchema, ReadyToPayItemsSchema])

export type ReadyToPay = z.infer<typeof ReadyToPaySchema>

export const CoreReadyToPaySchema = z.intersection(
  z.object({
    customerId: ResourceIdSchema.meta({
      description: 'The customer identifier string.',
    }).exactOptional(),
  }),
  ReadyToPaySchema,
)

export type CoreReadyToPay = z.infer<typeof CoreReadyToPaySchema>

export const DiscountSchema = z.object({
  type: z.enum(['fixed', 'percent']).meta({ description: 'Discount type.' }).exactOptional(),
})

export type Discount = z.infer<typeof DiscountSchema>

export const CouponRestrictionSchema = z
  .object({
    type: z
      .enum([
        'discounts-per-redemption',
        'minimum-order-amount',
        'redemptions-per-customer',
        'restrict-to-invoices',
        'restrict-to-plans',
        'restrict-to-subscriptions',
        'restrict-to-products',
        'total-redemptions',
        'paid-by-time',
      ])
      .meta({ description: "Coupon's restriction type." }),
  })
  .meta({ description: 'Coupon restrictions.' })

export type CouponRestriction = z.infer<typeof CouponRestrictionSchema>

export const CouponSchema = z
  .object({
    _links: z
      .array(SelfLinkSchema)
      .min(1)
      .meta({ description: 'The links related to resource.', readOnly: true })
      .exactOptional(),
    createdTime: ServerTimestampSchema.meta({
      description: 'Coupon created time.',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "Your coupon description. When it is not empty this is used for invoice discount item description, otherwise the item's description uses coupon's ID like 'Coupon \"COUPON-ID\"'.\n",
      })
      .exactOptional(),
    discount: DiscountSchema,
    expiredTime: z.iso
      .datetime({ offset: true })
      .meta({ description: "Coupon's expire time (end time)." })
      .exactOptional(),
    id: ResourceIdSchema.meta({
      description: "Coupon's ID a.k.a redemption code.",
      readOnly: true,
    }).exactOptional(),
    issuedTime: z.iso
      .datetime({ offset: true })
      .meta({ description: "Coupon's issued time (start time)." }),
    redemptionsCount: z
      .int()
      .min(0)
      .meta({ description: "Coupon's redemptions count.", readOnly: true })
      .exactOptional(),
    restrictions: z
      .array(CouponRestrictionSchema)
      .meta({ description: 'Coupon restrictions.' })
      .exactOptional(),
    status: z
      .enum(['draft', 'issued', 'expired'])
      .meta({ description: 'If coupon enabled.', readOnly: true })
      .exactOptional(),
    updatedTime: ServerTimestampSchema.meta({
      description: 'Coupon updated time.',
    }).exactOptional(),
  })
  .meta({ description: 'Coupons and Discounts.' })

export type Coupon = z.infer<typeof CouponSchema>

export const CouponExpirationSchema = z.object({
  expiredTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        "The coupon's expiry time, must be greater than the issued time. Null or empty string will immediately expire the coupon.",
    }),
})

export type CouponExpiration = z.infer<typeof CouponExpirationSchema>

export const RedemptionRestrictionSchema = z
  .object({
    type: z
      .enum([
        'discounts-per-redemption',
        'minimum-order-amount',
        'restrict-to-invoices',
        'restrict-to-plans',
        'restrict-to-subscriptions',
        'restrict-to-products',
        'paid-by-time',
      ])
      .meta({ description: "Redemption's additional restriction type." }),
  })
  .meta({ description: 'Redemption restrictions.' })

export type RedemptionRestriction = z.infer<typeof RedemptionRestrictionSchema>

export const CouponRedemptionSchema = z
  .object({
    _links: z
      .array(SelfLinkSchema)
      .min(1)
      .meta({ description: 'The links related to resource.', readOnly: true })
      .exactOptional(),
    additionalRestrictions: z
      .array(RedemptionRestrictionSchema)
      .meta({ description: "Additional restrictions for coupon's redemptions." })
      .exactOptional(),
    canceledTime: ServerTimestampSchema.meta({
      description: 'Coupon redemption canceled time.',
      readOnly: true,
    }).exactOptional(),
    couponId: ResourceIdSchema.meta({ description: "Coupon's ID." }).exactOptional(),
    createdTime: ServerTimestampSchema.meta({
      description: 'Coupon redeem time.',
      readOnly: true,
    }).exactOptional(),
    customerId: ResourceIdSchema.meta({ description: "Customer's ID." }).exactOptional(),
    id: ResourceIdSchema.meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Coupons redemption log.' })

export type CouponRedemption = z.infer<typeof CouponRedemptionSchema>

export const CredentialSchema = z.object({
  _links: z
    .array(z.union([SelfLinkSchema, CustomerLinkSchema]))
    .min(1)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  customerId: z.string().meta({ description: "The credential's customer ID." }),
  expiredTime: z.iso
    .datetime({ offset: true })
    .meta({ description: "The credential's expired time." })
    .exactOptional(),
  id: ResourceIdSchema.meta({
    description: 'The credential identifier string.',
    readOnly: true,
  }).exactOptional(),
  password: z.string().meta({ description: "The credential's password.", writeOnly: true }),
  username: z.string().meta({ description: "Credential's username." }),
})

export type Credential = z.infer<typeof CredentialSchema>

export const CredoraxSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        merchantId: z.string().meta({ description: 'Credorax Gateway merchant ID.' }),
        merchantMd5Signature: z.string().meta({ description: 'Credorax Gateway md5 signature.' }),
      }),
    }),
  )
  .meta({ description: 'Credorax Gateway config.' })

export type Credorax = z.infer<typeof CredoraxSchema>

export const CryptonatorSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          merchant_id: z.string().meta({ description: 'Cryptonator merchant ID.' }),
          secret: z.string().meta({ description: 'Cryptonator secret.' }),
        })
        .meta({ description: 'Cryptonator credentials object.' }),
    }),
  )
  .meta({ description: 'Cryptonator config.' })

export type Cryptonator = z.infer<typeof CryptonatorSchema>

export const CustomEventScheduleInstructionSchema = z
  .object({ method: z.enum(['date-interval', 'day-of-month', 'day-of-week']) })
  .meta({ description: 'The calculation instruction of scheduled time.' })

export type CustomEventScheduleInstruction = z.infer<typeof CustomEventScheduleInstructionSchema>

export const CustomFieldSchema = z
  .object({
    _links: z
      .array(SelfLinkSchema)
      .min(1)
      .meta({ description: 'The links related to resource.', readOnly: true })
      .exactOptional(),
    additionalSchema: z
      .any()
      .meta({
        description:
          'Additional parameters which can be added according to type:\nParameter Name | Types         | Description\n-------------- | ------------- | -------------\nallowedValues  | string, array | List of allowed values maxLength      | string        | Maximum allowed length for the string, 255 by default, up to 4000\nThe additional schema adds additional constrains for values.\n',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'The custom field description.' }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the custom field.', readOnly: true })
      .exactOptional(),
    type: z
      .enum(['array', 'boolean', 'datetime', 'integer', 'number', 'string', 'monetary'])
      .meta({
        description:
          'Type value    | Description\n------------- | -------------\narray         | An array of strings up to 255 characters, maximum size is 1000 elements boolean       | true or false date          | String of format "full-date" (YYYY-MM-DD) from RFC-3339 (full-date) datetime      | String of format "date-time" (YYYY-MM-DDTHH:MM:SSZ) from RFC-3339 (date-time) integer       | Cardinal value of -2^31..2^31-1 number        | Float value. It can take cardinal values also which are interpreted as float string        | Regular string up to 255 characters monetary      | A map of 3-letters currency code and amount, e.g. {"currency": "EUR", "amount": 25.30}\nThe type cannot be changed.\n',
      }),
  })
  .meta({ description: 'A separate Custom Field schema.' })

export type CustomField = z.infer<typeof CustomFieldSchema>

export const CustomerJWTSchema = z.object({
  _links: z
    .array(CustomerLinkSchema)
    .min(1)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  acl: AclSchema.exactOptional(),
  createdTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Session created time.', readOnly: true })
    .exactOptional(),
  customClaims: z
    .any()
    .meta({
      examples: [
        { documents: ['identity-proof', 'address-proof'], redirectUrl: 'https://mywebsite.com' },
      ],
    })
    .exactOptional(),
  customerId: ResourceIdSchema.meta({
    description: "The customer's ID.",
    readOnly: true,
  }).exactOptional(),
  expiredTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Session expired time. Defaults to one hour.' })
    .exactOptional(),
  id: ResourceIdSchema.meta({
    description: 'The session identifier string.',
    readOnly: true,
  }).exactOptional(),
  invalidate: z
    .boolean()
    .default(true)
    .meta({
      description: 'Whether to invalidate token after exchange or not.',
      examples: [true],
      writeOnly: true,
    })
    .exactOptional(),
  oneTimePassword: z
    .string()
    .regex(/^[0-9]{6}$/)
    .meta({
      description: 'The one time password sent via an email. Should contain digits only.',
      examples: ['123456'],
      writeOnly: true,
    })
    .exactOptional(),
  token: z
    .string()
    .meta({ description: "The session's token used for authentication.", readOnly: true })
    .exactOptional(),
  type: z
    .literal('customer')
    .meta({ description: 'Session type.', readOnly: true })
    .exactOptional(),
  updatedTime: ServerTimestampSchema.meta({ description: 'Session updated time.' }).exactOptional(),
})

export type CustomerJWT = z.infer<typeof CustomerJWTSchema>

export const TimelineActionSchema = z
  .object({
    action: z.enum(['resend-email', 'redemption-cancel', 'ruleset-restore']).exactOptional(),
  })
  .meta({ readOnly: true })

export type TimelineAction = z.infer<typeof TimelineActionSchema>

export const TimelineTableSchema = z
  .object({
    footer: z.string().meta({ description: 'Data table footer.' }).exactOptional(),
    title: z.string().meta({ description: 'Data table title.' }).exactOptional(),
    type: z.enum(['list', 'one-columns', 'two-columns', 'three-columns']).exactOptional(),
  })
  .meta({ description: 'Additional information about Timeline message.' })

export type TimelineTable = z.infer<typeof TimelineTableSchema>

export const TimelineExtraDataSchema = z
  .object({
    actions: z
      .array(TimelineActionSchema)
      .min(0)
      .meta({
        description:
          'Actions available to a Timeline message. Can be empty in case no actions are available for a message.',
      })
      .exactOptional(),
    author: z
      .object({ userFullName: z.string().exactOptional(), userId: z.string().exactOptional() })
      .meta({ description: 'Timeline comment author data.' })
      .exactOptional(),
    links: z
      .array(
        z.object({
          placeholder: z
            .string()
            .meta({ examples: ['KYC Document'] })
            .exactOptional(),
          resourceId: ResourceIdSchema.exactOptional(),
          resourceType: z
            .enum([
              'kyc-document',
              'invoice',
              'subscription',
              'transaction',
              'email-message',
              'dispute',
              'coupon',
            ])
            .exactOptional(),
        }),
      )
      .exactOptional(),
    mentions: z
      .record(z.string(), z.string().meta({ examples: [{ '@test@mail.com': 'userId-1' }] }))
      .exactOptional(),
    tables: z.array(TimelineTableSchema).min(0).exactOptional(),
  })
  .meta({ description: 'Additional data.', readOnly: true })

export type TimelineExtraData = z.infer<typeof TimelineExtraDataSchema>

export const CustomerTimelineSchema = z.object({
  _links: z
    .array(SelfLinkSchema)
    .min(1)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  customData: z
    .object({})
    .meta({
      description:
        'Timeline custom event data. Used with `custom-event` type. Will be transformed to `extraData` two-column table in response.',
      examples: [{ customAttribute: 'customValue', otherAttribute: 'otherValue' }],
      writeOnly: true,
    })
    .exactOptional(),
  customEventType: z
    .string()
    .min(1)
    .max(255)
    .nullable()
    .meta({
      description:
        'Timeline custom event type. Used with `custom-event` type. Must be defined using [Customer Timeline custom event API](#operation/PostCustomerTimelineCustomEventType).',
    })
    .exactOptional(),
  extraData: TimelineExtraDataSchema.exactOptional(),
  id: ResourceIdSchema.meta({
    description: 'The Timeline message identifier string.',
    readOnly: true,
  }).exactOptional(),
  message: z
    .string()
    .meta({ description: 'The message that describes the message details.' })
    .exactOptional(),
  occurredTime: ServerTimestampSchema.meta({
    description: 'Timeline message time.',
  }).exactOptional(),
  triggeredBy: z
    .enum(['rebilly', 'app', 'direct-api'])
    .meta({ description: 'Shows who or what triggered the Timeline message.', readOnly: true })
    .exactOptional(),
  type: z
    .enum([
      'customer-comment-created',
      'customer-created',
      'primary-address-changed',
      'default-payment-instrument-changed',
      'lead-source-changed',
      'custom-fields-changed',
      'coupon-applied',
      'coupon-redeemed',
      'coupon-redemption-canceled',
      'kyc-document-created',
      'kyc-document-accepted',
      'kyc-document-manually-accepted',
      'kyc-document-rejected',
      'kyc-document-manually-rejected',
      'kyc-document-modified',
      'payment-card-expired',
      'payment-instrument-created',
      'payment-instrument-deactivated',
      'customer-bank-account-blocked',
      'customer-blocked',
      'customer-payment-card-blocked',
      'invoice-created',
      'invoice-issued',
      'invoice-abandoned',
      'invoice-voided',
      'invoice-past-due',
      'invoice-paid',
      'invoice-partially-paid',
      'invoice-disputed',
      'invoice-refunded',
      'invoice-partially-refunded',
      'order-created',
      'order-renewed',
      'order-activated',
      'order-completed',
      'order-reactivated',
      'order-canceled',
      'order-upgraded',
      'order-downgraded',
      'order-churned',
      'order-paid-early',
      'transaction-approved',
      'transaction-canceled',
      'transaction-declined',
      'transaction-abandoned',
      'transaction-refunded',
      'transaction-voided',
      'transaction-discrepancy-found',
      'transaction-amount-discrepancy-found',
      'email-message-sent',
      'custom-event-processed',
      'custom-event',
      'transaction-waiting-gateway',
      'aml-list-was-possibly-matched',
      'experian-check-performed',
    ])
    .meta({ description: 'Timeline message type.' })
    .exactOptional(),
})

export type CustomerTimeline = z.infer<typeof CustomerTimelineSchema>

export const CustomerTimelineCustomEventSchema = z.object({
  _links: z
    .array(SelfLinkSchema)
    .min(1)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  createdTime: ServerTimestampSchema.meta({
    description: 'Customer Timeline Custom event created time.',
  }).exactOptional(),
  id: ResourceIdSchema.meta({
    description: 'Customer Timeline Custom Event identifier string.',
    readOnly: true,
  }).exactOptional(),
  name: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        'Customer Timeline Custom Event type name. It must not be similar to any Rebilly system event.',
    }),
  updatedTime: ServerTimestampSchema.meta({
    description: 'Customer Timeline Custom event updated time.',
  }).exactOptional(),
})

export type CustomerTimelineCustomEvent = z.infer<typeof CustomerTimelineCustomEventSchema>

export const CyberSourceSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          accessKey: z.string().meta({ description: 'CyberSource access key.' }),
          profileId: z.string().meta({ description: 'CyberSource profile ID.' }),
          secretKey: z.string().meta({ description: 'CyberSource secret key.' }),
        })
        .meta({ description: 'CyberSource credentials object.' }),
    }),
  )
  .meta({ description: 'CyberSource config.' })

export type CyberSource = z.infer<typeof CyberSourceSchema>

export const DataCash3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'DataCash 3DS Servers.' })

export type DataCash3dsServers = z.infer<typeof DataCash3dsServersSchema>

export const DataCashSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        client: z.string().meta({ description: 'DataCash Gateway client.' }),
        masterCardPayoutsClient: z
          .string()
          .meta({ description: 'DataCash Gateway client for MasterCard payouts (OCT).' })
          .exactOptional(),
        masterCardPayoutsPassword: z
          .string()
          .meta({ description: 'DataCash Gateway password for MasterCard payouts (OCT).' })
          .exactOptional(),
        password: z.string().meta({ description: 'DataCash Gateway password.' }),
        reportGroup: z.string().meta({ description: 'DataCash report group.' }).exactOptional(),
        reportPassword: z
          .string()
          .meta({ description: 'DataCash report password.' })
          .exactOptional(),
        reportUser: z.string().meta({ description: 'DataCash report user.' }).exactOptional(),
        visaPayoutsClient: z
          .string()
          .meta({ description: 'DataCash Gateway client for Visa payouts (OCT).' })
          .exactOptional(),
        visaPayoutsPassword: z
          .string()
          .meta({ description: 'DataCash Gateway password for Visa payouts (OCT).' })
          .exactOptional(),
      }),
      settings: z
        .object({
          delay: z
            .int()
            .min(0)
            .default(0)
            .meta({ description: 'Auto Capture delay (in hours).' })
            .exactOptional(),
          policy: z.int().min(0).max(7).default(2).meta({ description: 'Policy.' }).exactOptional(),
        })
        .meta({ description: 'Datacash settings object.' })
        .exactOptional(),
      threeDSecureServer: DataCash3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'DataCash Gateway config.' })

export type DataCash = z.infer<typeof DataCashSchema>

export const DataCash3dsServerSchema = DataCash3dsServersSchema.meta({
  description: 'DataCash Integrated.',
})

export type DataCash3dsServer = z.infer<typeof DataCash3dsServerSchema>

export const DayOfWeekLongSchema = z.enum([
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
])

export type DayOfWeekLong = z.infer<typeof DayOfWeekLongSchema>

export const DengiSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        projectId: z.string().meta({ description: 'Dengi Gateway project ID.' }),
        publicKey: z.string().meta({ description: 'Dengi Gateway public key.' }),
        refundKey: z.string().meta({ description: 'Dengi Gateway refund key.' }),
      }),
    }),
  )
  .meta({ description: 'Dengi Gateway config.' })

export type Dengi = z.infer<typeof DengiSchema>

export const DetailedProblemSchema = z.intersection(
  BlankProblemSchema,
  z.object({
    detail: z
      .string()
      .meta({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      })
      .exactOptional(),
  }),
)

export type DetailedProblem = z.infer<typeof DetailedProblemSchema>

export const Directa24BanksSchema = z.enum([
  'AA',
  'AL',
  'AZ',
  'B',
  'BB',
  'BC',
  'BE',
  'BL',
  'BM',
  'BN',
  'BP',
  'BQ',
  'BU',
  'BV',
  'BW',
  'BX',
  'BZ',
  'CA',
  'CE',
  'CI',
  'CU',
  'EF',
  'EN',
  'EY',
  'FA',
  'FB',
  'FC',
  'GC',
  'GG',
  'HC',
  'I',
  'IA',
  'IB',
  'JM',
  'LC',
  'LE',
  'LL',
  'MC',
  'MD',
  'MP',
  'MT',
  'NB',
  'OM',
  'OX',
  'PC',
  'PH',
  'PL',
  'SB',
  'SC',
  'SE',
  'SF',
  'SM',
  'SS',
  'ST',
  'SU',
  'TC',
  'TG',
  'TY',
  'UB',
  'UI',
  'UL',
  'US',
  'VD',
  'VI',
  'WA',
  'WP',
  'WU',
])

export type Directa24Banks = z.infer<typeof Directa24BanksSchema>

export const Directa24Schema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          secret_key: z.string().meta({ description: 'Directa24 secret key.' }),
          web_pay_login: z.string().meta({ description: 'Directa24 web pay status login.' }),
          web_pay_tran_key: z.string().meta({ description: 'Directa24 web pay status password.' }),
          x_login: z.string().meta({ description: 'Directa24 login.' }),
          x_tran_key: z.string().meta({ description: 'Directa24 transaction key.' }),
        })
        .meta({ description: 'Directa24 credentials object.' }),
      settings: z
        .object({
          banks: z
            .array(Directa24BanksSchema)
            .meta({ description: 'List of banks which will be shown to customers.' })
            .exactOptional(),
          skipStep: z
            .boolean()
            .meta({ description: 'Skip step for user to enter their personal information.' })
            .exactOptional(),
        })
        .meta({ description: 'Directa24 settings object.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Directa24 config.' })

export type Directa24 = z.infer<typeof Directa24Schema>

export const TransactionEmbedSchema = z
  .object({ transaction: TransactionSchema.exactOptional() })
  .meta({ description: 'Transaction object.', readOnly: true })

export type TransactionEmbed = z.infer<typeof TransactionEmbedSchema>

export const TransactionLinkSchema = LinkSchema

export type TransactionLink = z.infer<typeof TransactionLinkSchema>

export const DisputeSchema = z.object({
  _embedded: z
    .array(z.union([TransactionEmbedSchema]))
    .min(1)
    .meta({
      description:
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .array(z.union([SelfLinkSchema, TransactionLinkSchema]))
    .min(1)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  acquirerReferenceNumber: z
    .string()
    .meta({ description: "The dispute's acquirer reference number." })
    .exactOptional(),
  amount: z.number().meta({ description: 'The dispute amount.' }),
  caseId: z.string().meta({ description: 'The case ID for the dispute.' }).exactOptional(),
  category: z
    .enum([
      'fraud',
      'unrecognized',
      'product-not-received',
      'product-unacceptable',
      'product-not-refunded',
      'duplicate',
      'subscription-canceled',
      'uncategorized',
    ])
    .meta({ description: "The dispute's category.", readOnly: true })
    .exactOptional(),
  createdTime: ServerTimestampSchema.meta({ description: 'Dispute created time.' }).exactOptional(),
  currency: CurrencyCodeSchema,
  customerId: z
    .string()
    .meta({ description: "The dispute's customer ID.", readOnly: true })
    .exactOptional(),
  deadlineTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Dispute deadline time.' })
    .exactOptional(),
  id: ResourceIdSchema.meta({
    description: 'The dispute identifier string.',
    readOnly: true,
  }).exactOptional(),
  postedTime: z.iso.datetime({ offset: true }).meta({ description: 'Dispute posted time.' }),
  rawResponse: z
    .string()
    .meta({ description: 'Dispute raw response from gateway.', readOnly: true })
    .exactOptional(),
  reasonCode: z
    .enum([
      '1000',
      '10.1',
      '10.2',
      '10.3',
      '10.4',
      '10.5',
      '11.1',
      '11.2',
      '11.3',
      '12',
      '12.1',
      '12.2',
      '12.3',
      '12.4',
      '12.5',
      '12.6',
      '12.7',
      '13.1',
      '13.2',
      '13.3',
      '13.4',
      '13.5',
      '13.6',
      '13.7',
      '13.8',
      '13.9',
      '2',
      '30',
      '31',
      '35',
      '37',
      '40',
      '41',
      '42',
      '46',
      '47',
      '49',
      '50',
      '53',
      '54',
      '55',
      '57',
      '59',
      '60',
      '62',
      '7',
      '70',
      '71',
      '72',
      '73',
      '74',
      '75',
      '76',
      '77',
      '79',
      '8',
      '80',
      '81',
      '82',
      '83',
      '85',
      '86',
      '93',
      '00',
      '63',
      'A01',
      'A02',
      'A08',
      'F10',
      'F14',
      'F22',
      'F24',
      'F29',
      'C02',
      'C04',
      'C05',
      'C08',
      'C14',
      'C18',
      'C28',
      'C31',
      'C32',
      'M10',
      'M49',
      'P01',
      'P03',
      'P04',
      'P05',
      'P07',
      'P08',
      'P22',
      'P23',
      'R03',
      'R13',
      'M01',
      'FR1',
      'FR4',
      'FR6',
      'AL',
      'AP',
      'AW',
      'CA',
      'CD',
      'CR',
      'DA',
      'DP',
      'DP1',
      'EX',
      'IC',
      'IN',
      'IS',
      'LP',
      'N',
      'NA',
      'NC',
      'P',
      'RG',
      'RM',
      'RN1',
      'RN2',
      'SV',
      'TF',
      'TNM',
      'UA01',
      'UA02',
      'UA32',
      'UA99',
      'UA03',
      'UA10',
      'UA11',
      'UA12',
      'UA18',
      'UA20',
      'UA21',
      'UA22',
      'UA23',
      'UA28',
      'UA30',
      'UA31',
      'UA38',
      'duplicate',
      'fraudulent',
      'subscription_canceled',
      'product_unacceptable',
      'product_not_received',
      'unrecognized',
      'credit_not_processed',
      'customer_initiated',
      'incorrect_account_details',
      'insufficient_funds',
      'bank_cannot_process',
      'debit_not_authorized',
      'general',
      'pre-chargeback-alert',
      '0',
      '1',
      '2',
      '3',
      '4',
      '5',
      '6',
      '7',
      '9',
      '51',
      'A',
      'B',
    ])
    .meta({ description: "The dispute's reason code." }),
  resolvedTime: ServerTimestampSchema.meta({
    description: 'Dispute resolved time.',
  }).exactOptional(),
  status: z
    .enum(['response-needed', 'under-review', 'forfeited', 'won', 'lost', 'unknown'])
    .meta({ description: "The dispute's status." }),
  transactionId: z.string().meta({ description: "The dispute's transaction ID." }),
  type: z
    .enum([
      'information-request',
      'first-chargeback',
      'second-chargeback',
      'arbitration',
      'fraud',
      'ethoca-alert',
      'verifi-alert',
    ])
    .meta({ description: "The dispute's type." }),
  updatedTime: ServerTimestampSchema.meta({ description: 'Dispute updated time.' }).exactOptional(),
})

export type Dispute = z.infer<typeof DisputeSchema>

export const DocumentedProblemSchema = z.intersection(
  z.object({
    type: z
      .url()
      .meta({
        description:
          'A URI reference [[RFC3986](https://tools.ietf.org/html/rfc3986)] that identifies the problem type. It should provide human-readable documentation for the problem type. When this member is not present, its value is assumed to be "about:blank".',
      })
      .exactOptional(),
  }),
  BlankProblemSchema,
)

export type DocumentedProblem = z.infer<typeof DocumentedProblemSchema>

export const DragonphoenixSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          rcode: z.string().meta({ description: 'Dragonphoenix rcode.' }),
          sid: z.string().meta({ description: 'Dragonphoenix site ID.' }),
        })
        .meta({ description: 'Dragonphoenix credentials object.' }),
    }),
  )
  .meta({ description: 'Dragonphoenix config.' })

export type Dragonphoenix = z.infer<typeof DragonphoenixSchema>

export const EBANXSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({ integrationKey: z.string().meta({ description: 'EBANX integration key.' }) })
        .meta({ description: 'EBANX credentials object.' }),
    }),
  )
  .meta({ description: 'EBANX config.' })

export type EBANX = z.infer<typeof EBANXSchema>

export const EMS3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'EMS 3DS Servers.' })

export type EMS3dsServers = z.infer<typeof EMS3dsServersSchema>

export const EMSSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          clientCertificate: z.string().meta({ description: 'Client Certificate.' }),
          clientCertificatePassword: z
            .string()
            .meta({ description: 'Client Certificate password.' }),
          merchantName: z
            .string()
            .meta({ description: 'Merchant Name for SFTP reconciliation.' })
            .exactOptional(),
          password: z.string().meta({ description: 'EMS password.' }),
          privateKey: z.string().meta({ description: 'Private Key.' }),
          privateKeyPassword: z.string().meta({ description: 'Private key password.' }),
          serverCertificate: z.string().meta({ description: 'Server Certificate.' }),
          sftpPrivateKey: z
            .string()
            .meta({ description: 'SFTP reconciliation private key.' })
            .exactOptional(),
          storeId: z.string().meta({ description: 'EMS store id.' }),
          userId: z.string().meta({ description: 'EMS account id.' }),
        })
        .meta({ description: 'EMS credentials object.' }),
      settings: z
        .object({
          delay: z.int().meta({ description: 'Automatic capture delay in hours.' }).exactOptional(),
        })
        .meta({ description: 'EMS settings object.' })
        .exactOptional(),
      threeDSecureServer: EMS3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'EMS e-Commerce (XML) API config.' })

export type EMS = z.infer<typeof EMSSchema>

export const EPGSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          merchantId: z.string().meta({ description: 'Merchant ID.' }),
          merchantKey: z.string().meta({ description: 'Merchant key.' }),
          merchantPassword: z.string().meta({ description: 'Merchant password.' }),
          productId: z.string().meta({ description: 'Product ID.' }),
        })
        .meta({ description: 'EPG credentials object.' }),
    }),
  )
  .meta({ description: 'EPG config.' })

export type EPG = z.infer<typeof EPGSchema>

export const EProSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({ apiSecretKey: z.string().meta({ description: 'EPro API secret key.' }) })
        .meta({ description: 'EPro credentials object.' }),
    }),
  )
  .meta({ description: 'EPro config.' })

export type EPro = z.infer<typeof EProSchema>

export const EcorePaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        accountAuth: z.string().meta({ description: 'EcorePay Account Auth.' }),
        accountId: z.string().meta({ description: 'EcorePay Account ID.' }),
      }),
    }),
  )
  .meta({ description: 'EcorePay Gateway config.' })

export type EcorePay = z.infer<typeof EcorePaySchema>

export const ElavonSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          ssl_merchant_id: z.string().meta({ description: 'Elavon merchant ID.' }),
          ssl_pin: z.string().meta({ description: 'Elavon pin.' }),
          ssl_user_id: z.string().meta({ description: 'Elavon user ID.' }),
        })
        .meta({ description: 'Elavon credentials object.' }),
    }),
  )
  .meta({ description: 'Elavon config.' })

export type Elavon = z.infer<typeof ElavonSchema>

export const ProblemSchema = z.intersection(DocumentedProblemSchema, DetailedProblemSchema)

export type Problem = z.infer<typeof ProblemSchema>

export const ErrorSchema = z.intersection(
  ProblemSchema,
  z.object({ error: z.string().meta({ deprecated: true }).exactOptional() }),
)

export type Error = z.infer<typeof ErrorSchema>

export const EutellerSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({ password: z.string(), username: z.string() })
        .meta({ description: 'Euteller credentials object.' }),
    }),
  )
  .meta({ description: 'Euteller config.' })

export type Euteller = z.infer<typeof EutellerSchema>

export const FileCreateFromInlineSchema = z.object({
  description: z
    .string()
    .meta({ description: 'The file description.', examples: ['My file description'] })
    .exactOptional(),
  file: z
    .string()
    .meta({
      description: 'The file in base64 encoded format.',
      examples: ['R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs='],
    }),
  isPublic: z
    .boolean()
    .meta({
      description: 'The File visibility. If public a permalink is provided.',
      examples: [false],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The file name used for downloading.', examples: ['logo.png'] })
    .exactOptional(),
  tags: z
    .array(z.string())
    .meta({ description: 'The tags list.', examples: [['test', 'tags']] })
    .exactOptional(),
})

export type FileCreateFromInline = z.infer<typeof FileCreateFromInlineSchema>

export const FileCreateFromUrlSchema = z.object({
  description: z
    .string()
    .meta({ description: 'The file description.', examples: ['My file description'] })
    .exactOptional(),
  isPublic: z
    .boolean()
    .meta({
      description: 'The File visibility. If public a permalink is provided.',
      examples: [false],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The file name used for downloading.', examples: ['logo.png'] })
    .exactOptional(),
  tags: z
    .array(z.string())
    .meta({ description: 'The tags list.', examples: [['test', 'tags']] })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'The URL of the file to upload.',
      examples: ['https://blog.rebilly.com/wp-content/uploads/2017/09/rb_LogoInverted_Small.png'],
    }),
})

export type FileCreateFromUrl = z.infer<typeof FileCreateFromUrlSchema>

export const FinTecSystemsSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({ apiKey: z.string().meta({ description: 'FinTecSystems api key.' }) })
        .meta({ description: 'FinTecSystems credentials object.' }),
      settings: z
        .object({
          recipientBIC: z.string().meta({ description: 'BIC of the recipient account.' }),
          recipientCountry: z
            .enum(['AT', 'CH', 'DE'])
            .meta({ description: 'Two letter country code.' }),
          recipientHolder: z
            .string()
            .meta({ description: 'Account holder of the recipient account.' }),
          recipientIBAN: z.string().meta({ description: 'IBAN of the recipient account.' }),
        })
        .meta({ description: 'FinTecSystems settings object.' }),
    }),
  )
  .meta({ description: 'FinTecSystems config.' })

export type FinTecSystems = z.infer<typeof FinTecSystemsSchema>

export const FinraxSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          apiKey: z.string().meta({ description: 'Finrax API Key.' }),
          apiSecret: z.string().meta({ description: 'Finrax API Secret.' }),
          businessId: z.string().meta({ description: 'Finrax Business Id.' }),
        })
        .meta({ description: 'Finrax credentials object.' }),
      settings: z
        .object({ tolerancePercentage: AmountAdjustmentToleranceSchema })
        .meta({ description: 'Finrax settings object.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Finrax config.' })

export type Finrax = z.infer<typeof FinraxSchema>

export const FlexepinSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        apiKey: z.string().meta({ description: 'Flexepin API Key.' }),
        apiSecret: z.string().meta({ description: 'Flexepin API Secret.' }),
      }),
    }),
  )
  .meta({ description: 'Flexepin Gateway config.' })

export type Flexepin = z.infer<typeof FlexepinSchema>

export const ForteSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        accountId: z.string().meta({ description: 'Forte Gateway account ID.' }),
        apiAccessId: z.string().meta({ description: 'Forte Gateway api access ID.' }),
        apiSecretKey: z.string().meta({ description: 'Forte Gateway api secret key.' }),
        locationId: z.string().meta({ description: 'Forte Gateway location ID.' }),
      }),
    }),
  )
  .meta({ description: 'Forte Gateway config.' })

export type Forte = z.infer<typeof ForteSchema>

export const FundSendSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        clientId: z.string().meta({ description: 'FundSend Gateway client ID.' }),
        secretWord: z.string().meta({ description: 'FundSend Gateway secret word.' }),
      }),
    }),
  )
  .meta({ description: 'FundSend Gateway config.' })

export type FundSend = z.infer<typeof FundSendSchema>

export const GET3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'GET 3DS Servers.' })

export type GET3dsServers = z.infer<typeof GET3dsServersSchema>

export const GETSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        accountId: z.string().meta({ description: 'GET Gateway account ID.' }),
      }),
      threeDSecureServer: GET3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'GET Gateway config.' })

export type GET = z.infer<typeof GETSchema>

export const GatewayAccountLimitSchema = z.object({
  _links: z
    .array(SelfLinkSchema)
    .min(1)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  cap: z
    .int()
    .meta({
      description:
        "The limit's value cap is the maximum desired value.\nIf type is money, the currency is the report currency.\nThe cap only applies to approved transactions of type `authorize` or `sale`.\n",
      examples: [1000],
    }),
  createdTime: ServerTimestampSchema.meta({
    description: 'Gateway account limit created time.',
  }).exactOptional(),
  endTime: z.iso
    .datetime({ offset: true })
    .meta({
      description: "The limit's current period end time. At this time, the limit will reset.",
      readOnly: true,
    })
    .exactOptional(),
  frequency: z
    .enum(['daily', 'monthly'])
    .meta({
      description: "The limit's period will reset according to the frequency.",
      readOnly: true,
    })
    .exactOptional(),
  id: ResourceIdSchema.meta({
    description: 'The gateway account limit identifier.',
    readOnly: true,
  }).exactOptional(),
  startTime: z.iso
    .datetime({ offset: true })
    .meta({ description: "The limit's current period start time.", readOnly: true })
    .exactOptional(),
  status: z
    .enum(['monitoring', 'reached'])
    .meta({ description: 'The gateway account limit status.', readOnly: true })
    .exactOptional(),
  type: z
    .enum(['count', 'money'])
    .meta({
      description:
        'The limit can be on `money` or `count` of transactions.\nIf `money` is chosen, the currency is the report currency.\n',
      readOnly: true,
    })
    .exactOptional(),
  updatedTime: ServerTimestampSchema.meta({
    description: 'Gateway account limit updated time.',
  }).exactOptional(),
  usage: z
    .int()
    .meta({
      description: "The limit's actual usage during this period.",
      examples: [375],
      readOnly: true,
    })
    .exactOptional(),
})

export type GatewayAccountLimit = z.infer<typeof GatewayAccountLimitSchema>

export const GatewayAccountLimitLinkSchema = LinkSchema

export type GatewayAccountLimitLink = z.infer<typeof GatewayAccountLimitLinkSchema>

export const GigadatSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          accessToken: z.string().meta({ description: 'Gigadat access token.' }),
          campaignId: z.string().meta({ description: 'Gigadat campaign ID.' }),
          securityToken: z.string().meta({ description: 'Gigadat security token.' }),
        })
        .meta({ description: 'Gigadat credentials object.' }),
      settings: z
        .object({
          sandbox: z
            .boolean()
            .default(false)
            .meta({ description: 'True if gateway account is in sandbox mode.' }),
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Gigadat config.' })

export type Gigadat = z.infer<typeof GigadatSchema>

export const GlobalOneSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        sharedSecret: z.string().meta({ description: 'GlobalOne Gateway shared secret.' }),
        terminalId: z.string().meta({ description: 'GlobalOne Gateway terminal ID.' }),
      }),
    }),
  )
  .meta({ description: 'GlobalOne Gateway config.' })

export type GlobalOne = z.infer<typeof GlobalOneSchema>

export const GlobalWebhookEventTypeSchema = z
  .enum([
    'aml-list-possibly-matched',
    'customer-created',
    'customer-merged',
    'customer-one-time-password-requested',
    'customer-updated',
    'dispute-created',
    'experian-check-performed',
    'gateway-account-downtime-ended',
    'gateway-account-downtime-started',
    'gateway-account-limit-reached',
    'gateway-account-requested',
    'invoice-abandoned',
    'invoice-created',
    'invoice-issued',
    'invoice-modified',
    'invoice-paid',
    'invoice-past-due',
    'invoice-past-due-reminder',
    'invoice-reissued',
    'invoice-voided',
    'kyc-document-accepted',
    'kyc-document-created',
    'kyc-document-modified',
    'kyc-document-rejected',
    'kyc-document-reviewed',
    'lead-source-changed',
    'nsf-response-received',
    'offsite-payment-completed',
    'order-completed',
    'payment-card-created',
    'payment-card-expiration-reminder',
    'payment-card-expired',
    'payment-instrument-modified',
    'renewal-invoice-issued',
    'renewal-invoice-payment-canceled',
    'renewal-invoice-payment-declined',
    'risk-score-changed',
    'subscription-activated',
    'subscription-canceled',
    'subscription-modified',
    'subscription-reactivated',
    'subscription-renewal-reminder',
    'subscription-renewed',
    'subscription-trial-converted',
    'subscription-trial-end-reminder',
    'subscription-trial-ended',
    'subscription-trial-end-changed',
    'transaction-amount-discrepancy-found',
    'transaction-declined',
    'transaction-discrepancy-found',
    'transaction-process-requested',
    'transaction-processed',
    'transaction-reconciled',
    'transaction-timeout-resolved',
    'waiting-gateway-transaction-completed',
  ])
  .meta({ description: 'Rebilly webhooks event type.' })

export type GlobalWebhookEventType = z.infer<typeof GlobalWebhookEventTypeSchema>

export const GooneySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .looseObject({
          apiKey: z.string().meta({ description: 'Gooney API key.' }),
          apiPassword: z.string().meta({ description: 'Gooney API password.' }).exactOptional(),
          apiSecret: z.string().meta({ description: 'Gooney API secret.' }),
          apiUser: z.string().meta({ description: 'Gooney API user.' }).exactOptional(),
        })
        .refine((val) => ['username', 'password'].every((key) => key in val))
        .meta({ description: 'Gooney credentials object.' }),
    }),
  )
  .meta({ description: 'Gooney config.' })

export type Gooney = z.infer<typeof GooneySchema>

export const GpaysafeSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({ apiKey: z.string().meta({ description: 'Gpaysafe apiKey.' }) }),
    }),
  )
  .meta({ description: 'Gpaysafe Gateway config.' })

export type Gpaysafe = z.infer<typeof GpaysafeSchema>

export const GreenboxSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          clientId: z.string().meta({ description: 'Greenbox client ID.' }),
          clientSecret: z.string().meta({ description: 'Greenbox client secret.' }),
          locationId: z.string().meta({ description: 'Greenbox location ID.' }),
        })
        .meta({ description: 'Greenbox credentials object.' }),
    }),
  )
  .meta({ description: 'Greenbox config.' })

export type Greenbox = z.infer<typeof GreenboxSchema>

export const HiPaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          apiPassword: z.string().meta({ description: 'HiPay API password.' }),
          apiUsername: z.string().meta({ description: 'HiPay API user name.' }),
        })
        .meta({ description: 'HiPay credentials object.' }),
    }),
  )
  .meta({ description: 'HiPay config.' })

export type HiPay = z.infer<typeof HiPaySchema>

export const IBANInstrumentSchema = z
  .intersection(
    BankAccountInstrumentSchema,
    z.object({
      accountNumber: z
        .string()
        .meta({
          description:
            'Bank Account Number. Detailed information about all ISO 13616-compliant national IBAN formats is available in [SWIFT IBAN Registry](https://www.swift.com/standards/data-standards/iban).\n',
          writeOnly: true,
        }),
      bankName: z.string().meta({ description: 'Bank name.' }).exactOptional(),
      bic: z.string().meta({ description: 'Bank Identifier Code.' }).exactOptional(),
      last4: z
        .string()
        .meta({ description: "Bank Account Number's last 4 digits.", readOnly: true })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Bank account IBAN instrument.' })

export type IBANInstrument = z.infer<typeof IBANInstrumentSchema>

export const ICEPAYSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          merchantId: z.string().meta({ description: 'ICEPAY merchant ID.' }),
          secretKey: z.string().meta({ description: 'ICEPAY API secret key.' }),
        })
        .meta({ description: 'ICEPAY credentials object.' }),
    }),
  )
  .meta({ description: 'ICEPAY config.' })

export type ICEPAY = z.infer<typeof ICEPAYSchema>

export const INOVAPAYSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          apiKey: z.string().meta({ description: 'INOVAPAY API key.' }),
          apiSecret: z.string().meta({ description: 'INOVAPAY API secret.' }),
        })
        .meta({ description: 'INOVAPAY credentials object.' }),
    }),
  )
  .meta({ description: 'INOVAPAY config.' })

export type INOVAPAY = z.infer<typeof INOVAPAYSchema>

export const IdentityMatchesSchema = z.object({
  containsImage: z
    .boolean()
    .meta({
      description: 'Flag that indicates if there is an image that contains a face on it.',
      examples: [true],
    })
    .exactOptional(),
  dateOfBirth: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date of birth found on the document, null if not found.' })
    .exactOptional(),
  expiryDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The expiry date found on the document, null if not found.' })
    .exactOptional(),
  firstName: z
    .string()
    .meta({
      description: 'The customer first name if it was matched, null otherwise.',
      examples: ['John'],
    })
    .exactOptional(),
  hasMinimalAge: z
    .boolean()
    .meta({
      description:
        'Checks the minimal age, 21+ for USA and 18+ for all other countries. Null if dateOfBirth could not be determined.',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  isIdentityDocument: z
    .boolean()
    .meta({ description: 'Flag that indicates if this looks like and ID.', examples: [true] })
    .exactOptional(),
  isPublishedOnline: z
    .boolean()
    .meta({ description: 'If there is an exact match found online.', examples: [false] })
    .exactOptional(),
  issueDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The issued date found on the document, null if not found.' })
    .exactOptional(),
  lastName: z
    .string()
    .meta({
      description: 'The customer last name if it was matched, null otherwise.',
      examples: ['Doe'],
    })
    .exactOptional(),
  nationality: z
    .string()
    .max(3)
    .meta({
      description: 'The nationality found on the document, null otherwise.',
      examples: ['US'],
    })
    .exactOptional(),
})

export type IdentityMatches = z.infer<typeof IdentityMatchesSchema>

export const Ilixium3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'Ilixium3dsServers 3DS Servers.' })

export type Ilixium3dsServers = z.infer<typeof Ilixium3dsServersSchema>

export const IlixiumSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          accountId: z.string().meta({ description: 'Ilixium Gateway account ID.' }),
          digestPassword: z.string().meta({ description: 'Ilixium Gateway digest password.' }),
          merchantId: z.string().meta({ description: 'Ilixium Gateway merchant ID.' }),
        })
        .meta({ description: 'Ilixium credentials object.' }),
      settings: z
        .object({
          platform: z
            .enum(['itix', 'tpg'])
            .default('itix')
            .meta({ description: 'Direct API platform.' })
            .exactOptional(),
          useCreditEndpoint: z
            .boolean()
            .meta({ description: 'Use previous approval credit endpoint for payouts.' })
            .exactOptional(),
          useIpFrame: z
            .boolean()
            .meta({ description: 'Force Ilixium to process via Ip Frame.' })
            .exactOptional(),
          useStandaloneCreditEndpoint: z
            .boolean()
            .meta({ description: 'Use standalone (token) credit endpoint for payouts.' })
            .exactOptional(),
        })
        .meta({ description: 'Ilixium settings object.' })
        .exactOptional(),
      threeDSecureServer: Ilixium3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Ilixium Gateway config.' })

export type Ilixium = z.infer<typeof IlixiumSchema>

export const Ilixium3dsServerSchema = Ilixium3dsServersSchema.meta({
  description: 'Ilixium Integrated.',
})

export type Ilixium3dsServer = z.infer<typeof Ilixium3dsServerSchema>

export const Ingenico3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'Ingenico 3DS Servers.' })

export type Ingenico3dsServers = z.infer<typeof Ingenico3dsServersSchema>

export const IngenicoSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        apiKeyId: z.string().meta({ description: 'Ingenico Gateway api key ID.' }),
        apiSecretKey: z.string().meta({ description: 'Ingenico Gateway api secret key.' }),
        merchantId: z.string().meta({ description: 'Ingenico Gateway merchant ID.' }),
        skipFraudService: z
          .boolean()
          .meta({ description: 'Ingenico skip fraud service.' })
          .exactOptional(),
      }),
      threeDSecureServer: Ingenico3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Ingenico Gateway config.' })

export type Ingenico = z.infer<typeof IngenicoSchema>

export const Ingenico3dsServerSchema = Ingenico3dsServersSchema.meta({
  description: 'Ingenico Integrated.',
})

export type Ingenico3dsServer = z.infer<typeof Ingenico3dsServerSchema>

export const InitialInvoiceEmbedSchema = z
  .object({ initialInvoice: InvoiceSchema.exactOptional() })
  .meta({ description: 'Initial Invoice object.', readOnly: true })

export type InitialInvoiceEmbed = z.infer<typeof InitialInvoiceEmbedSchema>

export const InitialInvoiceLinkSchema = LinkSchema

export type InitialInvoiceLink = z.infer<typeof InitialInvoiceLinkSchema>

export const Inovio3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'Inovio 3DS Servers.' })

export type Inovio3dsServers = z.infer<typeof Inovio3dsServersSchema>

export const InovioSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          password: z.string().meta({ description: 'Inovio password.' }),
          username: z.string().meta({ description: 'Inovio username.' }),
        })
        .meta({ description: 'Inovio credentials object.' }),
      settings: z
        .object({
          merchantAccountId: z.string().meta({ description: 'Inovio merchant account ID.' }),
          productId: z.string().meta({ description: 'Inovio product ID.' }),
          websiteId: z.string().meta({ description: 'Inovio website ID.' }),
        })
        .meta({ description: 'Inovio settings object.' }),
      threeDSecureServer: Inovio3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Inovio config.' })

export type Inovio = z.infer<typeof InovioSchema>

export const Inovio3dsServerSchema = Inovio3dsServersSchema.meta({
  description: 'Inovio Integrated.',
})

export type Inovio3dsServer = z.infer<typeof Inovio3dsServerSchema>

export const InstaDebitSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          merchantId: z.string().meta({ description: 'InstaDebit merchant account number.' }),
          password: z.string().meta({ description: 'InstaDebit merchant account password.' }),
        })
        .meta({ description: 'InstaDebit credentials object.' }),
    }),
  )
  .meta({ description: 'InstaDebit config.' })

export type InstaDebit = z.infer<typeof InstaDebitSchema>

export const IntuitSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        clientId: z.string().meta({ description: 'The Intuit client_id key.' }),
        clientSecret: z.string().meta({ description: 'The Intuit client_secret key.' }),
      }),
    }),
  )
  .meta({ description: 'Intuit Gateway config.' })

export type Intuit = z.infer<typeof IntuitSchema>

export const ValidationErrorExtensionsSchema = z.object({
  invalidFields: z
    .array(
      z.object({
        field: z
          .string()
          .meta({
            description: 'The field name. Dot notation is used for nested object field names.',
          })
          .exactOptional(),
        message: z.string().exactOptional(),
      }),
    )
    .meta({
      examples: [
        [
          { field: 'field1', message: 'field1 is invalid' },
          { field: 'subObject.field2', message: 'field2 is invalid' },
          { field: 'subObject.field2', message: 'another error in the field2' },
        ],
      ],
    })
    .exactOptional(),
})

export type ValidationErrorExtensions = z.infer<typeof ValidationErrorExtensionsSchema>

export const InvalidErrorSchema = z
  .intersection(ErrorSchema, ValidationErrorExtensionsSchema)
  .meta({ description: 'Invalid data was sent.' })

export type InvalidError = z.infer<typeof InvalidErrorSchema>

export const InvoiceIssueSchema = z.object({
  dueTime: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description: 'Invoice due time. Will be set same as `issuedTime` if `null` or omitted.',
    })
    .exactOptional(),
  issuedTime: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Invoice issued time. Will be issued immediately if `null` or omitted.' })
    .exactOptional(),
})

export type InvoiceIssue = z.infer<typeof InvoiceIssueSchema>

export const InvoiceLinkSchema = LinkSchema

export type InvoiceLink = z.infer<typeof InvoiceLinkSchema>

export const InvoiceReissueSchema = z.object({
  dueTime: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description: 'Invoice due time. Will be set as current date-time if `null` or omitted.',
    })
    .exactOptional(),
})

export type InvoiceReissue = z.infer<typeof InvoiceReissueSchema>

export const InvoiceTaxItemSchema = z.object({
  amount: z.number().meta({ description: 'Tax amount.' }).exactOptional(),
  description: z.string().meta({ description: 'Tax description.' }).exactOptional(),
})

export type InvoiceTaxItem = z.infer<typeof InvoiceTaxItemSchema>

export const InvoiceTimelineSchema = z.object({
  _links: z
    .array(SelfLinkSchema)
    .min(1)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  extraData: TimelineExtraDataSchema.exactOptional(),
  id: ResourceIdSchema.meta({
    description: 'The Timeline message identifier string.',
    readOnly: true,
  }).exactOptional(),
  message: z
    .string()
    .meta({ description: 'The message that describes the message details.' })
    .exactOptional(),
  occurredTime: ServerTimestampSchema.meta({
    description: 'Timeline message time.',
    readOnly: true,
  }).exactOptional(),
  triggeredBy: z
    .enum(['rebilly', 'app', 'direct-api'])
    .meta({ description: 'Shows who or what triggered the Timeline event.', readOnly: true })
    .exactOptional(),
  type: z
    .enum([
      'timeline-comment-created',
      'invoice-created',
      'invoice-issued',
      'invoice-abandoned',
      'invoice-voided',
      'invoice-past-due',
      'invoice-paid',
      'invoice-partially-paid',
      'invoice-disputed',
      'invoice-refunded',
      'invoice-partially-refunded',
      'invoice-renewal-payment-declined',
      'email-message-sent',
      'coupon-applied',
      'transaction-approved',
      'transaction-abandoned',
      'transaction-canceled',
      'transaction-declined',
      'transaction-initiated',
      'transaction-refunded',
      'transaction-voided',
    ])
    .meta({ description: 'Timeline message type.', readOnly: true })
    .exactOptional(),
})

export type InvoiceTimeline = z.infer<typeof InvoiceTimelineSchema>

export const InvoiceTransactionSchema = z.object({
  amount: z
    .number()
    .meta({
      description:
        "Amount which needs to be applied to the invoice. Can't be more than the transaction's amount. If omitted, the lesser of the transaction's unused amount or the invoice's amount due will be used.\n",
    })
    .exactOptional(),
  transactionId: z.string().meta({ description: 'Transaction to be applied to the invoice.' }),
})

export type InvoiceTransaction = z.infer<typeof InvoiceTransactionSchema>

export const InvoiceTransactionAllocationSchema = z.object({
  _links: z
    .array(z.union([InvoiceLinkSchema, TransactionLinkSchema]))
    .length(2)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  amount: z.number().exactOptional(),
  currency: CurrencyCodeSchema.exactOptional(),
  invoiceId: ResourceIdSchema.exactOptional(),
  transactionId: ResourceIdSchema.exactOptional(),
})

export type InvoiceTransactionAllocation = z.infer<typeof InvoiceTransactionAllocationSchema>

export const IpayOptionsSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          rcode: z.string().meta({ description: 'Ipay Options rcode.' }),
          sid: z.string().meta({ description: 'Ipay Options website ID.' }),
        })
        .meta({ description: 'Ipay Options credentials object.' }),
      settings: z
        .object({
          cardType: z
            .enum(['ideal', 'idealqr', 'sofort'])
            .meta({ description: 'Manually set the card_type for iDEAL.' })
            .exactOptional(),
          extraStep: z
            .boolean()
            .meta({ description: 'Show extra step for user to enter their email and DNI number.' })
            .exactOptional(),
          platform: z
            .enum(['SOAP', 'TxHandler', 'SecureHosted'])
            .meta({ description: 'Platform which IpayOptions will process.' })
            .exactOptional(),
          subdomain: z
            .enum(['miglite', 'w88asiapay'])
            .meta({ description: 'Subdomain to use when sending request to IpayOptions.' })
            .exactOptional(),
        })
        .meta({ description: 'Ipay Options settings object.' }),
    }),
  )
  .meta({ description: 'Ipay Options config.' })

export type IpayOptions = z.infer<typeof IpayOptionsSchema>

export const JetPaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        TerminalID: z.string().meta({ description: 'JetPay Gateway terminal ID.' }),
      }),
    }),
  )
  .meta({ description: 'JetPay Gateway config.' })

export type JetPay = z.infer<typeof JetPaySchema>

export const JetonSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({ apiKey: z.string().meta({ description: 'Jeton apiKey.' }) }),
      settings: z
        .object({
          method: z
            .enum(['CHECKOUT', 'DIRECT', 'QR', 'JETGO'])
            .meta({ description: "Jeton's method." }),
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Jeton Gateway config.' })

export type Jeton = z.infer<typeof JetonSchema>

export const KhelocardSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          apiKey: z.string().meta({ description: 'API key.' }),
          apiSecret: z.string().meta({ description: 'API secret.' }),
          merchantId: z.string().meta({ description: 'Merchant ID.' }),
          referrer: z.url().meta({ description: 'The referrer URL registered on Khelocard.' }),
        })
        .meta({ description: 'Credentials object.' }),
    }),
  )
  .meta({ description: 'Khelocard config.' })

export type Khelocard = z.infer<typeof KhelocardSchema>

export const KhelocardCardSchema = z.object({
  _embedded: z
    .array(z.union([CustomerEmbedSchema]))
    .min(1)
    .meta({
      description:
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .array(z.union([SelfLinkSchema, CustomerLinkSchema]))
    .min(1)
    .meta({ description: 'Links related to the resource.', readOnly: true })
    .exactOptional(),
  billingAddress: ContactObjectSchema.meta({ description: 'The billing address.' }).exactOptional(),
  createdTime: ServerTimestampSchema.meta({
    description: 'The payment instrument created time.',
  }).exactOptional(),
  customFields: ResourceCustomFieldsSchema.exactOptional(),
  customerId: ResourceIdSchema.meta({ description: "Customer's ID." }).exactOptional(),
  expMonth: z.int().meta({ description: "Khelocard card's expiration month." }).exactOptional(),
  expYear: z.int().meta({ description: "Khelocard card's expiration year." }).exactOptional(),
  fingerprint: z
    .string()
    .meta({
      description:
        'A unique value to identify the payment instrument regardless of variable values. It contains alphanumeric values.',
    })
    .exactOptional(),
  id: ResourceIdSchema.meta({ description: 'The payment instrument ID.' }).exactOptional(),
  last4: z.string().meta({ description: "The number's last 4 digits." }).exactOptional(),
  method: z
    .literal('Khelocard')
    .meta({ description: 'The method of payment instrument.' })
    .exactOptional(),
  number: z.string().meta({ description: "Khelocard card's masked number." }).exactOptional(),
  riskMetadata: RiskMetadataSchema.exactOptional(),
  status: z
    .enum(['active', 'deactivated'])
    .meta({ description: 'The payment instrument status.' })
    .exactOptional(),
  updatedTime: ServerTimestampSchema.meta({
    description: 'The payment instrument updated time.',
  }).exactOptional(),
})

export type KhelocardCard = z.infer<typeof KhelocardCardSchema>

export const KonnektiveSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          loginId: z.string().meta({ description: 'Konnektive API login ID.' }),
          password: z.string().meta({ description: 'Konnektive API password.' }),
        })
        .meta({ description: 'Credentials object.' }),
      settings: z
        .object({
          campaignId: z
            .string()
            .meta({ description: 'Konnektive campaign ID for which the order is being placed.' }),
          productId: z
            .string()
            .meta({
              description: 'Konnektive campaign product ID for which the order is being placed.',
            }),
        })
        .meta({ description: 'Settings object.' }),
    }),
  )
  .meta({ description: 'Konnektive config.' })

export type Konnektive = z.infer<typeof KonnektiveSchema>

export const KycDocumentSchema = z.intersection(
  CommonKycDocumentSchema,
  z.object({
    customerId: ResourceIdSchema.meta({ description: "The сustomer's ID." }).exactOptional(),
    matchLevel: z
      .int()
      .min(1)
      .max(2)
      .meta({ description: 'The level of strictness for the document matches.', examples: [2] })
      .exactOptional(),
    notes: z.string().nullable().meta({ description: 'Reviewer notes.' }).exactOptional(),
    reason: z.string().meta({ description: 'Reason for uploading.' }).exactOptional(),
    reviewTime: ServerTimestampSchema.nullable()
      .meta({ description: 'Date and time of manual review.' })
      .exactOptional(),
    reviewerId: ResourceIdSchema.nullable()
      .meta({ description: "Reviewer's user ID.", readOnly: true })
      .exactOptional(),
    reviewerName: z
      .string()
      .nullable()
      .meta({ description: "Reviewer's first and last name.", readOnly: true })
      .exactOptional(),
  }),
)

export type KycDocument = z.infer<typeof KycDocumentSchema>

export const ProofOfIdentitySchema = z.intersection(
  KycDocumentSchema,
  z.object({
    _links: z
      .array(z.union([SelfLinkSchema, FileLinkSchema, CustomerLinkSchema]))
      .min(3)
      .meta({ description: 'The links related to resource.', readOnly: true })
      .exactOptional(),
    documentMatches: z
      .object({
        data: IdentityMatchesSchema.exactOptional(),
        score: z
          .number()
          .meta({
            description:
              'The calculated score that represents the % of confidence that this ID represents the given customer.',
            examples: [0.75],
          })
          .exactOptional(),
      })
      .meta({ readOnly: true })
      .exactOptional(),
    parsedData: z
      .object({
        data: IdentityMatchesSchema.exactOptional(),
        score: z
          .number()
          .meta({
            description:
              'The calculated score that represents the % of confidence that this ID represents the given customer.',
            examples: [0.75],
          })
          .exactOptional(),
      })
      .meta({ readOnly: true })
      .exactOptional(),
  }),
)

export type ProofOfIdentity = z.infer<typeof ProofOfIdentitySchema>

export const ProofOfAddressSchema = z.intersection(
  KycDocumentSchema,
  z.object({
    _links: z
      .array(z.union([SelfLinkSchema, FileLinkSchema, CustomerLinkSchema]))
      .min(3)
      .meta({ description: 'The links related to resource.', readOnly: true })
      .exactOptional(),
    documentMatches: z
      .object({
        data: AddressMatchesSchema.exactOptional(),
        score: z
          .number()
          .meta({
            description:
              'The calculated score that represents the % of confidence that this proof of address represents the given customer.',
            examples: [0.75],
          })
          .exactOptional(),
      })
      .meta({ readOnly: true })
      .exactOptional(),
    parsedData: z
      .object({
        data: AddressMatchesSchema.exactOptional(),
        score: z
          .number()
          .meta({
            description:
              'The calculated score that represents the % of confidence that this proof of address represents the given customer.',
            examples: [0.75],
          })
          .exactOptional(),
      })
      .meta({ readOnly: true })
      .exactOptional(),
  }),
)

export type ProofOfAddress = z.infer<typeof ProofOfAddressSchema>

export const ProofOfFundsSchema = KycDocumentSchema

export type ProofOfFunds = z.infer<typeof ProofOfFundsSchema>

export const ProofOfPurchaseSchema = KycDocumentSchema

export type ProofOfPurchase = z.infer<typeof ProofOfPurchaseSchema>

export const KycDocument2Schema = z.xor([
  z.intersection(ProofOfIdentitySchema, z.object({ documentType: z.literal('identity-proof') })),
  z.intersection(ProofOfAddressSchema, z.object({ documentType: z.literal('address-proof') })),
  z.intersection(ProofOfFundsSchema, z.object({ documentType: z.literal('funds-proof') })),
  z.intersection(ProofOfPurchaseSchema, z.object({ documentType: z.literal('purchase-proof') })),
])

export type KycDocument2 = z.infer<typeof KycDocument2Schema>

export const KycDocumentLinkSchema = LinkSchema

export type KycDocumentLink = z.infer<typeof KycDocumentLinkSchema>

export const KycDocumentsLinkSchema = LinkSchema

export type KycDocumentsLink = z.infer<typeof KycDocumentsLinkSchema>

export const KycGathererLinkSchema = LinkSchema

export type KycGathererLink = z.infer<typeof KycGathererLinkSchema>

export const KycRequestSchema = z.intersection(
  CommonKycRequestSchema,
  z.object({
    _links: z
      .array(z.union([SelfLinkSchema, KycDocumentsLinkSchema, KycGathererLinkSchema]))
      .min(1)
      .meta({ description: 'The links related to resource.', readOnly: true })
      .exactOptional(),
    customerId: ResourceIdSchema.meta({ description: "The сustomer's ID." }),
    matchLevel: z
      .int()
      .min(1)
      .max(2)
      .meta({ description: 'The level of strictness for the document matches.', examples: [2] })
      .exactOptional(),
    reason: z.string().meta({ description: 'Reason for uploading.' }).exactOptional(),
  }),
)

export type KycRequest = z.infer<typeof KycRequestSchema>

export const LPGSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          payoutPassword: z
            .string()
            .meta({ description: 'LPG payout account password.' })
            .exactOptional(),
          payoutUsername: z
            .string()
            .meta({ description: 'LPG payout account username.' })
            .exactOptional(),
          publicKey: z.string().meta({ description: 'LPG public API key.' }),
          secureKey: z.string().meta({ description: 'LPG secure API key.' }),
        })
        .meta({ description: 'LPG credentials object.' }),
    }),
  )
  .meta({ description: 'LPG config.' })

export type LPG = z.infer<typeof LPGSchema>

export const MiFinitySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          accountHolderId: z.string(),
          apiKey: z.string(),
          mifinityAccountNumber: z.string(),
        })
        .meta({ description: 'MiFinity credentials object.' }),
    }),
  )
  .meta({ description: 'MiFinity config.' })

export type MiFinity = z.infer<typeof MiFinitySchema>

export const MonerisSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        apiToken: z.string().meta({ description: 'Moneris Gateway api token.' }),
        storeId: z.string().meta({ description: 'Moneris Gateway store ID.' }),
      }),
    }),
  )
  .meta({ description: 'Moneris Gateway config.' })

export type Moneris = z.infer<typeof MonerisSchema>

export const MtaPaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        accountId: z.string().meta({ description: 'MTA Pay Gateway account ID.' }),
        md5key: z.string().meta({ description: 'MTA Pay Gateway md5key.' }),
        partyId: z.string().meta({ description: 'MTA Pay Gateway party ID.' }),
      }),
      settings: z
        .object({
          goods: z.string().meta({ description: 'MTA Pay Gateway goods.' }),
          mobilePay: z.string().meta({ description: 'MTA Pay Gateway mobile pay param.' }),
        })
        .meta({ description: 'MTA Pay settings object.' }),
    }),
  )
  .meta({ description: 'MTA Pay Gateway config.' })

export type MtaPay = z.infer<typeof MtaPaySchema>

export const MuchBetterSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          apiKey: z.string().meta({ description: 'MuchBetter api key.' }),
          merchantAccountId: z.string().meta({ description: 'MuchBetter merchant account ID.' }),
        })
        .meta({ description: 'MuchBetter credentials object.' }),
      settings: z
        .object({
          brandName: z
            .string()
            .meta({ description: 'MuchBetter brand name used for reporting and logo.' })
            .exactOptional(),
          hasPhoneNumberRequest: z
            .boolean()
            .default(false)
            .meta({
              description: 'Request phone number before submitting the request to MuchBetter.',
            })
            .exactOptional(),
        })
        .meta({ description: 'MuchBetter settings object.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'MuchBetter config.' })

export type MuchBetter = z.infer<typeof MuchBetterSchema>

export const MyFatoorahSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({ apiKey: z.string().meta({ description: 'MyFatoorah api key.' }) })
        .meta({ description: 'MyFatoorah credentials object.' }),
    }),
  )
  .meta({ description: 'MyFatoorah config.' })

export type MyFatoorah = z.infer<typeof MyFatoorahSchema>

export const NGenius3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'NGenius 3DS Servers.' })

export type NGenius3dsServers = z.infer<typeof NGenius3dsServersSchema>

export const NGeniusSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          apiKey: z.string().meta({ description: 'NGenius API key.' }),
          outletId: z.string().meta({ description: 'NGenius outlet ID.' }),
        })
        .meta({ description: 'NGenius credentials object.' }),
      threeDSecureServer: NGenius3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'NGenius config.' })

export type NGenius = z.infer<typeof NGeniusSchema>

export const NGenius3dsServerSchema = NGenius3dsServersSchema.meta({
  description: 'NGenius Integrated.',
})

export type NGenius3dsServer = z.infer<typeof NGenius3dsServerSchema>

export const NMI3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'NMI 3DS Servers.' })

export type NMI3dsServers = z.infer<typeof NMI3dsServersSchema>

export const NMISchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        password: z.string().meta({ description: 'NMI Gateway store ID.' }),
        username: z.string().meta({ description: 'NMI Gateway api token.' }),
      }),
      settings: z
        .object({
          disableStoredCredentials: z
            .boolean()
            .default(false)
            .meta({ description: 'Disable NMI Stored Credentials (CIT/MIT).' })
            .exactOptional(),
        })
        .exactOptional(),
      threeDSecureServer: NMI3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'NMI Gateway config.' })

export type NMI = z.infer<typeof NMISchema>

export const NeosurfSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          merchantId: z.string().meta({ description: 'Neosurf merchant ID.' }),
          secretKey: z.string().meta({ description: 'Neosurf API secret key.' }),
        })
        .meta({ description: 'Neosurf credentials object.' }),
    }),
  )
  .meta({ description: 'Neosurf config.' })

export type Neosurf = z.infer<typeof NeosurfSchema>

export const NetbankingSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          midcode: z.string().meta({ description: 'Netbanking MID code.' }),
          midsecret: z.string().meta({ description: 'Netbanking MID secret key.' }),
        })
        .meta({ description: 'Netbanking credentials object.' }),
    }),
  )
  .meta({ description: 'Netbanking config.' })

export type Netbanking = z.infer<typeof NetbankingSchema>

export const NetellerSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          paysafePaymentsApiPassword: z
            .string()
            .meta({ description: 'Neteller App Paysafe Payments API Password for a private key.' }),
          paysafePaymentsApiUsername: z
            .string()
            .meta({ description: 'Neteller App Paysafe Payments API Username for a private key.' }),
        })
        .meta({ description: 'Neteller credentials object.' }),
      settings: z
        .object({
          populateCustomerEmail: z
            .boolean()
            .meta({ description: 'Populate customer email for payment.' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Neteller Gateway config.' })

export type Neteller = z.infer<typeof NetellerSchema>

export const NinjaWalletSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          apiKey: z.string().meta({ description: 'NinjaWallet api key.' }),
          passphrase: z.string().meta({ description: 'NinjaWallet passphrase.' }),
          secret: z.string().meta({ description: 'NinjaWallet secret.' }),
        })
        .meta({ description: 'NinjaWallet credentials object.' }),
    }),
  )
  .meta({ description: 'NinjaWallet config.' })

export type NinjaWallet = z.infer<typeof NinjaWalletSchema>

export const NuaPaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          nuaPayAccountId: z.string().meta({ description: 'NuaPay account ID.' }),
          nuaPayApiKey: z.string().meta({ description: 'NuaPay api key.' }),
          nuaPayCommonName: z.string().meta({ description: 'NuaPay common name.' }),
          nuaPayOriginatorIban: z.string().meta({ description: 'NuaPay origiantor IBAN.' }),
          nuaPayPrivateKey: z.string().meta({ description: 'NuaPay private key.' }),
          nuaPaySerialNumber: z.string().meta({ description: 'NuaPay serial number.' }),
        })
        .meta({ description: 'NuaPay credentials object.' }),
    }),
  )
  .meta({ description: 'NuaPay Gateway config.' })

export type NuaPay = z.infer<typeof NuaPaySchema>

export const OchaPaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        apiPassword: z.string().meta({ description: 'OchaPay Gateway api password.' }),
        apiUsername: z.string().meta({ description: 'OchaPay Gateway username.' }),
        secretWord: z.string().meta({ description: 'OchaPay Gateway secret word.' }),
      }),
    }),
  )
  .meta({ description: 'OchaPay Gateway config.' })

export type OchaPay = z.infer<typeof OchaPaySchema>

export const OnRampSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({ apiKey: z.string() })
        .meta({ description: 'OnRamp credentials object.' }),
    }),
  )
  .meta({ description: 'OnRamp config.' })

export type OnRamp = z.infer<typeof OnRampSchema>

export const RecentInvoiceEmbedSchema = z
  .object({ recentInvoice: InvoiceSchema.exactOptional() })
  .meta({ description: 'Recent Invoice object.', readOnly: true })

export type RecentInvoiceEmbed = z.infer<typeof RecentInvoiceEmbedSchema>

export const RecentInvoiceLinkSchema = LinkSchema

export type RecentInvoiceLink = z.infer<typeof RecentInvoiceLinkSchema>

export const SubscriptionMetadataSchema = z.object({
  _embedded: z
    .array(
      z.union([
        RecentInvoiceEmbedSchema,
        InitialInvoiceEmbedSchema,
        CustomerEmbedSchema,
        WebsiteEmbedSchema,
        LeadSourceEmbedSchema,
      ]),
    )
    .min(1)
    .meta({
      description:
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      readOnly: true,
    })
    .exactOptional(),
  _links: z
    .array(
      z.union([
        SelfLinkSchema,
        CustomerLinkSchema,
        InitialInvoiceLinkSchema,
        RecentInvoiceLinkSchema,
        WebsiteLinkSchema,
        ApprovalUrlLinkSchema,
      ]),
    )
    .min(1)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  createdTime: ServerTimestampSchema.meta({ description: 'Order created time.' }).exactOptional(),
  customFields: ResourceCustomFieldsSchema.exactOptional(),
  revision: z
    .int()
    .meta({
      description:
        'The number of times the order data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      readOnly: true,
    })
    .exactOptional(),
  riskMetadata: RiskMetadataSchema.nullable()
    .meta({
      description:
        'Risk metadata. If null, the value would coalesce to the risk metadata captured when creating the payment token.',
      examples: [{ $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' }],
    })
    .exactOptional(),
  updatedTime: ServerTimestampSchema.meta({ description: 'Order updated time.' }).exactOptional(),
})

export type SubscriptionMetadata = z.infer<typeof SubscriptionMetadataSchema>

export const OneTimeOrderSchema = z.intersection(
  z.intersection(
    CommonOneTimeOrderSchema,
    z.object({
      customerId: ResourceIdSchema.meta({
        description: 'The customer identifier string.',
      }).exactOptional(),
    }),
  ),
  SubscriptionMetadataSchema,
)

export type OneTimeOrder = z.infer<typeof OneTimeOrderSchema>

export const OnlineueberweisenSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          apiKey: z.string().meta({ description: 'Onlineueberweisen API Key.' }),
          nuaPayAccountId: z
            .string()
            .meta({ description: 'NuaPay account ID for reconciliation.' })
            .exactOptional(),
          nuaPayApiKey: z
            .string()
            .meta({ description: 'NuaPay API Key for reconciliation.' })
            .exactOptional(),
        })
        .meta({ description: 'Onlineueberweisen credentials object.' }),
      settings: z
        .object({
          payformCode: z
            .string()
            .default('default')
            .meta({
              description: 'Onlineueberweisen payform code to use customized Payform template.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Onlineueberweisen settings object.' }),
    }),
  )
  .meta({ description: 'Onlineueberweisen config.' })

export type Onlineueberweisen = z.infer<typeof OnlineueberweisenSchema>

export const OrderTimelineSchema = z.object({
  _links: z
    .array(SelfLinkSchema)
    .min(1)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  extraData: TimelineExtraDataSchema.exactOptional(),
  id: ResourceIdSchema.meta({
    description: 'The Timeline message identifier string.',
    readOnly: true,
  }).exactOptional(),
  message: z
    .string()
    .meta({ description: 'The message that describes the message details.' })
    .exactOptional(),
  occurredTime: ServerTimestampSchema.meta({
    description: 'Timeline message time.',
    readOnly: true,
  }).exactOptional(),
  triggeredBy: z
    .enum(['rebilly', 'app', 'direct-api'])
    .meta({ description: 'Shows who or what triggered the Timeline message.', readOnly: true })
    .exactOptional(),
  type: z
    .enum([
      'timeline-comment-created',
      'order-renewed',
      'order-activated',
      'order-completed',
      'order-reactivated',
      'order-canceled',
      'order-upgraded',
      'order-downgraded',
      'order-billing-address-changed',
      'order-delivery-address-changed',
      'order-renewal-time-changed',
      'order-churned',
      'order-custom-fields-changed',
      'order-items-changed',
      'order-billing-anchor-changed',
      'order-recurring-interval-changed',
      'order-risk-metadata-changed',
      'order-paid-early',
      'order-quantity-changed',
      'email-message-sent',
      'coupon-applied',
      'invoice-created',
      'invoice-issued',
      'invoice-abandoned',
      'invoice-voided',
      'invoice-past-due',
      'invoice-paid',
      'invoice-partially-paid',
      'invoice-disputed',
      'invoice-refunded',
      'invoice-partially-refunded',
      'invoice-renewal-payment-declined',
    ])
    .meta({ description: 'Timeline message type.', readOnly: true })
    .exactOptional(),
})

export type OrderTimeline = z.infer<typeof OrderTimelineSchema>

export const EMerchantPay3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'eMerchantPay 3DS Servers.' })

export type EMerchantPay3dsServers = z.infer<typeof EMerchantPay3dsServersSchema>

export const VantivLitle3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'VantivLitle 3DS Servers.' })

export type VantivLitle3dsServers = z.infer<typeof VantivLitle3dsServersSchema>

export const Walpay3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'Walpay 3DS Servers.' })

export type Walpay3dsServers = z.infer<typeof Walpay3dsServersSchema>

export const Worldpay3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'Worldpay 3DS Servers.' })

export type Worldpay3dsServers = z.infer<typeof Worldpay3dsServersSchema>

export const OtherSchema = z
  .intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          z.intersection(
            z.intersection(
              z.intersection(A1Gateway3dsServersSchema, EMerchantPay3dsServersSchema),
              GET3dsServersSchema,
            ),
            NMI3dsServersSchema,
          ),
          Payvision3dsServersSchema,
        ),
        VantivLitle3dsServersSchema,
      ),
      Walpay3dsServersSchema,
    ),
    Worldpay3dsServersSchema,
  )
  .meta({ description: 'Other.' })

export type Other = z.infer<typeof OtherSchema>

export const Paay3dsServerSchema = z
  .intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          z.intersection(
            z.intersection(
              z.intersection(
                z.intersection(A1Gateway3dsServersSchema, EMerchantPay3dsServersSchema),
                GET3dsServersSchema,
              ),
              NMI3dsServersSchema,
            ),
            Payvision3dsServersSchema,
          ),
          VantivLitle3dsServersSchema,
        ),
        Walpay3dsServersSchema,
      ),
      Worldpay3dsServersSchema,
    ),
    z.object({
      apiKey: z.string().meta({ description: 'Paay ApiKey.' }),
      mpiUrl: z.string().meta({ description: 'Paay 3DS Server url.' }),
      sandboxMpiUrl: z.string().meta({ description: 'Paay sandbox 3DS Server url.' }),
      secret: z.string().meta({ description: 'Paay secret.' }),
    }),
  )
  .meta({ description: 'Paay.' })

export type Paay3dsServer = z.infer<typeof Paay3dsServerSchema>

export const PagsmileSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        appId: z.string().meta({ description: 'Pagsmile app ID.' }),
        merchantId: z.string().meta({ description: 'Pagsmile merchant ID.' }),
        secretKey: z.string().meta({ description: 'Pagsmile secret key.' }),
      }),
    }),
  )
  .meta({ description: 'Pagsmile Gateway config.' })

export type Pagsmile = z.infer<typeof PagsmileSchema>

export const Panamerican3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'Panamerican 3DS Servers.' })

export type Panamerican3dsServers = z.infer<typeof Panamerican3dsServersSchema>

export const PanamericanSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          key: z.string().meta({ description: "Panamerican's key." }),
          password: z.string().meta({ description: "Panamerican's Password." }),
        })
        .meta({ description: 'Panamerican credentials object.' }),
      settings: z
        .object({
          convertToAscii: z
            .boolean()
            .meta({ description: 'Will convert all chars to ascii.' })
            .exactOptional(),
          extraStep: z
            .boolean()
            .meta({ description: 'Show extra step for user to enter their ID number.' }),
        })
        .meta({ description: 'Panamerican settings object.' }),
      threeDSecureServer: Panamerican3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Panamerican config.' })

export type Panamerican = z.infer<typeof PanamericanSchema>

export const Panamerican3dsServerSchema = Panamerican3dsServersSchema.meta({
  description: 'Panamerican Integrated.',
})

export type Panamerican3dsServer = z.infer<typeof Panamerican3dsServerSchema>

export const PandaGatewaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        apiCode: z.string().meta({ description: 'Panda Gateway api code.' }),
        merchantCode: z.string().meta({ description: 'Panda Gateway merchant code.' }),
        signKey: z.string().meta({ description: 'Panda Gateway sign key.' }),
      }),
    }),
  )
  .meta({ description: 'Panda Gateway config.' })

export type PandaGateway = z.infer<typeof PandaGatewaySchema>

export const ParamountEftSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          merchant_id: z.string().meta({ description: 'Merchant account ID.' }),
          merchant_pass: z.string().meta({ description: 'Merchant account password.' }),
          payee: z.string().meta({ description: 'Merchant name/descriptor.' }),
        })
        .meta({ description: 'Paramount credentials object.' }),
    }),
  )
  .meta({ description: 'Paramount config.' })

export type ParamountEft = z.infer<typeof ParamountEftSchema>

export const ParamountInteracSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          encryptionKey: z.string().meta({ description: 'ParamountInterac encryption key.' }),
          merchantId: z.string().meta({ description: 'ParamountInterac merchant ID.' }),
          password: z.string().meta({ description: 'ParamountInterac password for query.' }),
        })
        .meta({ description: 'ParamountInterac credentials object.' }),
      settings: z
        .object({
          sandbox: z
            .boolean()
            .default(false)
            .meta({ description: 'True if gateway account is in sandbox mode.' }),
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'ParamountInterac config.' })

export type ParamountInterac = z.infer<typeof ParamountInteracSchema>

export const Pay4FunSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          merchantId: z.string().meta({ description: 'Pay4Fun merchant ID.' }),
          merchantKey: z.string().meta({ description: 'Pay4Fun merchant key.' }),
          merchantSecret: z.string().meta({ description: 'Pay4Fun merchant secret.' }),
        })
        .meta({ description: 'Pay4Fun credentials object.' }),
    }),
  )
  .meta({ description: 'Pay4Fun config.' })

export type Pay4Fun = z.infer<typeof Pay4FunSchema>

export const PayCashSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          emisor: z.string().meta({ description: 'Identify of the company.' }),
          token: z.string().meta({ description: 'Token.' }),
        })
        .meta({ description: 'PayCash credentials object.' }),
    }),
  )
  .meta({ description: 'PayCash config.' })

export type PayCash = z.infer<typeof PayCashSchema>

export const PayClubSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .looseObject({
          accountNumber: z.string(),
          merchantId: z.string().exactOptional(),
          signKey: z.string(),
        })
        .refine((val) => ['apiKey'].every((key) => key in val))
        .meta({ description: 'PayClub credentials object.' }),
      settings: z
        .object({
          use3DSChannel: z.boolean().meta({ description: 'Use 3DS channel.' }).exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'PayClub config.' })

export type PayClub = z.infer<typeof PayClubSchema>

export const PayPalSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      settings: z
        .object({
          enableGuestCheckout: z
            .boolean()
            .default(false)
            .meta({
              description:
                'Allow users without PayPal accounts to pay using credit or debit cards.',
            })
            .exactOptional(),
          redirectUrl: z
            .url()
            .meta({
              description:
                'The URL where the user will be redirected after authorizing the account on PayPal.',
            }),
        })
        .meta({ description: 'PayPal settings object.' }),
    }),
  )
  .meta({ description: 'PayPal Gateway config.' })

export type PayPal = z.infer<typeof PayPalSchema>

export const PayPalAccountSchema = z.intersection(
  CommonPayPalAccountSchema,
  z.object({
    _embedded: z
      .array(z.union([AuthTransactionEmbedSchema, CustomerEmbedSchema]))
      .min(1)
      .meta({
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      })
      .exactOptional(),
    _links: z
      .array(
        z.union([
          SelfLinkSchema,
          CustomerLinkSchema,
          AuthTransactionLinkSchema,
          ApprovalUrlLinkSchema,
        ]),
      )
      .min(1)
      .meta({ description: 'The links related to resource.', readOnly: true })
      .exactOptional(),
  }),
)

export type PayPalAccount = z.infer<typeof PayPalAccountSchema>

export const PayTabsSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({ clientKey: z.string(), profileId: z.string(), serverKey: z.string() })
        .meta({ description: 'PayTabs credentials object.' }),
    }),
  )
  .meta({ description: 'PayTabs config.' })

export type PayTabs = z.infer<typeof PayTabsSchema>

export const PayULatamSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          accountId: z.string().meta({ description: 'PayULatam account id.' }),
          apiKey: z.string().meta({ description: 'PayULatam API key.' }),
          apiLogin: z.string().meta({ description: 'PayULatam API login.' }),
          merchantId: z.string().meta({ description: 'PayULatam merchant id.' }),
        })
        .meta({ description: 'PayULatam credentials object.' }),
    }),
  )
  .meta({ description: 'PayULatam config.' })

export type PayULatam = z.infer<typeof PayULatamSchema>

export const PayeezySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        apiKey: z.string().meta({ description: 'API Key.' }),
        apiSecret: z.string().meta({ description: 'API Secret.' }),
        merchantId: z.string().meta({ description: 'Payeezy Merchant ID.' }),
        merchantToken: z.string().meta({ description: 'Merchant Token.' }),
      }),
    }),
  )
  .meta({ description: 'Payeezy Gateway config.' })

export type Payeezy = z.infer<typeof PayeezySchema>

export const PayflowSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          password: z
            .string()
            .meta({ description: 'The password you defined while registering for the account.' }),
          user: z
            .string()
            .meta({
              description:
                'If you set up one or more additional users on the account, this value is the ID of the user authorized to process transactions. If, however, you have not set up additional users, USER has the same value as VENDOR.',
            }),
          vendor: z
            .string()
            .meta({
              description: 'Your merchant login ID created when you registered for the account.',
            }),
        })
        .meta({ description: 'Payflow credentials object.' }),
    }),
  )
  .meta({ description: 'Payflow config.' })

export type Payflow = z.infer<typeof PayflowSchema>

export const PaymenTechnologiesSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        apiKey: z
          .string()
          .meta({ description: 'PaymenTechnologies API key required for query operations.' }),
        authenticateId: z
          .string()
          .meta({ description: 'PaymenTechnologies Gateway authenticate ID.' }),
        authenticatePw: z
          .string()
          .meta({ description: 'PaymenTechnologies Gateway authenticate password.' }),
        publicKey: z.string().meta({ description: 'PaymenTechnologies Gateway API public key.' }),
        secretKey: z.string().meta({ description: 'PaymenTechnologies Gateway API secret key.' }),
      }),
      settings: z
        .object({
          use3DSEndpoint: z.boolean().meta({ description: 'Use 3DS endpoint.' }).exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'PaymenTechnologies Gateway config.' })

export type PaymenTechnologies = z.infer<typeof PaymenTechnologiesSchema>

export const PaymentAsiaSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({ apiKey: z.string() })
        .meta({ description: 'PaymentAsia credentials object.' }),
    }),
  )
  .meta({ description: 'PaymentAsia config.' })

export type PaymentAsia = z.infer<typeof PaymentAsiaSchema>

export const PaymentCardCreatePlainSchema = z.object({
  billingAddress: ContactObjectSchema.meta({ description: 'The billing address.' }),
  customFields: ResourceCustomFieldsSchema.exactOptional(),
  customerId: ResourceIdSchema.meta({ description: "The Customer's ID." }),
  cvv: z
    .string()
    .meta({ description: "Card's cvv (card verification value).", writeOnly: true })
    .exactOptional(),
  expMonth: z.int().meta({ description: "Card's expiration month." }),
  expYear: z.int().meta({ description: "Card's expiration year." }),
  method: z.literal('payment-card').meta({ description: 'The method of payment instrument.' }),
  pan: z.string().meta({ description: 'The card PAN (Primary Account Number).', writeOnly: true }),
  riskMetadata: RiskMetadataSchema.exactOptional(),
})

export type PaymentCardCreatePlain = z.infer<typeof PaymentCardCreatePlainSchema>

export const PaymentCardCreateTokenSchema = z.object({
  customFields: ResourceCustomFieldsSchema.exactOptional(),
  customerId: ResourceIdSchema.meta({ description: "The Customer's ID." }),
  token: z.string().meta({ description: 'PaymentCardToken ID.' }),
})

export type PaymentCardCreateToken = z.infer<typeof PaymentCardCreateTokenSchema>

export const PaymentCardDigitalWalletFeatureSchema = z.object({
  name: z
    .enum(['Google Pay', 'Apple Pay'])
    .meta({ description: 'The feature name.' })
    .exactOptional(),
})

export type PaymentCardDigitalWalletFeature = z.infer<typeof PaymentCardDigitalWalletFeatureSchema>

export const PaymentCardUpdatePlainSchema = z.object({
  billingAddress: ContactObjectSchema.meta({ description: 'The billing address.' }).exactOptional(),
  customFields: ResourceCustomFieldsSchema.exactOptional(),
  cvv: z.string().meta({ description: "Card's cvv (card verification value)." }).exactOptional(),
  expMonth: z.int().meta({ description: "Card's expiration month." }).exactOptional(),
  expYear: z.int().meta({ description: "Card's expiration year." }).exactOptional(),
  stickyGatewayAccountId: ResourceIdSchema.meta({
    description: 'Sticky gateway account ID.',
  }).exactOptional(),
})

export type PaymentCardUpdatePlain = z.infer<typeof PaymentCardUpdatePlainSchema>

export const PaymentInstrument2Schema = z.xor([
  PaymentCardSchema,
  BankAccountSchema,
  PayPalAccountSchema,
  KhelocardCardSchema,
  AlternativePaymentInstrument2Schema,
])

export type PaymentInstrument2 = z.infer<typeof PaymentInstrument2Schema>

export const PaymentInstrumentCreateTokenSchema = z.object({
  customFields: ResourceCustomFieldsSchema.exactOptional(),
  customerId: ResourceIdSchema.meta({ description: "The customer's ID." }),
  token: z.string().meta({ description: 'Payment token ID.' }),
})

export type PaymentInstrumentCreateToken = z.infer<typeof PaymentInstrumentCreateTokenSchema>

export const PaymentInstrumentUpdateTokenSchema = z.object({
  billingAddress: ContactObjectSchema.meta({
    description: 'The billing address (if supplied – overrides billing address from token).',
  }).exactOptional(),
  customFields: ResourceCustomFieldsSchema.exactOptional(),
  token: z.string().meta({ description: 'Payment token ID.' }).exactOptional(),
})

export type PaymentInstrumentUpdateToken = z.infer<typeof PaymentInstrumentUpdateTokenSchema>

export const PaymentsOSSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({ credentials: z.object({ appId: z.string(), privateKey: z.string() }) }),
  )
  .meta({ description: 'PaymentsOS config.' })

export type PaymentsOS = z.infer<typeof PaymentsOSSchema>

export const PaymeroSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({ apiKey: z.string().meta({ description: 'Paymero API key.' }) })
        .meta({ description: 'Paymero credentials object.' }),
      settings: z
        .object({
          amountExceeded: z
            .boolean()
            .default(false)
            .meta({
              description:
                'Decline transactions when the amount received exceeds the amount requested.',
            })
            .exactOptional(),
          mainCurrency: z
            .enum(['TRX', 'ETH'])
            .meta({ description: 'This will be the blockchain on which currency runs.' })
            .exactOptional(),
          targetCurrency: z
            .string()
            .length(3)
            .meta({
              description:
                'This will be the currency to which you want to auto-convert the received cryptocurrency in to.',
              examples: ['USD'],
            })
            .exactOptional(),
        })
        .meta({ description: 'Paymero settings object.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Paymero config.' })

export type Paymero = z.infer<typeof PaymeroSchema>

export const PayoutRequestSchema = CommonTransactionRequestSchema

export type PayoutRequest = z.infer<typeof PayoutRequestSchema>

export const PayrSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        apiSecurityToken: z
          .string()
          .meta({
            description: 'Hash of the password for the Alliance API (transaction reporting).',
          })
          .exactOptional(),
        apiUserId: z
          .string()
          .meta({ description: 'Username for the Alliance API (transaction reporting).' })
          .exactOptional(),
        clientId: z.string().meta({ description: 'Payr Gateway client ID.' }),
        secretWord: z.string().meta({ description: 'Payr Gateway secret word.' }),
      }),
    }),
  )
  .meta({ description: 'Payr Gateway config.' })

export type Payr = z.infer<typeof PayrSchema>

export const Paysafe3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'Paysafe 3DS Servers.' })

export type Paysafe3dsServers = z.infer<typeof Paysafe3dsServersSchema>

export const PaysafeSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        accountNum: z.string().meta({ description: 'Paysafe Gateway account number.' }),
        storeId: z.string().meta({ description: 'Paysafe Gateway store ID.' }),
        storePwd: z.string().meta({ description: 'Paysafe Gateway store password.' }),
      }),
      threeDSecureServer: Paysafe3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Paysafe Gateway config.' })

export type Paysafe = z.infer<typeof PaysafeSchema>

export const Paysafe3dsServerSchema = Paysafe3dsServersSchema.meta({
  description: 'Paysafe Integrated.',
})

export type Paysafe3dsServer = z.infer<typeof Paysafe3dsServerSchema>

export const PaysafecashSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({ apiKey: z.string().meta({ description: 'Paysafecash API key.' }) }),
    }),
  )
  .meta({ description: 'Paysafecash Gateway config.' })

export type Paysafecash = z.infer<typeof PaysafecashSchema>

export const PayvisionSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        memberGuid: z.string().meta({ description: 'Payvision Gateway member guid.' }),
        memberId: z.string().meta({ description: 'Payvision Gateway member id.' }),
      }),
      settings: z
        .object({
          avs: z.boolean().meta({ description: 'Payvision Gateway avs.' }).exactOptional(),
          delay: z.int().meta({ description: 'Payvision Gateway delay.' }).exactOptional(),
          merchantAccountType: z.int().meta({ description: 'Payvision merchant account type.' }),
        })
        .meta({ description: 'Payvision settings object.' })
        .exactOptional(),
      threeDSecureServer: Payvision3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Payvision Gateway config.' })

export type Payvision = z.infer<typeof PayvisionSchema>

export const Payvision3dsServerSchema = Payvision3dsServersSchema.meta({
  description: 'Payvision Integrated.',
})

export type Payvision3dsServer = z.infer<typeof Payvision3dsServerSchema>

export const Piastrix3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'Piastrix 3DS Servers.' })

export type Piastrix3dsServers = z.infer<typeof Piastrix3dsServersSchema>

export const PiastrixSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          secretKey: z.string().meta({ description: 'Secret Key.' }),
          shopId: z.string().meta({ description: 'Shop ID.' }),
        })
        .meta({ description: 'Piastrix credentials object.' }),
      settings: z
        .object({
          tolerancePercentage: z
            .int()
            .min(0)
            .max(5)
            .meta({ description: 'Tolerance percentage for settled amount.', examples: [5] })
            .exactOptional(),
        })
        .meta({ description: 'Piastrix settings object.' })
        .exactOptional(),
      threeDSecureServer: Piastrix3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Piastrix config.' })

export type Piastrix = z.infer<typeof PiastrixSchema>

export const Piastrix3dsServerSchema = Piastrix3dsServersSchema.meta({
  description: 'Piastrix Integrated.',
})

export type Piastrix3dsServer = z.infer<typeof Piastrix3dsServerSchema>

export const PlugnpaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        'publisher-name': z.string().meta({ description: 'Plugnpay Gateway member id.' }),
        'publisher-password': z.string().meta({ description: 'Plugnpay Gateway avs.' }),
      }),
    }),
  )
  .meta({ description: 'Plugnpay Gateway config.' })

export type Plugnpay = z.infer<typeof PlugnpaySchema>

export const PostFinanceSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          keyPassphrase: z.string(),
          merchantId: z.string(),
          privateKey: z.string(),
          pspId: z.string(),
          publicKey: z.string(),
          sftpKeyPassphrase: z.string(),
          sftpPrivateKey: z.string(),
          sftpUsername: z.string(),
        })
        .meta({ description: 'PostFinance credentials object.' }),
    }),
  )
  .meta({ description: 'PostFinance config.' })

export type PostFinance = z.infer<typeof PostFinanceSchema>

export const PriceBasedShippingRateSchema = z.object({
  _links: z
    .array(SelfLinkSchema)
    .min(1)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  currency: CurrencyCodeSchema,
  maxOrderSubtotal: z
    .number()
    .meta({
      description:
        'Maximum order subtotal for which this shipping rate is applicable (NULL if no maximum).',
    })
    .exactOptional(),
  minOrderSubtotal: z
    .number()
    .default(0)
    .meta({
      description:
        'Minimum order subtotal for which this shipping rate is applicable, defaults to 0.00.',
    })
    .exactOptional(),
  name: z.string().max(255).meta({ description: 'The shipping rate name.' }),
  price: z.number().meta({ description: 'The shipping price - 0 is a valid value (for free).' }),
})

export type PriceBasedShippingRate = z.infer<typeof PriceBasedShippingRateSchema>

export const ProsaSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          accessToken: z.string().meta({ description: 'Access token.' }),
          entityId: z.string().meta({ description: 'Entity ID.' }),
        })
        .meta({ description: 'Prosa credentials object.' }),
    }),
  )
  .meta({ description: 'Prosa config.' })

export type Prosa = z.infer<typeof ProsaSchema>

export const RPNSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        key: z.string().meta({ description: 'RPN Key.' }),
        mid: z.string().meta({ description: 'RPN MID.' }),
      }),
    }),
  )
  .meta({ description: 'RPN Gateway config.' })

export type RPN = z.infer<typeof RPNSchema>

export const RapydSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({ accessKey: z.string(), secretKey: z.string() })
        .meta({ description: 'Rapyd credentials object.' }),
    }),
  )
  .meta({ description: 'Rapyd config.' })

export type Rapyd = z.infer<typeof RapydSchema>

export const ReadyToPayAchMethodSchema = z.object({
  feature: z
    .xor([AchPlaidFeatureSchema])
    .nullable()
    .meta({
      description:
        "The specific feature (eg. digital wallet or a processor) of this method. If method doesn't have any features – will be null.\n",
    })
    .exactOptional(),
  filters: z
    .array(z.string())
    .meta({
      description:
        'For the method to be applicable any of the following filters should match.\nIf no filters sent – no restrictions applied. This follows our standard filter format.\n',
    })
    .exactOptional(),
  method: z.literal('ach').meta({ description: 'The payment method.' }),
})

export type ReadyToPayAchMethod = z.infer<typeof ReadyToPayAchMethodSchema>

export const ReadyToPayGenericMethodSchema = z.object({
  filters: z
    .array(z.string())
    .meta({
      description:
        'For the method to be applicable any of the following filters should match.\nIf no filters sent – no restrictions applied. This follows our standard filter format.\n',
    })
    .exactOptional(),
  method: AlternativePaymentMethodsSchema.meta({ description: 'The payment method.' }),
})

export type ReadyToPayGenericMethod = z.infer<typeof ReadyToPayGenericMethodSchema>

export const ReadyToPayPaymentCardMethodSchema = z.object({
  brands: z
    .array(PaymentCardBrandSchema)
    .min(1)
    .meta({ description: 'The list of supported brands.' })
    .exactOptional(),
  feature: z
    .xor([PaymentCardDigitalWalletFeatureSchema])
    .nullable()
    .meta({
      description:
        "The specific feature (eg. digital wallet or a processor) of this method. If method doesn't have any features – will be null.\n",
    })
    .exactOptional(),
  filters: z
    .array(z.string())
    .meta({
      description:
        'For the method to be applicable any of the following filters should match.\nIf no filters sent – no restrictions applied. This follows our standard filter format.\n',
    })
    .exactOptional(),
  method: z.literal('payment-card').meta({ description: 'The payment method.' }),
})

export type ReadyToPayPaymentCardMethod = z.infer<typeof ReadyToPayPaymentCardMethodSchema>

export const ReadyToPayMethodsSchema = z
  .array(
    z.xor([
      ReadyToPayPaymentCardMethodSchema,
      ReadyToPayAchMethodSchema,
      ReadyToPayGenericMethodSchema,
    ]),
  )
  .meta({
    examples: [
      [
        {
          brands: ['Visa', 'MasterCard'],
          feature: { name: 'Google Pay' },
          filters: ['brand:Visa,MasterCard;bin:!411111'],
          method: 'payment-card',
        },
        {
          feature: {
            expirationTime: '2006-01-02T15:04:05Z',
            linkToken: 'some-random-link_token-for-plaid',
            name: 'Plaid',
          },
          method: 'ach',
        },
        {
          brands: ['Visa'],
          feature: null,
          filters: ['brand:Visa;bin:411111,444433'],
          method: 'payment-card',
        },
        {
          feature: { $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' },
          filters: [],
          method: 'ach',
        },
        { filters: [], method: 'paypal' },
        { filters: [], method: 'Skrill' },
      ],
    ],
  })

export type ReadyToPayMethods = z.infer<typeof ReadyToPayMethodsSchema>

export const RealexSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        account: z.string().meta({ description: 'Realex Gateway account.' }),
        merchantId: z.string().meta({ description: 'Realex Gateway merchant id.' }),
        rebatePassword: z.string().meta({ description: 'Realex Gateway rebate password.' }),
        secretKey: z.string().meta({ description: 'Realex Gateway secret key.' }),
      }),
    }),
  )
  .meta({ description: 'Realex Gateway config.' })

export type Realex = z.infer<typeof RealexSchema>

export const RealtimeSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        clientId: z.string().meta({ description: 'Realtime Gateway client ID.' }),
        secretWord: z.string().meta({ description: 'Realtime Gateway secret word.' }),
      }),
    }),
  )
  .meta({ description: 'Realtime Gateway config.' })

export type Realtime = z.infer<typeof RealtimeSchema>

export const RedsysSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        merchantCode: z.string().meta({ description: 'Redsys Gateway merchant code.' }),
        secretCode: z.string().meta({ description: 'Redsys Gateway secret code.' }),
      }),
    }),
  )
  .meta({ description: 'Redsys Gateway config.' })

export type Redsys = z.infer<typeof RedsysSchema>

export const ResetPasswordTokenSchema = z
  .looseObject({
    _links: z
      .array(SelfLinkSchema)
      .min(1)
      .meta({ description: 'The links related to resource.', readOnly: true })
      .exactOptional(),
    credentialId: z
      .string()
      .meta({ description: "Token's credential ID.", readOnly: true })
      .exactOptional(),
    expiredTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Password expired time.' })
      .exactOptional(),
    token: z
      .string()
      .meta({ description: "The token's identifier string.", readOnly: true })
      .exactOptional(),
    username: z.string().meta({ description: "The token's username." }),
  })
  .refine((val) => ['password'].every((key) => key in val))

export type ResetPasswordToken = z.infer<typeof ResetPasswordTokenSchema>

export const RotessaSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({ apiKey: z.string().meta({ description: 'Rotessa api key.' }) })
        .meta({ description: 'Rotessa credentials object.' }),
      settings: z
        .object({
          delay: z
            .int()
            .meta({ description: 'Rotessa Gateway time delay for them to process transaction.' }),
        })
        .meta({ description: 'Rotessa settings object.' }),
    }),
  )
  .meta({ description: 'Rotessa config.' })

export type Rotessa = z.infer<typeof RotessaSchema>

export const SMSVoucherSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({ AppId: z.string().meta({ description: 'SMSVoucher AppId.' }) }),
    }),
  )
  .meta({ description: 'SMSVoucher Gateway config.' })

export type SMSVoucher = z.infer<typeof SMSVoucherSchema>

export const SagepaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        M_ID: z.string().meta({ description: 'Sagepay Gateway merchant ID.' }),
        M_KEY: z.string().meta({ description: 'Sagepay Gateway merchant key.' }),
      }),
    }),
  )
  .meta({ description: 'Sagepay Gateway config.' })

export type Sagepay = z.infer<typeof SagepaySchema>

export const SaltarPaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          apiKey: z.string().meta({ description: 'SaltarPay API key.' }),
          secretKey: z.string().meta({ description: 'SaltarPay secret key.' }),
        })
        .meta({ description: 'SaltarPay credentials object.' }),
    }),
  )
  .meta({ description: 'SaltarPay config.' })

export type SaltarPay = z.infer<typeof SaltarPaySchema>

export const SeamlessChexSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          publicKey: z.string().meta({ description: 'SeamlessChex publishable key.' }),
          secretKey: z.string().meta({ description: 'SeamlessChex secret key.' }),
        })
        .meta({ description: 'SeamlessChex credentials object.' }),
    }),
  )
  .meta({ description: 'SeamlessChex config.' })

export type SeamlessChex = z.infer<typeof SeamlessChexSchema>

export const SubscriptionSchema = z.object({
  orderType: z
    .enum(['subscription-order', 'one-time-order'])
    .meta({ description: 'Specifies the type of order, a subscription or a one-time purchase.\n' })
    .exactOptional(),
})

export type Subscription = z.infer<typeof SubscriptionSchema>

export const SearchSchema = z.object({
  customers: z
    .array(CustomerSchema)
    .meta({ description: 'List of returned customers.', readOnly: true })
    .exactOptional(),
  invoices: z
    .array(InvoiceSchema)
    .meta({ description: 'List of returned invoices.', readOnly: true })
    .exactOptional(),
  orders: z
    .array(SubscriptionSchema)
    .meta({ description: 'List of returned orders.', readOnly: true })
    .exactOptional(),
  searched: z
    .array(z.string())
    .meta({
      description: 'Names of searched resources, even if they returned nothing.',
      readOnly: true,
    })
    .exactOptional(),
  transactions: z
    .array(TransactionSchema)
    .meta({ description: 'List of returned transactions.', readOnly: true })
    .exactOptional(),
})

export type Search = z.infer<typeof SearchSchema>

export const SecureTrading3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'SecureTrading 3DS Servers.' })

export type SecureTrading3dsServers = z.infer<typeof SecureTrading3dsServersSchema>

export const SecureTradingSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          password: z.string().meta({ description: 'SecureTrading web service password.' }),
          username: z.string().meta({ description: 'SecureTrading web service username.' }),
          websiteId: z.string().meta({ description: 'Website ID.' }),
        })
        .meta({ description: 'SecureTrading credentials object.' }),
      threeDSecureServer: SecureTrading3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'SecureTrading config.' })

export type SecureTrading = z.infer<typeof SecureTradingSchema>

export const SecureTrading3dsServerSchema = SecureTrading3dsServersSchema.meta({
  description: 'SecureTrading 3DS Server.',
})

export type SecureTrading3dsServer = z.infer<typeof SecureTrading3dsServerSchema>

export const SecurionPay3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'SecurionPay 3DS Servers.' })

export type SecurionPay3dsServers = z.infer<typeof SecurionPay3dsServersSchema>

export const SecurionPaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({ secretApiKey: z.string() })
        .meta({ description: 'SecurionPay credentials object.' }),
      threeDSecureServer: SecurionPay3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'SecurionPay config.' })

export type SecurionPay = z.infer<typeof SecurionPaySchema>

export const ShippingZoneSchema = z.object({
  _links: z
    .array(SelfLinkSchema)
    .min(1)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  countries: z
    .array(
      z
        .string()
        .regex(/^[A-Z]{2}$/)
        .meta({ description: 'Country ISO Alpha-2 code.' }),
    )
    .meta({
      description:
        'Countries covered by the shipping zone. A country can only belong to one shipping zone (no overlapping).\nThis property can be empty or null to create a default shipping zone for countries that were not specified in other zones.\n',
    })
    .exactOptional(),
  createdTime: ServerTimestampSchema.meta({
    description: 'The shipping zone created time.',
  }).exactOptional(),
  id: ResourceIdSchema.meta({
    description: 'The shipping zone identifier string.',
    readOnly: true,
  }).exactOptional(),
  isDefault: z
    .any()
    .meta({ description: 'Is this Shipping Zone default.', readOnly: true })
    .exactOptional(),
  name: z.string().max(255).meta({ description: 'The shipping zone name.' }),
  rates: z
    .array(
      PriceBasedShippingRateSchema.meta({ description: 'Price based shipping rate instruction.' }),
    )
    .meta({ description: 'Price-based shipping rate instructions.' })
    .exactOptional(),
  updatedTime: ServerTimestampSchema.meta({
    description: 'The shipping zone updated time.',
  }).exactOptional(),
})

export type ShippingZone = z.infer<typeof ShippingZoneSchema>

export const SkrillSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          accountEmail: z
            .string()
            .meta({ description: 'Email address of your Skrill merchant account.' }),
          mqiPassword: z
            .string()
            .meta({ description: 'Password used during MQI/API requests.' })
            .exactOptional(),
          secretWord: z
            .string()
            .meta({ description: 'Secret word used for MD5 signature verifications.' }),
        })
        .meta({ description: 'Skrill credentials object.' }),
    }),
  )
  .meta({ description: 'Skrill config.' })

export type Skrill = z.infer<typeof SkrillSchema>

export const SmartInvoice3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'SmartInvoice 3DS Servers.' })

export type SmartInvoice3dsServers = z.infer<typeof SmartInvoice3dsServersSchema>

export const SmartInvoiceSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          applicationId: z.string().meta({ description: 'SmartInvoice application UID.' }),
          merchantId: z.string().meta({ description: 'SmartInvoice merchant account UID.' }),
        })
        .meta({ description: 'SmartInvoice credentials object.' }),
      threeDSecureServer: SmartInvoice3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'SmartInvoice config.' })

export type SmartInvoice = z.infer<typeof SmartInvoiceSchema>

export const SmartInvoice3dsServerSchema = SmartInvoice3dsServersSchema.meta({
  description: 'SmartInvoice Integrated.',
})

export type SmartInvoice3dsServer = z.infer<typeof SmartInvoice3dsServerSchema>

export const SofortSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          configKey: z.string().meta({ description: 'Sofort configuration key.' }),
          nuaPayAccountId: z
            .string()
            .meta({ description: 'NuaPay account ID for reconciliation.' })
            .exactOptional(),
          nuaPayApiKey: z
            .string()
            .meta({ description: 'NuaPay API Key for reconciliation.' })
            .exactOptional(),
        })
        .meta({ description: 'Sofort credentials object.' }),
    }),
  )
  .meta({ description: 'Sofort config.' })

export type Sofort = z.infer<typeof SofortSchema>

export const SparkPaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          secretKey: z.string().meta({ description: 'SparkPay secret key.' }),
          shopId: z.string().meta({ description: 'SparkPay shop ID.' }),
        })
        .meta({ description: 'SparkPay credentials object.' }),
    }),
  )
  .meta({ description: 'SparkPay config.' })

export type SparkPay = z.infer<typeof SparkPaySchema>

export const StaticGatewaySchema = z
  .intersection(GatewayAccountSchema, z.object({}))
  .meta({ description: 'StaticGateway Gateway config.' })

export type StaticGateway = z.infer<typeof StaticGatewaySchema>

export const Stripe3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema.exactOptional() })
  .meta({ description: 'Stripe 3DS Servers.' })

export type Stripe3dsServers = z.infer<typeof Stripe3dsServersSchema>

export const StripeSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      settings: z
        .object({
          enforceOffSession: z
            .boolean()
            .default(false)
            .meta({
              description:
                'If `true`, `off_session` param will always be `true` in Stripe requests.',
            })
            .exactOptional(),
          redirectUrl: z
            .url()
            .meta({
              description:
                'The URL where the user will be redirected after authorizing the account on Stripe.',
            }),
          usePaymentIntents: z
            .boolean()
            .default(false)
            .meta({
              description:
                'If `true` the `PaymentIntents` API will be used instead of `Charges` API.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Stripe settings object.' }),
      threeDSecureServer: Stripe3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Stripe Gateway config.' })

export type Stripe = z.infer<typeof StripeSchema>

export const Stripe3dsServerSchema = z
  .intersection(
    Stripe3dsServersSchema,
    z.object({
      enforceThreeDSecure: z
        .boolean()
        .meta({
          description:
            'If true, Stripe will attempt to perform 3D Secure\nand overrides any [dynamic 3D Secure Radar rules](https://stripe.com/docs/radar/rules#request-3ds).\n',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Stripe Integrated.' })

export type Stripe3dsServer = z.infer<typeof Stripe3dsServerSchema>

export const SubscriptionCancellationSchema = z.object({
  _links: z
    .array(SelfLinkSchema)
    .min(1)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  appliedInvoiceId: ResourceIdSchema.meta({
    description:
      'The identifier of the invoice where the cancellation fees or credits are applied.',
    readOnly: true,
  }).exactOptional(),
  canceledBy: z
    .enum(['merchant', 'customer'])
    .default('customer')
    .meta({ description: 'Who did the cancellation.' })
    .exactOptional(),
  canceledTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The cancellation time (when the status is confirmed which is by default unless specified "draft").',
      readOnly: true,
    })
    .exactOptional(),
  churnTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The time when the subscription will be deactivated.' }),
  createdTime: ServerTimestampSchema.meta({
    description: 'The time of resource creation (when it is posted).',
  }).exactOptional(),
  description: z
    .string()
    .max(255)
    .meta({ description: 'Cancel reason description in free form.' })
    .exactOptional(),
  id: ResourceIdSchema.meta({
    description: 'Cancellation identifier.',
    readOnly: true,
  }).exactOptional(),
  lineItemSubtotal: z
    .number()
    .meta({
      description:
        "Subtotal of the line items which will be added after the subscription's cancellation.",
      examples: [49.95],
      readOnly: true,
    })
    .exactOptional(),
  lineItems: UpcomingInvoiceItemCollectionSchema.meta({
    description:
      'Items to be added to the new invoice. Proration item is generated and added automatically.',
  }).exactOptional(),
  prorated: z
    .boolean()
    .default(false)
    .meta({
      description:
        "Defines if the customer gets a pro-rata credit for the time remaining between `churnTime` and\nsubscription's next renewal time.\n",
    })
    .exactOptional(),
  proratedInvoiceId: ResourceIdSchema.meta({
    description: 'Identifier of the invoice on which the cancellation proration is calculated.',
    readOnly: true,
  }).exactOptional(),
  reason: z
    .enum([
      'did-not-use',
      'did-not-want',
      'missing-features',
      'bugs-or-problems',
      'do-not-remember',
      'risk-warning',
      'contract-expired',
      'too-expensive',
      'other',
      'billing-failure',
    ])
    .default('other')
    .meta({ description: 'Cancellation reason.' })
    .exactOptional(),
  status: z
    .enum(['draft', 'confirmed', 'completed', 'revoked'])
    .default('confirmed')
    .meta({
      description:
        '"draft" defines that the cancellation isn\'t applied on an invoice and subscription but\ncan be inspected to see the charge.\n"confirmed" will set a subscription to be canceled when the `churnTime` is reached.\n"completed" is a read-only status which is set by the system when the churnTime is reached.\nThe cancellation may not be changed or deleted when the status is "completed".\n',
    })
    .exactOptional(),
  subscriptionId: ResourceIdSchema.meta({
    description: 'Identifier of the canceled subscription order.',
  }),
})

export type SubscriptionCancellation = z.infer<typeof SubscriptionCancellationSchema>

export const SubscriptionCancellationStateSchema = z.object({
  cancelCategory: z
    .enum([
      'billing-failure',
      'did-not-use',
      'did-not-want',
      'missing-features',
      'bugs-or-problems',
      'do-not-remember',
      'risk-warning',
      'contract-expired',
      'too-expensive',
      'never-started',
      'switched-plan',
      'other',
    ])
    .meta({ description: 'Cancel category.', readOnly: true })
    .exactOptional(),
  cancelDescription: z
    .string()
    .max(255)
    .meta({ description: 'Cancel reason description in free form.', readOnly: true })
    .exactOptional(),
  canceledBy: z
    .enum(['merchant', 'customer', 'rebilly'])
    .meta({ description: 'Canceled by.', readOnly: true })
    .exactOptional(),
  canceledTime: ServerTimestampSchema.meta({
    description: 'Subscription order canceled time.',
  }).exactOptional(),
})

export type SubscriptionCancellationState = z.infer<typeof SubscriptionCancellationStateSchema>

export const SubscriptionChangeSchema = z.object({
  effectiveTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date from which the renewal time (for `reset` operations) and proration calculations are made.  If omitted, it will default to the current time.',
    })
    .exactOptional(),
  items: z
    .array(
      z
        .object({
          plan: FlexiblePlanSchema,
          quantity: z
            .int()
            .meta({ description: 'Number of units of the product on the given plan.' }),
        })
        .meta({
          description:
            'A new set of items for the subscription. To remove an item, you include the items array without the items you wish to remove.',
        }),
    )
    .min(1),
  keepTrial: z
    .boolean()
    .default(false)
    .meta({
      description:
        "If set to true and the subscription order has an active trial, it will use that trial further. Works with 'retain' renewalPolicy only.",
    })
    .exactOptional(),
  preview: z
    .boolean()
    .default(false)
    .meta({
      description:
        'If set to true, it will not change the subscription.  It allows for a way to preview the changes that would be made to a subscription.',
    })
    .exactOptional(),
  prorated: z
    .boolean()
    .meta({
      description:
        'Whether or not to give a pro rata credit for the amount of time remaining between the `effectiveTime` and the end of the current period.\nIn addition, if the `renewalTime` is retained (by setting the `renewalPolicy` to `retain`), then a pro rata debit will occur as well,\nfor the amount between the `effectiveTime` and the `renewalTime` as a percentage of the normal period size.\n',
    }),
  renewalPolicy: z
    .enum(['reset', 'retain'])
    .meta({
      description:
        'The value determines whether the subscription retains its current `renewalTime` or resets it to a newly calculated `renewalTime`.',
    }),
})

export type SubscriptionChange = z.infer<typeof SubscriptionChangeSchema>

export const SubscriptionInvoiceSchema = z.object({
  transactionId: ResourceIdSchema.meta({
    description:
      'If present, applies a payment to the invoice created.  If the payment is for the invoice total, it would be marked as paid.',
  }).exactOptional(),
})

export type SubscriptionInvoice = z.infer<typeof SubscriptionInvoiceSchema>

export const SubscriptionOrderSchema = z.intersection(
  z.intersection(
    z.intersection(
      CommonSubscriptionOrderSchema,
      z.object({
        customerId: ResourceIdSchema.meta({
          description: 'The customer identifier string.',
        }).exactOptional(),
        renewalReminderNumber: z
          .int()
          .meta({ description: 'Number of renewal reminder events triggered.', readOnly: true })
          .exactOptional(),
        renewalReminderTime: ServerTimestampSchema.nullable()
          .meta({ description: 'Time renewal reminder event will be triggered.' })
          .exactOptional(),
        trialReminderNumber: z
          .int()
          .meta({ description: 'Number of renewal reminder events triggered.', readOnly: true })
          .exactOptional(),
        trialReminderTime: ServerTimestampSchema.nullable()
          .meta({ description: 'Time renewal reminder event will be triggered.' })
          .exactOptional(),
      }),
    ),
    SubscriptionCancellationStateSchema,
  ),
  SubscriptionMetadataSchema,
)

export type SubscriptionOrder = z.infer<typeof SubscriptionOrderSchema>

export const SubscriptionReactivationSchema = z.object({
  _links: z
    .array(SelfLinkSchema)
    .min(1)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  cancellationId: ResourceIdSchema.meta({
    description: 'Identifier of the related cancellation.',
    readOnly: true,
  }).exactOptional(),
  createdTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The time of resource creation (when it is posted).', readOnly: true })
    .exactOptional(),
  description: z
    .string()
    .max(255)
    .meta({ description: 'Reactivation reason description in free form.' })
    .exactOptional(),
  effectiveTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date from which the service period would start, unless the subscription is canceled but still active.\nIn case the susbcription is still active, the subscription will continue the current service period.\nIf omitted, it will default to the current time.\n',
    })
    .exactOptional(),
  id: ResourceIdSchema.meta({
    description: 'Reactivation identifier.',
    readOnly: true,
  }).exactOptional(),
  renewalTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time of the next subscription renewal. If omitted then it is computed from the effective time.\nIf the subscription is canceled but active it is ignored, so the next renewal will happen as scheduled.\n',
    })
    .exactOptional(),
  subscriptionId: ResourceIdSchema.meta({
    description: 'Identifier of the reactivated subscription.',
  }),
})

export type SubscriptionReactivation = z.infer<typeof SubscriptionReactivationSchema>

export const TWINTSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          cashRegisterId: z.string().meta({ description: 'Cash register ID.' }),
          keyPassphrase: z.string().meta({ description: "TWINT key's passphrase." }),
          privateKey: z.string().meta({ description: 'TWINT private key.' }),
          publicKey: z.string().meta({ description: 'TWINT public key.' }),
          storeUuid: z.string().meta({ description: 'TWINT store UUID.' }),
        })
        .meta({ description: 'TWINT credentials object.' }),
      settings: z
        .object({ cashRegisterType: z.string().meta({ description: 'TWINT cash register type.' }) })
        .meta({ description: 'TWINT settings object.' }),
    }),
  )
  .meta({ description: 'TWINT config.' })

export type TWINT = z.infer<typeof TWINTSchema>

export const TestProcessor3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'TestProcessor3dsServers 3DS Servers.' })

export type TestProcessor3dsServers = z.infer<typeof TestProcessor3dsServersSchema>

export const TestProcessorSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({ threeDSecureServer: TestProcessor3dsServersSchema.exactOptional() }),
  )
  .meta({ description: 'TestProcessor Gateway config.' })

export type TestProcessor = z.infer<typeof TestProcessorSchema>

export const TestProcessor3dsServerSchema = TestProcessor3dsServersSchema.meta({
  description: 'TestProcessor Integrated.',
})

export type TestProcessor3dsServer = z.infer<typeof TestProcessor3dsServerSchema>

export const ThreeDSecureSchema = z.object({
  _links: z
    .array(SelfLinkSchema)
    .min(1)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  amount: z.number().meta({ description: 'Transaction amount.' }),
  cavv: z
    .string()
    .meta({ description: 'The 3D Secure entry cardholder authentication verification value.' })
    .exactOptional(),
  createdTime: ServerTimestampSchema.meta({
    description: 'The 3D Secure entry created time.',
  }).exactOptional(),
  currency: CurrencyCodeSchema,
  customerId: ResourceIdSchema.meta({ description: 'Related customer ID.' }),
  eci: z
    .int()
    .meta({ description: 'The 3D Secure entry electronic commerce indicator.' })
    .exactOptional(),
  enrolled: z
    .enum(['Y', 'N', 'U'])
    .meta({ description: 'Is the cardholder enrolled in 3DSecure.' }),
  enrollmentEci: z.string().meta({ description: 'The 3D Secure entry enrollment eci.' }),
  gatewayAccountId: ResourceIdSchema.meta({ description: 'Related gateway account ID.' }),
  id: ResourceIdSchema.meta({
    description: 'The 3D Secure entry identifier string.',
    readOnly: true,
  }).exactOptional(),
  payerAuthResponseStatus: z
    .enum(['Y', 'N', 'U', 'A'])
    .meta({ description: 'The 3D Secure entry Auth Response Status.' })
    .exactOptional(),
  paymentCardId: ResourceIdSchema.meta({ description: 'Related payment card ID.' }),
  signatureVerification: z
    .enum(['Y', 'N'])
    .meta({ description: 'If signature was verified.' })
    .exactOptional(),
  websiteId: ResourceIdSchema.meta({ description: 'Related Website ID.' }),
  xid: z.string().meta({ description: 'The 3D Secure entry transaction Id.' }).exactOptional(),
})

export type ThreeDSecure = z.infer<typeof ThreeDSecureSchema>

export const WorldlineAtosFrankfurt3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'WorldlineAtosFrankfurt 3DS Servers.' })

export type WorldlineAtosFrankfurt3dsServers = z.infer<
  typeof WorldlineAtosFrankfurt3dsServersSchema
>

export const ThreeDSecureIO3dsServerSchema = z
  .intersection(
    z.intersection(
      z.intersection(WorldlineAtosFrankfurt3dsServersSchema, TestProcessor3dsServersSchema),
      EMS3dsServersSchema,
    ),
    z.object({
      merchantAcquirerBinMastercard: z
        .string()
        .min(6)
        .max(11)
        .meta({ description: 'Mastercard Acquirer BIN.' }),
      merchantAcquirerBinVisa: z
        .string()
        .min(6)
        .max(11)
        .meta({ description: 'Visa Acquirer BIN.' }),
      merchantCountry: z
        .string()
        .max(2)
        .meta({ description: 'Merchant Country ISO Alpha-2 Code.', examples: ['US'] }),
      merchantId: z.string().max(35).meta({ description: 'Merchant Id.' }),
      merchantName: z.string().max(40).meta({ description: 'Merchant Name.' }),
      merchantUrl: z.string().max(2048).meta({ description: 'Merchant URL.' }),
      transactionType: z
        .enum(['01', '03', '10', '11', '28'])
        .meta({
          description:
            '01 - Goods/Service Purchase\n03 - Check Acceptance\n10 - Account Funding\n11 - Quasi-Cash Transaction\n28 - Prepaid Activation and Load\n\nIdentifies the type of transaction being authenticated.\n',
        })
        .exactOptional(),
      v1: z
        .boolean()
        .meta({
          description:
            'Value determines if requests can use version 1 of 3DS.\nIn case both v1 and v2 are enabled it will prefer v2.\nIf v2 is not supported for the issuer, it will coalesce to v1.\n',
        })
        .exactOptional(),
      v2: z
        .boolean()
        .meta({
          description:
            'Value determines if requests will attempt version 2 of 3DS.\nIn case both v1 and v2 are enabled it will prefer v2.\nIf v2 is not supported for the issuer, it will coalesce to v1.\n',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'ThreeDSecureIO3dsServer.' })

export type ThreeDSecureIO3dsServer = z.infer<typeof ThreeDSecureIO3dsServerSchema>

export const TimeIso8601ExtendedSchema = z
  .string()
  .regex(
    /^(([01][0-9]|2[0-3]):([0-5][0-9])(?::([0-5][0-9]))?)((?:[+-](?:0[0-9]|1[12])(?::?[0-5][0-9])?)|Z)?$/,
  )
  .meta({ description: 'Extended ISO-8601 format of time.' })

export type TimeIso8601Extended = z.infer<typeof TimeIso8601ExtendedSchema>

export const ToditoCashSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({ apiKey: z.string().meta({ description: 'ToditoCash API key.' }) })
        .meta({ description: 'ToditoCash credentials object.' }),
    }),
  )
  .meta({ description: 'ToditoCash config.' })

export type ToditoCash = z.infer<typeof ToditoCashSchema>

export const TransactionQuerySchema = z.object({
  amount: z
    .number()
    .meta({ description: "The transaction's amount.", readOnly: true })
    .exactOptional(),
  currency: CurrencyCodeSchema.meta({ readOnly: true }).exactOptional(),
  result: z
    .enum(['abandoned', 'approved', 'canceled', 'declined', 'unknown'])
    .meta({ description: 'Transaction result.', readOnly: true })
    .exactOptional(),
  status: z
    .enum([
      'completed',
      'conn-error',
      'disputed',
      'never-sent',
      'offsite',
      'partially-refunded',
      'pending',
      'refunded',
      'sending',
      'suspended',
      'timeout',
      'voided',
      'waiting-approval',
      'waiting-capture',
      'waiting-gateway',
      'waiting-refund',
    ])
    .meta({ description: 'Transaction status.', readOnly: true })
    .exactOptional(),
})

export type TransactionQuery = z.infer<typeof TransactionQuerySchema>

export const TransactionRefundSchema = z.object({
  amount: z.number().meta({ description: 'Refund amount.' }),
})

export type TransactionRefund = z.infer<typeof TransactionRefundSchema>

export const TransactionRequestSchema = z.intersection(
  z.intersection(CommonTransactionRequestSchema, z.any()),
  z.object({
    type: z
      .enum(['3ds-authentication', 'sale', 'authorize'])
      .meta({
        description:
          'The type of transaction requested.\nYou should always include the type within your API request.\nThis supports a limited subset of Transaction types.  To refund or void, use the refund endpoint.\nTo `capture` use the `sale` type. If any existing `authorize` transactions are eligible, then they will be captured and the `sale` will be converted to a `capture` type.\n',
      })
      .exactOptional(),
  }),
)

export type TransactionRequest = z.infer<typeof TransactionRequestSchema>

export const TransactionTimelineSchema = z.object({
  _links: z
    .array(SelfLinkSchema)
    .min(1)
    .meta({ description: 'The links related to resource.', readOnly: true })
    .exactOptional(),
  extraData: TimelineExtraDataSchema.exactOptional(),
  id: ResourceIdSchema.meta({
    description: 'The Timeline message identifier string.',
    readOnly: true,
  }).exactOptional(),
  message: z
    .string()
    .meta({ description: 'The message that describes the message details.' })
    .exactOptional(),
  occurredTime: ServerTimestampSchema.meta({
    description: 'Timeline message time.',
    readOnly: true,
  }).exactOptional(),
  triggeredBy: z
    .enum(['rebilly', 'app', 'direct-api'])
    .meta({ description: 'Shows who or what triggered the Timeline message.', readOnly: true })
    .exactOptional(),
  type: z
    .enum([
      'amount-adjusted',
      'blocklist-matched',
      'bump-offer-accepted',
      'bump-offer-presented',
      'bump-offer-rejected',
      'customer-redirected-offsite',
      'customer-returned',
      'dcc-offer-accepted',
      'dcc-offer-forced',
      'dcc-offer-presented',
      'dcc-offer-rejected',
      'dispute-changed',
      'dispute-created',
      'dispute-forfeited',
      'dispute-lost',
      'dispute-responded',
      'dispute-won',
      'gateway-connection-failed',
      'gateway-connection-timed-out',
      'gateway-response-received',
      'risk-score-changed',
      'timeline-comment-created',
      'transaction-abandoned',
      'transaction-amount-discrepancy-found',
      'transaction-approved',
      'transaction-canceled',
      'transaction-capture-delayed',
      'transaction-captured',
      'transaction-declined',
      'transaction-discrepancy-found',
      'transaction-initiated',
      'transaction-reconciled',
      'transaction-refunded',
      'transaction-retried',
      'transaction-rules-processed',
      'transaction-scheduled-time-changed',
      'transaction-timeout-resolved',
      'transaction-voided',
      'transaction-waiting-gateway',
      'transaction-queried',
      'transaction-updated',
    ])
    .meta({ description: 'Timeline message type.', readOnly: true })
    .exactOptional(),
})

export type TransactionTimeline = z.infer<typeof TransactionTimelineSchema>

export const TransactionUpdateSchema = z
  .object({
    amount: z.number().meta({ description: 'The transaction amount.' }).exactOptional(),
    currency: CurrencyCodeSchema.meta({ description: 'The transaction currency.' }).exactOptional(),
    result: z
      .enum(['abandoned', 'approved', 'canceled', 'declined'])
      .meta({ description: 'Transaction result.' }),
  })
  .meta({
    description:
      'Update a Transaction manually to completed status with given result with optional currency and amount.',
  })

export type TransactionUpdate = z.infer<typeof TransactionUpdateSchema>

export const TrustPaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({ accessToken: z.string(), entityId: z.string() })
        .meta({ description: 'TrustPay credentials object.' }),
    }),
  )
  .meta({ description: 'TrustPay config.' })

export type TrustPay = z.infer<typeof TrustPaySchema>

export const TrustlySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .looseObject({
          password: z.string().meta({ description: 'Trustly password.' }),
          privateKey: z.string().meta({ description: 'Trustly private key.' }),
          publicKey: z.string().meta({ description: 'Trustly public key.' }),
          username: z.string().meta({ description: 'Trustly username.' }).exactOptional(),
        })
        .refine((val) => ['usernmae'].every((key) => key in val))
        .meta({ description: 'Trustly credentials object.' }),
    }),
  )
  .meta({ description: 'Trustly config.' })

export type Trustly = z.infer<typeof TrustlySchema>

export const TrustsPaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({ gatewayNo: z.string(), merchantNo: z.string(), signkey: z.string() })
        .meta({ description: 'TrustsPay credentials object.' }),
    }),
  )
  .meta({ description: 'TrustsPay config.' })

export type TrustsPay = z.infer<typeof TrustsPaySchema>

export const UPayCardSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        key: z.string().meta({ description: 'merchant key.' }),
        receiver_account: z.string().meta({ description: 'merchant receiver account.' }),
        secret: z.string().meta({ description: 'merchant secret.' }),
      }),
      settings: z
        .object({ tolerancePercentage: AmountAdjustmentToleranceSchema })
        .meta({ description: 'UpayCard settings object.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'UPayCard Gateway config.' })

export type UPayCard = z.infer<typeof UPayCardSchema>

export const USAePaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        pin: z.string().meta({ description: 'USAePay Gateway pin.' }),
        sourceKey: z.string().meta({ description: 'USAePay Gateway source key.' }),
      }),
    }),
  )
  .meta({ description: 'USAePay Gateway config.' })

export type USAePay = z.infer<typeof USAePaySchema>

export const VCreditosSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          publicKey: z.string().meta({ description: 'VCreditos API public key.' }),
          secretKey: z.string().meta({ description: 'VCreditos API secret key.' }),
        })
        .meta({ description: 'VCreditos credentials object.' }),
    }),
  )
  .meta({ description: 'VCreditos config.' })

export type VCreditos = z.infer<typeof VCreditosSchema>

export const VantivLitleSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        merchantId: z.string().meta({ description: 'VantivLitle Gateway merchant ID.' }),
        password: z.string().meta({ description: 'VantivLitle Gateway password.' }),
        username: z.string().meta({ description: 'VantivLitle Gateway username.' }),
      }),
      threeDSecureServer: VantivLitle3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'VantivLitle Gateway config.' })

export type VantivLitle = z.infer<typeof VantivLitleSchema>

export const Wallet88Schema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          password: z.string().meta({ description: 'Wallet88 API password.' }),
          username: z.string().meta({ description: 'Wallet88 API user.' }),
        })
        .meta({ description: 'Wallet88 credentials object.' }),
    }),
  )
  .meta({ description: 'Wallet88 config.' })

export type Wallet88 = z.infer<typeof Wallet88Schema>

export const WalpaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        merchantName: z.string().meta({ description: 'Walpay Gateway merchant name.' }),
        merchantPin: z.string().meta({ description: 'Walpay Gateway merchant pin.' }),
      }),
      threeDSecureServer: Walpay3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Walpay Gateway config.' })

export type Walpay = z.infer<typeof WalpaySchema>

export const Wirecard3dsServersSchema = z
  .object({ name: ThreeDSecureServerNameSchema })
  .meta({ description: 'Wirecard 3DS Servers.' })

export type Wirecard3dsServers = z.infer<typeof Wirecard3dsServersSchema>

export const WirecardSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        businessSignature: z
          .string()
          .meta({ description: 'Wirecard Gateway merchant business case signature.' }),
        delay: z.int().meta({ description: 'Wirecard Gateway delay.' }),
        merchantPassword: z.string().meta({ description: 'Wirecard Gateway merchant password.' }),
        merchantUsername: z.string().meta({ description: 'Wirecard Gateway merchant username.' }),
        sftpPrivateKey: z
          .string()
          .meta({ description: 'Wirecard sftp private key.' })
          .exactOptional(),
        sftpUsername: z.string().meta({ description: 'Wirecard sftp username.' }).exactOptional(),
      }),
      threeDSecureServer: Wirecard3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Wirecard Gateway config.' })

export type Wirecard = z.infer<typeof WirecardSchema>

export const Wirecard3dsServerSchema = Wirecard3dsServersSchema.meta({
  description: 'Wirecard Integrated.',
})

export type Wirecard3dsServer = z.infer<typeof Wirecard3dsServerSchema>

export const WorldlineAtosFrankfurtSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          acquiringInstitutionIdentificationCode: z
            .string()
            .meta({ description: 'Acquiring Institution Identification Code.' }),
          cardAcceptorIdCode: z.string().meta({ description: 'Card Acceptor ID Code.' }),
        })
        .meta({ description: 'WorldlineAtosFrankfurt credentials.' }),
      settings: z
        .object({
          cardAcceptorCountryCode: z.string().meta({ description: 'Card Acceptor Country Code.' }),
          cardAcceptorLocation: z.string().meta({ description: 'Card Acceptor Location.' }),
          cardAcceptorName: z.string().meta({ description: 'Card Acceptor Name.' }),
        })
        .meta({ description: 'WorldlineAtosFrankfurt settings.' }),
      threeDSecureServer: WorldlineAtosFrankfurt3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'WorldlineAtosFrankfurt Gateway config.' })

export type WorldlineAtosFrankfurt = z.infer<typeof WorldlineAtosFrankfurtSchema>

export const WorldpaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        merchantCode: z.string().meta({ description: 'Worldpay Gateway merchant code.' }),
        merchantPassword: z.string().meta({ description: 'Worldpay Gateway merchant password.' }),
        payoutMerchantCode: z
          .string()
          .meta({ description: 'Optional alternate merchant code for payouts.' })
          .exactOptional(),
        payoutMerchantPassword: z
          .string()
          .meta({ description: 'Optional alternate merchant password for payouts.' })
          .exactOptional(),
      }),
      settings: z
        .object({
          delay: z
            .int()
            .min(0)
            .default(0)
            .meta({ description: 'Auto Capture delay (in hours).' })
            .exactOptional(),
          enableStoredCredentials: z
            .boolean()
            .default(false)
            .meta({ description: 'True to enable Stored Credentials.' })
            .exactOptional(),
          merchantInitiatedReason: z
            .enum([
              'UNSCHEDULED',
              'RECURRING',
              'INSTALMENT',
              'REAUTH',
              'DELAYED',
              'INCREMENTAL',
              'RESUBMISSION',
              'NOSHOW',
            ])
            .default('UNSCHEDULED')
            .meta({
              description:
                'The value of merchantInitiatedReason to send with merchant-initiated transactions.',
            })
            .exactOptional(),
        })
        .exactOptional(),
      threeDSecureServer: Worldpay3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Worldpay Gateway config.' })

export type Worldpay = z.infer<typeof WorldpaySchema>

export const XPaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({ encryptionKey: z.string(), merchantId: z.string() })
        .meta({ description: 'XPay credentials object.' }),
    }),
  )
  .meta({ description: 'XPay config.' })

export type XPay = z.infer<typeof XPaySchema>

export const ZimplerSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          apiKey: z.string().meta({ description: 'Zimpler API key.' }),
          merchantId: z.string().meta({ description: 'Zimpler merchant id.' }),
        })
        .meta({ description: 'Zimpler credentials object.' }),
    }),
  )
  .meta({ description: 'Zimpler config.' })

export type Zimpler = z.infer<typeof ZimplerSchema>

export const ZotapaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        endpointId: z.string().meta({ description: "Zotapay's endpoint ID." }),
        merchantId: z.string().meta({ description: "Zotapay's merchant ID." }),
        merchantSecretKey: z.string().meta({ description: "Zotapay's merchant secret key." }),
      }),
    }),
  )
  .meta({ description: 'Zotapay Gateway config.' })

export type Zotapay = z.infer<typeof ZotapaySchema>

export const AutoSchema = CommonScheduleInstructionSchema

export type Auto = z.infer<typeof AutoSchema>

export const DLocalSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({ secretKey: z.string(), xLogin: z.string(), xTransKey: z.string() }),
      settings: z
        .object({
          createInstallmentPlan: z
            .boolean()
            .default(false)
            .meta({ description: 'Create installment plan and use it for payment.' })
            .exactOptional(),
        })
        .meta({ description: 'dLocal settings object.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'dLocal config.' })

export type DLocal = z.infer<typeof DLocalSchema>

export const DateIntervalSchema = z.intersection(
  z.intersection(
    z.intersection(CommonScheduleInstructionSchema, CustomEventScheduleInstructionSchema),
    InvoiceRetryScheduleInstructionSchema,
  ),
  z.object({
    duration: z.int().min(1).meta({ description: 'The number of the units.' }),
    unit: z.xor([TimeUnitSchema, TimePluralUnitSchema]),
  }),
)

export type DateInterval = z.infer<typeof DateIntervalSchema>

export const DayOfMonthSchema = z.intersection(
  z.intersection(
    z.intersection(
      z.intersection(CommonScheduleInstructionSchema, CustomEventScheduleInstructionSchema),
      ServicePeriodAnchorInstructionSchema,
    ),
    InvoiceRetryScheduleInstructionSchema,
  ),
  z.object({
    day: z
      .int()
      .min(1)
      .max(31)
      .meta({
        description:
          'The day of the month when event will be scheduled.\nBe aware if the month has less days,\nthe last day of the month will be selected.\n',
      }),
    time: TimeIso8601ExtendedSchema.exactOptional(),
  }),
)

export type DayOfMonth = z.infer<typeof DayOfMonthSchema>

export const DayOfWeekSchema = z.intersection(
  z.intersection(
    z.intersection(
      z.intersection(CommonScheduleInstructionSchema, CustomEventScheduleInstructionSchema),
      ServicePeriodAnchorInstructionSchema,
    ),
    InvoiceRetryScheduleInstructionSchema,
  ),
  z.object({
    day: DayOfWeekLongSchema,
    time: TimeIso8601ExtendedSchema.exactOptional(),
    week: z.enum(['next', 'first-in-month', 'last-in-month']).default('next').exactOptional(),
  }),
)

export type DayOfWeek = z.infer<typeof DayOfWeekSchema>

export const Discount2Schema = z.intersection(
  AmountAdjustmentSchema,
  z.object({
    type: z.enum(['percent', 'fixed']).meta({ description: 'The payment amount discount type.' }),
    value: z.float32().meta({ description: 'The payment amount discount.' }),
  }),
)

export type Discount2 = z.infer<typeof Discount2Schema>

export const DiscountsPerRedemptionSchema = z
  .intersection(
    z.intersection(CouponRestrictionSchema, RedemptionRestrictionSchema),
    z.object({ quantity: z.int().meta({ description: 'Restriction quantity.' }) }),
  )
  .meta({ description: 'discounts-per-redemption restrictions.' })

export type DiscountsPerRedemption = z.infer<typeof DiscountsPerRedemptionSchema>

export const EMerchantPaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        apiKey: z.string().meta({ description: 'eMerchantPay Gateway api key.' }).exactOptional(),
        clientId: z
          .string()
          .meta({ description: 'eMerchantPay Gateway client ID.' })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'eMerchantPay password for Genesis platform.' })
          .exactOptional(),
        token: z
          .string()
          .meta({ description: 'eMerchantPay token for Genesis platform.' })
          .exactOptional(),
        username: z
          .string()
          .meta({ description: 'eMerchantPay username for Genesis platform.' })
          .exactOptional(),
      }),
      settings: z
        .object({
          platform: z
            .enum(['IPG', 'Genesis'])
            .default('IPG')
            .meta({ description: 'eMerchantPay platform to process payment.' })
            .exactOptional(),
        })
        .meta({ description: 'eMerchantPay settings object.' })
        .exactOptional(),
      threeDSecureServer: EMerchantPay3dsServersSchema.exactOptional(),
    }),
  )
  .meta({ description: 'eMerchantPay Gateway config.' })

export type EMerchantPay = z.infer<typeof EMerchantPaySchema>

export const EMerchantPay3dsServerSchema = EMerchantPay3dsServersSchema.meta({
  description: 'eMerchantPay 3DS Server.',
})

export type EMerchantPay3dsServer = z.infer<typeof EMerchantPay3dsServerSchema>

export const EZeeWalletSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          apiPassword: z.string().meta({ description: 'eZeeWallet API password.' }),
          apiUsername: z.string().meta({ description: 'eZeeWallet API username.' }),
        })
        .meta({ description: 'eZeeWallet credentials object.' }),
    }),
  )
  .meta({ description: 'eZeeWallet config.' })

export type EZeeWallet = z.infer<typeof EZeeWalletSchema>

export const EcoPayzSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          merchantAccountNumber: z
            .string()
            .meta({ description: 'ecoPayz merchant account number.' }),
          merchantPassword: z.string().meta({ description: 'ecoPayz merchant password.' }),
          paymentPageId: z.string().meta({ description: 'ecoPayz payment page ID.' }),
        })
        .meta({ description: 'ecoPayz credentials object.' }),
      settings: z
        .object({
          validCurrency: z
            .enum(['CAD', 'EUR', 'GBP', 'USD'])
            .meta({ description: 'Three letter currency code.' }),
        })
        .meta({ description: 'ecoPayz settings object.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'ecoPayz config.' })

export type EcoPayz = z.infer<typeof EcoPayzSchema>

export const EzyEFTSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({ merchantId: z.string(), merchantToken: z.string() })
        .meta({ description: 'ezyEFT credentials object.' }),
    }),
  )
  .meta({ description: 'ezyEFT config.' })

export type EzyEFT = z.infer<typeof EzyEFTSchema>

export const FixedSchema = z
  .intersection(
    DiscountSchema,
    z.object({
      amount: z.number().positive().meta({ description: 'Discount amount.' }),
      currency: CurrencyCodeSchema,
    }),
  )
  .meta({ description: 'Coupon fixed amount discount.' })

export type Fixed = z.infer<typeof FixedSchema>

export const FixedFeeSchema = z.intersection(
  PlanPriceFormulaSchema,
  z.object({
    price: z
      .number()
      .meta({
        description:
          "For the very simple price when it's fixed and does not depend on the quantity chosen by customer.\n\nIf the price is 0, it's free.\n",
        examples: [99.95],
      }),
  }),
)

export type FixedFee = z.infer<typeof FixedFeeSchema>

export const FlatRateSchema = z.intersection(
  PlanPriceFormulaSchema,
  z.object({
    maxQuantity: z
      .int()
      .meta({ description: "If the value is `null`, it''s assumed to be infinite.", examples: [1] })
      .exactOptional(),
    price: z
      .number()
      .meta({
        description:
          "Flat-rate pricing is represented in a simple price per unit.\nSome examples:\n\n- $30 per unit\n- $0.10 per transaction\n- $50 per period\n\nIf the price is 0, it's free.\n",
        examples: [99.95],
      }),
  }),
)

export type FlatRate = z.infer<typeof FlatRateSchema>

export const ICanPaySchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        authenticateId: z.string().meta({ description: 'iCanPay Gateway authenticate ID.' }),
        authenticatePw: z.string().meta({ description: 'iCanPay Gateway authenticate password.' }),
        publicKey: z.string().meta({ description: 'iCanPay Gateway API public key.' }),
        secretKey: z.string().meta({ description: 'iCanPay Gateway API secret key.' }),
      }),
      settings: z
        .object({
          use3DSEndpoint: z.boolean().meta({ description: 'Use 3DS endpoint.' }).exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'iCanPay Gateway config.' })

export type ICanPay = z.infer<typeof ICanPaySchema>

export const IChequeSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        apiSecurityToken: z
          .string()
          .meta({
            description: 'Hash of the password for the Alliance API (transaction reporting).',
          })
          .exactOptional(),
        apiUserId: z
          .string()
          .meta({ description: 'Username for the Alliance API (transaction reporting).' })
          .exactOptional(),
        clientId: z.string().meta({ description: 'iCheque Gateway client ID.' }),
        secretWord: z.string().meta({ description: 'iCheque Gateway secret word.' }),
      }),
    }),
  )
  .meta({ description: 'iCheque Gateway config.' })

export type ICheque = z.infer<typeof IChequeSchema>

export const IDebitSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({
          merchantId: z.string().meta({ description: 'iDebit merchant account number.' }),
          password: z.string().meta({ description: 'iDebit merchant account password.' }),
        })
        .meta({ description: 'iDebit credentials object.' }),
    }),
  )
  .meta({ description: 'iDebit config.' })

export type IDebit = z.infer<typeof IDebitSchema>

export const ImmediatelySchema = z.intersection(
  z.intersection(CommonScheduleInstructionSchema, ServicePeriodAnchorInstructionSchema),
  InvoiceRetryScheduleInstructionSchema,
)

export type Immediately = z.infer<typeof ImmediatelySchema>

export const IntelligentSchema = z.intersection(
  z.intersection(
    z.intersection(CommonScheduleInstructionSchema, CustomEventScheduleInstructionSchema),
    InvoiceRetryScheduleInstructionSchema,
  ),
  z.object({
    duration: z.int().min(1).meta({ description: 'The number of the units.' }),
    unit: z.xor([TimeUnitSchema, TimePluralUnitSchema]),
  }),
)

export type Intelligent = z.infer<typeof IntelligentSchema>

export const ListSchema = z.intersection(
  TimelineTableSchema,
  z.object({
    data: z
      .array(z.string())
      .meta({ description: 'Table data. Each array element represents a line.' })
      .exactOptional(),
  }),
)

export type List = z.infer<typeof ListSchema>

export const LoonieSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z
        .object({ merchantId: z.string(), merchantToken: z.string() })
        .meta({ description: 'loonie credentials object.' }),
    }),
  )
  .meta({ description: 'loonie config.' })

export type Loonie = z.infer<typeof LoonieSchema>

export const ManualSchema = z
  .intersection(
    InvoiceShippingSchema,
    z.object({ amount: z.int().meta({ description: "The invoice's shipping amount." }) }),
  )
  .meta({ description: 'Manually set shipping amount.' })

export type Manual = z.infer<typeof ManualSchema>

export const Manual2Schema = z
  .intersection(
    InvoiceTaxSchema,
    z
      .looseObject({
        items: z
          .array(InvoiceTaxItemSchema)
          .meta({ description: 'Taxes applied to this invoice.' })
          .exactOptional(),
      })
      .refine((val) => ['amount'].every((key) => key in val)),
  )
  .meta({ description: 'Manually set tax items.' })

export type Manual2 = z.infer<typeof Manual2Schema>

export const MinimumOrderAmountSchema = z
  .intersection(
    z.intersection(CouponRestrictionSchema, RedemptionRestrictionSchema),
    z.object({
      amount: z.int().meta({ description: 'Minimum order quantity.' }),
      currency: CurrencyCodeSchema,
    }),
  )
  .meta({ description: 'minimum-order-amount restrictions.' })

export type MinimumOrderAmount = z.infer<typeof MinimumOrderAmountSchema>

export const OneColumnSchema = z.intersection(
  TimelineTableSchema,
  z.object({
    data: z
      .array(
        z
          .object({ attribute: z.string().exactOptional(), value: z.string().exactOptional() })
          .meta({ examples: [{ attribute: 'Who', value: 'John Doe' }] }),
      )
      .meta({ description: 'Table data. Each array element represents a table row.' })
      .exactOptional(),
  }),
)

export type OneColumn = z.infer<typeof OneColumnSchema>

export const PaidByTimeSchema = z
  .intersection(
    z.intersection(CouponRestrictionSchema, RedemptionRestrictionSchema),
    z.object({
      time: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "The time when the coupon's redemption is no longer valid and removed from unpaid invoices if applied. Note that this datetime cannot be changed.",
        }),
    }),
  )
  .meta({ description: 'paid-by-time restrictions.' })

export type PaidByTime = z.infer<typeof PaidByTimeSchema>

export const PartialSchema = z.intersection(
  AmountAdjustmentSchema,
  z.object({
    type: z.enum(['percent', 'fixed']).meta({ description: 'The payment amount type.' }),
    value: z.float32().meta({ description: 'The payment amount.' }),
  }),
)

export type Partial = z.infer<typeof PartialSchema>

export const PasswordSchema = z.intersection(
  z.intersection(
    AuthenticationTokenSchema,
    z.object({
      customerId: ResourceIdSchema.meta({
        description: "The token's customer ID.",
        readOnly: true,
      }).exactOptional(),
      password: z
        .string()
        .meta({ description: "The token's password.", writeOnly: true })
        .exactOptional(),
      username: z.string().meta({ description: "The token's username." }).exactOptional(),
    }),
  ),
  AuthenticationTokenMetadataSchema,
)

export type Password = z.infer<typeof PasswordSchema>

export const PasswordlessSchema = z.intersection(
  z.intersection(
    AuthenticationTokenSchema,
    z.object({
      customerId: ResourceIdSchema.meta({
        description: "The token's customer ID.",
      }).exactOptional(),
    }),
  ),
  AuthenticationTokenMetadataSchema,
)

export type Passwordless = z.infer<typeof PasswordlessSchema>

export const PercentSchema = z
  .intersection(
    DiscountSchema,
    z.object({ value: z.number().positive().max(100).meta({ description: 'Discount percent.' }) }),
  )
  .meta({ description: 'Coupon percent discount.' })

export type Percent = z.infer<typeof PercentSchema>

export const RebillySchema = z
  .intersection(
    InvoiceShippingSchema,
    z.object({
      amount: z
        .int()
        .meta({
          description:
            "The invoice's shipping amount which is calculated from [Shipping Zones](#tag/Shipping-Zones).",
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Rebilly-based shipping which is calculated by shipping zones.' })

export type Rebilly = z.infer<typeof RebillySchema>

export const RebillyTaxjarSchema = z
  .intersection(
    InvoiceTaxSchema,
    z.object({
      items: z
        .array(InvoiceTaxItemSchema)
        .meta({
          description:
            "Taxes applied to this invoice and calculated based on the related Product's `taxCategoryId`.\n",
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Taxjar-based taxes.' })

export type RebillyTaxjar = z.infer<typeof RebillyTaxjarSchema>

export const RedemptionCancelSchema = z
  .intersection(TimelineActionSchema, z.object({ redemptionId: ResourceIdSchema.exactOptional() }))
  .meta({ description: 'Cancel Redemption.' })

export type RedemptionCancel = z.infer<typeof RedemptionCancelSchema>

export const RedemptionsPerCustomerSchema = z
  .intersection(
    z.intersection(CouponRestrictionSchema, RedemptionRestrictionSchema),
    z.object({ quantity: z.int().meta({ description: 'Restriction value.' }) }),
  )
  .meta({ description: 'Quantity per Customer restrictions.' })

export type RedemptionsPerCustomer = z.infer<typeof RedemptionsPerCustomerSchema>

export const ResendEmailSchema = z
  .intersection(TimelineActionSchema, z.object({ messageId: ResourceIdSchema.exactOptional() }))
  .meta({ description: 'Resend Email action.' })

export type ResendEmail = z.infer<typeof ResendEmailSchema>

export const RestrictToInvoicesSchema = z
  .intersection(
    z.intersection(CouponRestrictionSchema, RedemptionRestrictionSchema),
    z.object({
      invoiceIds: z
        .array(z.string())
        .meta({ description: 'Invoice IDs coupon can be applied to.' }),
    }),
  )
  .meta({ description: 'restrict-to-invoices restrictions.' })

export type RestrictToInvoices = z.infer<typeof RestrictToInvoicesSchema>

export const RestrictToPlansSchema = z
  .intersection(
    z.intersection(CouponRestrictionSchema, RedemptionRestrictionSchema),
    z.object({
      planIds: z.array(z.string()).meta({ description: 'Plan IDs coupon can be applied to.' }),
    }),
  )
  .meta({ description: 'restrict-to-plans restrictions.' })

export type RestrictToPlans = z.infer<typeof RestrictToPlansSchema>

export const RestrictToProductsSchema = z
  .intersection(
    z.intersection(CouponRestrictionSchema, RedemptionRestrictionSchema),
    z.object({
      productIds: z
        .array(z.string())
        .meta({ description: 'Product IDs coupon can be applied to.' }),
    }),
  )
  .meta({ description: 'restrict-to-products restrictions.' })

export type RestrictToProducts = z.infer<typeof RestrictToProductsSchema>

export const RestrictToSubscriptionsSchema = z
  .intersection(
    z.intersection(CouponRestrictionSchema, RedemptionRestrictionSchema),
    z.object({
      subscriptionIds: z
        .array(z.string())
        .meta({ description: 'Order IDs coupon can be applied to.' }),
    }),
  )
  .meta({ description: 'restrict-to-subscriptions restrictions.' })

export type RestrictToSubscriptions = z.infer<typeof RestrictToSubscriptionsSchema>

export const RulesetRestoreSchema = z
  .intersection(
    TimelineActionSchema,
    z.object({
      version: z.int().meta({ description: 'Rulset version to restore.' }).exactOptional(),
    }),
  )
  .meta({ description: 'Restore ruleset version.' })

export type RulesetRestore = z.infer<typeof RulesetRestoreSchema>

export const StairstepSchema = z.intersection(
  PlanPriceFormulaSchema,
  z.object({
    brackets: z
      .array(
        z.object({
          maxQuantity: z
            .int()
            .meta({
              description:
                "If the value is `null`, it's assumed to be infinite.  It starts at the end of the previous bracket.\nIf there is no previous bracket, it starts at 1.\n",
              examples: [1],
            })
            .exactOptional(),
          price: z
            .number()
            .meta({ description: 'If the price is 0, it is free.', examples: [99.95] })
            .exactOptional(),
        }),
      )
      .min(1)
      .meta({
        description:
          'The price brackets, along with the price formula,\nis used to calculate the amount to charge for the product on this plan on the invoice.\n\nThe "stairstep" example:\n\nPrice total | Max quantity | Description\n------------|--------------|------------\n$5          | 1            | 1\n$13         | 5            | 2 to 5\n$30         | null         | 6 or more\n\nIf someone bought 1 apple, it would be $5.\n\nIf someone bought 2 apples, it would be $13. For 2 to 5 apples, the price is $13 in any case.\n',
      }),
  }),
)

export type Stairstep = z.infer<typeof StairstepSchema>

export const ThreeColumnsSchema = z.intersection(
  TimelineTableSchema,
  z.object({
    data: z
      .array(
        z
          .object({
            attribute: z.string().exactOptional(),
            newValue: z.string().exactOptional(),
            previousValue: z.string().exactOptional(),
          })
          .meta({
            examples: [
              { attribute: 'Descriptor', newValue: 'new-test.com', previousValue: 'test.com' },
            ],
          }),
      )
      .meta({ description: 'Table data. Each array element represents a table row.' })
      .exactOptional(),
  }),
)

export type ThreeColumns = z.infer<typeof ThreeColumnsSchema>

export const TieredSchema = z.intersection(
  PlanPriceFormulaSchema,
  z.object({
    brackets: z
      .array(
        z.object({
          maxQuantity: z
            .int()
            .meta({
              description:
                "If the value is `null`, it's assumed to be infinite.  It starts at the end of the previous bracket.\nIf there is no previous bracket, it starts at 1.\n",
              examples: [1],
            })
            .exactOptional(),
          price: z
            .number()
            .meta({ description: 'If the price is 0, it is free.', examples: [99.95] })
            .exactOptional(),
        }),
      )
      .min(1)
      .meta({
        description:
          'The price brackets, along with the price formula,\nis used to calculate the amount to charge for the product on this plan on the invoice.\n\nThe "tiered" example:\n\nPrice per apple | Max quantity | Description\n----------------|--------------|------------\n$5              | 1            | 1\n$4              | 5            | 2 to 5\n$3              | null         | 6 or more\n\nIf someone bought 1 apple, it would be $5.\n\nIf someone bought 2 apples, it would be $9. $5 per apple for the first apple, then $4 per apple for the 2nd to 5th apple.\n',
      }),
  }),
)

export type Tiered = z.infer<typeof TieredSchema>

export const TotalRedemptionsSchema = z
  .intersection(
    z.intersection(CouponRestrictionSchema, RedemptionRestrictionSchema),
    z.object({ quantity: z.int().meta({ description: 'Total redemptions quantity.' }) }),
  )
  .meta({ description: 'total-redemptions restrictions.' })

export type TotalRedemptions = z.infer<typeof TotalRedemptionsSchema>

export const TwoColumnsSchema = z.intersection(
  TimelineTableSchema,
  z.object({
    data: z
      .array(
        z
          .object({ attribute: z.string().exactOptional(), value: z.string().exactOptional() })
          .meta({ examples: [{ attribute: 'Who', value: 'John Doe' }] }),
      )
      .meta({ description: 'Table data. Each array element represents a table row.' })
      .exactOptional(),
  }),
)

export type TwoColumns = z.infer<typeof TwoColumnsSchema>

export const VegaaHSchema = z
  .intersection(
    GatewayAccountSchema,
    z.object({
      credentials: z.object({
        password: z.string().meta({ description: 'vegaaH Gateway password.' }),
        terminalId: z.string().meta({ description: 'vegaaH Gateway terminal ID.' }),
      }),
    }),
  )
  .meta({ description: 'vegaaH Gateway config.' })

export type VegaaH = z.infer<typeof VegaaHSchema>

export const VolumeSchema = z.intersection(
  PlanPriceFormulaSchema,
  z.object({
    brackets: z
      .array(
        z.object({
          maxQuantity: z
            .int()
            .meta({
              description:
                "If the value is `null`, it's assumed to be infinite.  It starts at the end of the previous bracket.\nIf there is no previous bracket, it starts at 1.\n",
              examples: [1],
            })
            .exactOptional(),
          price: z
            .number()
            .meta({ description: 'If the price is 0, it is free.', examples: [99.95] })
            .exactOptional(),
        }),
      )
      .min(1)
      .meta({
        description:
          'The price brackets, along with the price formula,\nis used to calculate the amount to charge for the product on this plan on the invoice.\n\nThe "volume" example:\n\nPrice per apple | Max quantity | Description\n----------------|--------------|------------\n$5              | 1            | 1\n$4              | 5            | 2 to 5\n$3              | null         | 6 or more\n\nIf someone bought 1 apple, it would be $5.\n\nIf someone bought 2 apples, it would be $8. For 2 to 5 apples, the price is $4 per apple.\n',
      }),
  }),
)

export type Volume = z.infer<typeof VolumeSchema>

export const CollectionExpandParamsSchema = z.string()
export const CollectionFieldsParamsSchema = z.string()
export const CollectionFilterParamsSchema = z.string()
export const CollectionLimitParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(0).max(1000),
)
export const CollectionOffsetParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(0),
)
export const CollectionQueryParamsSchema = z.string()
export const CollectionSortParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const CustomFieldResourceParamsSchema = z.enum([
  'customers',
  'payment-instruments',
  'subscriptions',
  'transactions',
  'websites',
  'products',
  'plans',
  'bump-offers',
])
export const CustomerIdParamsSchema = z
  .string()
  .regex(/^[@~\-\.\w]+$/)
  .max(50)
export const ImageSizeParamsSchema = z
  .string()
  .regex(/^[1-9]{1}[0-9]{1,3}x[1-9]{1}[0-9]{1,3}$/)
  .meta({ examples: ['700x700'] })
export const MediaTypeJsonPdfParamsSchema = z
  .enum(['application/json', 'application/pdf'])
  .default('application/json')
export const OrganizationIdParamsSchema = ResourceIdSchema
export const ResourceIdParamsSchema = z
  .string()
  .regex(/^[@~\-\.\w]+$/)
  .max(50)
export const SubscriptionExpandParamsSchema = z.string()
export const TagParamsSchema = z.string().regex(/^[@~\-\.\w\s]+$/)

export const LocationHeaderSchema = z.url()
export const PaginationLimitHeaderSchema = z.int()
export const PaginationOffsetHeaderSchema = z.int()
export const PaginationTotalHeaderSchema = z.int()
export const RateLimitLimitHeaderSchema = z.int()
export const RateLimitRemainingHeaderSchema = z.int()
export const RateLimitResetHeaderSchema = z.string()

export const JWTSecurityScheme = {
  bearerFormat: 'JWT',
  description:
    'You can create a JSON Web Token (JWT) via our [JWT Session resource](https://user-api-docs.rebilly.com/#operation/PostSigninRequest).\nUsage format: `Bearer &lt;JWT&gt;`.\n',
  scheme: 'bearer',
  type: 'http',
}
export const PublishableApiKeySecurityScheme = {
  description:
    'Only for the Tokens resource.\nYou can create a Publishable API Key via our [API Keys resource](https://user-api-docs.rebilly.com/#tag/API-Keys), by specifying the type as `publishable`.\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
export const SecretApiKeySecurityScheme = {
  description:
    'When you sign up for an account, you are given your first secret API key.\nTo do so please [follow this link.](https://app.rebilly.com/signup)\nAlso you can generate additional API keys, and delete API keys (as you may\nneed to rotate your keys in the future). All API keys can be restricted to a\nsmall set of permissions (restricted API keys).\n',
  in: 'header',
  name: 'REB-APIKEY',
  type: 'apiKey',
}

export const AttachmentRequestBody = {
  content: { 'application/json': { schema: AttachmentSchema } },
  description: 'Attachment resource.',
  required: true,
}
export const BlocklistRequestBody = {
  content: { 'application/json': { schema: BlocklistSchema } },
  description: 'Blocklist resource.',
  required: true,
}
export const CouponRequestBody = {
  content: { 'application/json': { schema: CouponSchema } },
  description: 'Coupon resource.',
  required: true,
}
export const CredentialRequestBody = {
  content: { 'application/json': { schema: CredentialSchema } },
  description: 'Credential resource.',
  required: true,
}
export const CustomerRequestBody = {
  content: { 'application/json': { schema: CustomerSchema } },
  description: 'Customer resource.',
  required: true,
}
export const Customer2RequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        _embedded: z.object({ customer: CustomerSchema.exactOptional() }).exactOptional(),
        _links: z
          .array(z.union([CustomerLinkSchema]))
          .min(1)
          .meta({ description: 'The links related to resource.' })
          .exactOptional(),
        customerId: z.string().meta({ description: 'The customer ID.' }).exactOptional(),
        eventType: GlobalWebhookEventTypeSchema.exactOptional(),
      }),
    },
  },
  description: 'Customer webhook request body resource.',
}
export const DisputeRequestBody = {
  content: { 'application/json': { schema: DisputeSchema } },
  description: 'Dispute resource.',
  required: true,
}
export const Dispute2RequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        _embedded: z.object({ dispute: DisputeSchema.exactOptional() }).exactOptional(),
        _links: z
          .array(z.union([DisputeLinkSchema]))
          .min(1)
          .meta({ description: 'The links related to resource.' })
          .exactOptional(),
        disputeId: z.string().meta({ description: 'The dispute ID.' }).exactOptional(),
        eventType: GlobalWebhookEventTypeSchema.exactOptional(),
      }),
    },
  },
  description: 'Dispute webhook request body resource.',
}
export const ExperianCheckPerformedRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        _embedded: z
          .object({ customer: CustomerSchema.exactOptional() })
          .meta({ description: 'Customer object.' })
          .exactOptional(),
        _links: z
          .array(z.union([CustomerLinkSchema]))
          .min(1)
          .meta({ description: 'The links related to resource.' })
          .exactOptional(),
        customerId: z
          .string()
          .meta({ description: 'The ID of the checked customer.' })
          .exactOptional(),
        errorCode: z
          .string()
          .meta({ description: 'Error code produced by the Experian system.', examples: ['001'] })
          .exactOptional(),
        errorMessage: z
          .string()
          .meta({
            description: 'Error message produced by the Experian system.',
            examples: ['Authentication Error: Bad Username or Password'],
          })
          .exactOptional(),
        eventType: GlobalWebhookEventTypeSchema.exactOptional(),
        outcome: z
          .union([z.literal(-1), z.literal(0), z.literal(1)])
          .meta({
            description:
              'The check decision where `1` - record matches, `0` - no matches found, `-1` - record mismatches.',
            examples: [1],
          })
          .exactOptional(),
        reason: z
          .string()
          .meta({
            description: 'The text representation of the outcome.',
            examples: [
              'Individual has a 90 percent or greater match to forename surname premise postcode with ID verified and DOB',
            ],
          })
          .exactOptional(),
      }),
    },
  },
  description: 'Experian check performed webhook request body resource.',
}
export const GatewayAccountRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        _embedded: z
          .object({ gatewayAccount: GatewayAccountSchema.exactOptional() })
          .exactOptional(),
        _links: z
          .array(z.union([GatewayAccountLinkSchema]))
          .min(1)
          .meta({ description: 'The links related to resource.' })
          .exactOptional(),
        eventType: GlobalWebhookEventTypeSchema.exactOptional(),
        gatewayAccountId: z
          .string()
          .meta({ description: 'The gateway account ID.' })
          .exactOptional(),
      }),
    },
  },
  description: 'Gateway account limit was reached body resource.',
}
export const GatewayAccountAndGatewayAccountLimitRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        _embedded: z
          .object({
            gatewayAccount: GatewayAccountSchema.exactOptional(),
            gatewayAccountLimit: GatewayAccountLimitSchema.exactOptional(),
          })
          .exactOptional(),
        _links: z
          .array(z.union([GatewayAccountLinkSchema, GatewayAccountLimitLinkSchema]))
          .min(2)
          .meta({ description: 'The links related to resource.' })
          .exactOptional(),
        eventType: GlobalWebhookEventTypeSchema.exactOptional(),
        gatewayAccountId: z
          .string()
          .meta({ description: 'The gateway account ID.' })
          .exactOptional(),
      }),
    },
  },
  description: 'Gateway account limit was reached body resource.',
}
export const InvoiceRequestBody = {
  content: { 'application/json': { schema: InvoiceSchema } },
  description: 'Invoice resource.',
  required: true,
}
export const Invoice2RequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        _embedded: z.object({ invoice: InvoiceSchema.exactOptional() }).exactOptional(),
        _links: z
          .array(z.union([InvoiceLinkSchema]))
          .min(1)
          .meta({ description: 'The links related to resource.' })
          .exactOptional(),
        eventType: GlobalWebhookEventTypeSchema.exactOptional(),
        invoiceId: z.string().meta({ description: 'The invoice ID.' }).exactOptional(),
      }),
    },
  },
  description: 'Invoice webhook request body resource.',
}
export const InvoiceAndSubscriptionRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        _embedded: z
          .object({
            invoice: InvoiceSchema.exactOptional(),
            subscription: SubscriptionSchema.exactOptional(),
          })
          .exactOptional(),
        _links: z
          .array(z.union([SubscriptionLinkSchema, InvoiceLinkSchema]))
          .min(2)
          .meta({ description: 'The links related to resource.' })
          .exactOptional(),
        eventType: GlobalWebhookEventTypeSchema.exactOptional(),
        invoiceId: z.string().meta({ description: 'The invoice ID.' }).exactOptional(),
        subscriptionId: z.string().meta({ description: 'The order ID.' }).exactOptional(),
      }),
    },
  },
  description: 'Invoice and Order webhook request body resource.',
}
export const InvoiceAndTransactionRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        _embedded: z
          .object({
            invoice: InvoiceSchema.exactOptional(),
            transaction: TransactionSchema.exactOptional(),
          })
          .exactOptional(),
        _links: z
          .array(z.union([TransactionLinkSchema, InvoiceLinkSchema]))
          .min(2)
          .meta({ description: 'The links related to resource.' })
          .exactOptional(),
        eventType: GlobalWebhookEventTypeSchema.exactOptional(),
        invoiceId: z.string().meta({ description: 'The invoice ID.' }).exactOptional(),
        transactionId: z.string().meta({ description: 'The transaction ID.' }).exactOptional(),
      }),
    },
  },
  description: 'Invoice and Transaction webhook request body resource.',
}
export const KycDocumentRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        _embedded: z
          .object({
            customer: CustomerSchema.exactOptional(),
            kycDocument: KycDocument2Schema.exactOptional(),
          })
          .exactOptional(),
        _links: z
          .array(z.union([CustomerLinkSchema, FileLinkSchema, KycDocumentLinkSchema]))
          .min(3)
          .meta({ description: 'The links related to resource.' })
          .exactOptional(),
        customerId: z.string().meta({ description: 'The customer ID.' }).exactOptional(),
        eventType: GlobalWebhookEventTypeSchema.exactOptional(),
        fileId: z.string().meta({ description: 'The file ID.' }).exactOptional(),
        kycDocumentId: z.string().meta({ description: 'The KYC document ID.' }).exactOptional(),
      }),
    },
  },
  description: 'KYC document webhook request body resource.',
}
export const MergedCustomerRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        _embedded: z
          .object({ targetCustomer: CustomerSchema.exactOptional() })
          .meta({ description: 'Customer object.' })
          .exactOptional(),
        _links: z
          .array(z.union([CustomerLinkSchema]))
          .min(1)
          .meta({ description: 'The links related to resource.' })
          .exactOptional(),
        duplicatedCustomer: CustomerSchema.exactOptional(),
        eventType: GlobalWebhookEventTypeSchema.exactOptional(),
        targetCustomerId: z
          .string()
          .meta({ description: 'The ID of the customer containing the merged data.' })
          .exactOptional(),
      }),
    },
  },
  description: 'Merged customer webhook request body resource.',
}
export const PatchKycRequestRequestBody = {
  content: {
    'application/json': {
      schema: z.intersection(
        z.object({ customerId: z.any().meta({ readOnly: true }).exactOptional() }),
        KycRequestSchema,
      ),
    },
  },
}
export const PatchPaymentInstrumentRequestBody = {
  content: {
    'application/json': {
      schema: z.xor([
        PaymentInstrumentUpdateTokenSchema,
        PaymentCardUpdatePlainSchema,
        BankAccountUpdatePlainSchema,
      ]),
    },
  },
  description: 'PaymentInstrument resource.',
  required: true,
}
export const PatchTransactionRequestRequestBody = {
  content: {
    'application/json': {
      schema: z.object({ customFields: ResourceCustomFieldsSchema.exactOptional() }),
    },
  },
  description: 'Use the patch transaction request to modify custom fields.',
  required: true,
}
export const PaymentCardRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        _embedded: z.object({ paymentCard: PaymentCardSchema.exactOptional() }).exactOptional(),
        _links: z
          .array(z.union([PaymentCardLinkSchema]))
          .min(1)
          .meta({ description: 'The links related to resource.' })
          .exactOptional(),
        eventType: GlobalWebhookEventTypeSchema.exactOptional(),
        paymentCardId: z.string().meta({ description: 'The payment card ID.' }).exactOptional(),
      }),
    },
  },
  description: 'Payment card webhook request body resource.',
}
export const PayoutRequestRequestBody = {
  content: { 'application/json': { schema: PayoutRequestSchema } },
  description: 'Transaction resource.',
  required: true,
}
export const PlanRequestBody = {
  content: { 'application/json': { schema: PlanSchema } },
  description: 'Plan resource.',
  required: true,
}
export const PostPaymentInstrumentRequestBody = {
  content: {
    'application/json': {
      schema: z.union([
        PaymentInstrumentCreateTokenSchema,
        PaymentCardCreatePlainSchema,
        BankAccountCreatePlainSchema,
        PayPalAccountSchema,
      ]),
    },
  },
  description: 'PaymentInstrument resource.',
  required: true,
}
export const ProductRequestBody = {
  content: { 'application/json': { schema: ProductSchema } },
  description: 'Product resource.',
  required: true,
}
export const SubscriptionRequestBody = {
  content: { 'application/json': { schema: SubscriptionSchema } },
  description: 'Order resource.',
  required: true,
}
export const Subscription2RequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        _embedded: z.object({ subscription: SubscriptionSchema.exactOptional() }).exactOptional(),
        _links: z
          .array(z.union([SubscriptionLinkSchema]))
          .min(1)
          .meta({ description: 'The links related to resource.' })
          .exactOptional(),
        eventType: GlobalWebhookEventTypeSchema.exactOptional(),
        subscriptionId: z.string().meta({ description: 'The order ID.' }).exactOptional(),
      }),
    },
  },
  description: 'Order webhook request body resource.',
}
export const SubscriptionCancellationRequestBody = {
  content: { 'application/json': { schema: SubscriptionCancellationSchema } },
  description: 'Cancellation resource.',
  required: true,
}
export const TagRequestBody = {
  content: { 'application/json': { schema: TagSchema } },
  description: 'Tag resource.',
  required: true,
}
export const TransactionRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        _embedded: z.object({ transaction: TransactionSchema.exactOptional() }).exactOptional(),
        _links: z
          .array(z.union([TransactionLinkSchema]))
          .min(1)
          .meta({ description: 'The links related to resource.' })
          .exactOptional(),
        eventType: GlobalWebhookEventTypeSchema.exactOptional(),
        transactionId: z.string().meta({ description: 'The transaction ID.' }).exactOptional(),
      }),
    },
  },
  description: 'Transaction webhook request body resource.',
}
export const TransactionRequestRequestBody = {
  content: { 'application/json': { schema: TransactionRequestSchema } },
  description: 'Transaction resource.',
  required: true,
}

export const ConflictResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Conflict.',
}
export const CustomerResponse = {
  content: { 'application/json': { schema: CustomerSchema } },
  description: 'Customer.',
  headers: {
    'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
    'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
    'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
  },
}
export const ForbiddenResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Access forbidden.',
}
export const FoundResponse = {
  description: 'Resource was moved.',
  headers: { Location: { schema: z.string() } },
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Resource was not found.',
}
export const UnauthorizedResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Unauthorized access, invalid credentials was used.',
}
export const ValidationErrorResponse = {
  content: { 'application/json': { schema: InvalidErrorSchema } },
  description: 'Invalid data was sent.',
}

export const get3dsecureHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(ThreeDSecureSchema),
})

export const post3dsecureHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: ThreeDSecureSchema,
  response: ThreeDSecureSchema,
})

export const get3dsecureIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: ThreeDSecureSchema,
})

export const getAmlHandler = defineHandler({
  query: z.object({
    firstName: z.string(),
    lastName: z.string(),
    dob: z.string().exactOptional(),
    country: z.string().exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(AMLSchema),
})

export const getAttachmentsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    q: z.string().exactOptional(),
    expand: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(AttachmentSchema),
})

export const postAttachmentsHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: AttachmentSchema,
  response: AttachmentSchema,
})

export const getAttachmentsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: AttachmentSchema,
})

export const putAttachmentsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: AttachmentSchema,
  response: AttachmentSchema,
})

export const deleteAttachmentsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
})

export const getAuthenticationOptionsHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(AuthenticationOptionsSchema),
})

export const putAuthenticationOptionsHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: AuthenticationOptionsSchema,
  response: AuthenticationOptionsSchema,
})

export const getAuthenticationTokensHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(AuthenticationTokenSchema),
})

export const postAuthenticationTokensHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: AuthenticationTokenSchema,
  response: AuthenticationTokenSchema,
})

export const getAuthenticationTokensTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: AuthenticationTokenSchema,
})

export const deleteAuthenticationTokensTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
})

export const postAuthenticationTokensTokenExchangeHandler = defineHandler({
  param: z.object({ token: z.string() }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: CustomerJWTSchema,
  response: CustomerJWTSchema,
})

export const getBankAccountsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    expand: z.string().exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(BankAccountSchema),
})

export const postBankAccountsHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: z.xor([BankAccountCreateTokenSchema, BankAccountCreatePlainSchema]),
  response: BankAccountSchema,
})

export const getBankAccountsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: BankAccountSchema,
})

export const putBankAccountsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: z.xor([BankAccountCreateTokenSchema, BankAccountCreatePlainSchema]),
  response: BankAccountSchema,
})

export const patchBankAccountsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: BankAccountUpdatePlainSchema,
  response: BankAccountSchema,
})

export const postBankAccountsIdDeactivationHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: BankAccountSchema,
})

export const getBlocklistsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(BlocklistSchema),
})

export const postBlocklistsHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: BlocklistSchema,
  response: BlocklistSchema,
})

export const getBlocklistsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: BlocklistSchema,
})

export const putBlocklistsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: BlocklistSchema,
  response: BlocklistSchema,
})

export const deleteBlocklistsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
})

export const getCouponsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    q: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(CouponSchema),
})

export const postCouponsHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: CouponSchema,
  response: CouponSchema,
})

export const getCouponsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: CouponSchema,
})

export const putCouponsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: CouponSchema,
  response: CouponSchema,
})

export const postCouponsIdExpirationHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: CouponExpirationSchema,
  response: CouponSchema,
})

export const getCouponsRedemptionsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    q: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(CouponRedemptionSchema),
})

export const postCouponsRedemptionsHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: CouponRedemptionSchema,
  response: CouponRedemptionSchema,
})

export const getCouponsRedemptionsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: CouponRedemptionSchema,
})

export const postCouponsRedemptionsIdCancelHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
})

export const getCredentialsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(CredentialSchema),
})

export const postCredentialsHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: CredentialSchema,
  response: CredentialSchema,
})

export const getCredentialsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: CredentialSchema,
})

export const putCredentialsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: CredentialSchema,
  response: CredentialSchema,
})

export const deleteCredentialsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
})

export const getCustomFieldsResourceHandler = defineHandler({
  param: z.object({
    resource: z.enum([
      'customers',
      'payment-instruments',
      'subscriptions',
      'transactions',
      'websites',
      'products',
      'plans',
      'bump-offers',
    ]),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(CustomFieldSchema).meta({ description: 'The list of custom fields.' }),
})

export const getCustomFieldsResourceNameHandler = defineHandler({
  param: z.object({
    resource: z.enum([
      'customers',
      'payment-instruments',
      'subscriptions',
      'transactions',
      'websites',
      'products',
      'plans',
      'bump-offers',
    ]),
    name: z
      .string()
      .regex(/^[\w-]+$/)
      .max(60),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: CustomFieldSchema,
})

export const putCustomFieldsResourceNameHandler = defineHandler({
  param: z.object({
    resource: z.enum([
      'customers',
      'payment-instruments',
      'subscriptions',
      'transactions',
      'websites',
      'products',
      'plans',
      'bump-offers',
    ]),
    name: z
      .string()
      .regex(/^[\w-]+$/)
      .max(60),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: CustomFieldSchema,
  response: CustomFieldSchema,
})

export const getCustomerTimelineCustomEventsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(CustomerTimelineCustomEventSchema),
})

export const postCustomerTimelineCustomEventsHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: CustomerTimelineCustomEventSchema,
  response: CustomerTimelineCustomEventSchema,
})

export const getCustomerTimelineCustomEventsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: CustomerTimelineCustomEventSchema,
})

export const getCustomerTimelineEventsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(CustomerTimelineSchema),
})

export const getCustomersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    q: z.string().exactOptional(),
    expand: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(CustomerSchema),
})

export const postCustomersHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: CustomerSchema,
  response: CustomerSchema,
})

export const getCustomersIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  query: z.object({ expand: z.string().exactOptional(), fields: z.string().exactOptional() }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: CustomerSchema,
})

export const putCustomersIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: CustomerSchema,
  response: CustomerSchema,
})

export const deleteCustomersIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  query: z.object({ targetCustomerId: z.string() }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
})

export const getCustomersIdLeadSourceHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: LeadSourceSchema,
})

export const putCustomersIdLeadSourceHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: LeadSourceSchema,
  response: LeadSourceSchema,
})

export const deleteCustomersIdLeadSourceHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
})

export const getCustomersIdTimelineHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(CustomerTimelineSchema),
})

export const postCustomersIdTimelineHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: CustomerTimelineSchema,
  response: CustomerTimelineSchema,
})

export const getCustomersIdTimelineMessageIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
    messageId: z.string(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: CustomerTimelineSchema,
})

export const deleteCustomersIdTimelineMessageIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
    messageId: z.string(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
})

export const getCustomersIdUpcomingInvoicesHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(InvoiceSchema),
})

export const postDigitalWalletsValidationHandler = defineHandler({
  json: DigitalWalletValidationSchema,
  response: DigitalWalletValidationSchema,
})

export const getDisputesHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
    expand: z.string().exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(DisputeSchema),
})

export const postDisputesHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: DisputeSchema,
  response: DisputeSchema,
})

export const getDisputesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: DisputeSchema,
})

export const putDisputesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: DisputeSchema,
  response: DisputeSchema,
})

export const getFilesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    q: z.string().exactOptional(),
    expand: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(FileSchema),
})

export const postFilesHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: z.xor([FileCreateFromInlineSchema, FileCreateFromUrlSchema]),
  response: FileSchema,
})

export const getFilesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: FileSchema,
})

export const putFilesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: FileSchema,
  response: FileSchema,
})

export const deleteFilesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
})

export const getFilesIdDownloadHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  query: z.object({
    imageSize: z
      .string()
      .regex(/^[1-9]{1}[0-9]{1,3}x[1-9]{1}[0-9]{1,3}$/)
      .meta({ examples: ['700x700'] })
      .exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.string().meta({ readOnly: true }),
})

export const getFilesIdDownloadExtensionHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
    extension: z.enum(['.png', '.jpg', '.gif']),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.string().meta({ readOnly: true }),
})

export const getInvoicesHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
    expand: z.string().exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(InvoiceSchema),
})

export const postInvoicesHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: InvoiceSchema,
  response: InvoiceSchema,
})

export const getInvoicesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  header: z.object({
    'organization-id': ResourceIdSchema.exactOptional(),
    accept: z
      .enum(['application/json', 'application/pdf'])
      .default('application/json')
      .exactOptional(),
  }),
  response: InvoiceSchema,
})

export const putInvoicesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: InvoiceSchema,
  response: InvoiceSchema,
})

export const postInvoicesIdAbandonHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: InvoiceSchema,
})

export const postInvoicesIdIssueHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: InvoiceIssueSchema,
  response: InvoiceSchema,
})

export const getInvoicesIdItemsHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    expand: z.string().exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(InvoiceItemSchema),
})

export const postInvoicesIdItemsHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: InvoiceItemSchema,
  response: InvoiceItemSchema,
})

export const postInvoicesIdRecalculateHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: InvoiceSchema,
})

export const postInvoicesIdReissueHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: InvoiceReissueSchema,
  response: InvoiceSchema,
})

export const getInvoicesIdTimelineHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(InvoiceTimelineSchema),
})

export const postInvoicesIdTimelineHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: InvoiceTimelineSchema,
  response: InvoiceTimelineSchema,
})

export const getInvoicesIdTimelineMessageIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
    messageId: z.string(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: InvoiceTimelineSchema,
})

export const deleteInvoicesIdTimelineMessageIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
    messageId: z.string(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
})

export const postInvoicesIdTransactionHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: InvoiceTransactionSchema,
  response: InvoiceSchema,
})

export const getInvoicesIdTransactionAllocationsHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(InvoiceTransactionAllocationSchema),
})

export const postInvoicesIdVoidHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: InvoiceSchema,
})

export const getKycDocumentsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(KycDocument2Schema),
})

export const postKycDocumentsHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: KycDocument2Schema,
  response: KycDocument2Schema,
})

export const getKycDocumentsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: KycDocument2Schema,
})

export const putKycDocumentsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: KycDocument2Schema,
  response: KycDocument2Schema,
})

export const postKycDocumentsIdAcceptanceHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: KycDocument2Schema,
})

export const postKycDocumentsIdMatchesHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: z.union([IdentityMatchesSchema, AddressMatchesSchema]),
})

export const postKycDocumentsIdRejectionHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: KycDocumentRejectionSchema,
  response: KycDocument2Schema,
})

export const postKycDocumentsIdReviewHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: KycDocument2Schema,
})

export const getKycRequestsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(KycRequestSchema),
})

export const postKycRequestsHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: KycRequestSchema,
  response: KycRequestSchema,
})

export const getKycRequestsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: KycRequestSchema,
})

export const deleteKycRequestsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
})

export const patchKycRequestsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: z.intersection(
    z.object({ customerId: z.any().meta({ readOnly: true }).exactOptional() }),
    KycRequestSchema,
  ),
  response: KycRequestSchema,
})

export const getPasswordTokensHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(ResetPasswordTokenSchema),
})

export const postPasswordTokensHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: ResetPasswordTokenSchema,
  response: ResetPasswordTokenSchema,
})

export const getPasswordTokensIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: ResetPasswordTokenSchema,
})

export const deletePasswordTokensIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
})

export const getPaymentCardsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
    expand: z.string().exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(PaymentCardSchema),
})

export const postPaymentCardsHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: z.xor([PaymentCardCreateTokenSchema, PaymentCardCreatePlainSchema]),
  response: PaymentCardSchema,
})

export const getPaymentCardsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: PaymentCardSchema,
})

export const putPaymentCardsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: z.xor([PaymentCardCreateTokenSchema, PaymentCardCreatePlainSchema]),
  response: PaymentCardSchema,
})

export const patchPaymentCardsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: PaymentCardUpdatePlainSchema,
  response: PaymentCardSchema,
})

export const postPaymentCardsIdDeactivationHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: PaymentCardSchema,
})

export const getPaymentInstrumentsHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
    expand: z.string().exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(PaymentInstrument2Schema),
})

export const postPaymentInstrumentsHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: z.union([
    PaymentInstrumentCreateTokenSchema,
    PaymentCardCreatePlainSchema,
    BankAccountCreatePlainSchema,
    PayPalAccountSchema,
  ]),
  response: PaymentInstrument2Schema,
})

export const getPaymentInstrumentsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: PaymentInstrument2Schema,
})

export const patchPaymentInstrumentsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: z.xor([
    PaymentInstrumentUpdateTokenSchema,
    PaymentCardUpdatePlainSchema,
    BankAccountUpdatePlainSchema,
  ]),
  response: PaymentInstrument2Schema,
})

export const postPaymentInstrumentsIdDeactivationHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: PaymentInstrument2Schema,
})

export const postPayoutsHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: PayoutRequestSchema,
  response: TransactionSchema,
})

export const getPaypalAccountsHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
    expand: z.string().exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(PayPalAccountSchema),
})

export const postPaypalAccountsHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: PayPalAccountSchema,
  response: PayPalAccountSchema,
})

export const getPaypalAccountsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: PayPalAccountSchema,
})

export const putPaypalAccountsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: PayPalAccountSchema,
  response: PayPalAccountSchema,
})

export const postPaypalAccountsIdDeactivationHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: PayPalAccountSchema,
})

export const getPlansHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(PlanSchema),
})

export const postPlansHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: PlanSchema,
  response: PlanSchema,
})

export const getPlansIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: PlanSchema,
})

export const putPlansIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: PlanSchema,
  response: PlanSchema,
})

export const deletePlansIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
})

export const getProductsHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(ProductSchema),
})

export const postProductsHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: ProductSchema,
  response: ProductSchema,
})

export const getProductsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: ProductSchema,
})

export const putProductsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: ProductSchema,
  response: ProductSchema,
})

export const deleteProductsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
})

export const postReadyToPayHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: CoreReadyToPaySchema,
  response: ReadyToPayMethodsSchema,
})

export const getSearchHandler = defineHandler({
  query: z.object({
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(SearchSchema),
})

export const getShippingZonesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(ShippingZoneSchema),
})

export const postShippingZonesHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: ShippingZoneSchema,
  response: ShippingZoneSchema,
})

export const getShippingZonesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: ShippingZoneSchema,
})

export const putShippingZonesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: ShippingZoneSchema,
  response: ShippingZoneSchema,
})

export const deleteShippingZonesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
})

export const getSubscriptionCancellationsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(SubscriptionCancellationSchema),
})

export const postSubscriptionCancellationsHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: SubscriptionCancellationSchema,
  response: SubscriptionCancellationSchema,
})

export const getSubscriptionCancellationsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: SubscriptionCancellationSchema,
})

export const putSubscriptionCancellationsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: SubscriptionCancellationSchema,
  response: SubscriptionCancellationSchema,
})

export const deleteSubscriptionCancellationsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
})

export const getSubscriptionReactivationsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(SubscriptionReactivationSchema),
})

export const postSubscriptionReactivationsHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: SubscriptionReactivationSchema,
  response: SubscriptionReactivationSchema,
})

export const getSubscriptionReactivationsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: SubscriptionReactivationSchema,
})

export const getSubscriptionsHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
    expand: z.string().exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(SubscriptionSchema),
})

export const postSubscriptionsHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: SubscriptionSchema,
  response: SubscriptionSchema,
})

export const getSubscriptionsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: SubscriptionSchema,
})

export const putSubscriptionsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: SubscriptionSchema,
  response: SubscriptionSchema,
})

export const postSubscriptionsIdChangeItemsHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: SubscriptionChangeSchema,
  response: SubscriptionSchema,
})

export const postSubscriptionsIdInterimInvoiceHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: SubscriptionInvoiceSchema,
  response: InvoiceSchema,
})

export const getSubscriptionsIdTimelineHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(OrderTimelineSchema),
})

export const postSubscriptionsIdTimelineHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: OrderTimelineSchema,
  response: OrderTimelineSchema,
})

export const getSubscriptionsIdTimelineMessageIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
    messageId: z.string(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: OrderTimelineSchema,
})

export const deleteSubscriptionsIdTimelineMessageIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
    messageId: z.string(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
})

export const getSubscriptionsIdUpcomingInvoicesHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(InvoiceSchema),
})

export const postSubscriptionsIdUpcomingInvoicesInvoiceIdIssueHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
    invoiceId: z.string(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: InvoiceIssueSchema,
  response: InvoiceSchema,
})

export const getTagsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    q: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(TagSchema),
})

export const postTagsHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: TagSchema,
  response: TagSchema,
})

export const getTagsTagHandler = defineHandler({
  param: z.object({ tag: z.string().regex(/^[@~\-\.\w\s]+$/) }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: TagSchema,
})

export const deleteTagsTagHandler = defineHandler({
  param: z.object({ tag: z.string().regex(/^[@~\-\.\w\s]+$/) }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
})

export const patchTagsTagHandler = defineHandler({
  param: z.object({ tag: z.string().regex(/^[@~\-\.\w\s]+$/) }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: TagSchema,
  response: TagSchema,
})

export const postTagsTagCustomersHandler = defineHandler({
  param: z.object({ tag: z.string().regex(/^[@~\-\.\w\s]+$/) }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: z.object({
    customerIds: z
      .array(z.string())
      .min(1)
      .max(1000)
      .meta({ description: 'The list of customer IDs.' }),
  }),
})

export const deleteTagsTagCustomersHandler = defineHandler({
  param: z.object({ tag: z.string().regex(/^[@~\-\.\w\s]+$/) }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: z.object({
    customerIds: z
      .array(z.string())
      .min(1)
      .max(1000)
      .meta({ description: 'The list of customer IDs.' }),
  }),
})

export const postTagsTagCustomersCustomerIdHandler = defineHandler({
  param: z.object({
    tag: z.string().regex(/^[@~\-\.\w\s]+$/),
    customerId: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
})

export const deleteTagsTagCustomersCustomerIdHandler = defineHandler({
  param: z.object({
    tag: z.string().regex(/^[@~\-\.\w\s]+$/),
    customerId: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
})

export const getTokensHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(CompositeTokenSchema),
})

export const postTokensHandler = defineHandler({
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: CompositeTokenSchema,
  response: CompositeTokenSchema,
})

export const getTokensTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: CompositeTokenSchema,
})

export const getTransactionsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    q: z.string().exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    expand: z.string().exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(TransactionSchema),
})

export const postTransactionsHandler = defineHandler({
  query: z.object({ expand: z.string().exactOptional() }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: TransactionRequestSchema,
  response: TransactionSchema,
})

export const getTransactionsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  query: z.object({ expand: z.string().exactOptional() }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: TransactionSchema,
})

export const patchTransactionsIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: z.object({ customFields: ResourceCustomFieldsSchema.exactOptional() }),
  response: TransactionSchema,
})

export const postTransactionsIdQueryHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: TransactionQuerySchema,
})

export const postTransactionsIdRefundHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: TransactionRefundSchema,
  response: TransactionSchema,
})

export const getTransactionsIdTimelineHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: z.array(TransactionTimelineSchema),
})

export const postTransactionsIdTimelineHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: TransactionTimelineSchema,
  response: TransactionTimelineSchema,
})

export const getTransactionsIdTimelineMessageIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
    messageId: z.string(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  response: TransactionTimelineSchema,
})

export const deleteTransactionsIdTimelineMessageIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
    messageId: z.string(),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
})

export const postTransactionsIdUpdateHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[@~\-\.\w]+$/)
      .max(50),
  }),
  header: z.object({ 'organization-id': ResourceIdSchema.exactOptional() }),
  json: TransactionUpdateSchema,
  response: TransactionSchema,
})
