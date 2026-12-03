import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const LinkSchema = Type.Object(
  { href: Type.String({ description: 'The link URL.' }) },
  { ref: 'Link' },
)

export type Link = Static<typeof LinkSchema>

export const SelfLinkSchema = LinkSchema

export type SelfLink = Static<typeof SelfLinkSchema>

export const OnBoardingUrlLinkSchema = LinkSchema

export type OnBoardingUrlLink = Static<typeof OnBoardingUrlLinkSchema>

export const DynamicIpnLinkSchema = LinkSchema

export type DynamicIpnLink = Static<typeof DynamicIpnLinkSchema>

export const StaticIpnLinkSchema = LinkSchema

export type StaticIpnLink = Static<typeof StaticIpnLinkSchema>

export const AcquirerNameSchema = Type.Union(
  [
    Type.Literal('Adyen'),
    Type.Literal('Alipay'),
    Type.Literal('AIB'),
    Type.Literal('Airpay'),
    Type.Literal('ApcoPay'),
    Type.Literal('AsiaPaymentGateway'),
    Type.Literal('AstroPay Card'),
    Type.Literal('Ipay Options'),
    Type.Literal('B+S'),
    Type.Literal('Bambora'),
    Type.Literal('BitPay'),
    Type.Literal('Bank of America'),
    Type.Literal('Bank of Moscow'),
    Type.Literal('Bank of Rebilly'),
    Type.Literal('Bank One'),
    Type.Literal('BMO Harris Bank'),
    Type.Literal('Borgun'),
    Type.Literal('BraintreePayments'),
    Type.Literal('Cardknox'),
    Type.Literal('CASHlib'),
    Type.Literal('CashToCode'),
    Type.Literal('Catalunya Caixa'),
    Type.Literal('CCAvenue'),
    Type.Literal('Chase'),
    Type.Literal('ChinaUnionPay'),
    Type.Literal('CIM'),
    Type.Literal('Circle'),
    Type.Literal('Citadel'),
    Type.Literal('Clearhaus'),
    Type.Literal('CODVoucher'),
    Type.Literal('CoinPayments'),
    Type.Literal('Conekta'),
    Type.Literal('Coppr'),
    Type.Literal('Credorax'),
    Type.Literal('Cryptonator'),
    Type.Literal('CyberSource'),
    Type.Literal('dLocal'),
    Type.Literal('Dragonphoenix'),
    Type.Literal('EBANX'),
    Type.Literal('ecoPayz'),
    Type.Literal('EcorePay'),
    Type.Literal('Elavon'),
    Type.Literal('EMS'),
    Type.Literal('EPG'),
    Type.Literal('Euteller'),
    Type.Literal('eZeeWallet'),
    Type.Literal('ezyEFT'),
    Type.Literal('Fifth Third Bank'),
    Type.Literal('Finrax'),
    Type.Literal('First Data Buypass'),
    Type.Literal('First Data Nashville'),
    Type.Literal('First Data North'),
    Type.Literal('First Data Omaha'),
    Type.Literal('FinTecSystems'),
    Type.Literal('Flexepin'),
    Type.Literal('Forte'),
    Type.Literal('FundSend'),
    Type.Literal('Gigadat'),
    Type.Literal('Global East'),
    Type.Literal('Gooney'),
    Type.Literal('Gpaysafe'),
    Type.Literal('Heartland'),
    Type.Literal('HiPay'),
    Type.Literal('HSBC'),
    Type.Literal('iCanPay'),
    Type.Literal('ICEPAY'),
    Type.Literal('iCheque'),
    Type.Literal('Ilixium'),
    Type.Literal('Ingenico'),
    Type.Literal('INOVAPAY'),
    Type.Literal('Intuit'),
    Type.Literal('Jeton'),
    Type.Literal('Khelocard'),
    Type.Literal('Konnektive'),
    Type.Literal('loonie'),
    Type.Literal('LPG'),
    Type.Literal('Masapay'),
    Type.Literal('Merrick'),
    Type.Literal('Mission Valley Bank'),
    Type.Literal('MiFinity'),
    Type.Literal('Moneris'),
    Type.Literal('MuchBetter'),
    Type.Literal('MyFatoorah'),
    Type.Literal('NATWEST'),
    Type.Literal('Neosurf'),
    Type.Literal('Netbanking'),
    Type.Literal('Neteller'),
    Type.Literal('NinjaWallet'),
    Type.Literal('NMI'),
    Type.Literal('NuaPay'),
    Type.Literal('OchaPay'),
    Type.Literal('Onlineueberweisen'),
    Type.Literal('OnRamp'),
    Type.Literal('Other'),
    Type.Literal('Panamerican'),
    Type.Literal('Panda Bank'),
    Type.Literal('Paramount'),
    Type.Literal('ParamountEft'),
    Type.Literal('ParamountInterac'),
    Type.Literal('Pay4fun'),
    Type.Literal('PayCash'),
    Type.Literal('PayClub'),
    Type.Literal('PaymentAsia'),
    Type.Literal('PaymenTechnologies'),
    Type.Literal('PaymentsOS'),
    Type.Literal('Paymero'),
    Type.Literal('Paynetics'),
    Type.Literal('PayPal'),
    Type.Literal('Payr'),
    Type.Literal('PayTabs'),
    Type.Literal('PayULatam'),
    Type.Literal('Payvision'),
    Type.Literal('Piastrix'),
    Type.Literal('Peoples Trust Company'),
    Type.Literal('PostFinance'),
    Type.Literal('Privatbank'),
    Type.Literal('Prosa'),
    Type.Literal('QQPay'),
    Type.Literal('Rapyd'),
    Type.Literal('RBC'),
    Type.Literal('RBS WorldPay'),
    Type.Literal('RealTime'),
    Type.Literal('Rotessa'),
    Type.Literal('SaltarPay'),
    Type.Literal('SecureTrading'),
    Type.Literal('SecurionPay'),
    Type.Literal('Skrill'),
    Type.Literal('SmartInvoice'),
    Type.Literal('SMSVoucher'),
    Type.Literal('Sofort'),
    Type.Literal('SparkPay'),
    Type.Literal('State Bank of Mauritius'),
    Type.Literal('Stripe'),
    Type.Literal('TBI'),
    Type.Literal('TestProcessor'),
    Type.Literal('ToditoCash'),
    Type.Literal('Trustly'),
    Type.Literal('TrustPay'),
    Type.Literal('TrustsPay'),
    Type.Literal('TSYS'),
    Type.Literal('TWINT'),
    Type.Literal('UPayCard'),
    Type.Literal('Vantiv'),
    Type.Literal('VCreditos'),
    Type.Literal('VoicePay'),
    Type.Literal('Wallet88'),
    Type.Literal('WeChat Pay'),
    Type.Literal('Wells Fargo'),
    Type.Literal('Wing Hang Bank'),
    Type.Literal('Wirecard'),
    Type.Literal('WorldPay'),
    Type.Literal('XPay'),
    Type.Literal('Zimpler'),
    Type.Literal('Zotapay'),
  ],
  { ref: 'AcquirerName', description: 'The acquirer name.' },
)

export type AcquirerName = Static<typeof AcquirerNameSchema>

export const ServerTimestampSchema = Type.String({
  ref: 'ServerTimestamp',
  format: 'date-time',
  description: 'Read-only timestamp, automatically assigned on back-end.',
  readOnly: true,
})

export type ServerTimestamp = Static<typeof ServerTimestampSchema>

export const DigitalWalletsSchema = Type.Object(
  {
    applePay: Type.Optional(
      Type.Object(
        {
          isEnabled: Type.Optional(
            Type.Boolean({ description: 'Set true if Apple Pay is enabled.', default: false }),
          ),
        },
        { description: 'The Apple Pay digital wallet configuration. Skip if not using Apple Pay.' },
      ),
    ),
    googlePay: Type.Optional(
      Type.Object(
        {
          isEnabled: Type.Optional(
            Type.Boolean({ description: 'Set true if Google Pay is enabled.', default: false }),
          ),
          merchantName: Type.Optional(
            Type.String({
              description: 'The merchant name in Google Pay. Leave blank if using FramePay.',
              examples: ['Test Merchant'],
            }),
          ),
          merchantOrigin: Type.Optional(
            Type.String({
              description:
                'The merchant origin in Google Pay. The fully qualified domain name. Leave blank if using FramePay.',
              examples: ['www.example.com'],
            }),
          ),
        },
        {
          description:
            'The Google Pay™ digital wallet configuration. Skip if not using Google Pay™.',
        },
      ),
    ),
  },
  { ref: 'DigitalWallets', description: 'Configure which digital wallets are enabled.' },
)

export type DigitalWallets = Static<typeof DigitalWalletsSchema>

export const GatewayNameSchema = Type.Union(
  [
    Type.Literal('A1Gateway'),
    Type.Literal('Adyen'),
    Type.Literal('Airpay'),
    Type.Literal('AmexVPC'),
    Type.Literal('ApcoPay'),
    Type.Literal('AsiaPaymentGateway'),
    Type.Literal('AstroPayCard'),
    Type.Literal('AuthorizeNet'),
    Type.Literal('Bambora'),
    Type.Literal('BitPay'),
    Type.Literal('BlueSnap'),
    Type.Literal('BraintreePayments'),
    Type.Literal('Cardknox'),
    Type.Literal('Cashflows'),
    Type.Literal('CASHlib'),
    Type.Literal('CashToCode'),
    Type.Literal('CauriPayment'),
    Type.Literal('Cayan'),
    Type.Literal('CCAvenue'),
    Type.Literal('Chase'),
    Type.Literal('Circle'),
    Type.Literal('Citadel'),
    Type.Literal('Clearhaus'),
    Type.Literal('CODVoucher'),
    Type.Literal('CoinPayments'),
    Type.Literal('Conekta'),
    Type.Literal('Coppr'),
    Type.Literal('Credorax'),
    Type.Literal('Cryptonator'),
    Type.Literal('CyberSource'),
    Type.Literal('DataCash'),
    Type.Literal('Dengi'),
    Type.Literal('Dragonphoenix'),
    Type.Literal('Directa24'),
    Type.Literal('dLocal'),
    Type.Literal('EBANX'),
    Type.Literal('ecoPayz'),
    Type.Literal('EcorePay'),
    Type.Literal('Elavon'),
    Type.Literal('Euteller'),
    Type.Literal('eMerchantPay'),
    Type.Literal('EMS'),
    Type.Literal('EPG'),
    Type.Literal('EPro'),
    Type.Literal('eZeeWallet'),
    Type.Literal('ezyEFT'),
    Type.Literal('Finrax'),
    Type.Literal('Flexepin'),
    Type.Literal('FinTecSystems'),
    Type.Literal('FundSend'),
    Type.Literal('Forte'),
    Type.Literal('GET'),
    Type.Literal('Gigadat'),
    Type.Literal('GlobalOnePay'),
    Type.Literal('Gooney'),
    Type.Literal('Gpaysafe'),
    Type.Literal('Greenbox'),
    Type.Literal('HiPay'),
    Type.Literal('iCanPay'),
    Type.Literal('ICEPAY'),
    Type.Literal('iCheque'),
    Type.Literal('iDebit'),
    Type.Literal('Ilixium'),
    Type.Literal('Ingenico'),
    Type.Literal('INOVAPAY'),
    Type.Literal('Inovio'),
    Type.Literal('Intuit'),
    Type.Literal('InstaDebit'),
    Type.Literal('IpayOptions'),
    Type.Literal('JetPay'),
    Type.Literal('Jeton'),
    Type.Literal('Khelocard'),
    Type.Literal('Konnektive'),
    Type.Literal('loonie'),
    Type.Literal('LPG'),
    Type.Literal('MiFinity'),
    Type.Literal('Moneris'),
    Type.Literal('MtaPay'),
    Type.Literal('MuchBetter'),
    Type.Literal('MyFatoorah'),
    Type.Literal('Neosurf'),
    Type.Literal('Netbanking'),
    Type.Literal('Neteller'),
    Type.Literal('NGenius'),
    Type.Literal('NinjaWallet'),
    Type.Literal('NMI'),
    Type.Literal('NuaPay'),
    Type.Literal('OchaPay'),
    Type.Literal('Onlineueberweisen'),
    Type.Literal('OnRamp'),
    Type.Literal('Pagsmile'),
    Type.Literal('Panamerican'),
    Type.Literal('ParamountEft'),
    Type.Literal('ParamountInterac'),
    Type.Literal('PandaGateway'),
    Type.Literal('Pay4Fun'),
    Type.Literal('PayCash'),
    Type.Literal('PayClub'),
    Type.Literal('Payeezy'),
    Type.Literal('Payflow'),
    Type.Literal('PaymentAsia'),
    Type.Literal('PaymenTechnologies'),
    Type.Literal('PaymentsOS'),
    Type.Literal('Paymero'),
    Type.Literal('PayPal'),
    Type.Literal('Payr'),
    Type.Literal('Paysafe'),
    Type.Literal('Paysafecash'),
    Type.Literal('PayTabs'),
    Type.Literal('PayULatam'),
    Type.Literal('Payvision'),
    Type.Literal('Piastrix'),
    Type.Literal('Plugnpay'),
    Type.Literal('PostFinance'),
    Type.Literal('Prosa'),
    Type.Literal('Rapyd'),
    Type.Literal('Realex'),
    Type.Literal('Realtime'),
    Type.Literal('Redsys'),
    Type.Literal('Rotessa'),
    Type.Literal('RPN'),
    Type.Literal('SaltarPay'),
    Type.Literal('Sagepay'),
    Type.Literal('SeamlessChex'),
    Type.Literal('SecureTrading'),
    Type.Literal('SecurionPay'),
    Type.Literal('Skrill'),
    Type.Literal('SmartInvoice'),
    Type.Literal('SMSVoucher'),
    Type.Literal('Sofort'),
    Type.Literal('SparkPay'),
    Type.Literal('StaticGateway'),
    Type.Literal('Stripe'),
    Type.Literal('TestProcessor'),
    Type.Literal('ToditoCash'),
    Type.Literal('TrustPay'),
    Type.Literal('TrustsPay'),
    Type.Literal('Trustly'),
    Type.Literal('TWINT'),
    Type.Literal('UPayCard'),
    Type.Literal('USAePay'),
    Type.Literal('VantivLitle'),
    Type.Literal('vegaaH'),
    Type.Literal('VCreditos'),
    Type.Literal('Wallet88'),
    Type.Literal('Walpay'),
    Type.Literal('Wirecard'),
    Type.Literal('WorldlineAtosFrankfurt'),
    Type.Literal('Worldpay'),
    Type.Literal('XPay'),
    Type.Literal('Zimpler'),
    Type.Literal('Zotapay'),
  ],
  { ref: 'GatewayName', description: 'The payment gateway name.' },
)

export type GatewayName = Static<typeof GatewayNameSchema>

export const ResourceIdSchema = Type.String({
  ref: 'ResourceId',
  maxLength: 50,
  description: 'The resource ID. Defaults to UUID v4.',
  examples: ['4f6cf35x-2c4y-483z-a0a9-158621f77a21'],
})

export type ResourceId = Static<typeof ResourceIdSchema>

export const PaymentMethodSchema = Type.Union(
  [
    Type.Literal('payment-card'),
    Type.Literal('ach'),
    Type.Literal('cash'),
    Type.Literal('check'),
    Type.Literal('paypal'),
    Type.Literal('AdvCash'),
    Type.Literal('Airpay'),
    Type.Literal('Alfa-click'),
    Type.Literal('Alipay'),
    Type.Literal('Apple Pay'),
    Type.Literal('AstroPay Card'),
    Type.Literal('AstroPay-GO'),
    Type.Literal('bank-transfer'),
    Type.Literal('bank-transfer-2'),
    Type.Literal('bank-transfer-3'),
    Type.Literal('bank-transfer-4'),
    Type.Literal('bank-transfer-5'),
    Type.Literal('bank-transfer-6'),
    Type.Literal('bank-transfer-7'),
    Type.Literal('bank-transfer-8'),
    Type.Literal('bank-transfer-9'),
    Type.Literal('Beeline'),
    Type.Literal('Belfius-direct-net'),
    Type.Literal('bitcoin'),
    Type.Literal('Boleto'),
    Type.Literal('Boleto-2'),
    Type.Literal('Boleto-3'),
    Type.Literal('cash-deposit'),
    Type.Literal('CASHlib'),
    Type.Literal('CashToCode'),
    Type.Literal('CCAvenue'),
    Type.Literal('China UnionPay'),
    Type.Literal('CODVoucher'),
    Type.Literal('Conekta-oxxo'),
    Type.Literal('Conekta-spei'),
    Type.Literal('cryptocurrency'),
    Type.Literal('Cupon-de-pagos'),
    Type.Literal('CyberSource'),
    Type.Literal('domestic-cards'),
    Type.Literal('echeck'),
    Type.Literal('ecoPayz'),
    Type.Literal('ecoVoucher'),
    Type.Literal('EPS'),
    Type.Literal('ePay.bg'),
    Type.Literal('Ethereum'),
    Type.Literal('e-wallet'),
    Type.Literal('ezyEFT'),
    Type.Literal('eZeeWallet'),
    Type.Literal('Flexepin'),
    Type.Literal('Giropay'),
    Type.Literal('Google Pay'),
    Type.Literal('Gpaysafe'),
    Type.Literal('iDebit'),
    Type.Literal('iDEAL'),
    Type.Literal('ING-homepay'),
    Type.Literal('INOVAPAY-pin'),
    Type.Literal('INOVAPAY-wallet'),
    Type.Literal('InstaDebit'),
    Type.Literal('instant-bank-transfer'),
    Type.Literal('Interac-online'),
    Type.Literal('Interac-eTransfer'),
    Type.Literal('Interac-express-connect'),
    Type.Literal('Interac'),
    Type.Literal('invoice'),
    Type.Literal('iWallet'),
    Type.Literal('Jeton'),
    Type.Literal('jpay'),
    Type.Literal('Khelocard'),
    Type.Literal('Klarna'),
    Type.Literal('Litecoin'),
    Type.Literal('loonie'),
    Type.Literal('LPG-online'),
    Type.Literal('LPG-payment-card'),
    Type.Literal('Megafon'),
    Type.Literal('MiFinity-eWallet'),
    Type.Literal('miscellaneous'),
    Type.Literal('Bancontact'),
    Type.Literal('MTS'),
    Type.Literal('MuchBetter'),
    Type.Literal('MyFatoorah'),
    Type.Literal('Neosurf'),
    Type.Literal('Netbanking'),
    Type.Literal('Neteller'),
    Type.Literal('Nordea-Solo'),
    Type.Literal('OchaPay'),
    Type.Literal('online-bank-transfer'),
    Type.Literal('Onlineueberweisen'),
    Type.Literal('oriental-wallet'),
    Type.Literal('OXXO'),
    Type.Literal('Pagsmile-lottery'),
    Type.Literal('Pagsmile-deposit-express'),
    Type.Literal('PayCash'),
    Type.Literal('Payeer'),
    Type.Literal('PaymentAsia-crypto'),
    Type.Literal('Paysafecard'),
    Type.Literal('PayTabs'),
    Type.Literal('Pay4Fun'),
    Type.Literal('Paymero'),
    Type.Literal('Paymero-QR'),
    Type.Literal('PayULatam'),
    Type.Literal('Perfect-money'),
    Type.Literal('Piastrix'),
    Type.Literal('PIX'),
    Type.Literal('PinPay'),
    Type.Literal('phone'),
    Type.Literal('PhonePe'),
    Type.Literal('POLi'),
    Type.Literal('PostFinance-card'),
    Type.Literal('PostFinance-e-finance'),
    Type.Literal('Przelewy24'),
    Type.Literal('QIWI'),
    Type.Literal('QQPay'),
    Type.Literal('Resurs'),
    Type.Literal('SEPA'),
    Type.Literal('Siirto'),
    Type.Literal('Skrill'),
    Type.Literal('Skrill Rapid Transfer'),
    Type.Literal('SMSVoucher'),
    Type.Literal('Sofort'),
    Type.Literal('SparkPay'),
    Type.Literal('swift-dbt'),
    Type.Literal('Tele2'),
    Type.Literal('Terminaly-RF'),
    Type.Literal('Tether'),
    Type.Literal('ToditoCash-card'),
    Type.Literal('Trustly'),
    Type.Literal('TWINT'),
    Type.Literal('UniCrypt'),
    Type.Literal('UPayCard'),
    Type.Literal('UPI'),
    Type.Literal('VCreditos'),
    Type.Literal('VenusPoint'),
    Type.Literal('voucher'),
    Type.Literal('voucher-2'),
    Type.Literal('voucher-3'),
    Type.Literal('voucher-4'),
    Type.Literal('Webmoney'),
    Type.Literal('Webpay'),
    Type.Literal('Webpay-2'),
    Type.Literal('Webpay Card'),
    Type.Literal('WeChat Pay'),
    Type.Literal('XPay-P2P'),
    Type.Literal('XPay-QR'),
    Type.Literal('Yandex-money'),
    Type.Literal('Zotapay'),
    Type.Literal('Zimpler'),
  ],
  { ref: 'PaymentMethod', description: 'The payment method.' },
)

export type PaymentMethod = Static<typeof PaymentMethodSchema>

export const PaymentCardBrandSchema = Type.Union(
  [
    Type.Literal('Visa'),
    Type.Literal('MasterCard'),
    Type.Literal('American Express'),
    Type.Literal('Discover'),
    Type.Literal('Maestro'),
    Type.Literal('Solo'),
    Type.Literal('Electron'),
    Type.Literal('JCB'),
    Type.Literal('Voyager'),
    Type.Literal('Diners Club'),
    Type.Literal('Switch'),
    Type.Literal('Laser'),
    Type.Literal('China UnionPay'),
    Type.Literal('AstroPay Card'),
  ],
  { ref: 'PaymentCardBrand', description: 'Payment Card brand.' },
)

export type PaymentCardBrand = Static<typeof PaymentCardBrandSchema>

export const GatewayAccountSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(
        Type.Union([
          SelfLinkSchema,
          OnBoardingUrlLinkSchema,
          DynamicIpnLinkSchema,
          StaticIpnLinkSchema,
        ]),
        { minItems: 1, description: 'The links related to resource.', readOnly: true },
      ),
    ),
    acceptedCurrencies: Type.Array(Type.String(), {
      description: 'Accepted currencies (array of the currency three letter codes).',
    }),
    acquirerName: Type.Optional(Type.Intersect([AcquirerNameSchema], { default: 'Other' })),
    additionalFilters: Type.Optional(
      Type.String({
        description:
          "The additional filters are used to determine whether the gateway account can be selected for the transaction to be processed.\nFor example, the filter may put a maximum amount value. If the transaction is above that amount, this gateway account wouldn't be used.\nThis follows our standard filter format.\n",
        examples: ['amount:1..100;bin:411111,444433'],
      }),
    ),
    approvalWindowTtl: Type.Optional(
      Type.Integer({
        minimum: 300,
        maximum: 16777215,
        description:
          'The time window (in seconds) allotted for approving an offsite transaction before it is automatically `abandoned`.',
        default: 3600,
      }),
    ),
    cityField: Type.Optional(
      Type.String({
        description: "The gateway account's city field (also known as line 2 descriptor).",
      }),
    ),
    createdTime: Type.Optional(ServerTimestampSchema),
    dccForceCurrency: Type.Optional(
      Type.String({
        description:
          'Force dynamic currency conversion to the specified currency on each sale.\nLeave it empty to disable force DCC.\n',
      }),
    ),
    dccMarkup: Type.Optional(
      Type.Integer({
        minimum: -10000,
        maximum: 10000,
        description: 'Dynamic currency conversion markup in basis points.',
      }),
    ),
    descriptor: Type.Optional(Type.String({ description: "The gateway account's descriptor." })),
    digitalWallets: Type.Optional(DigitalWalletsSchema),
    dynamicDescriptor: Type.Optional(
      Type.Boolean({
        description: 'True, if Gateway Account allows dynamic descriptor.',
        default: false,
      }),
    ),
    excludedDccQuoteCurrencies: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Excluded Dynamic Currency Conversion Quote Currencies.',
      }),
    ),
    gatewayName: GatewayNameSchema,
    id: Type.Optional(ResourceIdSchema),
    isDown: Type.Optional(
      Type.Boolean({
        description: 'True if gateway is currently in downtime period.',
        readOnly: true,
      }),
    ),
    merchantCategoryCode: Type.Optional(
      Type.String({
        pattern: '^[0-9]{4}$',
        description: "The gateway account's merchant category code.",
        default: '0000',
      }),
    ),
    method: PaymentMethodSchema,
    monthlyLimit: Type.Optional(Type.Number({ minimum: 0, description: 'Monthly Limit.' })),
    organizationId: Type.Optional(ResourceIdSchema),
    paymentCardSchemes: Type.Optional(
      Type.Array(PaymentCardBrandSchema, { description: 'Accepted payment card brands.' }),
    ),
    reconciliationWindowEnabled: Type.Optional(
      Type.Boolean({
        description:
          'If a transaction is not reconciled within the `reconciliationWindowTtl` time, then the transaction is marked as `abandoned`.',
        default: false,
      }),
    ),
    reconciliationWindowTtl: Type.Optional(
      Type.Integer({
        minimum: 300,
        maximum: 16777215,
        description:
          'The time window (in seconds) allotted for a reconciliation to occur. If it is not reconciled in that time, then the transaction is marked as `abandoned`.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('active'),
          Type.Literal('inactive'),
          Type.Literal('pending'),
          Type.Literal('closed'),
        ],
        { description: "The gateway account's status.", readOnly: true },
      ),
    ),
    sticky: Type.Optional(
      Type.Boolean({
        description:
          'Customer\'s payment instrument will "stick" to the gateway account for future transactions when enabled.',
        default: true,
      }),
    ),
    threeDSecure: Type.Optional(
      Type.Boolean({ description: 'True, if Gateway Account allows 3DSecure.', default: false }),
    ),
    timeout: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 10,
          maximum: 120,
          description: 'Gateway Account request timeout in seconds.',
        }),
        Type.Null(),
      ]),
    ),
    token: Type.Optional(
      Type.String({
        description: 'Gateway Account token.',
        examples: ['TwiX3f92k4AiBE27BzTbQ38hHjicBz_w'],
        readOnly: true,
      }),
    ),
    updatedTime: Type.Optional(ServerTimestampSchema),
  },
  { ref: 'GatewayAccount' },
)

export type GatewayAccount = Static<typeof GatewayAccountSchema>

export const ThreeDSecureServerNameSchema = Type.Union(
  [
    Type.Literal('Payvision3dsServer'),
    Type.Literal('Wirecard3dsServer'),
    Type.Literal('Ilixium3dsServer'),
    Type.Literal('DataCash3dsServer'),
    Type.Literal('Paysafe3dsServer'),
    Type.Literal('Ingenico3dsServer'),
    Type.Literal('CardinalCommerce3dsServer'),
    Type.Literal('Paay3dsServer'),
    Type.Literal('Panamerican3dsServer'),
    Type.Literal('eMerchantPay3dsServer'),
    Type.Literal('SecureTrading3dsServer'),
    Type.Literal('Clearhaus3dsServer'),
    Type.Literal('Other'),
    Type.Literal('ThreeDSecureIO3dsServer'),
    Type.Literal('WorldlineAtosFrankfurt3dsServer'),
    Type.Literal('Piastrix3dsServer'),
    Type.Literal('NGenius3dsServer'),
    Type.Literal('Stripe3dsServer'),
  ],
  { ref: 'ThreeDSecureServerName', description: 'The Merchant plug-in Name.' },
)

export type ThreeDSecureServerName = Static<typeof ThreeDSecureServerNameSchema>

export const A1Gateway3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'A1Gateway3dsServers', description: 'A1Gateway 3DS Servers.' },
)

export type A1Gateway3dsServers = Static<typeof A1Gateway3dsServersSchema>

export const A1GatewaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          accountId: Type.String({ description: 'A1Gateway account ID.' }),
          password: Type.String({ description: 'A1Gateway password.' }),
        },
        { description: 'A1Gateway credentials object.' },
      ),
      threeDSecureServer: Type.Optional(A1Gateway3dsServersSchema),
    }),
  ],
  { ref: 'A1Gateway', description: 'A1Gateway config.' },
)

export type A1Gateway = Static<typeof A1GatewaySchema>

export const AMLSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource, including links provided by the list.',
        readOnly: true,
      }),
    ),
    address: Type.Optional(
      Type.Array(
        Type.Object({
          address: Type.Optional(
            Type.Union([
              Type.String({ description: 'Street Address Line 1.', readOnly: true }),
              Type.Null(),
            ]),
          ),
          address2: Type.Optional(
            Type.Union([
              Type.String({ description: 'Street Address Line 2.', readOnly: true }),
              Type.Null(),
            ]),
          ),
          birthplace: Type.Optional(
            Type.Boolean({
              description: 'This address is their birth place.',
              readOnly: true,
              default: false,
            }),
          ),
          city: Type.Optional(
            Type.Union([Type.String({ description: 'City.', readOnly: true }), Type.Null()]),
          ),
          country: Type.Optional(
            Type.Union([Type.String({ description: 'Country.', readOnly: true }), Type.Null()]),
          ),
          region: Type.Optional(
            Type.Union([
              Type.String({ description: 'State/Province/Region.', readOnly: true }),
              Type.Null(),
            ]),
          ),
        }),
        { description: 'Addresses related to the identity.', readOnly: true },
      ),
    ),
    aliases: Type.Optional(
      Type.Array(
        Type.Object({
          authenticity: Type.Optional(
            Type.Union([Type.Literal('strong'), Type.Literal('weak'), Type.Literal('unknown')], {
              description: 'The level of confidence in the alias.',
              readOnly: true,
            }),
          ),
          firstName: Type.Optional(
            Type.String({ description: 'First name of alias.', readOnly: true }),
          ),
          lastName: Type.Optional(
            Type.String({ description: 'Last name of alias.', readOnly: true }),
          ),
        }),
        { description: 'List of aliases, if any.', readOnly: true },
      ),
    ),
    comments: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Extra information (the content varies per list).',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    confidence: Type.Optional(
      Type.Union(
        [
          Type.Literal('weak'),
          Type.Literal('medium'),
          Type.Literal('strong'),
          Type.Literal('very-strong'),
        ],
        { description: "The source list's confidence in information.", readOnly: true },
      ),
    ),
    dob: Type.Optional(
      Type.Array(
        Type.String({
          format: 'date',
          description: 'Date of birth.',
          examples: ['1706-01-17T00:00:00.000Z'],
          readOnly: true,
        }),
        { description: 'One or more possible dates of birth.', readOnly: true },
      ),
    ),
    firstName: Type.Optional(
      Type.String({ description: 'First Name.', examples: ['Benjamin'], readOnly: true }),
    ),
    gender: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Gender of returned identity (if `type` is `individual`).',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    lastName: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Last Name. `null` if it is a single-name entity.',
          examples: ['Franklin'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    legalBasis: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of references to legal documents if they exist.',
        readOnly: true,
      }),
    ),
    nationality: Type.Optional(
      Type.String({ description: 'The nationality of the identity.', readOnly: true }),
    ),
    passport: Type.Optional(
      Type.Array(
        Type.Object({
          number: Type.Optional(Type.String({ description: 'Passport number.', readOnly: true })),
          registrationDate: Type.Optional(
            Type.String({
              format: 'date',
              description: 'Passport registration date.',
              readOnly: true,
            }),
          ),
        }),
        { description: 'Passport information.', readOnly: true },
      ),
    ),
    regime: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Regime.',
          examples: ['United States Government'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    source: Type.Optional(
      Type.String({ description: 'Which list this came from.', readOnly: true }),
    ),
    sourceType: Type.Optional(
      Type.Union([Type.Literal('pep'), Type.Literal('sanctions'), Type.Literal('adverse-media')], {
        description: 'The list type.',
        readOnly: true,
      }),
    ),
    title: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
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
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('individual'), Type.Literal('entity')], {
        description: 'The record type.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'AML' },
)

export type AML = Static<typeof AMLSchema>

export const AchPlaidFeatureSchema = Type.Object(
  {
    expirationTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'The expiration time of a `linkToken`.' }),
    ),
    linkToken: Type.Optional(
      Type.String({ description: 'The Plaid `linkToken` for frontend integrations.' }),
    ),
    name: Type.Optional(Type.Literal('Plaid', { description: 'The feature name.' })),
  },
  { ref: 'AchPlaidFeature' },
)

export type AchPlaidFeature = Static<typeof AchPlaidFeatureSchema>

export const AclPermissionsSchema = Type.Array(Type.String(), {
  ref: 'AclPermissions',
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

export type AclPermissions = Static<typeof AclPermissionsSchema>

export const ApiKeyScopeSchema = Type.Object(
  {
    customFieldName: Type.Optional(
      Type.Array(Type.String({ pattern: '^[\\w-]+$', maxLength: 60 }), {
        description: 'The array of custom field names.',
      }),
    ),
    organizationId: Type.Optional(
      Type.Array(ResourceIdSchema, { description: 'The array of account identifier strings.' }),
    ),
    planId: Type.Optional(
      Type.Array(ResourceIdSchema, { description: 'The array of plan identifier strings.' }),
    ),
    productId: Type.Optional(
      Type.Array(ResourceIdSchema, { description: 'The array of product identifier strings.' }),
    ),
  },
  { ref: 'ApiKeyScope', examples: [{ organizationId: ['organizationId-id-1'] }] },
)

export type ApiKeyScope = Static<typeof ApiKeyScopeSchema>

export const AclSchema = Type.Array(
  Type.Object({ permissions: AclPermissionsSchema, scope: ApiKeyScopeSchema }),
  { ref: 'Acl' },
)

export type Acl = Static<typeof AclSchema>

export const AddressMatchesSchema = Type.Object(
  {
    city: Type.Optional(
      Type.String({
        description: 'The customer city if it was matched, null otherwise.',
        examples: ['London'],
      }),
    ),
    date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The date on the document proving the document is recent.',
        examples: ['2021-01-01T00:00:00.000Z'],
      }),
    ),
    firstName: Type.Optional(
      Type.String({
        description: 'The customer first name if it was matched, null otherwise.',
        examples: ['John'],
      }),
    ),
    lastName: Type.Optional(
      Type.String({
        description: 'The customer last name if it was matched, null otherwise.',
        examples: ['Doe'],
      }),
    ),
    line1: Type.Optional(
      Type.String({
        description: 'The customer address if it was matched, null otherwise.',
        examples: ['36 Craven St'],
      }),
    ),
    phone: Type.Optional(
      Type.String({
        description: 'The phone of the company or agency that sent the document.',
        examples: ['(123) 456-7890'],
      }),
    ),
    postalCode: Type.Optional(
      Type.String({
        description: 'The customer postal code if it was matched, null otherwise.',
        examples: ['WC2N 5NF'],
      }),
    ),
    region: Type.Optional(
      Type.String({
        description: 'The customer region if it was matched, null otherwise.',
        examples: ['London'],
      }),
    ),
    uniqueWords: Type.Optional(
      Type.Integer({ description: 'The number of unique words in the document.', examples: [175] }),
    ),
    uniqueWordsResult: Type.Optional(
      Type.Boolean({
        description: 'Flag that indicates if the unique words passed the threshold.',
        examples: [true],
        readOnly: true,
      }),
    ),
    wordCount: Type.Optional(
      Type.Integer({ description: 'The number of words in the document.', examples: [350] }),
    ),
    wordCountResult: Type.Optional(
      Type.Boolean({
        description: 'Flag that indicates if the word count passed the threshold.',
        examples: [true],
        readOnly: true,
      }),
    ),
  },
  { ref: 'AddressMatches' },
)

export type AddressMatches = Static<typeof AddressMatchesSchema>

export const AdyenSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          apiKey: Type.String({ description: 'Adyen api key.' }),
          merchantAccount: Type.String({ description: 'Adyen merchant account.' }),
        },
        { description: 'Adyen credentials object.' },
      ),
      settings: Type.Object(
        { url: Type.String({ description: 'Adyen post URL.' }) },
        { description: 'Adyen settings object.' },
      ),
    }),
  ],
  { ref: 'Adyen', description: 'Adyen config.' },
)

export type Adyen = Static<typeof AdyenSchema>

export const AirpaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          apiKey: Type.String({ description: 'Airpay api key.' }),
          merchantId: Type.String({ description: 'Airpay merchant ID.' }),
          password: Type.String({ description: 'Airpay password.' }),
          username: Type.String({ description: 'Airpay username.' }),
        },
        { description: 'Airpay credentials object.' },
      ),
    }),
  ],
  { ref: 'Airpay', description: 'Airpay config.' },
)

export type Airpay = Static<typeof AirpaySchema>

export const AlternativePaymentInstrumentSchema = Type.Object(
  {
    method: PaymentMethodSchema,
    paymentInstrumentId: Type.Optional(Type.Any({ description: 'The payment instrument ID.' })),
  },
  { ref: 'AlternativePaymentInstrument', description: 'Alternative payment method instrument.' },
)

export type AlternativePaymentInstrument = Static<typeof AlternativePaymentInstrumentSchema>

export const CustomerLinkSchema = LinkSchema

export type CustomerLink = Static<typeof CustomerLinkSchema>

export const LeadSourceDataSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(Type.Union([SelfLinkSchema, CustomerLinkSchema]), {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    affiliate: Type.Optional(
      Type.String({ description: 'Lead source affiliate (eg 123, Bob Smith).' }),
    ),
    campaign: Type.Optional(Type.String({ description: 'Lead source campaign (eg go-big-123).' })),
    clickId: Type.Optional(
      Type.String({ description: 'Lead source click id (may come from an ad server).' }),
    ),
    content: Type.Optional(Type.String({ description: 'Lead source content (eg smiley faces).' })),
    createdTime: Type.Optional(ServerTimestampSchema),
    medium: Type.Optional(Type.String({ description: 'Lead source medium (eg search, display).' })),
    path: Type.Optional(
      Type.String({ description: 'Lead source path url (eg www.example.com/some/landing/path).' }),
    ),
    referrer: Type.Optional(
      Type.String({
        description:
          'Lead source [`referer` url](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referer) as determined (eg www.example.com/some/landing/path).',
      }),
    ),
    salesAgent: Type.Optional(
      Type.String({ description: 'Lead source sales agent (eg James Bond).' }),
    ),
    source: Type.Optional(Type.String({ description: 'Lead source origin (eg google, yahoo).' })),
    subAffiliate: Type.Optional(
      Type.String({
        description:
          'Lead source sub-affiliate also called a sub-id or click id in some circles (eg 123456).',
      }),
    ),
    term: Type.Optional(Type.String({ description: 'Lead source term (eg salt shakers).' })),
  },
  { ref: 'LeadSourceData' },
)

export type LeadSourceData = Static<typeof LeadSourceDataSchema>

export const LeadSourceSchema = Type.Intersect(
  [LeadSourceDataSchema, Type.Object({ original: Type.Optional(LeadSourceDataSchema) })],
  { ref: 'LeadSource' },
)

export type LeadSource = Static<typeof LeadSourceSchema>

export const LeadSourceEmbedSchema = Type.Object(
  { leadSource: Type.Optional(LeadSourceSchema) },
  { ref: 'LeadSourceEmbed', description: 'Lead Source object.', readOnly: true },
)

export type LeadSourceEmbed = Static<typeof LeadSourceEmbedSchema>

export const DefaultPaymentInstrumentLinkSchema = LinkSchema

export type DefaultPaymentInstrumentLink = Static<typeof DefaultPaymentInstrumentLinkSchema>

export const LeadSourceLinkSchema = LinkSchema

export type LeadSourceLink = Static<typeof LeadSourceLinkSchema>

export const WebsiteLinkSchema = LinkSchema

export type WebsiteLink = Static<typeof WebsiteLinkSchema>

export const CurrencyCodeSchema = Type.String({
  ref: 'CurrencyCode',
  minLength: 3,
  maxLength: 3,
  description: 'ISO 4217 alphabetic currency code.',
  examples: ['USD'],
})

export type CurrencyCode = Static<typeof CurrencyCodeSchema>

export const CustomerAverageValueSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Number({
        description: "Average approved payment amount in Merchant's reporting currency.",
      }),
    ),
    amountUsd: Type.Optional(
      Type.Number({ description: 'Average approved payment amount in USD.' }),
    ),
    currency: Type.Optional(CurrencyCodeSchema),
  },
  { ref: 'CustomerAverageValue', readOnly: true },
)

export type CustomerAverageValue = Static<typeof CustomerAverageValueSchema>

export const ResourceCustomFieldsSchema = Type.Optional(
  Type.Object(
    {},
    {
      ref: 'ResourceCustomFields',
      description:
        'Custom Fields list as a map `{"custom field name": "custom field value", ...}`. The format must follow the saved format (see Custom Fields section for the formats).\n',
      examples: [{ foo: 'bar' }],
      default: {},
    },
  ),
)

export type ResourceCustomFields = Static<typeof ResourceCustomFieldsSchema>

export const VaultedInstrumentSchema = Type.Object(
  { method: PaymentMethodSchema, paymentInstrumentId: ResourceIdSchema },
  { ref: 'VaultedInstrument', description: 'Vaulted payment instrument.' },
)

export type VaultedInstrument = Static<typeof VaultedInstrumentSchema>

export const CashInstrumentSchema = Type.Object(
  {
    method: Type.Literal('cash'),
    receivedBy: Type.Optional(Type.String({ description: "The receiver's name." })),
  },
  { ref: 'CashInstrument', description: 'Cash payment instrument object.' },
)

export type CashInstrument = Static<typeof CashInstrumentSchema>

export const CheckInstrumentSchema = Type.Object(
  {
    method: Type.Literal('cash'),
    reference: Type.Optional(Type.String({ description: 'Reference data.' })),
  },
  { ref: 'CheckInstrument', description: 'Check payment instrument object.' },
)

export type CheckInstrument = Static<typeof CheckInstrumentSchema>

export const PaymentInstrumentSchema = Type.Union(
  [
    VaultedInstrumentSchema,
    AlternativePaymentInstrumentSchema,
    CashInstrumentSchema,
    CheckInstrumentSchema,
  ],
  { ref: 'PaymentInstrument' },
)

export type PaymentInstrument = Static<typeof PaymentInstrumentSchema>

export const CustomerLifetimeRevenueSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Number({ description: "Revenue amount in Merchant's reporting currency." }),
    ),
    amountUsd: Type.Optional(Type.Number({ description: 'Revenue amount in USD.' })),
    currency: Type.Optional(CurrencyCodeSchema),
  },
  { ref: 'CustomerLifetimeRevenue', readOnly: true },
)

export type CustomerLifetimeRevenue = Static<typeof CustomerLifetimeRevenueSchema>

export const ContactEmailsSchema = Type.Array(
  Type.Object({
    label: Type.String({ maxLength: 45, description: 'The email label.', examples: ['main'] }),
    primary: Type.Optional(
      Type.Boolean({ description: 'True if email is primary.', examples: [true] }),
    ),
    value: Type.String({
      format: 'email',
      maxLength: 255,
      description: 'The email value.',
      examples: ['rebilly@example.com'],
    }),
  }),
  { ref: 'ContactEmails', description: 'The list of emails.' },
)

export type ContactEmails = Static<typeof ContactEmailsSchema>

export const ContactPhoneNumbersSchema = Type.Array(
  Type.Object({
    label: Type.String({ maxLength: 45, description: 'The phone label.', examples: ['main'] }),
    primary: Type.Optional(
      Type.Boolean({ description: 'True if phone is primary.', examples: [true] }),
    ),
    value: Type.String({
      maxLength: 50,
      description: 'The phone value.',
      examples: ['512-710-1640'],
    }),
  }),
  { ref: 'ContactPhoneNumbers', description: 'The list of phone numbers.' },
)

export type ContactPhoneNumbers = Static<typeof ContactPhoneNumbersSchema>

export const ContactObjectSchema = Type.Object(
  {
    address: Type.Optional(
      Type.Union([
        Type.String({
          pattern: "^[\\w\\s\\-\\/\\pL,.#;:()']+$",
          maxLength: 60,
          description: 'The contact street address.',
          examples: ['36 Craven St'],
        }),
        Type.Null(),
      ]),
    ),
    address2: Type.Optional(
      Type.Union([
        Type.String({
          pattern: "^[\\w\\s\\-\\/\\pL,.#;:()']+$",
          maxLength: 60,
          description: 'The contact street address (second line).',
        }),
        Type.Null(),
      ]),
    ),
    city: Type.Optional(
      Type.Union([
        Type.String({
          pattern: "^[\\w\\s\\-\\pL,.']+$",
          maxLength: 45,
          description: 'The contact city.',
          examples: ['London'],
        }),
        Type.Null(),
      ]),
    ),
    country: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[A-Z]{2}$',
          maxLength: 2,
          description: 'The contact country ISO Alpha-2 code.',
          examples: ['GB'],
        }),
        Type.Null(),
      ]),
    ),
    emails: Type.Optional(ContactEmailsSchema),
    firstName: Type.Optional(
      Type.Union([
        Type.String({
          pattern: "^[\\w\\s\\-\\pL,.']+$",
          maxLength: 45,
          description: 'The contact first name.',
          examples: ['Benjamin'],
        }),
        Type.Null(),
      ]),
    ),
    hash: Type.Optional(
      Type.String({
        maxLength: 40,
        description:
          'A hash that can be used to compare multiple contacts for identical attribute values.',
        examples: ['056ae6d97c788b9e98b049ebafd7b229bf852221'],
        readOnly: true,
      }),
    ),
    lastName: Type.Optional(
      Type.Union([
        Type.String({
          pattern: "^[\\w\\s\\-\\pL,.']+$",
          maxLength: 45,
          description: 'The contact last name.',
          examples: ['Franklin'],
        }),
        Type.Null(),
      ]),
    ),
    organization: Type.Optional(
      Type.Union([
        Type.String({
          pattern: "^[\\w\\s\\-\\pL,.']+$",
          maxLength: 255,
          description: 'The contact organization.',
          examples: [{ $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' }],
        }),
        Type.Null(),
      ]),
    ),
    phoneNumbers: Type.Optional(ContactPhoneNumbersSchema),
    postalCode: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[\\w\\s\\-]+$',
          maxLength: 10,
          description: 'The contact postal code.',
          examples: ['WC2N 5NF'],
        }),
        Type.Null(),
      ]),
    ),
    region: Type.Optional(
      Type.Union([
        Type.String({
          pattern: "^[\\w\\s\\-\\/\\pL,.#;:()']+$",
          maxLength: 45,
          description: 'The contact region (state).',
          examples: ['London'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ContactObject' },
)

export type ContactObject = Static<typeof ContactObjectSchema>

export const TagSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(Type.Union([SelfLinkSchema]), {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    createdTime: Type.Optional(ServerTimestampSchema),
    id: Type.Optional(ResourceIdSchema),
    name: Type.String({
      pattern: '^[@~\\-\\.\\w\\s]+$',
      maxLength: 255,
      description: 'The tag is unique name, which is case-insensitive.',
      examples: ['New'],
    }),
    updatedTime: Type.Optional(ServerTimestampSchema),
  },
  { ref: 'Tag', description: 'Tag.' },
)

export type Tag = Static<typeof TagSchema>

export const CustomerSchema = Type.Object(
  {
    _embedded: Type.Optional(
      Type.Array(Type.Union([LeadSourceEmbedSchema]), {
        minItems: 1,
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      }),
    ),
    _links: Type.Optional(
      Type.Array(
        Type.Union([
          SelfLinkSchema,
          DefaultPaymentInstrumentLinkSchema,
          LeadSourceLinkSchema,
          WebsiteLinkSchema,
        ]),
        { minItems: 3, description: 'The links related to resource.', readOnly: true },
      ),
    ),
    averageValue: Type.Optional(CustomerAverageValueSchema),
    createdTime: Type.Optional(ServerTimestampSchema),
    customFields: Type.Optional(ResourceCustomFieldsSchema),
    defaultPaymentInstrument: Type.Optional(PaymentInstrumentSchema),
    email: Type.Optional(
      Type.String({ format: 'email', description: "The customer's email.", readOnly: true }),
    ),
    firstName: Type.Optional(
      Type.String({ description: "The customer's first name.", readOnly: true }),
    ),
    id: Type.Optional(ResourceIdSchema),
    invoiceCount: Type.Optional(
      Type.Integer({
        description:
          'An auto-incrementing number based on the sequence of invoices. If set to 0, then this record is a Lead, otherwise is a Customer.',
        readOnly: true,
      }),
    ),
    lastName: Type.Optional(
      Type.String({ description: "The customer's last name.", readOnly: true }),
    ),
    lastPaymentTime: Type.Optional(ServerTimestampSchema),
    lifetimeRevenue: Type.Optional(CustomerLifetimeRevenueSchema),
    paymentCount: Type.Optional(
      Type.Integer({
        description: 'The number of approved payments for the customer.',
        readOnly: true,
      }),
    ),
    paymentToken: Type.Optional(
      Type.String({
        description:
          'A write-only payment token; if supplied, it will be converted into a\npayment instrument and be set as the `defaultPaymentInstrument`. The\nvalue of this property will override the `defaultPaymentInstrument`\nin the case that both are supplied. The token may only be used once\nbefore it is expired.\n',
        writeOnly: true,
      }),
    ),
    primaryAddress: Type.Optional(ContactObjectSchema),
    revision: Type.Optional(
      Type.Integer({
        description:
          'The number of times the customer data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
        readOnly: true,
      }),
    ),
    tags: Type.Optional(
      Type.Array(TagSchema, { description: "A list of customer's tags.", readOnly: true }),
    ),
    updatedTime: Type.Optional(ServerTimestampSchema),
    websiteId: Type.Optional(ResourceIdSchema),
  },
  { ref: 'Customer' },
)

export type Customer = Static<typeof CustomerSchema>

export const CustomerEmbedSchema = Type.Object(
  { customer: Type.Optional(CustomerSchema) },
  { ref: 'CustomerEmbed', description: 'Customer object.', readOnly: true },
)

export type CustomerEmbed = Static<typeof CustomerEmbedSchema>

export const AlternativePaymentMethodsSchema = Type.Union(
  [
    Type.Literal('cash'),
    Type.Literal('check'),
    Type.Literal('paypal'),
    Type.Literal('AdvCash'),
    Type.Literal('Alfa-click'),
    Type.Literal('Alipay'),
    Type.Literal('AstroPay Card'),
    Type.Literal('AstroPay-GO'),
    Type.Literal('bank-transfer'),
    Type.Literal('bank-transfer-2'),
    Type.Literal('bank-transfer-3'),
    Type.Literal('bank-transfer-4'),
    Type.Literal('bank-transfer-5'),
    Type.Literal('bank-transfer-6'),
    Type.Literal('bank-transfer-7'),
    Type.Literal('bank-transfer-8'),
    Type.Literal('bank-transfer-9'),
    Type.Literal('Beeline'),
    Type.Literal('Belfius-direct-net'),
    Type.Literal('bitcoin'),
    Type.Literal('Boleto'),
    Type.Literal('cash-deposit'),
    Type.Literal('CASHlib'),
    Type.Literal('CashToCode'),
    Type.Literal('China UnionPay'),
    Type.Literal('CODVoucher'),
    Type.Literal('Conekta-oxxo'),
    Type.Literal('Cupon-de-pagos'),
    Type.Literal('cryptocurrency'),
    Type.Literal('domestic-cards'),
    Type.Literal('echeck'),
    Type.Literal('ecoPayz'),
    Type.Literal('ecoVoucher'),
    Type.Literal('EPS'),
    Type.Literal('ePay.bg'),
    Type.Literal('eZeeWallet'),
    Type.Literal('Flexepin'),
    Type.Literal('Giropay'),
    Type.Literal('Gpaysafe'),
    Type.Literal('Google Pay'),
    Type.Literal('iDebit'),
    Type.Literal('iDEAL'),
    Type.Literal('ING-homepay'),
    Type.Literal('INOVAPAY-pin'),
    Type.Literal('INOVAPAY-wallet'),
    Type.Literal('InstaDebit'),
    Type.Literal('instant-bank-transfer'),
    Type.Literal('Interac'),
    Type.Literal('Interac-online'),
    Type.Literal('Interac-eTransfer'),
    Type.Literal('invoice'),
    Type.Literal('iWallet'),
    Type.Literal('Jeton'),
    Type.Literal('jpay'),
    Type.Literal('Khelocard'),
    Type.Literal('Klarna'),
    Type.Literal('loonie'),
    Type.Literal('Megafon'),
    Type.Literal('MiFinity-eWallet'),
    Type.Literal('miscellaneous'),
    Type.Literal('Bancontact'),
    Type.Literal('MTS'),
    Type.Literal('MuchBetter'),
    Type.Literal('Neosurf'),
    Type.Literal('Netbanking'),
    Type.Literal('Neteller'),
    Type.Literal('Nordea-Solo'),
    Type.Literal('OchaPay'),
    Type.Literal('online-bank-transfer'),
    Type.Literal('Onlineueberweisen'),
    Type.Literal('oriental-wallet'),
    Type.Literal('OXXO'),
    Type.Literal('Pagsmile-deposit-express'),
    Type.Literal('Pagsmile-lottery'),
    Type.Literal('PayCash'),
    Type.Literal('Payeer'),
    Type.Literal('PaymentAsia-crypto'),
    Type.Literal('Paymero'),
    Type.Literal('Perfect-money'),
    Type.Literal('Piastrix'),
    Type.Literal('plaid-account'),
    Type.Literal('PayTabs'),
    Type.Literal('Paysafecard'),
    Type.Literal('Paysafecash'),
    Type.Literal('Pay4Fun'),
    Type.Literal('PinPay'),
    Type.Literal('phone'),
    Type.Literal('PhonePe'),
    Type.Literal('POLi'),
    Type.Literal('PostFinance-card'),
    Type.Literal('PostFinance-e-finance'),
    Type.Literal('Przelewy24'),
    Type.Literal('QIWI'),
    Type.Literal('QQPay'),
    Type.Literal('Resurs'),
    Type.Literal('SEPA'),
    Type.Literal('Skrill'),
    Type.Literal('Skrill Rapid Transfer'),
    Type.Literal('SMSVoucher'),
    Type.Literal('Sofort'),
    Type.Literal('SparkPay'),
    Type.Literal('swift-dbt'),
    Type.Literal('Tele2'),
    Type.Literal('Terminaly-RF'),
    Type.Literal('ToditoCash-card'),
    Type.Literal('Trustly'),
    Type.Literal('UPayCard'),
    Type.Literal('UPI'),
    Type.Literal('VCreditos'),
    Type.Literal('VenusPoint'),
    Type.Literal('voucher'),
    Type.Literal('voucher-2'),
    Type.Literal('voucher-3'),
    Type.Literal('voucher-4'),
    Type.Literal('Webmoney'),
    Type.Literal('Webpay'),
    Type.Literal('Webpay-2'),
    Type.Literal('Webpay Card'),
    Type.Literal('WeChat Pay'),
    Type.Literal('XPay-P2P'),
    Type.Literal('XPay-QR'),
    Type.Literal('Yandex-money'),
    Type.Literal('Zotapay'),
    Type.Literal('Zimpler'),
  ],
  { ref: 'AlternativePaymentMethods' },
)

export type AlternativePaymentMethods = Static<typeof AlternativePaymentMethodsSchema>

export const BrowserDataSchema = Type.Object(
  {
    colorDepth: Type.Integer({
      minimum: 1,
      maximum: 48,
      description:
        "The browser's color depth in bits per pixel obtained using the `screen.colorDepth` property.",
      examples: [24],
    }),
    isJavaEnabled: Type.Boolean({
      description:
        'Whether Java is enabled in a browser or not. Value is returned from the `navigator.javaEnabled` property.',
    }),
    language: Type.String({
      maxLength: 8,
      description:
        "The browser's language settings returned from the `navigator.language` property.",
      examples: ['en-US'],
    }),
    screenHeight: Type.Integer({
      minimum: 0,
      maximum: 65535,
      description: "The browser's screen height returned from the `screen.height` property.",
      examples: [1080],
    }),
    screenWidth: Type.Integer({
      minimum: 0,
      maximum: 65535,
      description: "The browser's screen width returned from the `screen.width` property.",
      examples: [1920],
    }),
    timeZoneOffset: Type.Integer({
      minimum: -1410,
      maximum: 1410,
      description:
        "The browser's time zone offset in minutes from UTC.\nA positive offset indicates the local time is behind UTC, and negative is ahead.\nCan find it with `(new Date()).getTimezoneOffset()` property.\n",
      examples: [300],
    }),
  },
  { ref: 'BrowserData', description: 'Browser data used for 3DS and risk scoring.' },
)

export type BrowserData = Static<typeof BrowserDataSchema>

export const HttpHeadersSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'HttpHeaders',
  description: 'The HTTP headers.',
  examples: [
    {
      Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'Content-Type': 'application/json',
    },
  ],
})

export type HttpHeaders = Static<typeof HttpHeadersSchema>

export const RiskMetadataSchema = Type.Object(
  {
    accuracyRadius: Type.Optional(
      Type.Integer({
        description: 'Accuracy radius for specified ipAddress (kilometers).',
        readOnly: true,
      }),
    ),
    browserData: Type.Optional(BrowserDataSchema),
    city: Type.Optional(
      Type.String({
        description: 'City for specified ipAddress.',
        examples: ['New York'],
        readOnly: true,
      }),
    ),
    country: Type.Optional(
      Type.String({
        maxLength: 2,
        description: 'Country ISO Alpha-2 code for specified ipAddress.',
        examples: ['US'],
        readOnly: true,
      }),
    ),
    deviceVelocity: Type.Optional(
      Type.Integer({
        description:
          'Number of transactions for this device (based on fingerprint) in the last 24 hours.',
        readOnly: true,
      }),
    ),
    distance: Type.Optional(
      Type.Integer({
        description: 'Distance between IP Address and Billing Address geolocation (kilometers).',
        readOnly: true,
      }),
    ),
    fingerprint: Type.Optional(
      Type.String({
        maxLength: 50,
        description: 'The fingerprint.',
        examples: ['pIUt3xbgX3l9g3YDiLbx'],
      }),
    ),
    hasMismatchedBankCountry: Type.Optional(
      Type.Boolean({
        description: 'True if the bank country and geo-IP address are not the same.',
        readOnly: true,
      }),
    ),
    hasMismatchedBillingAddressCountry: Type.Optional(
      Type.Boolean({
        description: 'True if the billing address country and geo-IP address are not the same.',
        readOnly: true,
      }),
    ),
    hasMismatchedHolderName: Type.Optional(
      Type.Boolean({
        description:
          "True if the customer's name from billing address and from customer's primary address are not the same.",
        readOnly: true,
      }),
    ),
    hasMismatchedTimeZone: Type.Optional(
      Type.Boolean({
        description:
          'True if the browser time zone and IP address associated time zone are not the same.',
        readOnly: true,
      }),
    ),
    httpHeaders: Type.Optional(HttpHeadersSchema),
    ipAddress: Type.Optional(
      Type.String({ description: "The customer's IP.", examples: ['93.92.91.90'] }),
    ),
    isHosting: Type.Optional(
      Type.Boolean({
        description: "True if customer's ip address is related to hosting.",
        readOnly: true,
      }),
    ),
    isProxy: Type.Optional(
      Type.Boolean({
        description: "True if customer's ip address is related to proxy.",
        readOnly: true,
      }),
    ),
    isTor: Type.Optional(
      Type.Boolean({
        description: "True if customer's ip address is related to TOR.",
        readOnly: true,
      }),
    ),
    isVpn: Type.Optional(
      Type.Boolean({
        description: "True if customer's ip address is related to VPN.",
        readOnly: true,
      }),
    ),
    isp: Type.Optional(
      Type.String({ description: 'Internet Service Provider name, if available.', readOnly: true }),
    ),
    latitude: Type.Optional(
      Type.Number({ description: 'Latitude for specified ipAddress.', readOnly: true }),
    ),
    longitude: Type.Optional(
      Type.Number({ description: 'Longitude for specified ipAddress.', readOnly: true }),
    ),
    paymentInstrumentVelocity: Type.Optional(
      Type.Integer({
        description:
          'Number of transactions for this payment instrument (based on fingerprint) in the last 24 hours.',
        readOnly: true,
      }),
    ),
    postalCode: Type.Optional(
      Type.String({
        maxLength: 10,
        description: 'Postal code for specified ipAddress.',
        readOnly: true,
      }),
    ),
    region: Type.Optional(
      Type.String({
        description: 'Region for specified ipAddress.',
        examples: ['NY'],
        readOnly: true,
      }),
    ),
    score: Type.Optional(
      Type.Integer({ description: 'Risk score computed per all the factors.', readOnly: true }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description: 'Time zone for specified ipAddress.',
        examples: ['America/New_York'],
        readOnly: true,
      }),
    ),
    vpnServiceName: Type.Optional(
      Type.String({ description: 'VPN service name, if available.', readOnly: true }),
    ),
  },
  { ref: 'RiskMetadata', description: 'Risk metadata used for 3DS and risk scoring.' },
)

export type RiskMetadata = Static<typeof RiskMetadataSchema>

export const AlternativePaymentInstrument2Schema = Type.Object(
  {
    _embedded: Type.Optional(
      Type.Array(Type.Union([CustomerEmbedSchema]), {
        minItems: 1,
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      }),
    ),
    _links: Type.Optional(
      Type.Array(Type.Union([SelfLinkSchema, CustomerLinkSchema]), {
        minItems: 1,
        description: 'Links related to the resource.',
        readOnly: true,
      }),
    ),
    billingAddress: Type.Optional(ContactObjectSchema),
    createdTime: Type.Optional(ServerTimestampSchema),
    customFields: Type.Optional(ResourceCustomFieldsSchema),
    customerId: Type.Optional(ResourceIdSchema),
    id: Type.Optional(ResourceIdSchema),
    method: Type.Optional(AlternativePaymentMethodsSchema),
    riskMetadata: Type.Optional(RiskMetadataSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('deactivated')], {
        description: 'The payment instrument status.',
      }),
    ),
    updatedTime: Type.Optional(ServerTimestampSchema),
  },
  { ref: 'AlternativePaymentInstrument-2' },
)

export type AlternativePaymentInstrument2 = Static<typeof AlternativePaymentInstrument2Schema>

export const CommonPaymentTokenSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    createdTime: Type.Optional(ServerTimestampSchema),
    expirationTime: Type.Optional(ServerTimestampSchema),
    id: Type.Optional(ResourceIdSchema),
    isUsed: Type.Optional(
      Type.Boolean({
        description: 'Whether the token was already used.',
        readOnly: true,
        default: false,
      }),
    ),
    leadSource: Type.Optional(LeadSourceSchema),
    method: Type.String(),
    riskMetadata: Type.Optional(RiskMetadataSchema),
    updatedTime: Type.Optional(ServerTimestampSchema),
    usageTime: Type.Optional(ServerTimestampSchema),
  },
  { ref: 'CommonPaymentToken' },
)

export type CommonPaymentToken = Static<typeof CommonPaymentTokenSchema>

export const AlternativePaymentTokenSchema = CommonPaymentTokenSchema

export type AlternativePaymentToken = Static<typeof AlternativePaymentTokenSchema>

export const AmexVPCSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          accessCode: Type.String({ description: 'Access Code.' }),
          merchantId: Type.String({ description: 'Merchant ID.' }),
          password: Type.String({ description: 'Password (used for refund, void and capture).' }),
          user: Type.String({ description: 'User (used for refund, void and capture).' }),
        },
        { description: 'AmexVPC credentials object.' },
      ),
      settings: Type.Object(
        { url: Type.String({ description: 'Virtual Payment Client URL.' }) },
        { description: 'AmexVPC settings object.' },
      ),
    }),
  ],
  { ref: 'AmexVPC', description: 'AmexVPC config.' },
)

export type AmexVPC = Static<typeof AmexVPCSchema>

export const AmountAdjustmentSchema = Type.Object(
  { method: Type.Union([Type.Literal('none'), Type.Literal('partial'), Type.Literal('discount')]) },
  { ref: 'AmountAdjustment' },
)

export type AmountAdjustment = Static<typeof AmountAdjustmentSchema>

export const AmountAdjustmentToleranceSchema = Type.Integer({
  ref: 'AmountAdjustmentTolerance',
  minimum: 0,
  maximum: 5,
  description: 'Tolerance percentage for settled amount.',
  examples: [5],
})

export type AmountAdjustmentTolerance = Static<typeof AmountAdjustmentToleranceSchema>

export const ApcoPaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          MerchantID: Type.String({ description: 'ApcoPay merchant ID.' }),
          MerchantPassword: Type.String({ description: 'ApcoPay merchant password.' }),
          profileID: Type.String({ description: 'ApcoPay profile ID.' }),
          secretWord: Type.String({ description: 'ApcoPay secret word.' }),
        },
        { description: 'ApcoPay credentials object.' },
      ),
      settings: Type.Optional(
        Type.Object({
          method: Type.Union(
            [
              Type.Literal('AFTERPAY'),
              Type.Literal('IDEAL'),
              Type.Literal('CREDITCLICK'),
              Type.Literal('BANCONTACT'),
              Type.Literal('ONLINEUBERWEISEN'),
            ],
            { description: "ApcoPay's method." },
          ),
        }),
      ),
    }),
  ],
  { ref: 'ApcoPay', description: 'ApcoPay config.' },
)

export type ApcoPay = Static<typeof ApcoPaySchema>

export const DigitalWalletValidationSchema = Type.Object(
  { type: Type.Literal('Apple Pay', { description: 'Type of the digital wallet to validate.' }) },
  { ref: 'DigitalWalletValidation' },
)

export type DigitalWalletValidation = Static<typeof DigitalWalletValidationSchema>

export const ApplePayValidationSchema = Type.Intersect(
  [
    DigitalWalletValidationSchema,
    Type.Object({
      type: Type.Optional(Type.String()),
      validationRequest: Type.Object(
        {
          displayName: Type.Optional(
            Type.String({
              description: 'A name of your store, suitable for display.',
              examples: ['My Store'],
            }),
          ),
          domainName: Type.Optional(
            Type.String({
              description:
                'The domain where the client code like FramePay is executed. Should be registered in the Apple Pay console by Rebilly before using.\n',
              examples: ['www.example.com'],
            }),
          ),
          validationURL: Type.Optional(
            Type.String({
              description: 'The URL provided by the Apple Pay SDK to perform the validation.',
            }),
          ),
        },
        { description: 'The validation request.', writeOnly: true },
      ),
      validationResponse: Type.Optional(
        Type.Object(
          {},
          {
            description: 'The validation response to use by the Apple Pay SDK to proceed.',
            readOnly: true,
          },
        ),
      ),
    }),
  ],
  { ref: 'ApplePayValidation', description: 'Apple Pay session validation.' },
)

export type ApplePayValidation = Static<typeof ApplePayValidationSchema>

export const ApprovalUrlLinkSchema = LinkSchema

export type ApprovalUrlLink = Static<typeof ApprovalUrlLinkSchema>

export const AsiaPaymentGatewaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          merchantNumber: Type.String({ description: 'AsiaPaymentGateway merchant number.' }),
          secretKey: Type.String({ description: 'AsiaPaymentGateway secret key for hash.' }),
        },
        { description: 'AsiaPaymentGateway credentials object.' },
      ),
    }),
  ],
  { ref: 'AsiaPaymentGateway', description: 'AsiaPaymentGateway config.' },
)

export type AsiaPaymentGateway = Static<typeof AsiaPaymentGatewaySchema>

export const AstroPayCardSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          api_key: Type.Optional(Type.String({ description: 'One Touch Astropay API key.' })),
          secret_key: Type.String({ description: 'AstroPay Card secret key.' }),
          x_login: Type.String({ description: 'AstroPay Card login.' }),
          x_tran_key: Type.String({ description: 'AstroPay Card transaction key.' }),
        },
        { description: 'AstroPay Card credentials object.' },
      ),
      settings: Type.Optional(
        Type.Object(
          {
            oneTouchApi: Type.Optional(
              Type.Boolean({ description: 'Use One Touch Astropay API.', default: false }),
            ),
          },
          { description: 'AstroPay Card settings object.' },
        ),
      ),
    }),
  ],
  { ref: 'AstroPayCard', description: 'AstroPay Card config.' },
)

export type AstroPayCard = Static<typeof AstroPayCardSchema>

export const FileDownloadLinkSchema = LinkSchema

export type FileDownloadLink = Static<typeof FileDownloadLinkSchema>

export const SignedLinkLinkSchema = LinkSchema

export type SignedLinkLink = Static<typeof SignedLinkLinkSchema>

export const PermalinkLinkSchema = LinkSchema

export type PermalinkLink = Static<typeof PermalinkLinkSchema>

export const FileSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(
        Type.Union([
          SelfLinkSchema,
          FileDownloadLinkSchema,
          SignedLinkLinkSchema,
          PermalinkLinkSchema,
        ]),
        { minItems: 3, description: 'The links related to resource.', readOnly: true },
      ),
    ),
    createdTime: Type.Optional(ServerTimestampSchema),
    description: Type.Optional(Type.String({ description: 'The File description.' })),
    extension: Type.Optional(Type.String({ description: 'The File extension.' })),
    height: Type.Optional(
      Type.Integer({ description: 'Image height, applicable to images only.', readOnly: true }),
    ),
    id: Type.Optional(ResourceIdSchema),
    isPublic: Type.Optional(
      Type.Boolean({
        description:
          'Is the file available publicly (without authentication). If true, the permalink in the _links section contains the public URL.',
      }),
    ),
    mime: Type.Optional(
      Type.Union(
        [
          Type.Literal('image/png'),
          Type.Literal('image/jpeg'),
          Type.Literal('image/gif'),
          Type.Literal('application/pdf'),
          Type.Literal('audio/mpeg'),
        ],
        { description: 'The mime type.', readOnly: true },
      ),
    ),
    name: Type.Optional(Type.String({ description: 'Original File name.' })),
    sha1: Type.Optional(Type.String({ description: 'Hash sum of the file.', readOnly: true })),
    size: Type.Optional(Type.Integer({ description: 'The File size in bytes.', readOnly: true })),
    tags: Type.Optional(Type.Array(Type.String(), { description: 'The tags list.' })),
    updatedTime: Type.Optional(ServerTimestampSchema),
    width: Type.Optional(
      Type.Integer({ description: 'Image width, applicable to images only.', readOnly: true }),
    ),
  },
  { ref: 'File' },
)

export type File = Static<typeof FileSchema>

export const FileEmbedSchema = Type.Object(
  { file: Type.Optional(FileSchema) },
  { ref: 'FileEmbed', description: 'File object.', readOnly: true },
)

export type FileEmbed = Static<typeof FileEmbedSchema>

export const FileLinkSchema = LinkSchema

export type FileLink = Static<typeof FileLinkSchema>

export const AttachmentResourceLinkSchema = LinkSchema

export type AttachmentResourceLink = Static<typeof AttachmentResourceLinkSchema>

export const AttachmentSchema = Type.Object(
  {
    _embedded: Type.Optional(
      Type.Array(Type.Union([FileEmbedSchema]), {
        minItems: 1,
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      }),
    ),
    _links: Type.Optional(
      Type.Array(Type.Union([SelfLinkSchema, FileLinkSchema, AttachmentResourceLinkSchema]), {
        minItems: 3,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    createdTime: Type.Optional(ServerTimestampSchema),
    description: Type.Optional(Type.String({ description: 'The Attachment description.' })),
    fileId: Type.String({ description: 'Linked File object id.' }),
    id: Type.Optional(ResourceIdSchema),
    name: Type.Optional(Type.String({ description: 'The Original Attachment name.' })),
    relatedId: Type.String({ description: 'Linked object Id.' }),
    relatedType: Type.Union(
      [
        Type.Literal('customer'),
        Type.Literal('dispute'),
        Type.Literal('gateway-timeline-comment'),
        Type.Literal('invoice'),
        Type.Literal('organization'),
        Type.Literal('payment'),
        Type.Literal('plan'),
        Type.Literal('product'),
        Type.Literal('subscription'),
        Type.Literal('transaction'),
        Type.Literal('customer-timeline-comment'),
        Type.Literal('transaction-timeline-comment'),
        Type.Literal('order-timeline-comment'),
      ],
      { description: 'Linked object type.' },
    ),
    updatedTime: Type.Optional(ServerTimestampSchema),
  },
  { ref: 'Attachment' },
)

export type Attachment = Static<typeof AttachmentSchema>

export const ThreeDSecureResultSchema = Type.Object(
  {
    authenticated: Type.Union(
      [
        Type.Literal('yes'),
        Type.Literal('no'),
        Type.Literal('not applicable'),
        Type.Literal('attempted'),
      ],
      { description: '3D Secure authentication response status.' },
    ),
    enrolled: Type.Union(
      [
        Type.Literal('yes'),
        Type.Literal('no'),
        Type.Literal('invalid card/timeout'),
        Type.Literal('unavailable'),
      ],
      { description: 'Is the cardholder enrolled in 3D Secure.' },
    ),
    flow: Type.Optional(
      Type.Union([Type.Literal('frictionless'), Type.Literal('challenge')], {
        description: '3D Secure 2 authentication flow.',
      }),
    ),
    isDowngraded: Type.Optional(
      Type.Boolean({
        description: 'If 3D Secure 2 was attempted but downgraded to 3D Secure 1.',
        default: false,
      }),
    ),
    liability: Type.Union([
      Type.Literal('protected'),
      Type.Literal('not protected'),
      Type.Literal('protected (attempt)'),
    ]),
    version: Type.Optional(
      Type.Union([Type.Literal('1.0.2'), Type.Literal('2.1.0'), Type.Literal('2.2.0')], {
        description: '3D Secure version.',
      }),
    ),
  },
  { ref: 'ThreeDSecureResult', readOnly: true },
)

export type ThreeDSecureResult = Static<typeof ThreeDSecureResultSchema>

export const InstrumentReferenceSchema = Type.Object(
  { method: PaymentMethodSchema, paymentInstrumentId: Type.Optional(ResourceIdSchema) },
  { ref: 'InstrumentReference' },
)

export type InstrumentReference = Static<typeof InstrumentReferenceSchema>

export const CommonTransactionSchema = Type.Object(
  {
    '3ds': Type.Optional(ThreeDSecureResultSchema),
    amount: Type.Optional(
      Type.Number({ description: "The transaction's amount.", readOnly: true }),
    ),
    billingAddress: Type.Optional(ContactObjectSchema),
    billingDescriptor: Type.Optional(
      Type.String({
        description:
          'The billing descriptor that appears on the periodic billing statement. Commonly\n12 or fewer characters for a credit card statement.\n',
        readOnly: true,
      }),
    ),
    childTransactions: Type.Optional(
      Type.Array(ResourceIdSchema, { description: 'The child transaction IDs.', readOnly: true }),
    ),
    createdTime: Type.Optional(ServerTimestampSchema),
    currency: Type.Optional(CurrencyCodeSchema),
    customFields: Type.Optional(ResourceCustomFieldsSchema),
    customerId: Type.Optional(ResourceIdSchema),
    description: Type.Optional(
      Type.String({ maxLength: 255, description: 'The payment description.' }),
    ),
    gatewayName: Type.Optional(GatewayNameSchema),
    has3ds: Type.Optional(Type.Boolean({ readOnly: true })),
    hasAmountAdjustment: Type.Optional(
      Type.Boolean({ description: 'True if transaction has amount adjustment.', readOnly: true }),
    ),
    id: Type.Optional(ResourceIdSchema),
    invoiceIds: Type.Optional(
      Type.Array(ResourceIdSchema, {
        description: 'The invoice IDs related to transaction.',
        readOnly: true,
      }),
    ),
    isRebill: Type.Optional(Type.Boolean({ readOnly: true })),
    isRetry: Type.Optional(
      Type.Boolean({ description: 'True if this transaction is retry.', readOnly: true }),
    ),
    parentTransactionId: Type.Optional(ResourceIdSchema),
    paymentInstrument: Type.Optional(InstrumentReferenceSchema),
    planIds: Type.Optional(
      Type.Array(ResourceIdSchema, {
        description: "The plan IDs related to transaction's order(s).",
        readOnly: true,
      }),
    ),
    processedTime: Type.Optional(ServerTimestampSchema),
    purchaseAmount: Type.Optional(
      Type.Number({
        description:
          'The amount actually purchased which may have differed from the originally requested amount in case of an adjustment.',
        readOnly: true,
      }),
    ),
    purchaseCurrency: Type.Optional(CurrencyCodeSchema),
    rebillNumber: Type.Optional(
      Type.Integer({ description: "The transaction's rebill number.", readOnly: true }),
    ),
    redirectUrl: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          "The URL to redirect the end-user when an offsite transaction is completed. Defaults to the website's configured URL.",
      }),
    ),
    requestAmount: Type.Optional(
      Type.Number({
        description:
          'The amount in the payment request. If adjusted, the purchase amount and billing amount may vary from it.',
        readOnly: true,
      }),
    ),
    requestCurrency: Type.Optional(CurrencyCodeSchema),
    requestId: Type.Optional(
      Type.String({
        description:
          "The transaction's request ID.  This ID must be unique within a 24 hour period. Use this field to prevent duplicated transactions.",
      }),
    ),
    result: Type.Optional(
      Type.Union(
        [
          Type.Literal('abandoned'),
          Type.Literal('approved'),
          Type.Literal('canceled'),
          Type.Literal('declined'),
          Type.Literal('unknown'),
        ],
        { description: 'Transaction result.', readOnly: true },
      ),
    ),
    retryNumber: Type.Optional(
      Type.Integer({ description: 'The position in the sequence of retries.', readOnly: true }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('completed'),
          Type.Literal('conn-error'),
          Type.Literal('disputed'),
          Type.Literal('never-sent'),
          Type.Literal('offsite'),
          Type.Literal('partially-refunded'),
          Type.Literal('pending'),
          Type.Literal('refunded'),
          Type.Literal('sending'),
          Type.Literal('suspended'),
          Type.Literal('timeout'),
          Type.Literal('voided'),
          Type.Literal('waiting-approval'),
          Type.Literal('waiting-capture'),
          Type.Literal('waiting-gateway'),
          Type.Literal('waiting-refund'),
        ],
        { description: 'Transaction status.', readOnly: true },
      ),
    ),
    subscriptionIds: Type.Optional(
      Type.Array(ResourceIdSchema, {
        description: "The orders IDs related to transaction's invoice(s).",
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('3ds-authentication'),
          Type.Literal('authorize'),
          Type.Literal('capture'),
          Type.Literal('credit'),
          Type.Literal('refund'),
          Type.Literal('sale'),
          Type.Literal('void'),
        ],
        { description: 'Transaction type.', readOnly: true },
      ),
    ),
    updatedTime: Type.Optional(ServerTimestampSchema),
    websiteId: Type.Optional(ResourceIdSchema),
  },
  { ref: 'CommonTransaction' },
)

export type CommonTransaction = Static<typeof CommonTransactionSchema>

export const GatewayAccountEmbedSchema = Type.Object(
  { gatewayAccount: Type.Optional(GatewayAccountSchema) },
  { ref: 'GatewayAccountEmbed', description: 'Gateway Account object.', readOnly: true },
)

export type GatewayAccountEmbed = Static<typeof GatewayAccountEmbedSchema>

export const WebsiteEmbedSchema = Type.Object(
  { website: Type.Optional(Type.Object({})) },
  { ref: 'WebsiteEmbed', description: 'Website object.', readOnly: true },
)

export type WebsiteEmbed = Static<typeof WebsiteEmbedSchema>

export const CommonPaymentCardSchema = Type.Object(
  {
    bankCountry: Type.Optional(
      Type.String({ description: 'Payment instrument bank country.', readOnly: true }),
    ),
    bankName: Type.Optional(
      Type.String({ description: 'Payment instrument bank name.', readOnly: true }),
    ),
    billingAddress: Type.Optional(ContactObjectSchema),
    bin: Type.Optional(
      Type.String({ description: "The card's bin (the PAN's first 6 digits).", readOnly: true }),
    ),
    brand: Type.Optional(PaymentCardBrandSchema),
    createdTime: Type.Optional(ServerTimestampSchema),
    customFields: Type.Optional(ResourceCustomFieldsSchema),
    customerId: Type.Optional(ResourceIdSchema),
    cvv: Type.Optional(
      Type.String({ description: "Card's cvv (card verification value).", writeOnly: true }),
    ),
    expMonth: Type.Optional(Type.Integer({ description: "Card's expiration month." })),
    expYear: Type.Optional(Type.Integer({ description: "Card's expiration year." })),
    fingerprint: Type.Optional(
      Type.String({
        description:
          'A unique value to identify the payment instrument regardless of variable values. It contains alphanumeric values.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(ResourceIdSchema),
    last4: Type.Optional(Type.String({ description: "The PAN's last 4 digits.", readOnly: true })),
    method: Type.Optional(
      Type.Literal('payment-card', {
        description: 'The method of payment instrument.',
        readOnly: true,
      }),
    ),
    pan: Type.Optional(
      Type.String({ description: 'The card PAN (primary account number).', writeOnly: true }),
    ),
    riskMetadata: Type.Optional(RiskMetadataSchema),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('active'),
          Type.Literal('inactive'),
          Type.Literal('expired'),
          Type.Literal('deactivated'),
          Type.Literal('verification-needed'),
        ],
        {
          description:
            'Payment instrument status. When an instrument is `active` it means it has been used at least once for an approved transaction.\nTo remove an instrument from being in use, set it as `deactivated` (see the deactivation endpoint).\n',
        },
      ),
    ),
    updatedTime: Type.Optional(ServerTimestampSchema),
  },
  { ref: 'CommonPaymentCard' },
)

export type CommonPaymentCard = Static<typeof CommonPaymentCardSchema>

export const AuthTransactionLinkSchema = LinkSchema

export type AuthTransactionLink = Static<typeof AuthTransactionLinkSchema>

export const CommonBankAccountSchema = Type.Object(
  {
    accountNumberType: Type.Optional(
      Type.Union([Type.Literal('BBAN'), Type.Literal('IBAN')], {
        description:
          "Bank's account number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).",
        default: 'BBAN',
      }),
    ),
    accountType: Type.Optional(
      Type.Union([Type.Literal('checking'), Type.Literal('savings'), Type.Literal('other')], {
        description: "Bank's account type.",
      }),
    ),
    bankName: Type.Optional(Type.String({ description: "Bank's name." })),
    bic: Type.Optional(Type.String({ description: 'Bank Identifier Code.' })),
    billingAddress: Type.Optional(ContactObjectSchema),
    createdTime: Type.Optional(ServerTimestampSchema),
    customFields: Type.Optional(ResourceCustomFieldsSchema),
    customerId: Type.Optional(ResourceIdSchema),
    fingerprint: Type.Optional(
      Type.String({
        description:
          'A unique value to identify the bank account. It contains alphanumeric values.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(ResourceIdSchema),
    last4: Type.Optional(
      Type.String({ description: 'The last 4 digits of the bank account.', readOnly: true }),
    ),
    method: Type.Optional(
      Type.Literal('ach', { description: 'The method of payment instrument.', readOnly: true }),
    ),
    riskMetadata: Type.Optional(RiskMetadataSchema),
    routingNumber: Type.Optional(Type.String({ description: "Bank's routing number." })),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('deactivated')], {
        description: 'Bank account status.',
        readOnly: true,
      }),
    ),
    updatedTime: Type.Optional(ServerTimestampSchema),
  },
  { ref: 'CommonBankAccount' },
)

export type CommonBankAccount = Static<typeof CommonBankAccountSchema>

export const BankAccountSchema = Type.Intersect(
  [
    CommonBankAccountSchema,
    Type.Object({
      _embedded: Type.Optional(
        Type.Array(Type.Union([CustomerEmbedSchema]), {
          minItems: 1,
          description:
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          readOnly: true,
        }),
      ),
      _links: Type.Optional(
        Type.Array(Type.Union([SelfLinkSchema, CustomerLinkSchema]), {
          minItems: 1,
          description: 'The links related to resource.',
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'BankAccount' },
)

export type BankAccount = Static<typeof BankAccountSchema>

export const BankAccountEmbedSchema = Type.Object(
  { bankAccount: Type.Optional(BankAccountSchema) },
  { ref: 'BankAccountEmbed', description: 'Bank Account object.', readOnly: true },
)

export type BankAccountEmbed = Static<typeof BankAccountEmbedSchema>

export const InvoiceDiscountSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Number({ description: 'Total amount that was discounted by this Coupon.' }),
    ),
    couponId: Type.Optional(ResourceIdSchema),
    description: Type.Optional(Type.String({ description: 'Discount description.' })),
    redemptionId: Type.Optional(ResourceIdSchema),
  },
  { ref: 'InvoiceDiscount', readOnly: true },
)

export type InvoiceDiscount = Static<typeof InvoiceDiscountSchema>

export const CommonProductSchema = Type.Object(
  {
    createdTime: Type.Optional(ServerTimestampSchema),
    customFields: Type.Optional(ResourceCustomFieldsSchema),
    description: Type.Optional(
      Type.String({ maxLength: 512, description: 'The product description.' }),
    ),
    id: Type.Optional(ResourceIdSchema),
    name: Type.String({
      maxLength: 255,
      description: 'The product name.',
      examples: ['Premium membership'],
    }),
    options: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The product options such as color, size, etc. The product options definition does\nnot include option values. Those are defined within the plans.\n',
      }),
    ),
    requiresShipping: Type.Optional(
      Type.Boolean({
        description: 'If the product requires shipping, shipping calculations will be applied.',
        examples: [false],
      }),
    ),
    unitLabel: Type.Optional(
      Type.String({
        maxLength: 50,
        description: 'The unit label, such as per `seat` or per `unit`.',
        examples: ['seat'],
        default: 'unit',
      }),
    ),
    updatedTime: Type.Optional(ServerTimestampSchema),
  },
  {
    ref: 'CommonProduct',
    description:
      'Products include digital goods, services, and physical goods.\nProducts appear on invoice line items. If you set a tax category identifier,\ntaxes will be calculated upon invoice generation. If it is shippable,\nshipping will be calculated upon invoice generation. Pricing and\nvariations are set within Plans.\n',
  },
)

export type CommonProduct = Static<typeof CommonProductSchema>

export const ProductSchema = Type.Intersect(
  [
    CommonProductSchema,
    Type.Object({
      _links: Type.Optional(
        Type.Array(SelfLinkSchema, {
          minItems: 1,
          description: 'The links related to resource.',
          readOnly: true,
        }),
      ),
      accountingCode: Type.Optional(
        Type.String({ description: 'The product accounting code.', examples: ['4010'] }),
      ),
      taxCategoryId: Type.Optional(
        Type.Union(
          [
            Type.Literal('00000'),
            Type.Literal('99999'),
            Type.Literal('20010'),
            Type.Literal('40030'),
            Type.Literal('51020'),
            Type.Literal('51010'),
            Type.Literal('31000'),
            Type.Literal('30070'),
          ],
          { description: "The product's tax category identifier string." },
        ),
      ),
    }),
  ],
  { ref: 'Product' },
)

export type Product = Static<typeof ProductSchema>

export const ProductEmbedSchema = Type.Object(
  { product: Type.Optional(ProductSchema) },
  { ref: 'ProductEmbed', description: 'Product object.', readOnly: true },
)

export type ProductEmbed = Static<typeof ProductEmbedSchema>

export const PlanPriceFormulaSchema = Type.Object(
  {
    formula: Type.Union(
      [
        Type.Literal('fixed-fee'),
        Type.Literal('flat-rate'),
        Type.Literal('stairstep'),
        Type.Literal('tiered'),
        Type.Literal('volume'),
      ],
      {
        description:
          'The price formula determines what algorithm is used to calculate the invoice price based on a few factors,\n- the quantity in the order (which may be variable if usage pricing, otherwise determined when creating the order)\n- the price brackets data\n\nTo determine which formula is correct, please see the price formula documentation.\n',
      },
    ),
  },
  { ref: 'PlanPriceFormula' },
)

export type PlanPriceFormula = Static<typeof PlanPriceFormulaSchema>

export const PlanPeriodSchema = Type.Object(
  {
    length: Type.Integer({ description: 'The length of time.' }),
    unit: Type.Union(
      [Type.Literal('day'), Type.Literal('week'), Type.Literal('month'), Type.Literal('year')],
      { description: 'The unit of time.' },
    ),
  },
  { ref: 'PlanPeriod' },
)

export type PlanPeriod = Static<typeof PlanPeriodSchema>

export const PlanBillingTimingSchema = Type.Optional(
  Type.Union([Type.Literal('prepaid'), Type.Literal('postpaid')], {
    ref: 'PlanBillingTiming',
    description:
      'The billing timing in relation to the service period.\nFor `prepaid` plans the customer pays when the service period starts,\nwhereas, for `postpaid` plans, the customer pays when the service period ends.\n',
    default: 'prepaid',
  }),
)

export type PlanBillingTiming = Static<typeof PlanBillingTimingSchema>

export const CommonPlanSchema = Type.Object(
  {
    createdTime: Type.Optional(ServerTimestampSchema),
    currency: CurrencyCodeSchema,
    currencySign: Type.Optional(Type.String({ description: 'Currency sign.', readOnly: true })),
    customFields: Type.Optional(ResourceCustomFieldsSchema),
    id: Type.Optional(ResourceIdSchema),
    isTrialOnly: Type.Optional(
      Type.Boolean({
        description: 'Whether a plan has a trial without recurring instructions.',
        readOnly: true,
      }),
    ),
    name: Type.String({ description: 'The plan name, displayed on invoices and receipts.' }),
    pricing: PlanPriceFormulaSchema,
    productId: ResourceIdSchema,
    productOptions: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Name-value pairs to specify the product options.',
        examples: [{ color: 'red', size: 'xxl' }],
      }),
    ),
    recurringInterval: Type.Optional(
      Type.Intersect(
        [
          PlanPeriodSchema,
          Type.Object({
            billingTiming: Type.Optional(PlanBillingTimingSchema),
            limit: Type.Optional(
              Type.Integer({
                description:
                  'The number of invoices this subscription order will generate\n(if 1, it will not generate any beyond the initial order creation).\nFor example, set this property to `12`, when the `periodUnit` is month and the\n`periodDuration` is 1, for a 1 year contract billed monthly.\n',
              }),
            ),
          }),
        ],
        { description: 'The service interval. For a one-time item, use `null`.' },
      ),
    ),
    revision: Type.Optional(
      Type.Integer({
        description:
          'Increments when the plan is modified. \nCompare to materialized subscription items revision.\n',
        readOnly: true,
      }),
    ),
    setup: Type.Optional(
      Type.Object(
        {
          price: Type.Number({
            description: 'The price of a setup - 0 is a valid value (for free).',
          }),
        },
        { description: 'The setup. Set `null` if no setup.' },
      ),
    ),
    trial: Type.Optional(
      Type.Object(
        {
          period: PlanPeriodSchema,
          price: Type.Number({ description: 'The price of the trial. For a free trial, use `0`.' }),
        },
        { description: 'The trial. Set `null` if no trial.' },
      ),
    ),
    updatedTime: Type.Optional(ServerTimestampSchema),
  },
  { ref: 'CommonPlan' },
)

export type CommonPlan = Static<typeof CommonPlanSchema>

export const TimeUnitSchema = Type.Union(
  [
    Type.Literal('second'),
    Type.Literal('minute'),
    Type.Literal('hour'),
    Type.Literal('day'),
    Type.Literal('month'),
    Type.Literal('year'),
  ],
  { ref: 'TimeUnit' },
)

export type TimeUnit = Static<typeof TimeUnitSchema>

export const TimePluralUnitSchema = Type.Union(
  [
    Type.Literal('seconds'),
    Type.Literal('minutes'),
    Type.Literal('hours'),
    Type.Literal('days'),
    Type.Literal('months'),
    Type.Literal('years'),
  ],
  { ref: 'TimePluralUnit' },
)

export type TimePluralUnit = Static<typeof TimePluralUnitSchema>

export const DueTimeShiftInstructionSchema = Type.Optional(
  Type.Object(
    {
      duration: Type.Integer({ minimum: 1, description: 'The number of the units.' }),
      unit: Type.Union([TimeUnitSchema, TimePluralUnitSchema]),
    },
    {
      ref: 'DueTimeShiftInstruction',
      description:
        'The calculation instruction of due time.\nThis is used in conjunction with the **billing anchor** to calculate due time of invoice.\nThe chronology of due time shift is always **after**.\n',
      default: { duration: 1, unit: 'hour' },
    },
  ),
)

export type DueTimeShiftInstruction = Static<typeof DueTimeShiftInstructionSchema>

export const IssueTimeShiftInstructionSchema = Type.Object(
  {
    chronology: Type.Literal('before', {
      description: 'The chronology of the billing time relatively to the service period start.',
    }),
    duration: Type.Integer({ minimum: 1, description: 'The number of the units.' }),
    unit: Type.Union([TimeUnitSchema, TimePluralUnitSchema]),
  },
  {
    ref: 'IssueTimeShiftInstruction',
    description:
      'The calculation instruction of billing time.\nThis is used in conjunction with the **service period anchor** to calculate the time the invoice is issued.\n',
  },
)

export type IssueTimeShiftInstruction = Static<typeof IssueTimeShiftInstructionSchema>

export const InvoiceTimeShiftSchema = Type.Object(
  {
    dueTimeShift: Type.Optional(DueTimeShiftInstructionSchema),
    issueTimeShift: Type.Optional(IssueTimeShiftInstructionSchema),
  },
  {
    ref: 'InvoiceTimeShift',
    description:
      'The invoice time shift in conjunction with `billingTiming` allows to setup different billing use cases such as:\n- Bill immediately when the service period _starts_\n- Bill immediately after the service period _ends_\n- Bill _interval of time_ before the service period _starts_\n- Bill _interval of time_ after the service period _starts_\n- Bill _interval of time_ before the service period _ends_\n- Bill _interval of time_ after the service period _ends_\nIt allows to control the billing time.\n',
  },
)

export type InvoiceTimeShift = Static<typeof InvoiceTimeShiftSchema>

export const PlanSchema = Type.Intersect(
  [
    CommonPlanSchema,
    Type.Object({
      _links: Type.Optional(
        Type.Array(SelfLinkSchema, {
          minItems: 1,
          description: 'The links related to resource.',
          readOnly: true,
        }),
      ),
      invoiceTimeShift: Type.Optional(InvoiceTimeShiftSchema),
    }),
  ],
  { ref: 'Plan' },
)

export type Plan = Static<typeof PlanSchema>

export const PlanEmbedSchema = Type.Object(
  { plan: Type.Optional(PlanSchema) },
  { ref: 'PlanEmbed', description: 'Plan object.', readOnly: true },
)

export type PlanEmbed = Static<typeof PlanEmbedSchema>

export const ProductLinkSchema = LinkSchema

export type ProductLink = Static<typeof ProductLinkSchema>

export const InvoiceItemSchema = Type.Object(
  {
    _embedded: Type.Optional(
      Type.Array(Type.Union([ProductEmbedSchema, PlanEmbedSchema]), {
        minItems: 1,
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      }),
    ),
    _links: Type.Optional(
      Type.Array(Type.Union([SelfLinkSchema, ProductLinkSchema]), {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    createdTime: Type.Optional(ServerTimestampSchema),
    description: Type.Optional(Type.String({ description: "Invoice item's description." })),
    discountAmount: Type.Optional(
      Type.Number({ description: 'Invoice item discount amount.', readOnly: true }),
    ),
    id: Type.Optional(ResourceIdSchema),
    periodEndTime: Type.Optional(Type.String({ format: 'date-time', description: 'End time.' })),
    periodNumber: Type.Optional(
      Type.Integer({ description: 'Invoice item subscription order period number.' }),
    ),
    periodStartTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Start time.' }),
    ),
    price: Type.Optional(
      Type.Number({ description: "Invoice item's total price.", readOnly: true }),
    ),
    productId: Type.Optional(ResourceIdSchema),
    quantity: Type.Optional(Type.Integer({ description: "Invoice item's quantity." })),
    type: Type.Union([Type.Literal('debit'), Type.Literal('credit')], {
      description: "Invoice item's type.",
    }),
    unitPrice: Type.Number({ description: "Invoice item's price." }),
    updatedTime: Type.Optional(ServerTimestampSchema),
  },
  { ref: 'InvoiceItem' },
)

export type InvoiceItem = Static<typeof InvoiceItemSchema>

export const InvoiceShippingSchema = Type.Object(
  {
    calculator: Type.Union([Type.Literal('manual'), Type.Literal('rebilly')], {
      description: 'Shipping calculator.',
    }),
  },
  { ref: 'InvoiceShipping', description: 'Invoice shipping.' },
)

export type InvoiceShipping = Static<typeof InvoiceShippingSchema>

export const InvoiceTaxSchema = Type.Object(
  {
    amount: Type.Optional(Type.Integer({ description: 'A sum of all invoice taxes.' })),
    calculator: Type.Union([Type.Literal('manual'), Type.Literal('rebilly-taxjar')], {
      description: 'Tax calculator.',
    }),
  },
  { ref: 'InvoiceTax', description: 'Invoice taxes.' },
)

export type InvoiceTax = Static<typeof InvoiceTaxSchema>

export const CommonInvoiceSchema = Type.Object(
  {
    abandonedTime: Type.Optional(ServerTimestampSchema),
    amount: Type.Optional(Type.Number({ description: "The invoice's amount.", readOnly: true })),
    amountDue: Type.Optional(
      Type.Number({ description: "The invoice's due amount.", readOnly: true }),
    ),
    autopayRetryNumber: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'Invoice autopay retry number.',
        readOnly: true,
        default: 0,
      }),
    ),
    autopayScheduledTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Invoice autopay scheduled time.' }),
    ),
    billingAddress: Type.Optional(ContactObjectSchema),
    collectionPeriod: Type.Optional(
      Type.Integer({
        description: 'Collection period - difference between paidTime and issuedTime in days.',
        readOnly: true,
      }),
    ),
    createdTime: Type.Optional(ServerTimestampSchema),
    currency: CurrencyCodeSchema,
    delinquentCollectionPeriod: Type.Optional(
      Type.Integer({
        description:
          'Delinquent collection period - difference between paidTime and dueTime in days.',
        readOnly: true,
      }),
    ),
    deliveryAddress: Type.Optional(ContactObjectSchema),
    discountAmount: Type.Optional(
      Type.Number({ description: "The invoice's discounts amount.", readOnly: true }),
    ),
    discounts: Type.Optional(
      Type.Array(InvoiceDiscountSchema, { description: 'Discounts applied.', readOnly: true }),
    ),
    dueTime: Type.Optional(ServerTimestampSchema),
    id: Type.Optional(ResourceIdSchema),
    invoiceNumber: Type.Optional(
      Type.Integer({
        description:
          'An auto-incrementing number based on the sequence of invoices for any particular customer.',
        readOnly: true,
      }),
    ),
    issuedTime: Type.Optional(ServerTimestampSchema),
    items: Type.Optional(
      Type.Array(InvoiceItemSchema, { description: 'Invoice items array.', readOnly: true }),
    ),
    notes: Type.Optional(
      Type.String({
        description: 'Notes for the customer which will be displayed on the invoice.',
      }),
    ),
    paidTime: Type.Optional(ServerTimestampSchema),
    paymentFormUrl: Type.Optional(
      Type.String({
        description:
          "URL where the customer can be redirected to pay for the invoice\nwith one of the methods which are available for this customer.\nIt's an alternative to creating a new transaction with empty `methods`.\n",
        readOnly: true,
      }),
    ),
    poNumber: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Purchase order number which will be displayed on the invoice.',
          examples: ['PO123456'],
        }),
        Type.Null(),
      ]),
    ),
    shipping: Type.Optional(InvoiceShippingSchema),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('draft'),
          Type.Literal('unpaid'),
          Type.Literal('paid'),
          Type.Literal('past-due'),
          Type.Literal('delinquent'),
          Type.Literal('abandoned'),
          Type.Literal('voided'),
          Type.Literal('partially-refunded'),
          Type.Literal('refunded'),
          Type.Literal('disputed'),
        ],
        { description: 'Invoice status.', readOnly: true },
      ),
    ),
    subscriptionId: Type.Optional(ResourceIdSchema),
    subtotalAmount: Type.Optional(
      Type.Number({ description: "The invoice's subtotal amount.", readOnly: true }),
    ),
    tax: Type.Optional(InvoiceTaxSchema),
    updatedTime: Type.Optional(ServerTimestampSchema),
    voidedTime: Type.Optional(ServerTimestampSchema),
    websiteId: ResourceIdSchema,
  },
  { ref: 'CommonInvoice' },
)

export type CommonInvoice = Static<typeof CommonInvoiceSchema>

export const OrganizationQuestionnaireSchema = Type.Object(
  {
    integrationType: Type.Optional(
      Type.String({ description: 'What kind of integration organization looks for.' }),
    ),
    launchTiming: Type.Optional(Type.String({ description: 'Desired time to go live.' })),
    monthlyTransactions: Type.Optional(
      Type.String({ description: 'The amount of monthly processed transaction.' }),
    ),
    products: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of products organization is interested in.',
      }),
    ),
    role: Type.Optional(Type.String({ description: 'The role of the owner.' })),
  },
  { ref: 'OrganizationQuestionnaire' },
)

export type OrganizationQuestionnaire = Static<typeof OrganizationQuestionnaireSchema>

export const OrganizationSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    address: Type.Optional(
      Type.String({ maxLength: 60, description: 'The organization street address.' }),
    ),
    address2: Type.Optional(
      Type.String({ maxLength: 60, description: 'The organization street address.' }),
    ),
    city: Type.Optional(Type.String({ maxLength: 45, description: 'The organization city.' })),
    country: Type.String({
      pattern: '^[A-Z]{2}$',
      description: 'The organization country ISO Alpha-2 code.',
    }),
    createdTime: Type.Optional(ServerTimestampSchema),
    emails: Type.Optional(ContactEmailsSchema),
    id: Type.Optional(ResourceIdSchema),
    invoiceTimeZone: Type.Optional(
      Type.String({
        maxLength: 50,
        description:
          'Invoice will use this time zone to display time otherwise UTC will be used. Example "America/New_York".',
      }),
    ),
    isPrimary: Type.Optional(
      Type.Boolean({
        description:
          'True, if Organization is primary (available to set as true only, other organizations will become as isPrimary=false).',
      }),
    ),
    name: Type.String({ maxLength: 60, description: 'The organization name.' }),
    phoneNumbers: Type.Optional(ContactPhoneNumbersSchema),
    postalCode: Type.Optional(
      Type.String({ maxLength: 10, description: 'The organization postal code.' }),
    ),
    questionnaire: Type.Optional(OrganizationQuestionnaireSchema),
    region: Type.Optional(
      Type.String({ maxLength: 45, description: 'The organization region (state).' }),
    ),
    taxDescriptor: Type.Optional(
      Type.String({
        maxLength: 255,
        description: "The organization's tax label. This will be displayed on the invoice.",
      }),
    ),
    updatedTime: Type.Optional(ServerTimestampSchema),
  },
  { ref: 'Organization' },
)

export type Organization = Static<typeof OrganizationSchema>

export const OrganizationEmbedSchema = Type.Object(
  { organization: Type.Optional(OrganizationSchema) },
  { ref: 'OrganizationEmbed', description: 'Organization object.', readOnly: true },
)

export type OrganizationEmbed = Static<typeof OrganizationEmbedSchema>

export const OrganizationLinkSchema = LinkSchema

export type OrganizationLink = Static<typeof OrganizationLinkSchema>

export const TransactionAllocationsLinkSchema = LinkSchema

export type TransactionAllocationsLink = Static<typeof TransactionAllocationsLinkSchema>

export const RecalculateInvoiceLinkSchema = LinkSchema

export type RecalculateInvoiceLink = Static<typeof RecalculateInvoiceLinkSchema>

export const SubscriptionLinkSchema = LinkSchema

export type SubscriptionLink = Static<typeof SubscriptionLinkSchema>

export const InvoiceRetryScheduleInstructionSchema = Type.Object(
  {
    method: Type.Union([
      Type.Literal('intelligent'),
      Type.Literal('immediately'),
      Type.Literal('date-interval'),
      Type.Literal('day-of-month'),
      Type.Literal('day-of-week'),
    ]),
  },
  {
    ref: 'InvoiceRetryScheduleInstruction',
    description: 'The calculation instruction of scheduled time.',
  },
)

export type InvoiceRetryScheduleInstruction = Static<typeof InvoiceRetryScheduleInstructionSchema>

export const GatewayAccountLinkSchema = LinkSchema

export type GatewayAccountLink = Static<typeof GatewayAccountLinkSchema>

export const PaymentCardLinkSchema = LinkSchema

export type PaymentCardLink = Static<typeof PaymentCardLinkSchema>

export const ParentTransactionLinkSchema = LinkSchema

export type ParentTransactionLink = Static<typeof ParentTransactionLinkSchema>

export const RetriedTransactionLinkSchema = LinkSchema

export type RetriedTransactionLink = Static<typeof RetriedTransactionLinkSchema>

export const RefundUrlLinkSchema = LinkSchema

export type RefundUrlLink = Static<typeof RefundUrlLinkSchema>

export const TransactionUpdateUrlLinkSchema = LinkSchema

export type TransactionUpdateUrlLink = Static<typeof TransactionUpdateUrlLinkSchema>

export const DisputeLinkSchema = LinkSchema

export type DisputeLink = Static<typeof DisputeLinkSchema>

export const InvoicesLinkSchema = LinkSchema

export type InvoicesLink = Static<typeof InvoicesLinkSchema>

export const QueryUrlLinkSchema = LinkSchema

export type QueryUrlLink = Static<typeof QueryUrlLinkSchema>

export const LanguageIsoCodeSchema = Type.String({
  ref: 'LanguageIsoCode',
  pattern: '[a-zA-Z]{2}',
  description: 'Language (two letter ISO 639-1 code).',
  examples: ['US'],
})

export type LanguageIsoCode = Static<typeof LanguageIsoCodeSchema>

export const MoneyAmountSchema = Type.Number({ ref: 'MoneyAmount', examples: [10] })

export type MoneyAmount = Static<typeof MoneyAmountSchema>

export const MoneySchema = Type.Object(
  { amount: MoneyAmountSchema, currency: CurrencyCodeSchema },
  { ref: 'Money' },
)

export type Money = Static<typeof MoneySchema>

export const PurchaseBumpStatusSchema = Type.Union(
  [
    Type.Literal('presented'),
    Type.Literal('rejected'),
    Type.Literal('selected'),
    Type.Literal('unknown'),
  ],
  { ref: 'PurchaseBumpStatus', description: 'Bump offer status.' },
)

export type PurchaseBumpStatus = Static<typeof PurchaseBumpStatusSchema>

export const PurchaseBumpOfferSchema = Type.Object(
  {
    bumpAmount: MoneyAmountSchema,
    bumpAmountInUsd: Type.Optional(MoneyAmountSchema),
    customFields: Type.Optional(ResourceCustomFieldsSchema),
    offerId: Type.String({ description: 'Offer ID.' }),
    offerType: Type.String({ description: 'Offer Type.', examples: ['bonus'] }),
  },
  { ref: 'PurchaseBumpOffer' },
)

export type PurchaseBumpOffer = Static<typeof PurchaseBumpOfferSchema>

export const PurchaseBumpOfferListSchema = Type.Array(PurchaseBumpOfferSchema, {
  ref: 'PurchaseBumpOfferList',
  minItems: 1,
})

export type PurchaseBumpOfferList = Static<typeof PurchaseBumpOfferListSchema>

export const PurchaseBumpSplitVersionNameSchema = Type.String({
  ref: 'PurchaseBumpSplitVersionName',
  description: 'The name of bump offer version, useful to make split tests.',
})

export type PurchaseBumpSplitVersionName = Static<typeof PurchaseBumpSplitVersionNameSchema>

export const TransactionNotificationUrlSchema = Type.String({
  ref: 'TransactionNotificationUrl',
  format: 'uri',
  description:
    "The URL where a server-to-server POST notification will be sent.  It  will be sent when the\ntransaction's result is finalized after a timeout or an offsite interaction. Do not trust the\nnotification; follow with a GET request to confirm the result of the transaction. Please\nrespond with a 2xx HTTP status code, or we will reattempt the request again.\nThe 2 placeholders are available to use in this URI: `{id}` and `{result}`.\n",
})

export type TransactionNotificationUrl = Static<typeof TransactionNotificationUrlSchema>

export const CommonScheduleInstructionSchema = Type.Object(
  {
    method: Type.Union([
      Type.Literal('auto'),
      Type.Literal('intelligent'),
      Type.Literal('immediately'),
      Type.Literal('date-interval'),
      Type.Literal('day-of-month'),
      Type.Literal('day-of-week'),
    ]),
  },
  {
    ref: 'CommonScheduleInstruction',
    description: 'The calculation instruction of scheduled time.',
  },
)

export type CommonScheduleInstruction = Static<typeof CommonScheduleInstructionSchema>

export const PaymentRetrySchema = Type.Object(
  {
    afterAttemptPolicy: Type.Union(
      [Type.Literal('none'), Type.Literal('change-subscription-renewal-time')],
      { description: 'The policy on the attempt finishes.' },
    ),
    afterRetryEndPolicy: Type.Union([Type.Literal('none'), Type.Literal('cancel-subscription')], {
      description: 'The policy on the retry ends.',
    }),
    attempts: Type.Array(
      Type.Object({
        paymentInstruction: AmountAdjustmentSchema,
        scheduleInstruction: CommonScheduleInstructionSchema,
      }),
      { minItems: 1 },
    ),
  },
  { ref: 'PaymentRetry' },
)

export type PaymentRetry = Static<typeof PaymentRetrySchema>

export const AuthTransactionEmbedSchema = Type.Cyclic(
  {
    InvoiceSchema: Type.Intersect([
      CommonInvoiceSchema,
      Type.Any(),
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(
            Type.Union([
              CustomerEmbedSchema,
              WebsiteEmbedSchema,
              OrganizationEmbedSchema,
              LeadSourceEmbedSchema,
            ]),
            {
              minItems: 1,
              description:
                'Any embedded objects available that are requested by the `expand` querystring parameter.',
              readOnly: true,
            },
          ),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
              SelfLinkSchema,
              CustomerLinkSchema,
              WebsiteLinkSchema,
              OrganizationLinkSchema,
              LeadSourceLinkSchema,
              TransactionAllocationsLinkSchema,
              RecalculateInvoiceLinkSchema,
              SubscriptionLinkSchema,
            ]),
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        customerId: Type.Optional(ResourceIdSchema),
        dueReminderNumber: Type.Optional(
          Type.Integer({
            description: 'Number of past due reminder events triggered.',
            readOnly: true,
          }),
        ),
        dueReminderTime: Type.Optional(Type.Union([ServerTimestampSchema, Type.Null()])),
        retryInstruction: Type.Optional(
          Type.Object(
            {
              afterAttemptPolicies: Type.Array(Type.Literal('change-subscription-renewal-time'), {
                description: 'The policy on the attempt finishes.',
              }),
              afterRetryEndPolicies: Type.Array(
                Type.Union([Type.Literal('abandon-invoice'), Type.Literal('cancel-subscription')]),
                { description: 'The policy on the retry ends.' },
              ),
              attempts: Type.Array(
                Type.Object({ scheduleInstruction: InvoiceRetryScheduleInstructionSchema }),
                { minItems: 1 },
              ),
            },
            { description: 'The invoice retry instruction.' },
          ),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The number of times the invoice data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
            readOnly: true,
          }),
        ),
        transactions: Type.Optional(
          Type.Array(Type.Ref('TransactionSchema'), {
            description: 'Invoice transactions array.',
            readOnly: true,
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('initial'),
              Type.Literal('renewal'),
              Type.Literal('interim'),
              Type.Literal('cancellation'),
              Type.Literal('one-time'),
              Type.Literal('refund'),
              Type.Literal('charge'),
            ],
            { description: 'Invoice type.', readOnly: true },
          ),
        ),
      }),
    ]),
    InvoicesEmbedSchema: Type.Object(
      { invoices: Type.Optional(Type.Array(Type.Ref('InvoiceSchema'))) },
      { description: 'Invoices collection.', readOnly: true },
    ),
    ParentTransactionEmbedSchema: Type.Object(
      { parentTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Retried Transaction object.', readOnly: true },
    ),
    PaymentCardSchema: Type.Intersect([
      CommonPaymentCardSchema,
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(Type.Union([Type.Ref('AuthTransactionEmbedSchema'), CustomerEmbedSchema]), {
            minItems: 1,
            description:
              'Any embedded objects available that are requested by the `expand` querystring parameter.',
            readOnly: true,
          }),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
              SelfLinkSchema,
              CustomerLinkSchema,
              AuthTransactionLinkSchema,
              ApprovalUrlLinkSchema,
            ]),
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        expirationReminderNumber: Type.Optional(
          Type.Integer({
            description: 'Number of expiration reminder events triggered.',
            readOnly: true,
          }),
        ),
        expirationReminderTime: Type.Optional(Type.Union([ServerTimestampSchema, Type.Null()])),
        stickyGatewayAccountId: Type.Optional(
          Type.String({
            description: 'Default gateway account ID used for transactions.',
            readOnly: true,
          }),
        ),
      }),
    ]),
    PaymentCardEmbedSchema: Type.Object(
      { paymentCard: Type.Optional(Type.Ref('PaymentCardSchema')) },
      { description: 'Payment Card object.', readOnly: true },
    ),
    RetriedTransactionEmbedSchema: Type.Object(
      { retriedTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Parent Transaction object.', readOnly: true },
    ),
    TransactionSchema: Type.Intersect([
      CommonTransactionSchema,
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Ref('ParentTransactionEmbedSchema'),
              Type.Ref('RetriedTransactionEmbedSchema'),
              GatewayAccountEmbedSchema,
              CustomerEmbedSchema,
              LeadSourceEmbedSchema,
              WebsiteEmbedSchema,
              Type.Ref('PaymentCardEmbedSchema'),
              BankAccountEmbedSchema,
              Type.Ref('InvoicesEmbedSchema'),
            ]),
            {
              minItems: 1,
              description:
                'Any embedded objects available that are requested by the `expand` querystring parameter.',
              readOnly: true,
            },
          ),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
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
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        acquirerName: Type.Optional(AcquirerNameSchema),
        arn: Type.Optional(
          Type.String({
            description: 'The acquirer reference number.',
            examples: ['74836950144358910018150'],
            readOnly: true,
          }),
        ),
        bin: Type.Optional(Type.String({ description: 'Payment Card BIN.', readOnly: true })),
        bumpOffer: Type.Optional(
          Type.Object(
            {
              language: Type.Optional(LanguageIsoCodeSchema),
              order: Type.Optional(MoneySchema),
              outcome: Type.Optional(PurchaseBumpStatusSchema),
              presentedOffers: Type.Optional(PurchaseBumpOfferListSchema),
              selectedOffer: Type.Optional(PurchaseBumpOfferSchema),
              version: Type.Optional(PurchaseBumpSplitVersionNameSchema),
            },
            {
              description: 'Bump offer information. Null if hasBumpOffer is false.',
              readOnly: true,
            },
          ),
        ),
        dcc: Type.Optional(
          Type.Object(
            {
              base: Type.Optional(MoneySchema),
              outcome: Type.Optional(
                Type.Union(
                  [Type.Literal('rejected'), Type.Literal('selected'), Type.Literal('unknown')],
                  { description: 'Dynamic Currency Conversion outcome.' },
                ),
              ),
              quote: Type.Optional(MoneySchema),
              usdMarkup: Type.Optional(MoneyAmountSchema),
            },
            {
              description:
                'Dynamic Currency Conversion detailed information. Null if hasDcc is false.',
              readOnly: true,
            },
          ),
        ),
        discrepancyTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The time of the most recent discrepancy on the transaction.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        disputeStatus: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('response-needed'),
                Type.Literal('under-review'),
                Type.Literal('forfeited'),
                Type.Literal('won'),
                Type.Literal('lost'),
                Type.Literal('unknown'),
              ],
              { description: "The dispute's status, else null.", readOnly: true },
            ),
            Type.Null(),
          ]),
        ),
        disputeTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'Time the dispute was created, else null.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        gateway: Type.Optional(
          Type.Object(
            {
              avsResponse: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(Type.String({ description: 'The response code.' })),
                    message: Type.Optional(Type.String({ description: 'The response message.' })),
                    originalCode: Type.Optional(
                      Type.String({ description: 'The raw response code.' }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: 'The raw response message.' }),
                    ),
                  },
                  { description: "The AVS gateway's response." },
                ),
              ),
              cvvResponse: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(Type.String({ description: 'The response code.' })),
                    message: Type.Optional(Type.String({ description: 'The response message.' })),
                    originalCode: Type.Optional(
                      Type.String({ description: 'The raw response code.' }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: 'The raw response message.' }),
                    ),
                  },
                  { description: "The CVV gateway's response." },
                ),
              ),
              response: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(
                      Type.String({ description: "The gateway's response code." }),
                    ),
                    message: Type.Optional(
                      Type.String({ description: "The gateway's response message." }),
                    ),
                    originalCode: Type.Optional(
                      Type.String({ description: "The raw, unmapped gateway's response code." }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: "The raw, unmapped gateway's response message." }),
                    ),
                    type: Type.Optional(
                      Type.String({ description: "The gateway's response type." }),
                    ),
                  },
                  { description: "The gateway's response." },
                ),
              ),
            },
            { description: 'The related gateway information.', readOnly: true },
          ),
        ),
        gatewayAccountId: Type.Optional(ResourceIdSchema),
        gatewayTransactionId: Type.Optional(ResourceIdSchema),
        hadDiscrepancy: Type.Optional(
          Type.Boolean({
            description:
              'True if the transaction has been updated due to a discrepancy with its. source of truth.',
            readOnly: true,
          }),
        ),
        hasBumpOffer: Type.Optional(
          Type.Boolean({ description: 'True if transaction has a Bump offer.', readOnly: true }),
        ),
        hasDcc: Type.Optional(
          Type.Boolean({
            description: 'True if transaction has Dynamic Currency Conversion applied.',
            readOnly: true,
          }),
        ),
        isDisputed: Type.Optional(
          Type.Boolean({ description: 'True if transaction is disputed.', readOnly: true }),
        ),
        isMerchantInitiated: Type.Optional(
          Type.Boolean({ description: 'True if the transaction was initiated by the merchant.' }),
        ),
        isProcessedOutside: Type.Optional(
          Type.Boolean({
            description: 'True if the transaction was processed outside of Rebilly.',
          }),
        ),
        isReconciled: Type.Optional(
          Type.Boolean({
            description: 'True if the transaction has been verified with gateway batch data.',
            readOnly: true,
          }),
        ),
        method: Type.Optional(PaymentMethodSchema),
        notificationUrl: Type.Optional(TransactionNotificationUrlSchema),
        orderId: Type.Optional(
          Type.String({
            description:
              "The transaction's order ID.  This ID must be unique within a 24 hour period. This field was renamed to the `requestId`.",
            deprecated: true,
          }),
        ),
        paymentInstrument: Type.Optional(PaymentInstrumentSchema),
        referenceData: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.String(), {
              description: 'Transaction reference data.',
              examples: [{ gatewayTransactionId: 'GAT123' }],
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        reportAmount: Type.Optional(
          Type.Number({
            description:
              'Transaction amount converted to organization&nbsp;selected report currency.',
            readOnly: true,
          }),
        ),
        reportCurrency: Type.Optional(CurrencyCodeSchema),
        retriedTransactionId: Type.Optional(ResourceIdSchema),
        retriesResult: Type.Optional(
          Type.Union(
            [
              Type.Literal('approved'),
              Type.Literal('canceled'),
              Type.Literal('declined'),
              Type.Literal('scheduled'),
            ],
            { description: 'Retries sequence result.', readOnly: true },
          ),
        ),
        retryInstruction: Type.Optional(PaymentRetrySchema),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The number of times the transaction data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
            readOnly: true,
          }),
        ),
        riskMetadata: Type.Optional(RiskMetadataSchema),
        riskScore: Type.Optional(
          Type.Integer({ description: "The transaction's risk score.", readOnly: true }),
        ),
        scheduledTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The time the transaction is scheduled for collection.',
          }),
        ),
        settlementTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The time that the transaction was settled by the banking instuition.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        velocity: Type.Optional(
          Type.Integer({
            description: 'The number of transactions by the same customer in the past 24 hours.',
          }),
        ),
      }),
    ]),
    AuthTransactionEmbedSchema: Type.Object(
      { authTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Auth Transaction object.', readOnly: true },
    ),
  },
  'AuthTransactionEmbedSchema',
  { ref: 'AuthTransactionEmbed' },
)

export type AuthTransactionEmbed = Static<typeof AuthTransactionEmbedSchema>

export const TransactionSchema = Type.Cyclic(
  {
    InvoiceSchema: Type.Intersect([
      CommonInvoiceSchema,
      Type.Any(),
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(
            Type.Union([
              CustomerEmbedSchema,
              WebsiteEmbedSchema,
              OrganizationEmbedSchema,
              LeadSourceEmbedSchema,
            ]),
            {
              minItems: 1,
              description:
                'Any embedded objects available that are requested by the `expand` querystring parameter.',
              readOnly: true,
            },
          ),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
              SelfLinkSchema,
              CustomerLinkSchema,
              WebsiteLinkSchema,
              OrganizationLinkSchema,
              LeadSourceLinkSchema,
              TransactionAllocationsLinkSchema,
              RecalculateInvoiceLinkSchema,
              SubscriptionLinkSchema,
            ]),
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        customerId: Type.Optional(ResourceIdSchema),
        dueReminderNumber: Type.Optional(
          Type.Integer({
            description: 'Number of past due reminder events triggered.',
            readOnly: true,
          }),
        ),
        dueReminderTime: Type.Optional(Type.Union([ServerTimestampSchema, Type.Null()])),
        retryInstruction: Type.Optional(
          Type.Object(
            {
              afterAttemptPolicies: Type.Array(Type.Literal('change-subscription-renewal-time'), {
                description: 'The policy on the attempt finishes.',
              }),
              afterRetryEndPolicies: Type.Array(
                Type.Union([Type.Literal('abandon-invoice'), Type.Literal('cancel-subscription')]),
                { description: 'The policy on the retry ends.' },
              ),
              attempts: Type.Array(
                Type.Object({ scheduleInstruction: InvoiceRetryScheduleInstructionSchema }),
                { minItems: 1 },
              ),
            },
            { description: 'The invoice retry instruction.' },
          ),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The number of times the invoice data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
            readOnly: true,
          }),
        ),
        transactions: Type.Optional(
          Type.Array(Type.Ref('TransactionSchema'), {
            description: 'Invoice transactions array.',
            readOnly: true,
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('initial'),
              Type.Literal('renewal'),
              Type.Literal('interim'),
              Type.Literal('cancellation'),
              Type.Literal('one-time'),
              Type.Literal('refund'),
              Type.Literal('charge'),
            ],
            { description: 'Invoice type.', readOnly: true },
          ),
        ),
      }),
    ]),
    InvoicesEmbedSchema: Type.Object(
      { invoices: Type.Optional(Type.Array(Type.Ref('InvoiceSchema'))) },
      { description: 'Invoices collection.', readOnly: true },
    ),
    ParentTransactionEmbedSchema: Type.Object(
      { parentTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Retried Transaction object.', readOnly: true },
    ),
    PaymentCardSchema: Type.Intersect([
      CommonPaymentCardSchema,
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(Type.Union([Type.Ref('AuthTransactionEmbedSchema'), CustomerEmbedSchema]), {
            minItems: 1,
            description:
              'Any embedded objects available that are requested by the `expand` querystring parameter.',
            readOnly: true,
          }),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
              SelfLinkSchema,
              CustomerLinkSchema,
              AuthTransactionLinkSchema,
              ApprovalUrlLinkSchema,
            ]),
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        expirationReminderNumber: Type.Optional(
          Type.Integer({
            description: 'Number of expiration reminder events triggered.',
            readOnly: true,
          }),
        ),
        expirationReminderTime: Type.Optional(Type.Union([ServerTimestampSchema, Type.Null()])),
        stickyGatewayAccountId: Type.Optional(
          Type.String({
            description: 'Default gateway account ID used for transactions.',
            readOnly: true,
          }),
        ),
      }),
    ]),
    PaymentCardEmbedSchema: Type.Object(
      { paymentCard: Type.Optional(Type.Ref('PaymentCardSchema')) },
      { description: 'Payment Card object.', readOnly: true },
    ),
    RetriedTransactionEmbedSchema: Type.Object(
      { retriedTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Parent Transaction object.', readOnly: true },
    ),
    AuthTransactionEmbedSchema: Type.Object(
      { authTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Auth Transaction object.', readOnly: true },
    ),
    TransactionSchema: Type.Intersect([
      CommonTransactionSchema,
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Ref('ParentTransactionEmbedSchema'),
              Type.Ref('RetriedTransactionEmbedSchema'),
              GatewayAccountEmbedSchema,
              CustomerEmbedSchema,
              LeadSourceEmbedSchema,
              WebsiteEmbedSchema,
              Type.Ref('PaymentCardEmbedSchema'),
              BankAccountEmbedSchema,
              Type.Ref('InvoicesEmbedSchema'),
            ]),
            {
              minItems: 1,
              description:
                'Any embedded objects available that are requested by the `expand` querystring parameter.',
              readOnly: true,
            },
          ),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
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
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        acquirerName: Type.Optional(AcquirerNameSchema),
        arn: Type.Optional(
          Type.String({
            description: 'The acquirer reference number.',
            examples: ['74836950144358910018150'],
            readOnly: true,
          }),
        ),
        bin: Type.Optional(Type.String({ description: 'Payment Card BIN.', readOnly: true })),
        bumpOffer: Type.Optional(
          Type.Object(
            {
              language: Type.Optional(LanguageIsoCodeSchema),
              order: Type.Optional(MoneySchema),
              outcome: Type.Optional(PurchaseBumpStatusSchema),
              presentedOffers: Type.Optional(PurchaseBumpOfferListSchema),
              selectedOffer: Type.Optional(PurchaseBumpOfferSchema),
              version: Type.Optional(PurchaseBumpSplitVersionNameSchema),
            },
            {
              description: 'Bump offer information. Null if hasBumpOffer is false.',
              readOnly: true,
            },
          ),
        ),
        dcc: Type.Optional(
          Type.Object(
            {
              base: Type.Optional(MoneySchema),
              outcome: Type.Optional(
                Type.Union(
                  [Type.Literal('rejected'), Type.Literal('selected'), Type.Literal('unknown')],
                  { description: 'Dynamic Currency Conversion outcome.' },
                ),
              ),
              quote: Type.Optional(MoneySchema),
              usdMarkup: Type.Optional(MoneyAmountSchema),
            },
            {
              description:
                'Dynamic Currency Conversion detailed information. Null if hasDcc is false.',
              readOnly: true,
            },
          ),
        ),
        discrepancyTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The time of the most recent discrepancy on the transaction.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        disputeStatus: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('response-needed'),
                Type.Literal('under-review'),
                Type.Literal('forfeited'),
                Type.Literal('won'),
                Type.Literal('lost'),
                Type.Literal('unknown'),
              ],
              { description: "The dispute's status, else null.", readOnly: true },
            ),
            Type.Null(),
          ]),
        ),
        disputeTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'Time the dispute was created, else null.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        gateway: Type.Optional(
          Type.Object(
            {
              avsResponse: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(Type.String({ description: 'The response code.' })),
                    message: Type.Optional(Type.String({ description: 'The response message.' })),
                    originalCode: Type.Optional(
                      Type.String({ description: 'The raw response code.' }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: 'The raw response message.' }),
                    ),
                  },
                  { description: "The AVS gateway's response." },
                ),
              ),
              cvvResponse: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(Type.String({ description: 'The response code.' })),
                    message: Type.Optional(Type.String({ description: 'The response message.' })),
                    originalCode: Type.Optional(
                      Type.String({ description: 'The raw response code.' }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: 'The raw response message.' }),
                    ),
                  },
                  { description: "The CVV gateway's response." },
                ),
              ),
              response: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(
                      Type.String({ description: "The gateway's response code." }),
                    ),
                    message: Type.Optional(
                      Type.String({ description: "The gateway's response message." }),
                    ),
                    originalCode: Type.Optional(
                      Type.String({ description: "The raw, unmapped gateway's response code." }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: "The raw, unmapped gateway's response message." }),
                    ),
                    type: Type.Optional(
                      Type.String({ description: "The gateway's response type." }),
                    ),
                  },
                  { description: "The gateway's response." },
                ),
              ),
            },
            { description: 'The related gateway information.', readOnly: true },
          ),
        ),
        gatewayAccountId: Type.Optional(ResourceIdSchema),
        gatewayTransactionId: Type.Optional(ResourceIdSchema),
        hadDiscrepancy: Type.Optional(
          Type.Boolean({
            description:
              'True if the transaction has been updated due to a discrepancy with its. source of truth.',
            readOnly: true,
          }),
        ),
        hasBumpOffer: Type.Optional(
          Type.Boolean({ description: 'True if transaction has a Bump offer.', readOnly: true }),
        ),
        hasDcc: Type.Optional(
          Type.Boolean({
            description: 'True if transaction has Dynamic Currency Conversion applied.',
            readOnly: true,
          }),
        ),
        isDisputed: Type.Optional(
          Type.Boolean({ description: 'True if transaction is disputed.', readOnly: true }),
        ),
        isMerchantInitiated: Type.Optional(
          Type.Boolean({ description: 'True if the transaction was initiated by the merchant.' }),
        ),
        isProcessedOutside: Type.Optional(
          Type.Boolean({
            description: 'True if the transaction was processed outside of Rebilly.',
          }),
        ),
        isReconciled: Type.Optional(
          Type.Boolean({
            description: 'True if the transaction has been verified with gateway batch data.',
            readOnly: true,
          }),
        ),
        method: Type.Optional(PaymentMethodSchema),
        notificationUrl: Type.Optional(TransactionNotificationUrlSchema),
        orderId: Type.Optional(
          Type.String({
            description:
              "The transaction's order ID.  This ID must be unique within a 24 hour period. This field was renamed to the `requestId`.",
            deprecated: true,
          }),
        ),
        paymentInstrument: Type.Optional(PaymentInstrumentSchema),
        referenceData: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.String(), {
              description: 'Transaction reference data.',
              examples: [{ gatewayTransactionId: 'GAT123' }],
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        reportAmount: Type.Optional(
          Type.Number({
            description:
              'Transaction amount converted to organization&nbsp;selected report currency.',
            readOnly: true,
          }),
        ),
        reportCurrency: Type.Optional(CurrencyCodeSchema),
        retriedTransactionId: Type.Optional(ResourceIdSchema),
        retriesResult: Type.Optional(
          Type.Union(
            [
              Type.Literal('approved'),
              Type.Literal('canceled'),
              Type.Literal('declined'),
              Type.Literal('scheduled'),
            ],
            { description: 'Retries sequence result.', readOnly: true },
          ),
        ),
        retryInstruction: Type.Optional(PaymentRetrySchema),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The number of times the transaction data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
            readOnly: true,
          }),
        ),
        riskMetadata: Type.Optional(RiskMetadataSchema),
        riskScore: Type.Optional(
          Type.Integer({ description: "The transaction's risk score.", readOnly: true }),
        ),
        scheduledTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The time the transaction is scheduled for collection.',
          }),
        ),
        settlementTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The time that the transaction was settled by the banking instuition.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        velocity: Type.Optional(
          Type.Integer({
            description: 'The number of transactions by the same customer in the past 24 hours.',
          }),
        ),
      }),
    ]),
  },
  'TransactionSchema',
  { ref: 'Transaction' },
)

export type Transaction = Static<typeof TransactionSchema>

export const ParentTransactionEmbedSchema = Type.Cyclic(
  {
    InvoiceSchema: Type.Intersect([
      CommonInvoiceSchema,
      Type.Any(),
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(
            Type.Union([
              CustomerEmbedSchema,
              WebsiteEmbedSchema,
              OrganizationEmbedSchema,
              LeadSourceEmbedSchema,
            ]),
            {
              minItems: 1,
              description:
                'Any embedded objects available that are requested by the `expand` querystring parameter.',
              readOnly: true,
            },
          ),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
              SelfLinkSchema,
              CustomerLinkSchema,
              WebsiteLinkSchema,
              OrganizationLinkSchema,
              LeadSourceLinkSchema,
              TransactionAllocationsLinkSchema,
              RecalculateInvoiceLinkSchema,
              SubscriptionLinkSchema,
            ]),
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        customerId: Type.Optional(ResourceIdSchema),
        dueReminderNumber: Type.Optional(
          Type.Integer({
            description: 'Number of past due reminder events triggered.',
            readOnly: true,
          }),
        ),
        dueReminderTime: Type.Optional(Type.Union([ServerTimestampSchema, Type.Null()])),
        retryInstruction: Type.Optional(
          Type.Object(
            {
              afterAttemptPolicies: Type.Array(Type.Literal('change-subscription-renewal-time'), {
                description: 'The policy on the attempt finishes.',
              }),
              afterRetryEndPolicies: Type.Array(
                Type.Union([Type.Literal('abandon-invoice'), Type.Literal('cancel-subscription')]),
                { description: 'The policy on the retry ends.' },
              ),
              attempts: Type.Array(
                Type.Object({ scheduleInstruction: InvoiceRetryScheduleInstructionSchema }),
                { minItems: 1 },
              ),
            },
            { description: 'The invoice retry instruction.' },
          ),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The number of times the invoice data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
            readOnly: true,
          }),
        ),
        transactions: Type.Optional(
          Type.Array(Type.Ref('TransactionSchema'), {
            description: 'Invoice transactions array.',
            readOnly: true,
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('initial'),
              Type.Literal('renewal'),
              Type.Literal('interim'),
              Type.Literal('cancellation'),
              Type.Literal('one-time'),
              Type.Literal('refund'),
              Type.Literal('charge'),
            ],
            { description: 'Invoice type.', readOnly: true },
          ),
        ),
      }),
    ]),
    InvoicesEmbedSchema: Type.Object(
      { invoices: Type.Optional(Type.Array(Type.Ref('InvoiceSchema'))) },
      { description: 'Invoices collection.', readOnly: true },
    ),
    PaymentCardSchema: Type.Intersect([
      CommonPaymentCardSchema,
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(Type.Union([Type.Ref('AuthTransactionEmbedSchema'), CustomerEmbedSchema]), {
            minItems: 1,
            description:
              'Any embedded objects available that are requested by the `expand` querystring parameter.',
            readOnly: true,
          }),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
              SelfLinkSchema,
              CustomerLinkSchema,
              AuthTransactionLinkSchema,
              ApprovalUrlLinkSchema,
            ]),
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        expirationReminderNumber: Type.Optional(
          Type.Integer({
            description: 'Number of expiration reminder events triggered.',
            readOnly: true,
          }),
        ),
        expirationReminderTime: Type.Optional(Type.Union([ServerTimestampSchema, Type.Null()])),
        stickyGatewayAccountId: Type.Optional(
          Type.String({
            description: 'Default gateway account ID used for transactions.',
            readOnly: true,
          }),
        ),
      }),
    ]),
    PaymentCardEmbedSchema: Type.Object(
      { paymentCard: Type.Optional(Type.Ref('PaymentCardSchema')) },
      { description: 'Payment Card object.', readOnly: true },
    ),
    RetriedTransactionEmbedSchema: Type.Object(
      { retriedTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Parent Transaction object.', readOnly: true },
    ),
    TransactionSchema: Type.Intersect([
      CommonTransactionSchema,
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Ref('ParentTransactionEmbedSchema'),
              Type.Ref('RetriedTransactionEmbedSchema'),
              GatewayAccountEmbedSchema,
              CustomerEmbedSchema,
              LeadSourceEmbedSchema,
              WebsiteEmbedSchema,
              Type.Ref('PaymentCardEmbedSchema'),
              BankAccountEmbedSchema,
              Type.Ref('InvoicesEmbedSchema'),
            ]),
            {
              minItems: 1,
              description:
                'Any embedded objects available that are requested by the `expand` querystring parameter.',
              readOnly: true,
            },
          ),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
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
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        acquirerName: Type.Optional(AcquirerNameSchema),
        arn: Type.Optional(
          Type.String({
            description: 'The acquirer reference number.',
            examples: ['74836950144358910018150'],
            readOnly: true,
          }),
        ),
        bin: Type.Optional(Type.String({ description: 'Payment Card BIN.', readOnly: true })),
        bumpOffer: Type.Optional(
          Type.Object(
            {
              language: Type.Optional(LanguageIsoCodeSchema),
              order: Type.Optional(MoneySchema),
              outcome: Type.Optional(PurchaseBumpStatusSchema),
              presentedOffers: Type.Optional(PurchaseBumpOfferListSchema),
              selectedOffer: Type.Optional(PurchaseBumpOfferSchema),
              version: Type.Optional(PurchaseBumpSplitVersionNameSchema),
            },
            {
              description: 'Bump offer information. Null if hasBumpOffer is false.',
              readOnly: true,
            },
          ),
        ),
        dcc: Type.Optional(
          Type.Object(
            {
              base: Type.Optional(MoneySchema),
              outcome: Type.Optional(
                Type.Union(
                  [Type.Literal('rejected'), Type.Literal('selected'), Type.Literal('unknown')],
                  { description: 'Dynamic Currency Conversion outcome.' },
                ),
              ),
              quote: Type.Optional(MoneySchema),
              usdMarkup: Type.Optional(MoneyAmountSchema),
            },
            {
              description:
                'Dynamic Currency Conversion detailed information. Null if hasDcc is false.',
              readOnly: true,
            },
          ),
        ),
        discrepancyTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The time of the most recent discrepancy on the transaction.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        disputeStatus: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('response-needed'),
                Type.Literal('under-review'),
                Type.Literal('forfeited'),
                Type.Literal('won'),
                Type.Literal('lost'),
                Type.Literal('unknown'),
              ],
              { description: "The dispute's status, else null.", readOnly: true },
            ),
            Type.Null(),
          ]),
        ),
        disputeTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'Time the dispute was created, else null.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        gateway: Type.Optional(
          Type.Object(
            {
              avsResponse: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(Type.String({ description: 'The response code.' })),
                    message: Type.Optional(Type.String({ description: 'The response message.' })),
                    originalCode: Type.Optional(
                      Type.String({ description: 'The raw response code.' }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: 'The raw response message.' }),
                    ),
                  },
                  { description: "The AVS gateway's response." },
                ),
              ),
              cvvResponse: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(Type.String({ description: 'The response code.' })),
                    message: Type.Optional(Type.String({ description: 'The response message.' })),
                    originalCode: Type.Optional(
                      Type.String({ description: 'The raw response code.' }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: 'The raw response message.' }),
                    ),
                  },
                  { description: "The CVV gateway's response." },
                ),
              ),
              response: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(
                      Type.String({ description: "The gateway's response code." }),
                    ),
                    message: Type.Optional(
                      Type.String({ description: "The gateway's response message." }),
                    ),
                    originalCode: Type.Optional(
                      Type.String({ description: "The raw, unmapped gateway's response code." }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: "The raw, unmapped gateway's response message." }),
                    ),
                    type: Type.Optional(
                      Type.String({ description: "The gateway's response type." }),
                    ),
                  },
                  { description: "The gateway's response." },
                ),
              ),
            },
            { description: 'The related gateway information.', readOnly: true },
          ),
        ),
        gatewayAccountId: Type.Optional(ResourceIdSchema),
        gatewayTransactionId: Type.Optional(ResourceIdSchema),
        hadDiscrepancy: Type.Optional(
          Type.Boolean({
            description:
              'True if the transaction has been updated due to a discrepancy with its. source of truth.',
            readOnly: true,
          }),
        ),
        hasBumpOffer: Type.Optional(
          Type.Boolean({ description: 'True if transaction has a Bump offer.', readOnly: true }),
        ),
        hasDcc: Type.Optional(
          Type.Boolean({
            description: 'True if transaction has Dynamic Currency Conversion applied.',
            readOnly: true,
          }),
        ),
        isDisputed: Type.Optional(
          Type.Boolean({ description: 'True if transaction is disputed.', readOnly: true }),
        ),
        isMerchantInitiated: Type.Optional(
          Type.Boolean({ description: 'True if the transaction was initiated by the merchant.' }),
        ),
        isProcessedOutside: Type.Optional(
          Type.Boolean({
            description: 'True if the transaction was processed outside of Rebilly.',
          }),
        ),
        isReconciled: Type.Optional(
          Type.Boolean({
            description: 'True if the transaction has been verified with gateway batch data.',
            readOnly: true,
          }),
        ),
        method: Type.Optional(PaymentMethodSchema),
        notificationUrl: Type.Optional(TransactionNotificationUrlSchema),
        orderId: Type.Optional(
          Type.String({
            description:
              "The transaction's order ID.  This ID must be unique within a 24 hour period. This field was renamed to the `requestId`.",
            deprecated: true,
          }),
        ),
        paymentInstrument: Type.Optional(PaymentInstrumentSchema),
        referenceData: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.String(), {
              description: 'Transaction reference data.',
              examples: [{ gatewayTransactionId: 'GAT123' }],
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        reportAmount: Type.Optional(
          Type.Number({
            description:
              'Transaction amount converted to organization&nbsp;selected report currency.',
            readOnly: true,
          }),
        ),
        reportCurrency: Type.Optional(CurrencyCodeSchema),
        retriedTransactionId: Type.Optional(ResourceIdSchema),
        retriesResult: Type.Optional(
          Type.Union(
            [
              Type.Literal('approved'),
              Type.Literal('canceled'),
              Type.Literal('declined'),
              Type.Literal('scheduled'),
            ],
            { description: 'Retries sequence result.', readOnly: true },
          ),
        ),
        retryInstruction: Type.Optional(PaymentRetrySchema),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The number of times the transaction data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
            readOnly: true,
          }),
        ),
        riskMetadata: Type.Optional(RiskMetadataSchema),
        riskScore: Type.Optional(
          Type.Integer({ description: "The transaction's risk score.", readOnly: true }),
        ),
        scheduledTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The time the transaction is scheduled for collection.',
          }),
        ),
        settlementTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The time that the transaction was settled by the banking instuition.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        velocity: Type.Optional(
          Type.Integer({
            description: 'The number of transactions by the same customer in the past 24 hours.',
          }),
        ),
      }),
    ]),
    AuthTransactionEmbedSchema: Type.Object(
      { authTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Auth Transaction object.', readOnly: true },
    ),
    ParentTransactionEmbedSchema: Type.Object(
      { parentTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Retried Transaction object.', readOnly: true },
    ),
  },
  'ParentTransactionEmbedSchema',
  { ref: 'ParentTransactionEmbed' },
)

export type ParentTransactionEmbed = Static<typeof ParentTransactionEmbedSchema>

export const RetriedTransactionEmbedSchema = Type.Cyclic(
  {
    InvoiceSchema: Type.Intersect([
      CommonInvoiceSchema,
      Type.Any(),
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(
            Type.Union([
              CustomerEmbedSchema,
              WebsiteEmbedSchema,
              OrganizationEmbedSchema,
              LeadSourceEmbedSchema,
            ]),
            {
              minItems: 1,
              description:
                'Any embedded objects available that are requested by the `expand` querystring parameter.',
              readOnly: true,
            },
          ),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
              SelfLinkSchema,
              CustomerLinkSchema,
              WebsiteLinkSchema,
              OrganizationLinkSchema,
              LeadSourceLinkSchema,
              TransactionAllocationsLinkSchema,
              RecalculateInvoiceLinkSchema,
              SubscriptionLinkSchema,
            ]),
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        customerId: Type.Optional(ResourceIdSchema),
        dueReminderNumber: Type.Optional(
          Type.Integer({
            description: 'Number of past due reminder events triggered.',
            readOnly: true,
          }),
        ),
        dueReminderTime: Type.Optional(Type.Union([ServerTimestampSchema, Type.Null()])),
        retryInstruction: Type.Optional(
          Type.Object(
            {
              afterAttemptPolicies: Type.Array(Type.Literal('change-subscription-renewal-time'), {
                description: 'The policy on the attempt finishes.',
              }),
              afterRetryEndPolicies: Type.Array(
                Type.Union([Type.Literal('abandon-invoice'), Type.Literal('cancel-subscription')]),
                { description: 'The policy on the retry ends.' },
              ),
              attempts: Type.Array(
                Type.Object({ scheduleInstruction: InvoiceRetryScheduleInstructionSchema }),
                { minItems: 1 },
              ),
            },
            { description: 'The invoice retry instruction.' },
          ),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The number of times the invoice data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
            readOnly: true,
          }),
        ),
        transactions: Type.Optional(
          Type.Array(Type.Ref('TransactionSchema'), {
            description: 'Invoice transactions array.',
            readOnly: true,
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('initial'),
              Type.Literal('renewal'),
              Type.Literal('interim'),
              Type.Literal('cancellation'),
              Type.Literal('one-time'),
              Type.Literal('refund'),
              Type.Literal('charge'),
            ],
            { description: 'Invoice type.', readOnly: true },
          ),
        ),
      }),
    ]),
    InvoicesEmbedSchema: Type.Object(
      { invoices: Type.Optional(Type.Array(Type.Ref('InvoiceSchema'))) },
      { description: 'Invoices collection.', readOnly: true },
    ),
    ParentTransactionEmbedSchema: Type.Object(
      { parentTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Retried Transaction object.', readOnly: true },
    ),
    PaymentCardSchema: Type.Intersect([
      CommonPaymentCardSchema,
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(Type.Union([Type.Ref('AuthTransactionEmbedSchema'), CustomerEmbedSchema]), {
            minItems: 1,
            description:
              'Any embedded objects available that are requested by the `expand` querystring parameter.',
            readOnly: true,
          }),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
              SelfLinkSchema,
              CustomerLinkSchema,
              AuthTransactionLinkSchema,
              ApprovalUrlLinkSchema,
            ]),
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        expirationReminderNumber: Type.Optional(
          Type.Integer({
            description: 'Number of expiration reminder events triggered.',
            readOnly: true,
          }),
        ),
        expirationReminderTime: Type.Optional(Type.Union([ServerTimestampSchema, Type.Null()])),
        stickyGatewayAccountId: Type.Optional(
          Type.String({
            description: 'Default gateway account ID used for transactions.',
            readOnly: true,
          }),
        ),
      }),
    ]),
    PaymentCardEmbedSchema: Type.Object(
      { paymentCard: Type.Optional(Type.Ref('PaymentCardSchema')) },
      { description: 'Payment Card object.', readOnly: true },
    ),
    TransactionSchema: Type.Intersect([
      CommonTransactionSchema,
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Ref('ParentTransactionEmbedSchema'),
              Type.Ref('RetriedTransactionEmbedSchema'),
              GatewayAccountEmbedSchema,
              CustomerEmbedSchema,
              LeadSourceEmbedSchema,
              WebsiteEmbedSchema,
              Type.Ref('PaymentCardEmbedSchema'),
              BankAccountEmbedSchema,
              Type.Ref('InvoicesEmbedSchema'),
            ]),
            {
              minItems: 1,
              description:
                'Any embedded objects available that are requested by the `expand` querystring parameter.',
              readOnly: true,
            },
          ),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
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
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        acquirerName: Type.Optional(AcquirerNameSchema),
        arn: Type.Optional(
          Type.String({
            description: 'The acquirer reference number.',
            examples: ['74836950144358910018150'],
            readOnly: true,
          }),
        ),
        bin: Type.Optional(Type.String({ description: 'Payment Card BIN.', readOnly: true })),
        bumpOffer: Type.Optional(
          Type.Object(
            {
              language: Type.Optional(LanguageIsoCodeSchema),
              order: Type.Optional(MoneySchema),
              outcome: Type.Optional(PurchaseBumpStatusSchema),
              presentedOffers: Type.Optional(PurchaseBumpOfferListSchema),
              selectedOffer: Type.Optional(PurchaseBumpOfferSchema),
              version: Type.Optional(PurchaseBumpSplitVersionNameSchema),
            },
            {
              description: 'Bump offer information. Null if hasBumpOffer is false.',
              readOnly: true,
            },
          ),
        ),
        dcc: Type.Optional(
          Type.Object(
            {
              base: Type.Optional(MoneySchema),
              outcome: Type.Optional(
                Type.Union(
                  [Type.Literal('rejected'), Type.Literal('selected'), Type.Literal('unknown')],
                  { description: 'Dynamic Currency Conversion outcome.' },
                ),
              ),
              quote: Type.Optional(MoneySchema),
              usdMarkup: Type.Optional(MoneyAmountSchema),
            },
            {
              description:
                'Dynamic Currency Conversion detailed information. Null if hasDcc is false.',
              readOnly: true,
            },
          ),
        ),
        discrepancyTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The time of the most recent discrepancy on the transaction.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        disputeStatus: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('response-needed'),
                Type.Literal('under-review'),
                Type.Literal('forfeited'),
                Type.Literal('won'),
                Type.Literal('lost'),
                Type.Literal('unknown'),
              ],
              { description: "The dispute's status, else null.", readOnly: true },
            ),
            Type.Null(),
          ]),
        ),
        disputeTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'Time the dispute was created, else null.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        gateway: Type.Optional(
          Type.Object(
            {
              avsResponse: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(Type.String({ description: 'The response code.' })),
                    message: Type.Optional(Type.String({ description: 'The response message.' })),
                    originalCode: Type.Optional(
                      Type.String({ description: 'The raw response code.' }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: 'The raw response message.' }),
                    ),
                  },
                  { description: "The AVS gateway's response." },
                ),
              ),
              cvvResponse: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(Type.String({ description: 'The response code.' })),
                    message: Type.Optional(Type.String({ description: 'The response message.' })),
                    originalCode: Type.Optional(
                      Type.String({ description: 'The raw response code.' }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: 'The raw response message.' }),
                    ),
                  },
                  { description: "The CVV gateway's response." },
                ),
              ),
              response: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(
                      Type.String({ description: "The gateway's response code." }),
                    ),
                    message: Type.Optional(
                      Type.String({ description: "The gateway's response message." }),
                    ),
                    originalCode: Type.Optional(
                      Type.String({ description: "The raw, unmapped gateway's response code." }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: "The raw, unmapped gateway's response message." }),
                    ),
                    type: Type.Optional(
                      Type.String({ description: "The gateway's response type." }),
                    ),
                  },
                  { description: "The gateway's response." },
                ),
              ),
            },
            { description: 'The related gateway information.', readOnly: true },
          ),
        ),
        gatewayAccountId: Type.Optional(ResourceIdSchema),
        gatewayTransactionId: Type.Optional(ResourceIdSchema),
        hadDiscrepancy: Type.Optional(
          Type.Boolean({
            description:
              'True if the transaction has been updated due to a discrepancy with its. source of truth.',
            readOnly: true,
          }),
        ),
        hasBumpOffer: Type.Optional(
          Type.Boolean({ description: 'True if transaction has a Bump offer.', readOnly: true }),
        ),
        hasDcc: Type.Optional(
          Type.Boolean({
            description: 'True if transaction has Dynamic Currency Conversion applied.',
            readOnly: true,
          }),
        ),
        isDisputed: Type.Optional(
          Type.Boolean({ description: 'True if transaction is disputed.', readOnly: true }),
        ),
        isMerchantInitiated: Type.Optional(
          Type.Boolean({ description: 'True if the transaction was initiated by the merchant.' }),
        ),
        isProcessedOutside: Type.Optional(
          Type.Boolean({
            description: 'True if the transaction was processed outside of Rebilly.',
          }),
        ),
        isReconciled: Type.Optional(
          Type.Boolean({
            description: 'True if the transaction has been verified with gateway batch data.',
            readOnly: true,
          }),
        ),
        method: Type.Optional(PaymentMethodSchema),
        notificationUrl: Type.Optional(TransactionNotificationUrlSchema),
        orderId: Type.Optional(
          Type.String({
            description:
              "The transaction's order ID.  This ID must be unique within a 24 hour period. This field was renamed to the `requestId`.",
            deprecated: true,
          }),
        ),
        paymentInstrument: Type.Optional(PaymentInstrumentSchema),
        referenceData: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.String(), {
              description: 'Transaction reference data.',
              examples: [{ gatewayTransactionId: 'GAT123' }],
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        reportAmount: Type.Optional(
          Type.Number({
            description:
              'Transaction amount converted to organization&nbsp;selected report currency.',
            readOnly: true,
          }),
        ),
        reportCurrency: Type.Optional(CurrencyCodeSchema),
        retriedTransactionId: Type.Optional(ResourceIdSchema),
        retriesResult: Type.Optional(
          Type.Union(
            [
              Type.Literal('approved'),
              Type.Literal('canceled'),
              Type.Literal('declined'),
              Type.Literal('scheduled'),
            ],
            { description: 'Retries sequence result.', readOnly: true },
          ),
        ),
        retryInstruction: Type.Optional(PaymentRetrySchema),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The number of times the transaction data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
            readOnly: true,
          }),
        ),
        riskMetadata: Type.Optional(RiskMetadataSchema),
        riskScore: Type.Optional(
          Type.Integer({ description: "The transaction's risk score.", readOnly: true }),
        ),
        scheduledTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The time the transaction is scheduled for collection.',
          }),
        ),
        settlementTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The time that the transaction was settled by the banking instuition.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        velocity: Type.Optional(
          Type.Integer({
            description: 'The number of transactions by the same customer in the past 24 hours.',
          }),
        ),
      }),
    ]),
    AuthTransactionEmbedSchema: Type.Object(
      { authTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Auth Transaction object.', readOnly: true },
    ),
    RetriedTransactionEmbedSchema: Type.Object(
      { retriedTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Parent Transaction object.', readOnly: true },
    ),
  },
  'RetriedTransactionEmbedSchema',
  { ref: 'RetriedTransactionEmbed' },
)

export type RetriedTransactionEmbed = Static<typeof RetriedTransactionEmbedSchema>

export const PaymentCardEmbedSchema = Type.Cyclic(
  {
    InvoiceSchema: Type.Intersect([
      CommonInvoiceSchema,
      Type.Any(),
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(
            Type.Union([
              CustomerEmbedSchema,
              WebsiteEmbedSchema,
              OrganizationEmbedSchema,
              LeadSourceEmbedSchema,
            ]),
            {
              minItems: 1,
              description:
                'Any embedded objects available that are requested by the `expand` querystring parameter.',
              readOnly: true,
            },
          ),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
              SelfLinkSchema,
              CustomerLinkSchema,
              WebsiteLinkSchema,
              OrganizationLinkSchema,
              LeadSourceLinkSchema,
              TransactionAllocationsLinkSchema,
              RecalculateInvoiceLinkSchema,
              SubscriptionLinkSchema,
            ]),
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        customerId: Type.Optional(ResourceIdSchema),
        dueReminderNumber: Type.Optional(
          Type.Integer({
            description: 'Number of past due reminder events triggered.',
            readOnly: true,
          }),
        ),
        dueReminderTime: Type.Optional(Type.Union([ServerTimestampSchema, Type.Null()])),
        retryInstruction: Type.Optional(
          Type.Object(
            {
              afterAttemptPolicies: Type.Array(Type.Literal('change-subscription-renewal-time'), {
                description: 'The policy on the attempt finishes.',
              }),
              afterRetryEndPolicies: Type.Array(
                Type.Union([Type.Literal('abandon-invoice'), Type.Literal('cancel-subscription')]),
                { description: 'The policy on the retry ends.' },
              ),
              attempts: Type.Array(
                Type.Object({ scheduleInstruction: InvoiceRetryScheduleInstructionSchema }),
                { minItems: 1 },
              ),
            },
            { description: 'The invoice retry instruction.' },
          ),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The number of times the invoice data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
            readOnly: true,
          }),
        ),
        transactions: Type.Optional(
          Type.Array(Type.Ref('TransactionSchema'), {
            description: 'Invoice transactions array.',
            readOnly: true,
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('initial'),
              Type.Literal('renewal'),
              Type.Literal('interim'),
              Type.Literal('cancellation'),
              Type.Literal('one-time'),
              Type.Literal('refund'),
              Type.Literal('charge'),
            ],
            { description: 'Invoice type.', readOnly: true },
          ),
        ),
      }),
    ]),
    InvoicesEmbedSchema: Type.Object(
      { invoices: Type.Optional(Type.Array(Type.Ref('InvoiceSchema'))) },
      { description: 'Invoices collection.', readOnly: true },
    ),
    ParentTransactionEmbedSchema: Type.Object(
      { parentTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Retried Transaction object.', readOnly: true },
    ),
    PaymentCardSchema: Type.Intersect([
      CommonPaymentCardSchema,
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(Type.Union([Type.Ref('AuthTransactionEmbedSchema'), CustomerEmbedSchema]), {
            minItems: 1,
            description:
              'Any embedded objects available that are requested by the `expand` querystring parameter.',
            readOnly: true,
          }),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
              SelfLinkSchema,
              CustomerLinkSchema,
              AuthTransactionLinkSchema,
              ApprovalUrlLinkSchema,
            ]),
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        expirationReminderNumber: Type.Optional(
          Type.Integer({
            description: 'Number of expiration reminder events triggered.',
            readOnly: true,
          }),
        ),
        expirationReminderTime: Type.Optional(Type.Union([ServerTimestampSchema, Type.Null()])),
        stickyGatewayAccountId: Type.Optional(
          Type.String({
            description: 'Default gateway account ID used for transactions.',
            readOnly: true,
          }),
        ),
      }),
    ]),
    RetriedTransactionEmbedSchema: Type.Object(
      { retriedTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Parent Transaction object.', readOnly: true },
    ),
    TransactionSchema: Type.Intersect([
      CommonTransactionSchema,
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Ref('ParentTransactionEmbedSchema'),
              Type.Ref('RetriedTransactionEmbedSchema'),
              GatewayAccountEmbedSchema,
              CustomerEmbedSchema,
              LeadSourceEmbedSchema,
              WebsiteEmbedSchema,
              Type.Ref('PaymentCardEmbedSchema'),
              BankAccountEmbedSchema,
              Type.Ref('InvoicesEmbedSchema'),
            ]),
            {
              minItems: 1,
              description:
                'Any embedded objects available that are requested by the `expand` querystring parameter.',
              readOnly: true,
            },
          ),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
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
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        acquirerName: Type.Optional(AcquirerNameSchema),
        arn: Type.Optional(
          Type.String({
            description: 'The acquirer reference number.',
            examples: ['74836950144358910018150'],
            readOnly: true,
          }),
        ),
        bin: Type.Optional(Type.String({ description: 'Payment Card BIN.', readOnly: true })),
        bumpOffer: Type.Optional(
          Type.Object(
            {
              language: Type.Optional(LanguageIsoCodeSchema),
              order: Type.Optional(MoneySchema),
              outcome: Type.Optional(PurchaseBumpStatusSchema),
              presentedOffers: Type.Optional(PurchaseBumpOfferListSchema),
              selectedOffer: Type.Optional(PurchaseBumpOfferSchema),
              version: Type.Optional(PurchaseBumpSplitVersionNameSchema),
            },
            {
              description: 'Bump offer information. Null if hasBumpOffer is false.',
              readOnly: true,
            },
          ),
        ),
        dcc: Type.Optional(
          Type.Object(
            {
              base: Type.Optional(MoneySchema),
              outcome: Type.Optional(
                Type.Union(
                  [Type.Literal('rejected'), Type.Literal('selected'), Type.Literal('unknown')],
                  { description: 'Dynamic Currency Conversion outcome.' },
                ),
              ),
              quote: Type.Optional(MoneySchema),
              usdMarkup: Type.Optional(MoneyAmountSchema),
            },
            {
              description:
                'Dynamic Currency Conversion detailed information. Null if hasDcc is false.',
              readOnly: true,
            },
          ),
        ),
        discrepancyTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The time of the most recent discrepancy on the transaction.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        disputeStatus: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('response-needed'),
                Type.Literal('under-review'),
                Type.Literal('forfeited'),
                Type.Literal('won'),
                Type.Literal('lost'),
                Type.Literal('unknown'),
              ],
              { description: "The dispute's status, else null.", readOnly: true },
            ),
            Type.Null(),
          ]),
        ),
        disputeTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'Time the dispute was created, else null.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        gateway: Type.Optional(
          Type.Object(
            {
              avsResponse: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(Type.String({ description: 'The response code.' })),
                    message: Type.Optional(Type.String({ description: 'The response message.' })),
                    originalCode: Type.Optional(
                      Type.String({ description: 'The raw response code.' }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: 'The raw response message.' }),
                    ),
                  },
                  { description: "The AVS gateway's response." },
                ),
              ),
              cvvResponse: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(Type.String({ description: 'The response code.' })),
                    message: Type.Optional(Type.String({ description: 'The response message.' })),
                    originalCode: Type.Optional(
                      Type.String({ description: 'The raw response code.' }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: 'The raw response message.' }),
                    ),
                  },
                  { description: "The CVV gateway's response." },
                ),
              ),
              response: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(
                      Type.String({ description: "The gateway's response code." }),
                    ),
                    message: Type.Optional(
                      Type.String({ description: "The gateway's response message." }),
                    ),
                    originalCode: Type.Optional(
                      Type.String({ description: "The raw, unmapped gateway's response code." }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: "The raw, unmapped gateway's response message." }),
                    ),
                    type: Type.Optional(
                      Type.String({ description: "The gateway's response type." }),
                    ),
                  },
                  { description: "The gateway's response." },
                ),
              ),
            },
            { description: 'The related gateway information.', readOnly: true },
          ),
        ),
        gatewayAccountId: Type.Optional(ResourceIdSchema),
        gatewayTransactionId: Type.Optional(ResourceIdSchema),
        hadDiscrepancy: Type.Optional(
          Type.Boolean({
            description:
              'True if the transaction has been updated due to a discrepancy with its. source of truth.',
            readOnly: true,
          }),
        ),
        hasBumpOffer: Type.Optional(
          Type.Boolean({ description: 'True if transaction has a Bump offer.', readOnly: true }),
        ),
        hasDcc: Type.Optional(
          Type.Boolean({
            description: 'True if transaction has Dynamic Currency Conversion applied.',
            readOnly: true,
          }),
        ),
        isDisputed: Type.Optional(
          Type.Boolean({ description: 'True if transaction is disputed.', readOnly: true }),
        ),
        isMerchantInitiated: Type.Optional(
          Type.Boolean({ description: 'True if the transaction was initiated by the merchant.' }),
        ),
        isProcessedOutside: Type.Optional(
          Type.Boolean({
            description: 'True if the transaction was processed outside of Rebilly.',
          }),
        ),
        isReconciled: Type.Optional(
          Type.Boolean({
            description: 'True if the transaction has been verified with gateway batch data.',
            readOnly: true,
          }),
        ),
        method: Type.Optional(PaymentMethodSchema),
        notificationUrl: Type.Optional(TransactionNotificationUrlSchema),
        orderId: Type.Optional(
          Type.String({
            description:
              "The transaction's order ID.  This ID must be unique within a 24 hour period. This field was renamed to the `requestId`.",
            deprecated: true,
          }),
        ),
        paymentInstrument: Type.Optional(PaymentInstrumentSchema),
        referenceData: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.String(), {
              description: 'Transaction reference data.',
              examples: [{ gatewayTransactionId: 'GAT123' }],
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        reportAmount: Type.Optional(
          Type.Number({
            description:
              'Transaction amount converted to organization&nbsp;selected report currency.',
            readOnly: true,
          }),
        ),
        reportCurrency: Type.Optional(CurrencyCodeSchema),
        retriedTransactionId: Type.Optional(ResourceIdSchema),
        retriesResult: Type.Optional(
          Type.Union(
            [
              Type.Literal('approved'),
              Type.Literal('canceled'),
              Type.Literal('declined'),
              Type.Literal('scheduled'),
            ],
            { description: 'Retries sequence result.', readOnly: true },
          ),
        ),
        retryInstruction: Type.Optional(PaymentRetrySchema),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The number of times the transaction data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
            readOnly: true,
          }),
        ),
        riskMetadata: Type.Optional(RiskMetadataSchema),
        riskScore: Type.Optional(
          Type.Integer({ description: "The transaction's risk score.", readOnly: true }),
        ),
        scheduledTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The time the transaction is scheduled for collection.',
          }),
        ),
        settlementTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The time that the transaction was settled by the banking instuition.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        velocity: Type.Optional(
          Type.Integer({
            description: 'The number of transactions by the same customer in the past 24 hours.',
          }),
        ),
      }),
    ]),
    AuthTransactionEmbedSchema: Type.Object(
      { authTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Auth Transaction object.', readOnly: true },
    ),
    PaymentCardEmbedSchema: Type.Object(
      { paymentCard: Type.Optional(Type.Ref('PaymentCardSchema')) },
      { description: 'Payment Card object.', readOnly: true },
    ),
  },
  'PaymentCardEmbedSchema',
  { ref: 'PaymentCardEmbed' },
)

export type PaymentCardEmbed = Static<typeof PaymentCardEmbedSchema>

export const PaymentCardSchema = Type.Cyclic(
  {
    InvoiceSchema: Type.Intersect([
      CommonInvoiceSchema,
      Type.Any(),
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(
            Type.Union([
              CustomerEmbedSchema,
              WebsiteEmbedSchema,
              OrganizationEmbedSchema,
              LeadSourceEmbedSchema,
            ]),
            {
              minItems: 1,
              description:
                'Any embedded objects available that are requested by the `expand` querystring parameter.',
              readOnly: true,
            },
          ),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
              SelfLinkSchema,
              CustomerLinkSchema,
              WebsiteLinkSchema,
              OrganizationLinkSchema,
              LeadSourceLinkSchema,
              TransactionAllocationsLinkSchema,
              RecalculateInvoiceLinkSchema,
              SubscriptionLinkSchema,
            ]),
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        customerId: Type.Optional(ResourceIdSchema),
        dueReminderNumber: Type.Optional(
          Type.Integer({
            description: 'Number of past due reminder events triggered.',
            readOnly: true,
          }),
        ),
        dueReminderTime: Type.Optional(Type.Union([ServerTimestampSchema, Type.Null()])),
        retryInstruction: Type.Optional(
          Type.Object(
            {
              afterAttemptPolicies: Type.Array(Type.Literal('change-subscription-renewal-time'), {
                description: 'The policy on the attempt finishes.',
              }),
              afterRetryEndPolicies: Type.Array(
                Type.Union([Type.Literal('abandon-invoice'), Type.Literal('cancel-subscription')]),
                { description: 'The policy on the retry ends.' },
              ),
              attempts: Type.Array(
                Type.Object({ scheduleInstruction: InvoiceRetryScheduleInstructionSchema }),
                { minItems: 1 },
              ),
            },
            { description: 'The invoice retry instruction.' },
          ),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The number of times the invoice data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
            readOnly: true,
          }),
        ),
        transactions: Type.Optional(
          Type.Array(Type.Ref('TransactionSchema'), {
            description: 'Invoice transactions array.',
            readOnly: true,
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('initial'),
              Type.Literal('renewal'),
              Type.Literal('interim'),
              Type.Literal('cancellation'),
              Type.Literal('one-time'),
              Type.Literal('refund'),
              Type.Literal('charge'),
            ],
            { description: 'Invoice type.', readOnly: true },
          ),
        ),
      }),
    ]),
    InvoicesEmbedSchema: Type.Object(
      { invoices: Type.Optional(Type.Array(Type.Ref('InvoiceSchema'))) },
      { description: 'Invoices collection.', readOnly: true },
    ),
    ParentTransactionEmbedSchema: Type.Object(
      { parentTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Retried Transaction object.', readOnly: true },
    ),
    PaymentCardEmbedSchema: Type.Object(
      { paymentCard: Type.Optional(Type.Ref('PaymentCardSchema')) },
      { description: 'Payment Card object.', readOnly: true },
    ),
    RetriedTransactionEmbedSchema: Type.Object(
      { retriedTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Parent Transaction object.', readOnly: true },
    ),
    TransactionSchema: Type.Intersect([
      CommonTransactionSchema,
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Ref('ParentTransactionEmbedSchema'),
              Type.Ref('RetriedTransactionEmbedSchema'),
              GatewayAccountEmbedSchema,
              CustomerEmbedSchema,
              LeadSourceEmbedSchema,
              WebsiteEmbedSchema,
              Type.Ref('PaymentCardEmbedSchema'),
              BankAccountEmbedSchema,
              Type.Ref('InvoicesEmbedSchema'),
            ]),
            {
              minItems: 1,
              description:
                'Any embedded objects available that are requested by the `expand` querystring parameter.',
              readOnly: true,
            },
          ),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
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
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        acquirerName: Type.Optional(AcquirerNameSchema),
        arn: Type.Optional(
          Type.String({
            description: 'The acquirer reference number.',
            examples: ['74836950144358910018150'],
            readOnly: true,
          }),
        ),
        bin: Type.Optional(Type.String({ description: 'Payment Card BIN.', readOnly: true })),
        bumpOffer: Type.Optional(
          Type.Object(
            {
              language: Type.Optional(LanguageIsoCodeSchema),
              order: Type.Optional(MoneySchema),
              outcome: Type.Optional(PurchaseBumpStatusSchema),
              presentedOffers: Type.Optional(PurchaseBumpOfferListSchema),
              selectedOffer: Type.Optional(PurchaseBumpOfferSchema),
              version: Type.Optional(PurchaseBumpSplitVersionNameSchema),
            },
            {
              description: 'Bump offer information. Null if hasBumpOffer is false.',
              readOnly: true,
            },
          ),
        ),
        dcc: Type.Optional(
          Type.Object(
            {
              base: Type.Optional(MoneySchema),
              outcome: Type.Optional(
                Type.Union(
                  [Type.Literal('rejected'), Type.Literal('selected'), Type.Literal('unknown')],
                  { description: 'Dynamic Currency Conversion outcome.' },
                ),
              ),
              quote: Type.Optional(MoneySchema),
              usdMarkup: Type.Optional(MoneyAmountSchema),
            },
            {
              description:
                'Dynamic Currency Conversion detailed information. Null if hasDcc is false.',
              readOnly: true,
            },
          ),
        ),
        discrepancyTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The time of the most recent discrepancy on the transaction.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        disputeStatus: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('response-needed'),
                Type.Literal('under-review'),
                Type.Literal('forfeited'),
                Type.Literal('won'),
                Type.Literal('lost'),
                Type.Literal('unknown'),
              ],
              { description: "The dispute's status, else null.", readOnly: true },
            ),
            Type.Null(),
          ]),
        ),
        disputeTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'Time the dispute was created, else null.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        gateway: Type.Optional(
          Type.Object(
            {
              avsResponse: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(Type.String({ description: 'The response code.' })),
                    message: Type.Optional(Type.String({ description: 'The response message.' })),
                    originalCode: Type.Optional(
                      Type.String({ description: 'The raw response code.' }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: 'The raw response message.' }),
                    ),
                  },
                  { description: "The AVS gateway's response." },
                ),
              ),
              cvvResponse: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(Type.String({ description: 'The response code.' })),
                    message: Type.Optional(Type.String({ description: 'The response message.' })),
                    originalCode: Type.Optional(
                      Type.String({ description: 'The raw response code.' }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: 'The raw response message.' }),
                    ),
                  },
                  { description: "The CVV gateway's response." },
                ),
              ),
              response: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(
                      Type.String({ description: "The gateway's response code." }),
                    ),
                    message: Type.Optional(
                      Type.String({ description: "The gateway's response message." }),
                    ),
                    originalCode: Type.Optional(
                      Type.String({ description: "The raw, unmapped gateway's response code." }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: "The raw, unmapped gateway's response message." }),
                    ),
                    type: Type.Optional(
                      Type.String({ description: "The gateway's response type." }),
                    ),
                  },
                  { description: "The gateway's response." },
                ),
              ),
            },
            { description: 'The related gateway information.', readOnly: true },
          ),
        ),
        gatewayAccountId: Type.Optional(ResourceIdSchema),
        gatewayTransactionId: Type.Optional(ResourceIdSchema),
        hadDiscrepancy: Type.Optional(
          Type.Boolean({
            description:
              'True if the transaction has been updated due to a discrepancy with its. source of truth.',
            readOnly: true,
          }),
        ),
        hasBumpOffer: Type.Optional(
          Type.Boolean({ description: 'True if transaction has a Bump offer.', readOnly: true }),
        ),
        hasDcc: Type.Optional(
          Type.Boolean({
            description: 'True if transaction has Dynamic Currency Conversion applied.',
            readOnly: true,
          }),
        ),
        isDisputed: Type.Optional(
          Type.Boolean({ description: 'True if transaction is disputed.', readOnly: true }),
        ),
        isMerchantInitiated: Type.Optional(
          Type.Boolean({ description: 'True if the transaction was initiated by the merchant.' }),
        ),
        isProcessedOutside: Type.Optional(
          Type.Boolean({
            description: 'True if the transaction was processed outside of Rebilly.',
          }),
        ),
        isReconciled: Type.Optional(
          Type.Boolean({
            description: 'True if the transaction has been verified with gateway batch data.',
            readOnly: true,
          }),
        ),
        method: Type.Optional(PaymentMethodSchema),
        notificationUrl: Type.Optional(TransactionNotificationUrlSchema),
        orderId: Type.Optional(
          Type.String({
            description:
              "The transaction's order ID.  This ID must be unique within a 24 hour period. This field was renamed to the `requestId`.",
            deprecated: true,
          }),
        ),
        paymentInstrument: Type.Optional(PaymentInstrumentSchema),
        referenceData: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.String(), {
              description: 'Transaction reference data.',
              examples: [{ gatewayTransactionId: 'GAT123' }],
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        reportAmount: Type.Optional(
          Type.Number({
            description:
              'Transaction amount converted to organization&nbsp;selected report currency.',
            readOnly: true,
          }),
        ),
        reportCurrency: Type.Optional(CurrencyCodeSchema),
        retriedTransactionId: Type.Optional(ResourceIdSchema),
        retriesResult: Type.Optional(
          Type.Union(
            [
              Type.Literal('approved'),
              Type.Literal('canceled'),
              Type.Literal('declined'),
              Type.Literal('scheduled'),
            ],
            { description: 'Retries sequence result.', readOnly: true },
          ),
        ),
        retryInstruction: Type.Optional(PaymentRetrySchema),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The number of times the transaction data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
            readOnly: true,
          }),
        ),
        riskMetadata: Type.Optional(RiskMetadataSchema),
        riskScore: Type.Optional(
          Type.Integer({ description: "The transaction's risk score.", readOnly: true }),
        ),
        scheduledTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The time the transaction is scheduled for collection.',
          }),
        ),
        settlementTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The time that the transaction was settled by the banking instuition.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        velocity: Type.Optional(
          Type.Integer({
            description: 'The number of transactions by the same customer in the past 24 hours.',
          }),
        ),
      }),
    ]),
    AuthTransactionEmbedSchema: Type.Object(
      { authTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Auth Transaction object.', readOnly: true },
    ),
    PaymentCardSchema: Type.Intersect([
      CommonPaymentCardSchema,
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(Type.Union([Type.Ref('AuthTransactionEmbedSchema'), CustomerEmbedSchema]), {
            minItems: 1,
            description:
              'Any embedded objects available that are requested by the `expand` querystring parameter.',
            readOnly: true,
          }),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
              SelfLinkSchema,
              CustomerLinkSchema,
              AuthTransactionLinkSchema,
              ApprovalUrlLinkSchema,
            ]),
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        expirationReminderNumber: Type.Optional(
          Type.Integer({
            description: 'Number of expiration reminder events triggered.',
            readOnly: true,
          }),
        ),
        expirationReminderTime: Type.Optional(Type.Union([ServerTimestampSchema, Type.Null()])),
        stickyGatewayAccountId: Type.Optional(
          Type.String({
            description: 'Default gateway account ID used for transactions.',
            readOnly: true,
          }),
        ),
      }),
    ]),
  },
  'PaymentCardSchema',
  { ref: 'PaymentCard' },
)

export type PaymentCard = Static<typeof PaymentCardSchema>

export const InvoicesEmbedSchema = Type.Cyclic(
  {
    InvoiceSchema: Type.Intersect([
      CommonInvoiceSchema,
      Type.Any(),
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(
            Type.Union([
              CustomerEmbedSchema,
              WebsiteEmbedSchema,
              OrganizationEmbedSchema,
              LeadSourceEmbedSchema,
            ]),
            {
              minItems: 1,
              description:
                'Any embedded objects available that are requested by the `expand` querystring parameter.',
              readOnly: true,
            },
          ),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
              SelfLinkSchema,
              CustomerLinkSchema,
              WebsiteLinkSchema,
              OrganizationLinkSchema,
              LeadSourceLinkSchema,
              TransactionAllocationsLinkSchema,
              RecalculateInvoiceLinkSchema,
              SubscriptionLinkSchema,
            ]),
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        customerId: Type.Optional(ResourceIdSchema),
        dueReminderNumber: Type.Optional(
          Type.Integer({
            description: 'Number of past due reminder events triggered.',
            readOnly: true,
          }),
        ),
        dueReminderTime: Type.Optional(Type.Union([ServerTimestampSchema, Type.Null()])),
        retryInstruction: Type.Optional(
          Type.Object(
            {
              afterAttemptPolicies: Type.Array(Type.Literal('change-subscription-renewal-time'), {
                description: 'The policy on the attempt finishes.',
              }),
              afterRetryEndPolicies: Type.Array(
                Type.Union([Type.Literal('abandon-invoice'), Type.Literal('cancel-subscription')]),
                { description: 'The policy on the retry ends.' },
              ),
              attempts: Type.Array(
                Type.Object({ scheduleInstruction: InvoiceRetryScheduleInstructionSchema }),
                { minItems: 1 },
              ),
            },
            { description: 'The invoice retry instruction.' },
          ),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The number of times the invoice data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
            readOnly: true,
          }),
        ),
        transactions: Type.Optional(
          Type.Array(Type.Ref('TransactionSchema'), {
            description: 'Invoice transactions array.',
            readOnly: true,
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('initial'),
              Type.Literal('renewal'),
              Type.Literal('interim'),
              Type.Literal('cancellation'),
              Type.Literal('one-time'),
              Type.Literal('refund'),
              Type.Literal('charge'),
            ],
            { description: 'Invoice type.', readOnly: true },
          ),
        ),
      }),
    ]),
    ParentTransactionEmbedSchema: Type.Object(
      { parentTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Retried Transaction object.', readOnly: true },
    ),
    PaymentCardSchema: Type.Intersect([
      CommonPaymentCardSchema,
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(Type.Union([Type.Ref('AuthTransactionEmbedSchema'), CustomerEmbedSchema]), {
            minItems: 1,
            description:
              'Any embedded objects available that are requested by the `expand` querystring parameter.',
            readOnly: true,
          }),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
              SelfLinkSchema,
              CustomerLinkSchema,
              AuthTransactionLinkSchema,
              ApprovalUrlLinkSchema,
            ]),
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        expirationReminderNumber: Type.Optional(
          Type.Integer({
            description: 'Number of expiration reminder events triggered.',
            readOnly: true,
          }),
        ),
        expirationReminderTime: Type.Optional(Type.Union([ServerTimestampSchema, Type.Null()])),
        stickyGatewayAccountId: Type.Optional(
          Type.String({
            description: 'Default gateway account ID used for transactions.',
            readOnly: true,
          }),
        ),
      }),
    ]),
    PaymentCardEmbedSchema: Type.Object(
      { paymentCard: Type.Optional(Type.Ref('PaymentCardSchema')) },
      { description: 'Payment Card object.', readOnly: true },
    ),
    RetriedTransactionEmbedSchema: Type.Object(
      { retriedTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Parent Transaction object.', readOnly: true },
    ),
    TransactionSchema: Type.Intersect([
      CommonTransactionSchema,
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Ref('ParentTransactionEmbedSchema'),
              Type.Ref('RetriedTransactionEmbedSchema'),
              GatewayAccountEmbedSchema,
              CustomerEmbedSchema,
              LeadSourceEmbedSchema,
              WebsiteEmbedSchema,
              Type.Ref('PaymentCardEmbedSchema'),
              BankAccountEmbedSchema,
              Type.Ref('InvoicesEmbedSchema'),
            ]),
            {
              minItems: 1,
              description:
                'Any embedded objects available that are requested by the `expand` querystring parameter.',
              readOnly: true,
            },
          ),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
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
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        acquirerName: Type.Optional(AcquirerNameSchema),
        arn: Type.Optional(
          Type.String({
            description: 'The acquirer reference number.',
            examples: ['74836950144358910018150'],
            readOnly: true,
          }),
        ),
        bin: Type.Optional(Type.String({ description: 'Payment Card BIN.', readOnly: true })),
        bumpOffer: Type.Optional(
          Type.Object(
            {
              language: Type.Optional(LanguageIsoCodeSchema),
              order: Type.Optional(MoneySchema),
              outcome: Type.Optional(PurchaseBumpStatusSchema),
              presentedOffers: Type.Optional(PurchaseBumpOfferListSchema),
              selectedOffer: Type.Optional(PurchaseBumpOfferSchema),
              version: Type.Optional(PurchaseBumpSplitVersionNameSchema),
            },
            {
              description: 'Bump offer information. Null if hasBumpOffer is false.',
              readOnly: true,
            },
          ),
        ),
        dcc: Type.Optional(
          Type.Object(
            {
              base: Type.Optional(MoneySchema),
              outcome: Type.Optional(
                Type.Union(
                  [Type.Literal('rejected'), Type.Literal('selected'), Type.Literal('unknown')],
                  { description: 'Dynamic Currency Conversion outcome.' },
                ),
              ),
              quote: Type.Optional(MoneySchema),
              usdMarkup: Type.Optional(MoneyAmountSchema),
            },
            {
              description:
                'Dynamic Currency Conversion detailed information. Null if hasDcc is false.',
              readOnly: true,
            },
          ),
        ),
        discrepancyTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The time of the most recent discrepancy on the transaction.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        disputeStatus: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('response-needed'),
                Type.Literal('under-review'),
                Type.Literal('forfeited'),
                Type.Literal('won'),
                Type.Literal('lost'),
                Type.Literal('unknown'),
              ],
              { description: "The dispute's status, else null.", readOnly: true },
            ),
            Type.Null(),
          ]),
        ),
        disputeTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'Time the dispute was created, else null.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        gateway: Type.Optional(
          Type.Object(
            {
              avsResponse: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(Type.String({ description: 'The response code.' })),
                    message: Type.Optional(Type.String({ description: 'The response message.' })),
                    originalCode: Type.Optional(
                      Type.String({ description: 'The raw response code.' }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: 'The raw response message.' }),
                    ),
                  },
                  { description: "The AVS gateway's response." },
                ),
              ),
              cvvResponse: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(Type.String({ description: 'The response code.' })),
                    message: Type.Optional(Type.String({ description: 'The response message.' })),
                    originalCode: Type.Optional(
                      Type.String({ description: 'The raw response code.' }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: 'The raw response message.' }),
                    ),
                  },
                  { description: "The CVV gateway's response." },
                ),
              ),
              response: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(
                      Type.String({ description: "The gateway's response code." }),
                    ),
                    message: Type.Optional(
                      Type.String({ description: "The gateway's response message." }),
                    ),
                    originalCode: Type.Optional(
                      Type.String({ description: "The raw, unmapped gateway's response code." }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: "The raw, unmapped gateway's response message." }),
                    ),
                    type: Type.Optional(
                      Type.String({ description: "The gateway's response type." }),
                    ),
                  },
                  { description: "The gateway's response." },
                ),
              ),
            },
            { description: 'The related gateway information.', readOnly: true },
          ),
        ),
        gatewayAccountId: Type.Optional(ResourceIdSchema),
        gatewayTransactionId: Type.Optional(ResourceIdSchema),
        hadDiscrepancy: Type.Optional(
          Type.Boolean({
            description:
              'True if the transaction has been updated due to a discrepancy with its. source of truth.',
            readOnly: true,
          }),
        ),
        hasBumpOffer: Type.Optional(
          Type.Boolean({ description: 'True if transaction has a Bump offer.', readOnly: true }),
        ),
        hasDcc: Type.Optional(
          Type.Boolean({
            description: 'True if transaction has Dynamic Currency Conversion applied.',
            readOnly: true,
          }),
        ),
        isDisputed: Type.Optional(
          Type.Boolean({ description: 'True if transaction is disputed.', readOnly: true }),
        ),
        isMerchantInitiated: Type.Optional(
          Type.Boolean({ description: 'True if the transaction was initiated by the merchant.' }),
        ),
        isProcessedOutside: Type.Optional(
          Type.Boolean({
            description: 'True if the transaction was processed outside of Rebilly.',
          }),
        ),
        isReconciled: Type.Optional(
          Type.Boolean({
            description: 'True if the transaction has been verified with gateway batch data.',
            readOnly: true,
          }),
        ),
        method: Type.Optional(PaymentMethodSchema),
        notificationUrl: Type.Optional(TransactionNotificationUrlSchema),
        orderId: Type.Optional(
          Type.String({
            description:
              "The transaction's order ID.  This ID must be unique within a 24 hour period. This field was renamed to the `requestId`.",
            deprecated: true,
          }),
        ),
        paymentInstrument: Type.Optional(PaymentInstrumentSchema),
        referenceData: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.String(), {
              description: 'Transaction reference data.',
              examples: [{ gatewayTransactionId: 'GAT123' }],
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        reportAmount: Type.Optional(
          Type.Number({
            description:
              'Transaction amount converted to organization&nbsp;selected report currency.',
            readOnly: true,
          }),
        ),
        reportCurrency: Type.Optional(CurrencyCodeSchema),
        retriedTransactionId: Type.Optional(ResourceIdSchema),
        retriesResult: Type.Optional(
          Type.Union(
            [
              Type.Literal('approved'),
              Type.Literal('canceled'),
              Type.Literal('declined'),
              Type.Literal('scheduled'),
            ],
            { description: 'Retries sequence result.', readOnly: true },
          ),
        ),
        retryInstruction: Type.Optional(PaymentRetrySchema),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The number of times the transaction data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
            readOnly: true,
          }),
        ),
        riskMetadata: Type.Optional(RiskMetadataSchema),
        riskScore: Type.Optional(
          Type.Integer({ description: "The transaction's risk score.", readOnly: true }),
        ),
        scheduledTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The time the transaction is scheduled for collection.',
          }),
        ),
        settlementTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The time that the transaction was settled by the banking instuition.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        velocity: Type.Optional(
          Type.Integer({
            description: 'The number of transactions by the same customer in the past 24 hours.',
          }),
        ),
      }),
    ]),
    AuthTransactionEmbedSchema: Type.Object(
      { authTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Auth Transaction object.', readOnly: true },
    ),
    InvoicesEmbedSchema: Type.Object(
      { invoices: Type.Optional(Type.Array(Type.Ref('InvoiceSchema'))) },
      { description: 'Invoices collection.', readOnly: true },
    ),
  },
  'InvoicesEmbedSchema',
  { ref: 'InvoicesEmbed' },
)

export type InvoicesEmbed = Static<typeof InvoicesEmbedSchema>

export const InvoiceSchema = Type.Cyclic(
  {
    InvoicesEmbedSchema: Type.Object(
      { invoices: Type.Optional(Type.Array(Type.Ref('InvoiceSchema'))) },
      { description: 'Invoices collection.', readOnly: true },
    ),
    ParentTransactionEmbedSchema: Type.Object(
      { parentTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Retried Transaction object.', readOnly: true },
    ),
    PaymentCardSchema: Type.Intersect([
      CommonPaymentCardSchema,
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(Type.Union([Type.Ref('AuthTransactionEmbedSchema'), CustomerEmbedSchema]), {
            minItems: 1,
            description:
              'Any embedded objects available that are requested by the `expand` querystring parameter.',
            readOnly: true,
          }),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
              SelfLinkSchema,
              CustomerLinkSchema,
              AuthTransactionLinkSchema,
              ApprovalUrlLinkSchema,
            ]),
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        expirationReminderNumber: Type.Optional(
          Type.Integer({
            description: 'Number of expiration reminder events triggered.',
            readOnly: true,
          }),
        ),
        expirationReminderTime: Type.Optional(Type.Union([ServerTimestampSchema, Type.Null()])),
        stickyGatewayAccountId: Type.Optional(
          Type.String({
            description: 'Default gateway account ID used for transactions.',
            readOnly: true,
          }),
        ),
      }),
    ]),
    PaymentCardEmbedSchema: Type.Object(
      { paymentCard: Type.Optional(Type.Ref('PaymentCardSchema')) },
      { description: 'Payment Card object.', readOnly: true },
    ),
    RetriedTransactionEmbedSchema: Type.Object(
      { retriedTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Parent Transaction object.', readOnly: true },
    ),
    TransactionSchema: Type.Intersect([
      CommonTransactionSchema,
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Ref('ParentTransactionEmbedSchema'),
              Type.Ref('RetriedTransactionEmbedSchema'),
              GatewayAccountEmbedSchema,
              CustomerEmbedSchema,
              LeadSourceEmbedSchema,
              WebsiteEmbedSchema,
              Type.Ref('PaymentCardEmbedSchema'),
              BankAccountEmbedSchema,
              Type.Ref('InvoicesEmbedSchema'),
            ]),
            {
              minItems: 1,
              description:
                'Any embedded objects available that are requested by the `expand` querystring parameter.',
              readOnly: true,
            },
          ),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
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
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        acquirerName: Type.Optional(AcquirerNameSchema),
        arn: Type.Optional(
          Type.String({
            description: 'The acquirer reference number.',
            examples: ['74836950144358910018150'],
            readOnly: true,
          }),
        ),
        bin: Type.Optional(Type.String({ description: 'Payment Card BIN.', readOnly: true })),
        bumpOffer: Type.Optional(
          Type.Object(
            {
              language: Type.Optional(LanguageIsoCodeSchema),
              order: Type.Optional(MoneySchema),
              outcome: Type.Optional(PurchaseBumpStatusSchema),
              presentedOffers: Type.Optional(PurchaseBumpOfferListSchema),
              selectedOffer: Type.Optional(PurchaseBumpOfferSchema),
              version: Type.Optional(PurchaseBumpSplitVersionNameSchema),
            },
            {
              description: 'Bump offer information. Null if hasBumpOffer is false.',
              readOnly: true,
            },
          ),
        ),
        dcc: Type.Optional(
          Type.Object(
            {
              base: Type.Optional(MoneySchema),
              outcome: Type.Optional(
                Type.Union(
                  [Type.Literal('rejected'), Type.Literal('selected'), Type.Literal('unknown')],
                  { description: 'Dynamic Currency Conversion outcome.' },
                ),
              ),
              quote: Type.Optional(MoneySchema),
              usdMarkup: Type.Optional(MoneyAmountSchema),
            },
            {
              description:
                'Dynamic Currency Conversion detailed information. Null if hasDcc is false.',
              readOnly: true,
            },
          ),
        ),
        discrepancyTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The time of the most recent discrepancy on the transaction.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        disputeStatus: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('response-needed'),
                Type.Literal('under-review'),
                Type.Literal('forfeited'),
                Type.Literal('won'),
                Type.Literal('lost'),
                Type.Literal('unknown'),
              ],
              { description: "The dispute's status, else null.", readOnly: true },
            ),
            Type.Null(),
          ]),
        ),
        disputeTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'Time the dispute was created, else null.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        gateway: Type.Optional(
          Type.Object(
            {
              avsResponse: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(Type.String({ description: 'The response code.' })),
                    message: Type.Optional(Type.String({ description: 'The response message.' })),
                    originalCode: Type.Optional(
                      Type.String({ description: 'The raw response code.' }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: 'The raw response message.' }),
                    ),
                  },
                  { description: "The AVS gateway's response." },
                ),
              ),
              cvvResponse: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(Type.String({ description: 'The response code.' })),
                    message: Type.Optional(Type.String({ description: 'The response message.' })),
                    originalCode: Type.Optional(
                      Type.String({ description: 'The raw response code.' }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: 'The raw response message.' }),
                    ),
                  },
                  { description: "The CVV gateway's response." },
                ),
              ),
              response: Type.Optional(
                Type.Object(
                  {
                    code: Type.Optional(
                      Type.String({ description: "The gateway's response code." }),
                    ),
                    message: Type.Optional(
                      Type.String({ description: "The gateway's response message." }),
                    ),
                    originalCode: Type.Optional(
                      Type.String({ description: "The raw, unmapped gateway's response code." }),
                    ),
                    originalMessage: Type.Optional(
                      Type.String({ description: "The raw, unmapped gateway's response message." }),
                    ),
                    type: Type.Optional(
                      Type.String({ description: "The gateway's response type." }),
                    ),
                  },
                  { description: "The gateway's response." },
                ),
              ),
            },
            { description: 'The related gateway information.', readOnly: true },
          ),
        ),
        gatewayAccountId: Type.Optional(ResourceIdSchema),
        gatewayTransactionId: Type.Optional(ResourceIdSchema),
        hadDiscrepancy: Type.Optional(
          Type.Boolean({
            description:
              'True if the transaction has been updated due to a discrepancy with its. source of truth.',
            readOnly: true,
          }),
        ),
        hasBumpOffer: Type.Optional(
          Type.Boolean({ description: 'True if transaction has a Bump offer.', readOnly: true }),
        ),
        hasDcc: Type.Optional(
          Type.Boolean({
            description: 'True if transaction has Dynamic Currency Conversion applied.',
            readOnly: true,
          }),
        ),
        isDisputed: Type.Optional(
          Type.Boolean({ description: 'True if transaction is disputed.', readOnly: true }),
        ),
        isMerchantInitiated: Type.Optional(
          Type.Boolean({ description: 'True if the transaction was initiated by the merchant.' }),
        ),
        isProcessedOutside: Type.Optional(
          Type.Boolean({
            description: 'True if the transaction was processed outside of Rebilly.',
          }),
        ),
        isReconciled: Type.Optional(
          Type.Boolean({
            description: 'True if the transaction has been verified with gateway batch data.',
            readOnly: true,
          }),
        ),
        method: Type.Optional(PaymentMethodSchema),
        notificationUrl: Type.Optional(TransactionNotificationUrlSchema),
        orderId: Type.Optional(
          Type.String({
            description:
              "The transaction's order ID.  This ID must be unique within a 24 hour period. This field was renamed to the `requestId`.",
            deprecated: true,
          }),
        ),
        paymentInstrument: Type.Optional(PaymentInstrumentSchema),
        referenceData: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.String(), {
              description: 'Transaction reference data.',
              examples: [{ gatewayTransactionId: 'GAT123' }],
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        reportAmount: Type.Optional(
          Type.Number({
            description:
              'Transaction amount converted to organization&nbsp;selected report currency.',
            readOnly: true,
          }),
        ),
        reportCurrency: Type.Optional(CurrencyCodeSchema),
        retriedTransactionId: Type.Optional(ResourceIdSchema),
        retriesResult: Type.Optional(
          Type.Union(
            [
              Type.Literal('approved'),
              Type.Literal('canceled'),
              Type.Literal('declined'),
              Type.Literal('scheduled'),
            ],
            { description: 'Retries sequence result.', readOnly: true },
          ),
        ),
        retryInstruction: Type.Optional(PaymentRetrySchema),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The number of times the transaction data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
            readOnly: true,
          }),
        ),
        riskMetadata: Type.Optional(RiskMetadataSchema),
        riskScore: Type.Optional(
          Type.Integer({ description: "The transaction's risk score.", readOnly: true }),
        ),
        scheduledTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The time the transaction is scheduled for collection.',
          }),
        ),
        settlementTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The time that the transaction was settled by the banking instuition.',
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        velocity: Type.Optional(
          Type.Integer({
            description: 'The number of transactions by the same customer in the past 24 hours.',
          }),
        ),
      }),
    ]),
    AuthTransactionEmbedSchema: Type.Object(
      { authTransaction: Type.Optional(Type.Ref('TransactionSchema')) },
      { description: 'Auth Transaction object.', readOnly: true },
    ),
    InvoiceSchema: Type.Intersect([
      CommonInvoiceSchema,
      Type.Any(),
      Type.Object({
        _embedded: Type.Optional(
          Type.Array(
            Type.Union([
              CustomerEmbedSchema,
              WebsiteEmbedSchema,
              OrganizationEmbedSchema,
              LeadSourceEmbedSchema,
            ]),
            {
              minItems: 1,
              description:
                'Any embedded objects available that are requested by the `expand` querystring parameter.',
              readOnly: true,
            },
          ),
        ),
        _links: Type.Optional(
          Type.Array(
            Type.Union([
              SelfLinkSchema,
              CustomerLinkSchema,
              WebsiteLinkSchema,
              OrganizationLinkSchema,
              LeadSourceLinkSchema,
              TransactionAllocationsLinkSchema,
              RecalculateInvoiceLinkSchema,
              SubscriptionLinkSchema,
            ]),
            { minItems: 1, description: 'The links related to resource.', readOnly: true },
          ),
        ),
        customerId: Type.Optional(ResourceIdSchema),
        dueReminderNumber: Type.Optional(
          Type.Integer({
            description: 'Number of past due reminder events triggered.',
            readOnly: true,
          }),
        ),
        dueReminderTime: Type.Optional(Type.Union([ServerTimestampSchema, Type.Null()])),
        retryInstruction: Type.Optional(
          Type.Object(
            {
              afterAttemptPolicies: Type.Array(Type.Literal('change-subscription-renewal-time'), {
                description: 'The policy on the attempt finishes.',
              }),
              afterRetryEndPolicies: Type.Array(
                Type.Union([Type.Literal('abandon-invoice'), Type.Literal('cancel-subscription')]),
                { description: 'The policy on the retry ends.' },
              ),
              attempts: Type.Array(
                Type.Object({ scheduleInstruction: InvoiceRetryScheduleInstructionSchema }),
                { minItems: 1 },
              ),
            },
            { description: 'The invoice retry instruction.' },
          ),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The number of times the invoice data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
            readOnly: true,
          }),
        ),
        transactions: Type.Optional(
          Type.Array(Type.Ref('TransactionSchema'), {
            description: 'Invoice transactions array.',
            readOnly: true,
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('initial'),
              Type.Literal('renewal'),
              Type.Literal('interim'),
              Type.Literal('cancellation'),
              Type.Literal('one-time'),
              Type.Literal('refund'),
              Type.Literal('charge'),
            ],
            { description: 'Invoice type.', readOnly: true },
          ),
        ),
      }),
    ]),
  },
  'InvoiceSchema',
  { ref: 'Invoice' },
)

export type Invoice = Static<typeof InvoiceSchema>

export const AuthenticationOptionsSchema = Type.Object(
  {
    authTokenTtl: Type.Optional(
      Type.Integer({ description: 'The default lifetime of the auth-token in seconds.' }),
    ),
    credentialTtl: Type.Optional(
      Type.Integer({ description: 'The default lifetime of the credential in seconds.' }),
    ),
    otpRequired: Type.Optional(
      Type.Boolean({ description: 'Should OTP be required to exchange token.' }),
    ),
    passwordPattern: Type.Optional(Type.String({ description: 'Allowed password pattern.' })),
    resetTokenTtl: Type.Optional(
      Type.Integer({ description: 'The default lifetime of the reset-token in seconds.' }),
    ),
  },
  { ref: 'AuthenticationOptions' },
)

export type AuthenticationOptions = Static<typeof AuthenticationOptionsSchema>

export const AuthenticationTokenSchema = Type.Object(
  {
    credentialId: Type.Optional(ResourceIdSchema),
    mode: Type.Optional(
      Type.Union([Type.Literal('password'), Type.Literal('passwordless')], {
        description: "The token's generation mode.",
        writeOnly: true,
        default: 'password',
      }),
    ),
    otpRequired: Type.Optional(
      Type.Boolean({ description: 'Should OTP be required to exchange this token.' }),
    ),
    token: Type.Optional(
      Type.String({ description: 'The token identifier string.', readOnly: true }),
    ),
  },
  { ref: 'AuthenticationToken' },
)

export type AuthenticationToken = Static<typeof AuthenticationTokenSchema>

export const AuthenticationTokenMetadataSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    expiredTime: Type.Optional(
      Type.String({ format: 'date-time', description: "Token's expired time." }),
    ),
  },
  { ref: 'AuthenticationTokenMetadata' },
)

export type AuthenticationTokenMetadata = Static<typeof AuthenticationTokenMetadataSchema>

export const AuthorizeNetSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        apiLoginId: Type.String({ description: 'AuthorizeNet Gateway api login ID.' }),
        transactionKey: Type.String({ description: 'AuthorizeNet Gateway Transaction Key.' }),
      }),
    }),
  ],
  { ref: 'AuthorizeNet', description: 'AuthorizeNet Gateway config.' },
)

export type AuthorizeNet = Static<typeof AuthorizeNetSchema>

export const BankAccountInstrumentSchema = Type.Object(
  {
    accountNumberType: Type.Optional(
      Type.Union([Type.Literal('IBAN'), Type.Literal('BBAN')], {
        description:
          "Bank's Account Number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).",
        default: 'BBAN',
      }),
    ),
  },
  { ref: 'BankAccountInstrument', description: 'The bank account BBAN or IBAN instrument.' },
)

export type BankAccountInstrument = Static<typeof BankAccountInstrumentSchema>

export const BBANInstrumentSchema = Type.Intersect(
  [
    BankAccountInstrumentSchema,
    Type.Object({
      accountNumber: Type.String({
        pattern: '^[0-9]+$',
        description: 'Bank Account Number.',
        writeOnly: true,
      }),
      accountType: Type.Union(
        [Type.Literal('checking'), Type.Literal('savings'), Type.Literal('other')],
        { description: 'Bank Account Type.' },
      ),
      bankName: Type.Optional(Type.String({ description: 'Bank name.' })),
      bic: Type.Optional(Type.String({ description: 'Bank Identifier Code.' })),
      last4: Type.Optional(
        Type.String({ description: "Bank Account Number's last 4 digits.", readOnly: true }),
      ),
      routingNumber: Type.String({ pattern: '^[0-9]+$', description: 'Bank Routing Number.' }),
    }),
  ],
  { ref: 'BBANInstrument', description: 'Bank account BBAN instrument.' },
)

export type BBANInstrument = Static<typeof BBANInstrumentSchema>

export const BBANTypeSchema = Type.Object(
  {
    accountNumber: Type.String({ pattern: '^[0-9]+$', description: "Bank's account number." }),
    accountNumberType: Type.Optional(
      Type.Union([Type.Literal('IBAN'), Type.Literal('BBAN')], {
        description:
          "Bank's Account Number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).\nThis is the object for the BBAN.",
        default: 'BBAN',
      }),
    ),
    accountType: Type.Union(
      [Type.Literal('checking'), Type.Literal('savings'), Type.Literal('other')],
      { description: "Bank's account type." },
    ),
    bankName: Type.Optional(Type.String({ description: "Bank's name." })),
    bic: Type.Optional(Type.String({ description: 'Bank Identifier Code.' })),
    billingAddress: ContactObjectSchema,
    customFields: Type.Optional(ResourceCustomFieldsSchema),
    customerId: ResourceIdSchema,
    method: Type.Literal('ach', { description: 'The method of payment instrument.' }),
    riskMetadata: Type.Optional(RiskMetadataSchema),
    routingNumber: Type.String({ pattern: '^[0-9]+$', description: "Bank's routing number." }),
  },
  { ref: 'BBANType', description: 'BBAN type object.' },
)

export type BBANType = Static<typeof BBANTypeSchema>

export const BamboraSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        apiPasscode: Type.String({ description: 'Bambora Gateway API Passcode.' }),
        merchantId: Type.String({ description: 'Bambora Gateway merchant ID.' }),
      }),
    }),
  ],
  { ref: 'Bambora', description: 'Bambora Gateway config.' },
)

export type Bambora = Static<typeof BamboraSchema>

export const IBANTypeSchema = Type.Object(
  {
    accountNumber: Type.String({
      description:
        "Bank's account number. Detailed information about all ISO 13616-compliant national IBAN formats is available in the [SWIFT IBAN Registry](https://www.swift.com/standards/data-standards/iban).\n",
    }),
    accountNumberType: Type.Optional(
      Type.Union([Type.Literal('IBAN'), Type.Literal('BBAN')], {
        description:
          "Bank's Account Number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).\nThis is the object for the IBAN.",
        default: 'BBAN',
      }),
    ),
    bankName: Type.Optional(Type.String({ description: "Bank's name." })),
    bic: Type.Optional(Type.String({ description: 'Bank Identifier Code.' })),
    billingAddress: ContactObjectSchema,
    customFields: Type.Optional(ResourceCustomFieldsSchema),
    customerId: ResourceIdSchema,
    method: Type.Literal('ach', { description: 'The method of payment instrument.' }),
    riskMetadata: Type.Optional(RiskMetadataSchema),
  },
  { ref: 'IBANType', description: 'IBAN type object.' },
)

export type IBANType = Static<typeof IBANTypeSchema>

export const BankAccountCreatePlainSchema = Type.Union([BBANTypeSchema, IBANTypeSchema], {
  ref: 'BankAccountCreatePlain',
})

export type BankAccountCreatePlain = Static<typeof BankAccountCreatePlainSchema>

export const BankAccountCreateTokenSchema = Type.Object(
  {
    customFields: Type.Optional(ResourceCustomFieldsSchema),
    customerId: ResourceIdSchema,
    token: Type.String({ description: 'BankAccountToken ID.' }),
  },
  { ref: 'BankAccountCreateToken' },
)

export type BankAccountCreateToken = Static<typeof BankAccountCreateTokenSchema>

export const BankAccountTokenSchema = CommonPaymentTokenSchema

export type BankAccountToken = Static<typeof BankAccountTokenSchema>

export const BankAccountUpdatePlainSchema = Type.Object(
  {
    accountType: Type.Optional(
      Type.Union([Type.Literal('checking'), Type.Literal('savings'), Type.Literal('other')], {
        description: "Bank's account type.",
      }),
    ),
    bankName: Type.Optional(Type.String({ description: "Bank's name." })),
    billingAddress: Type.Optional(ContactObjectSchema),
    customFields: Type.Optional(ResourceCustomFieldsSchema),
  },
  { ref: 'BankAccountUpdatePlain' },
)

export type BankAccountUpdatePlain = Static<typeof BankAccountUpdatePlainSchema>

export const BitPaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        { token: Type.String({ description: 'BitPay merchant API token.' }) },
        { description: 'BitPay credentials object.' },
      ),
    }),
  ],
  { ref: 'BitPay', description: 'BitPay Gateway config.' },
)

export type BitPay = Static<typeof BitPaySchema>

export const BlankProblemSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Integer({ minimum: 400, maximum: 599, description: 'The HTTP status code.' }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'A short, human-readable summary of the problem type. It SHOULD NOT change from occurrence to occurrence of the problem, except for purposes of localization.',
      }),
    ),
  },
  {
    ref: 'BlankProblem',
    minProperties: 1,
    description:
      'The Problem Details JSON Object [[RFC7807](https://tools.ietf.org/html/rfc7807)].',
  },
)

export type BlankProblem = Static<typeof BlankProblemSchema>

export const BlocklistSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    createdTime: Type.Optional(ServerTimestampSchema),
    expirationTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'The blocklist expiration time.' }),
    ),
    id: Type.Optional(ResourceIdSchema),
    type: Type.Union(
      [
        Type.Literal('payment-card'),
        Type.Literal('bank-account'),
        Type.Literal('customer-id'),
        Type.Literal('email'),
        Type.Literal('email-domain'),
        Type.Literal('ip-address'),
        Type.Literal('country'),
        Type.Literal('fingerprint'),
        Type.Literal('bin'),
        Type.Literal('address'),
      ],
      { description: 'The blocklist type.' },
    ),
    updatedTime: Type.Optional(ServerTimestampSchema),
    value: Type.String({ description: 'The blocklist value.' }),
  },
  { ref: 'Blocklist' },
)

export type Blocklist = Static<typeof BlocklistSchema>

export const BlueSnapSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          password: Type.String({ description: "BlueSnap merchant's api password." }),
          username: Type.String({ description: "BlueSnap merchant's api username." }),
        },
        { description: 'BlueSnap credentials object.' },
      ),
    }),
  ],
  { ref: 'BlueSnap', description: 'BlueSnap config.' },
)

export type BlueSnap = Static<typeof BlueSnapSchema>

export const BraintreePaymentsSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        merchantAccountId: Type.String({ description: 'BraintreePayments merchant account ID.' }),
        merchantId: Type.String({ description: 'BraintreePayments merchant ID.' }),
        privateKey: Type.String({ description: 'BraintreePayments Private Key.' }),
        publicKey: Type.String({ description: 'BraintreePayments Public Key.' }),
      }),
    }),
  ],
  { ref: 'BraintreePayments', description: 'BraintreePayments Gateway config.' },
)

export type BraintreePayments = Static<typeof BraintreePaymentsSchema>

export const CASHlibSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          apiKey: Type.String({ description: 'CASHlib API Key.' }),
          merchantId: Type.String({ description: 'CASHlib merchant id.' }),
        },
        { description: 'CASHlib credentials object.' },
      ),
    }),
  ],
  { ref: 'CASHlib', description: 'CASHlib config.' },
)

export type CASHlib = Static<typeof CASHlibSchema>

export const CCAvenueSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          accessCode: Type.String({ description: 'CCAvenue access code.' }),
          merchantId: Type.String({ description: 'CCAvenue merchant id.' }),
          workingKey: Type.String({ description: 'CCAvenue working key.' }),
        },
        { description: 'CCAvenue credentials object.' },
      ),
    }),
  ],
  { ref: 'CCAvenue', description: 'CCAvenue config.' },
)

export type CCAvenue = Static<typeof CCAvenueSchema>

export const CODVoucherSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          apiKey: Type.String({ description: 'COD Voucher API key.' }),
          apiSecret: Type.String({ description: 'COD Voucher API secret.' }),
        },
        { description: 'COD Voucher credentials object.' },
      ),
    }),
  ],
  { ref: 'CODVoucher', description: 'COD Voucher config.' },
)

export type CODVoucher = Static<typeof CODVoucherSchema>

export const Payvision3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'Payvision3dsServers', description: 'Payvision 3DS Servers.' },
)

export type Payvision3dsServers = Static<typeof Payvision3dsServersSchema>

export const CardinalCommerce3dsServerSchema = Type.Intersect(
  [
    Payvision3dsServersSchema,
    Type.Object({
      merchantId: Type.String({ description: 'Cardinal MerchantId.' }),
      processorId: Type.String({ description: 'Cardinal ProcessorId.' }),
      transactionPwd: Type.String({ description: 'Cardinal TransactionPwd.' }),
    }),
  ],
  { ref: 'CardinalCommerce3dsServer', description: 'CardinalCommerce 3DS Server Credentials.' },
)

export type CardinalCommerce3dsServer = Static<typeof CardinalCommerce3dsServerSchema>

export const CardknoxSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({ xKey: Type.String({ description: 'Cardknox xKey.' }) }),
    }),
  ],
  { ref: 'Cardknox', description: 'Cardknox Gateway config.' },
)

export type Cardknox = Static<typeof CardknoxSchema>

export const CashToCodeSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          cashToCodePassword: Type.String({ description: 'CashToCode credentials password.' }),
          cashToCodeUsername: Type.String({ description: 'CashToCode credentials Username.' }),
          merchantPassword: Type.String({ description: 'Merchant credentials password.' }),
          merchantUsername: Type.String({ description: 'Merchant credentials Username.' }),
        },
        { description: 'CashToCode credentials object.' },
      ),
      settings: Type.Optional(
        Type.Object({
          amounts: Type.Optional(
            Type.Array(Type.Number({ minimum: 0 }), {
              description: 'Amounts for which to allow transactions.',
            }),
          ),
          skipAmountSelection: Type.Optional(
            Type.Boolean({ description: 'Skip amount selection screen.', default: false }),
          ),
        }),
      ),
    }),
  ],
  { ref: 'CashToCode', description: 'CashToCode config.' },
)

export type CashToCode = Static<typeof CashToCodeSchema>

export const CashflowsSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        authId: Type.String({ description: 'Cashflows Gateway auth ID.' }),
        authPassword: Type.String({ description: 'Cashflows Gateway auth password.' }),
      }),
    }),
  ],
  { ref: 'Cashflows', description: 'Cashflows Gateway config.' },
)

export type Cashflows = Static<typeof CashflowsSchema>

export const CauriPaymentSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          privateKey: Type.String({ description: "CauriPayment merchant's private key." }),
          publicKey: Type.String({ description: "CauriPayment merchant's public key." }),
        },
        { description: 'CauriPayment credentials object.' },
      ),
    }),
  ],
  { ref: 'CauriPayment', description: 'CauriPayment config.' },
)

export type CauriPayment = Static<typeof CauriPaymentSchema>

export const CayanSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        merchantKey: Type.String({ description: 'Cayan Gateway merchant key.' }),
        merchantName: Type.String({ description: 'Cayan Gateway merchant name.' }),
        merchantSiteId: Type.String({ description: 'Cayan Gateway merchant site ID.' }),
      }),
    }),
  ],
  { ref: 'Cayan', description: 'Cayan Gateway config.' },
)

export type Cayan = Static<typeof CayanSchema>

export const ChaseSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        coNumber: Type.String({
          description: 'Chase Gateway CO Number used for delimited file reports.',
        }),
        divisionId: Type.String({ description: 'Chase Gateway division ID.' }),
        partialAuth: Type.Optional(
          Type.Boolean({ description: 'Support for Partial Auths.', default: false }),
        ),
        password: Type.String({ description: 'Chase Gateway Net Connect password.' }),
        username: Type.String({ description: 'Chase Gateway Net Connect username.' }),
      }),
    }),
  ],
  { ref: 'Chase', description: 'Chase Gateway config.' },
)

export type Chase = Static<typeof ChaseSchema>

export const CircleSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        { apiKey: Type.String() },
        { description: 'Circle credentials object.' },
      ),
    }),
  ],
  { ref: 'Circle', description: 'Circle config.' },
)

export type Circle = Static<typeof CircleSchema>

export const CitadelSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          password: Type.String({ description: 'Password.' }),
          storeId: Type.String({ description: 'Store ID.' }),
          storeName: Type.String({ description: 'Store name.' }),
          username: Type.String({ description: 'Username.' }),
        },
        { description: 'Citadel credentials object.' },
      ),
    }),
  ],
  { ref: 'Citadel', description: 'Citadel config.' },
)

export type Citadel = Static<typeof CitadelSchema>

export const Clearhaus3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'Clearhaus3dsServers', description: 'Clearhaus 3DS Servers.' },
)

export type Clearhaus3dsServers = Static<typeof Clearhaus3dsServersSchema>

export const ClearhausSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({ apiKey: Type.String({ description: 'Clearhaus api key.' }) }),
      threeDSecureServer: Type.Optional(Clearhaus3dsServersSchema),
    }),
  ],
  { ref: 'Clearhaus', description: 'Clearhaus Gateway config.' },
)

export type Clearhaus = Static<typeof ClearhausSchema>

export const Clearhaus3dsServerSchema = Type.Intersect(
  [
    Clearhaus3dsServersSchema,
    Type.Object({
      acquirerBin: Type.String({ description: 'Acquiring institution identification code.' }),
      apiKey: Type.String({ description: '3DS Server Api key.' }),
      merchantId: Type.String({
        description: 'Merchant account ID or Card Acceptor ID provided by the acquiring bank.',
      }),
    }),
  ],
  { ref: 'Clearhaus3dsServer', description: 'Clearhaus 3DS Server Credentials.' },
)

export type Clearhaus3dsServer = Static<typeof Clearhaus3dsServerSchema>

export const CoinPaymentsSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        { ipnSecret: Type.String(), privateKey: Type.String(), publicKey: Type.String() },
        { description: 'CoinPayments credentials object.' },
      ),
    }),
  ],
  { ref: 'CoinPayments', description: 'CoinPayments config.' },
)

export type CoinPayments = Static<typeof CoinPaymentsSchema>

export const KycDocumentSubtypesSchema = Type.Union(
  [
    Type.Literal('passport'),
    Type.Literal('id-card'),
    Type.Literal('driver-license'),
    Type.Literal('birth-certificate'),
    Type.Literal('utility-bill'),
    Type.Literal('rental-receipt'),
    Type.Literal('lease-agreement'),
    Type.Literal('copy-credit-card'),
    Type.Literal('credit-card-statement'),
    Type.Literal('bank-statement'),
    Type.Literal('inheritance-documentation'),
    Type.Literal('tax-return'),
    Type.Literal('salary-slip'),
    Type.Literal('sale-of-assets'),
    Type.Literal('public-health-card'),
    Type.Literal('proof-of-age-card'),
    Type.Literal('reverse-of-id'),
    Type.Literal('public-service'),
    Type.Literal('ewallet-holder-details'),
    Type.Literal('ewallet-transaction-statement'),
    Type.Literal('other'),
  ],
  { ref: 'KycDocumentSubtypes' },
)

export type KycDocumentSubtypes = Static<typeof KycDocumentSubtypesSchema>

export const KycDocumentTypesSchema = Type.Union(
  [
    Type.Literal('identity-proof'),
    Type.Literal('address-proof'),
    Type.Literal('funds-proof'),
    Type.Literal('purchase-proof'),
  ],
  { ref: 'KycDocumentTypes' },
)

export type KycDocumentTypes = Static<typeof KycDocumentTypesSchema>

export const KycDocumentRejectionSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({
        description: 'The rejection message.',
        examples: ['Provided document is unreadable'],
      }),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Literal('document-unreadable'),
        Type.Literal('document-expired'),
        Type.Literal('document-not-matching'),
        Type.Literal('underage-person'),
        Type.Literal('other'),
      ]),
    ),
  },
  { ref: 'KycDocumentRejection', readOnly: true },
)

export type KycDocumentRejection = Static<typeof KycDocumentRejectionSchema>

export const CommonKycDocumentSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(Type.Union([SelfLinkSchema]), {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    createdTime: Type.Optional(ServerTimestampSchema),
    documentSubtype: Type.Optional(KycDocumentSubtypesSchema),
    documentType: KycDocumentTypesSchema,
    fileId: Type.Optional(ResourceIdSchema),
    fileIds: Type.Optional(
      Type.Array(ResourceIdSchema, { description: "Linked file object id's." }),
    ),
    id: Type.Optional(ResourceIdSchema),
    processedTime: Type.Optional(ServerTimestampSchema),
    rejectionReason: Type.Optional(KycDocumentRejectionSchema),
    requestId: Type.Optional(Type.Union([ResourceIdSchema, Type.Null()])),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('in-progress'),
        Type.Literal('accepted'),
        Type.Literal('rejected'),
      ],
      { description: 'Status of the validation.', readOnly: true },
    ),
    updatedTime: Type.Optional(ServerTimestampSchema),
    customerId: Type.Unknown(),
  },
  { ref: 'CommonKycDocument' },
)

export type CommonKycDocument = Static<typeof CommonKycDocumentSchema>

export const CommonKycRequestSchema = Type.Object(
  {
    createdTime: Type.Optional(ServerTimestampSchema),
    documents: Type.Array(
      Type.Object({
        maxAttempts: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 100,
            description: 'The number of document upload attempts. `0` treated as unlimited.',
            default: 3,
          }),
        ),
        subtypes: Type.Optional(
          Type.Array(KycDocumentSubtypesSchema, {
            description: 'Document subtype allowed for customer.',
          }),
        ),
        type: KycDocumentTypesSchema,
      }),
      { description: 'Documents to be requested from customer.' },
    ),
    expirationTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Expiration date/time.' }),
    ),
    id: Type.Optional(ResourceIdSchema),
    redirectUrl: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL to redirect the customer when an upload is completed.',
      }),
    ),
    updatedTime: Type.Optional(ServerTimestampSchema),
  },
  { ref: 'CommonKycRequest' },
)

export type CommonKycRequest = Static<typeof CommonKycRequestSchema>

export const FlexiblePlanSchema = CommonPlanSchema

export type FlexiblePlan = Static<typeof FlexiblePlanSchema>

export const CommonSubscriptionSchema = Type.Object(
  {
    activationTime: Type.Optional(ServerTimestampSchema),
    billingAddress: Type.Optional(Type.Union([ContactObjectSchema, Type.Null()])),
    billingStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('unpaid'),
          Type.Literal('past-due'),
          Type.Literal('delinquent'),
          Type.Literal('paid'),
          Type.Literal('voided'),
          Type.Literal('refunded'),
          Type.Literal('disputed'),
          Type.Literal('voided'),
        ],
        {
          description:
            'The billing status of the most recent invoice.  It may\nhelp you determine if you should change the service status\nsuch as suspending the service.\n',
          readOnly: true,
        },
      ),
    ),
    couponIds: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ description: 'Coupon ID.' }), {
          description:
            'A list of coupons to redeem on the customer and restrict to this subscription.\nRead more about [coupons here](https://docs.rebilly.com/docs/dashboard/marketing/coupons-and-discounts/).\n\nThis parameter respects the following logic:\n\n- When not passed then applied coupons will not be changed.\n\n- When empty array passed then all applied coupon redemptions will be canceled.\n\n- When list of coupons is passed then not applied yet coupons will be applied, already applied coupons\nwill not change their state, applied coupons that are not presented in passed list will be canceled.\n\nIf list of applied coupons on pending order will be changed due to this param during update order,\n Invoice for the order will be reissued.\n',
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    deliveryAddress: Type.Optional(Type.Union([ContactObjectSchema, Type.Null()])),
    id: Type.Optional(ResourceIdSchema),
    initialInvoiceId: Type.Optional(ResourceIdSchema),
    items: Type.Optional(
      Type.Array(
        Type.Object({
          isGrandfathered: Type.Optional(
            Type.Boolean({
              description:
                "Indicates if the plan's current revision is greater than this item's plan revision.",
              readOnly: true,
            }),
          ),
          isModified: Type.Optional(
            Type.Boolean({
              description: 'Indicates if the plan information was modified for this subscription.',
              readOnly: true,
            }),
          ),
          plan: FlexiblePlanSchema,
          planId: Type.Optional(ResourceIdSchema),
          quantity: Type.Optional(
            Type.Integer({ description: 'Number of units of the product on the given plan.' }),
          ),
          revision: Type.Optional(
            Type.Integer({
              description: 'Increments with each override change to this specific item.',
              readOnly: true,
            }),
          ),
        }),
        { minItems: 1 },
      ),
    ),
    orderType: Type.Optional(
      Type.Union([Type.Literal('subscription-order'), Type.Literal('one-time-order')], {
        description: 'Specifies the type of order, a subscription or a one-time purchase.\n',
        default: 'subscription-order',
      }),
    ),
    poNumber: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Purchase order number, will be displayed on the issued invoices.',
          examples: ['PO123456'],
        }),
        Type.Null(),
      ]),
    ),
    recentInvoiceId: Type.Optional(ResourceIdSchema),
    voidTime: Type.Optional(ServerTimestampSchema),
    websiteId: Type.Optional(ResourceIdSchema),
  },
  { ref: 'CommonSubscription' },
)

export type CommonSubscription = Static<typeof CommonSubscriptionSchema>

export const CommonOneTimeOrderSchema = Type.Intersect(
  [
    CommonSubscriptionSchema,
    Type.Object({
      status: Type.Optional(
        Type.Union(
          [Type.Literal('pending'), Type.Literal('completed'), Type.Literal('abandoned')],
          { description: 'One-time order status.', readOnly: true },
        ),
      ),
    }),
  ],
  { ref: 'CommonOneTimeOrder' },
)

export type CommonOneTimeOrder = Static<typeof CommonOneTimeOrderSchema>

export const CommonPayPalAccountSchema = Type.Object(
  {
    billingAddress: ContactObjectSchema,
    createdTime: Type.Optional(ServerTimestampSchema),
    customFields: Type.Optional(ResourceCustomFieldsSchema),
    customerId: ResourceIdSchema,
    id: Type.Optional(ResourceIdSchema),
    method: Type.Literal('paypal', { description: 'The method of payment instrument.' }),
    riskMetadata: Type.Optional(RiskMetadataSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('inactive'), Type.Literal('active'), Type.Literal('deactivated')], {
        description: 'PayPal account status.',
        readOnly: true,
      }),
    ),
    updatedTime: Type.Optional(ServerTimestampSchema),
    username: Type.Optional(Type.String({ description: 'PayPal username.', readOnly: true })),
  },
  { ref: 'CommonPayPalAccount' },
)

export type CommonPayPalAccount = Static<typeof CommonPayPalAccountSchema>

export const UpcomingInvoiceItemSchema = Type.Object(
  {
    createdTime: Type.Optional(ServerTimestampSchema),
    description: Type.Optional(Type.String({ description: 'Description of line item.' })),
    periodEndTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date-time when the period ends for this item.',
      }),
    ),
    periodStartTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date-time when the period begins for this item.',
      }),
    ),
    quantity: Type.Integer({ description: 'Quantity of line item.', examples: [1] }),
    type: Type.Union([Type.Literal('debit'), Type.Literal('credit')], {
      description: 'Type of line item.',
    }),
    unitPriceAmount: Type.Number({
      description: 'Unit price of the line item.',
      examples: [49.95],
    }),
    unitPriceCurrency: CurrencyCodeSchema,
  },
  { ref: 'UpcomingInvoiceItem', description: 'Line item.' },
)

export type UpcomingInvoiceItem = Static<typeof UpcomingInvoiceItemSchema>

export const UpcomingInvoiceItemCollectionSchema = Type.Array(UpcomingInvoiceItemSchema, {
  ref: 'UpcomingInvoiceItemCollection',
})

export type UpcomingInvoiceItemCollection = Static<typeof UpcomingInvoiceItemCollectionSchema>

export const ServicePeriodAnchorInstructionSchema = Type.Optional(
  Type.Object(
    {
      method: Type.Optional(
        Type.Union(
          [Type.Literal('immediately'), Type.Literal('day-of-month'), Type.Literal('day-of-week')],
          { default: 'immediately' },
        ),
      ),
    },
    {
      ref: 'ServicePeriodAnchorInstruction',
      description:
        'Instruction for calculating the service period anchor.\nThis is used in conjunction with the **subscription start** to calculate the time the service period starts and ends.\n',
      default: { method: 'immediately' },
    },
  ),
)

export type ServicePeriodAnchorInstruction = Static<typeof ServicePeriodAnchorInstructionSchema>

export const CommonSubscriptionOrderSchema = Type.Intersect(
  [
    CommonSubscriptionSchema,
    Type.Object({
      autopay: Type.Optional(
        Type.Boolean({
          description: 'Autopay determines if a payment attempt will be automatic.',
          default: true,
        }),
      ),
      endTime: Type.Optional(ServerTimestampSchema),
      inTrial: Type.Optional(
        Type.Boolean({
          description: 'True if the subscription is currently in a trial period.',
          readOnly: true,
        }),
      ),
      invoiceTimeShift: Type.Optional(Type.Union([InvoiceTimeShiftSchema, Type.Null()])),
      isTrialOnly: Type.Optional(
        Type.Boolean({
          description:
            "Whether a subscription ends after a trial period. Recurring settings are ignored if it's `true`.",
          default: false,
        }),
      ),
      lineItemSubtotal: Type.Optional(
        Type.Object(
          {
            amount: Type.Optional(Type.Number({ examples: [49.95] })),
            currency: Type.Optional(CurrencyCodeSchema),
          },
          {
            description:
              'Subtotal of line items in this subscription (signed value). If credits exceed debits, it will be a negative number.',
            readOnly: true,
          },
        ),
      ),
      lineItems: Type.Optional(UpcomingInvoiceItemCollectionSchema),
      rebillNumber: Type.Optional(
        Type.Integer({ description: 'The current period number.', readOnly: true }),
      ),
      recurringInterval: Type.Optional(
        Type.Union([
          Type.Object(
            { periodAnchorInstruction: Type.Optional(ServicePeriodAnchorInstructionSchema) },
            {
              description:
                'The recurring interval to override plan settings. To use plan settings, set `null`.\nTo use multiple plans in one subscription they all must have the same recurring period length,\nthis property allows to subscribe to different plans.\n',
              examples: [{ $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' }],
            },
          ),
          Type.Null(),
        ]),
      ),
      renewalTime: Type.Optional(
        Type.String({ format: 'date-time', description: 'Subscription renewal time.' }),
      ),
      startTime: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              "Subscription start time.  When the value is sent as null, it will use the current time. This value can't be in past more than one service period.",
            examples: [{ $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' }],
          }),
          Type.Null(),
        ]),
      ),
      status: Type.Optional(
        Type.Union(
          [
            Type.Literal('pending'),
            Type.Literal('active'),
            Type.Literal('canceled'),
            Type.Literal('churned'),
            Type.Literal('suspended'),
            Type.Literal('paused'),
            Type.Literal('abandoned'),
            Type.Literal('trial-ended'),
          ],
          {
            description:
              'The status of the subscription service. A subscription starts\nin the `pending` status, and will become `active` when the\nservice period begins.\n',
            readOnly: true,
          },
        ),
      ),
      trial: Type.Optional(
        Type.Object(
          {
            enabled: Type.Optional(
              Type.Boolean({
                description:
                  'Enable or disable the trial for this subscription. If enabled for plans without trial prices, the trial will be free.',
              }),
            ),
            endTime: Type.String({
              format: 'date-time',
              description: 'The time the trial should end.',
            }),
          },
          {
            description:
              'To use plan defaults do not send the `trial` key, or send a `null`. value with it.',
          },
        ),
      ),
    }),
  ],
  { ref: 'CommonSubscriptionOrder' },
)

export type CommonSubscriptionOrder = Static<typeof CommonSubscriptionOrderSchema>

export const PaymentTokenSchema = Type.Object(
  { token: Type.String({ description: 'Payment Token ID.' }) },
  { ref: 'PaymentToken' },
)

export type PaymentToken = Static<typeof PaymentTokenSchema>

export const PaymentInstrument3Schema = Type.Object(
  { paymentInstrumentId: ResourceIdSchema },
  { ref: 'PaymentInstrument-3' },
)

export type PaymentInstrument3 = Static<typeof PaymentInstrument3Schema>

export const PaymentMethodsSchema = Type.Object(
  {
    methods: Type.Optional(
      Type.Array(PaymentMethodSchema, {
        description:
          'The list of available payment methods.\nOnly payment methods with at least one active gateway account are allowed.\n\nIf not specified all available payment methods will be displayed.\n\nCustomer can choose any of those as well as the payment instrument for them.\nAdditional steps will occur via a redirect to `approvalUrl`.\n',
      }),
    ),
  },
  { ref: 'PaymentMethods' },
)

export type PaymentMethods = Static<typeof PaymentMethodsSchema>

export const PaymentInstructionSchema = Type.Union(
  [PaymentTokenSchema, PaymentInstrument3Schema, PaymentMethodsSchema],
  { ref: 'PaymentInstruction' },
)

export type PaymentInstruction = Static<typeof PaymentInstructionSchema>

export const CommonTransactionRequestSchema = Type.Object(
  {
    amount: Type.Number({ description: 'The transaction amount.', examples: [97.97] }),
    billingAddress: Type.Optional(Type.Union([ContactObjectSchema, Type.Null()])),
    currency: CurrencyCodeSchema,
    customFields: Type.Optional(ResourceCustomFieldsSchema),
    customerId: ResourceIdSchema,
    description: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The payment description.' }),
        Type.Null(),
      ]),
    ),
    gatewayAccountId: Type.Optional(Type.Union([ResourceIdSchema, Type.Null()])),
    invoiceIds: Type.Optional(
      Type.Union([
        Type.Array(ResourceIdSchema, { description: 'The array of invoice identifiers.' }),
        Type.Null(),
      ]),
    ),
    isMerchantInitiated: Type.Optional(
      Type.Boolean({
        description: 'True if the transaction was initiated by the merchant.',
        default: false,
      }),
    ),
    isProcessedOutside: Type.Optional(
      Type.Boolean({
        description: 'True if transaction was processed outside Rebilly.',
        default: false,
      }),
    ),
    notificationUrl: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            "The URL where a server-to-server notification request type `POST` with a transaction payload will be sent when the transaction's result is finalized. Do not trust the notification; follow with a `GET` request to confirm the result of the transaction. Please respond with a `2xx` HTTP status code, or we will reattempt the request again. You may use `{id}` or `{result}` as placeholders in the URL and we will replace them with the transaction's id and result accordingly.\n",
        }),
        Type.Null(),
      ]),
    ),
    paymentInstruction: Type.Optional(PaymentInstructionSchema),
    paymentInstrument: Type.Optional(PaymentInstrumentSchema),
    processedTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time the transaction was processed. Can be specified only if transaction was processed outside Rebilly.',
      }),
    ),
    redirectUrl: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            "The URL to redirect the end-user when an offsite transaction is completed. Defaults to the website's configured URL. You may use `{id}` or `{result}` as placeholders in the URL and we will replace them with the transaction's id and result accordingly.",
        }),
        Type.Null(),
      ]),
    ),
    requestId: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[\\-\\w]+$',
          maxLength: 50,
          description:
            'The request id is **recommended**. It prevents duplicate transaction requests within a short period of time. If a duplicate request is sent with the same `requestId` it will be ignored to prevent double-billing anyone.  It must be unique within a 24-hour period.  We recommend generating a UUID v4 as its value.',
          examples: ['44433322-2c4y-483z-a0a9-158621f77a21'],
        }),
        Type.Null(),
      ]),
    ),
    riskMetadata: Type.Optional(RiskMetadataSchema),
    websiteId: ResourceIdSchema,
  },
  { ref: 'CommonTransactionRequest' },
)

export type CommonTransactionRequest = Static<typeof CommonTransactionRequestSchema>

export const PaymentCardTokenSchema = CommonPaymentTokenSchema

export type PaymentCardToken = Static<typeof PaymentCardTokenSchema>

export const DigitalWalletTokenSchema = CommonPaymentTokenSchema

export type DigitalWalletToken = Static<typeof DigitalWalletTokenSchema>

export const PlaidAccountTokenSchema = CommonPaymentTokenSchema

export type PlaidAccountToken = Static<typeof PlaidAccountTokenSchema>

export const KhelocardCardTokenSchema = CommonPaymentTokenSchema

export type KhelocardCardToken = Static<typeof KhelocardCardTokenSchema>

export const CompositeTokenSchema = Type.Union(
  [
    PaymentCardTokenSchema,
    BankAccountTokenSchema,
    DigitalWalletTokenSchema,
    PlaidAccountTokenSchema,
    KhelocardCardTokenSchema,
    AlternativePaymentTokenSchema,
  ],
  { ref: 'CompositeToken' },
)

export type CompositeToken = Static<typeof CompositeTokenSchema>

export const ConektaSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        { apiKey: Type.String({ description: 'Conekta private API key.' }) },
        { description: 'Conekta credentials object.' },
      ),
    }),
  ],
  { ref: 'Conekta', description: 'Conekta config.' },
)

export type Conekta = Static<typeof ConektaSchema>

export const CopprSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          apiKey: Type.String({ description: 'Coppr api key.' }),
          organizationId: Type.String({ description: "Coppr Organization's ID." }),
        },
        { description: 'Coppr credentials object.' },
      ),
      settings: Type.Optional(
        Type.Object(
          {
            rebillyPublishableKey: Type.Optional(
              Type.String({
                description:
                  'Rebilly publishable api key. If provided a payment token will be created for each transaction.',
              }),
            ),
          },
          { description: 'Coppr settings object.' },
        ),
      ),
    }),
  ],
  { ref: 'Coppr', description: 'Coppr config.' },
)

export type Coppr = Static<typeof CopprSchema>

export const ReadyToPayAmountSchema = Type.Object(
  { amount: Type.Number({ description: 'The amount.' }), currency: CurrencyCodeSchema },
  { ref: 'ReadyToPayAmount' },
)

export type ReadyToPayAmount = Static<typeof ReadyToPayAmountSchema>

export const ReadyToPayItemsSchema = Type.Object(
  {
    items: Type.Array(
      Type.Object({
        planId: ResourceIdSchema,
        quantity: Type.Integer({
          description: 'Number of units of the product on the given plan.',
        }),
      }),
      { minItems: 1 },
    ),
  },
  { ref: 'ReadyToPayItems' },
)

export type ReadyToPayItems = Static<typeof ReadyToPayItemsSchema>

export const ReadyToPaySchema = Type.Union([ReadyToPayAmountSchema, ReadyToPayItemsSchema], {
  ref: 'ReadyToPay',
})

export type ReadyToPay = Static<typeof ReadyToPaySchema>

export const CoreReadyToPaySchema = Type.Intersect(
  [Type.Object({ customerId: Type.Optional(ResourceIdSchema) }), ReadyToPaySchema],
  { ref: 'CoreReadyToPay' },
)

export type CoreReadyToPay = Static<typeof CoreReadyToPaySchema>

export const DiscountSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('fixed'), Type.Literal('percent')], {
        description: 'Discount type.',
      }),
    ),
  },
  { ref: 'Discount' },
)

export type Discount = Static<typeof DiscountSchema>

export const CouponRestrictionSchema = Type.Object(
  {
    type: Type.Union(
      [
        Type.Literal('discounts-per-redemption'),
        Type.Literal('minimum-order-amount'),
        Type.Literal('redemptions-per-customer'),
        Type.Literal('restrict-to-invoices'),
        Type.Literal('restrict-to-plans'),
        Type.Literal('restrict-to-subscriptions'),
        Type.Literal('restrict-to-products'),
        Type.Literal('total-redemptions'),
        Type.Literal('paid-by-time'),
      ],
      { description: "Coupon's restriction type." },
    ),
  },
  { ref: 'CouponRestriction', description: 'Coupon restrictions.' },
)

export type CouponRestriction = Static<typeof CouponRestrictionSchema>

export const CouponSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    createdTime: Type.Optional(ServerTimestampSchema),
    description: Type.Optional(
      Type.String({
        description:
          "Your coupon description. When it is not empty this is used for invoice discount item description, otherwise the item's description uses coupon's ID like 'Coupon \"COUPON-ID\"'.\n",
      }),
    ),
    discount: DiscountSchema,
    expiredTime: Type.Optional(
      Type.String({ format: 'date-time', description: "Coupon's expire time (end time)." }),
    ),
    id: Type.Optional(ResourceIdSchema),
    issuedTime: Type.String({
      format: 'date-time',
      description: "Coupon's issued time (start time).",
    }),
    redemptionsCount: Type.Optional(
      Type.Integer({ minimum: 0, description: "Coupon's redemptions count.", readOnly: true }),
    ),
    restrictions: Type.Optional(
      Type.Array(CouponRestrictionSchema, { description: 'Coupon restrictions.' }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('draft'), Type.Literal('issued'), Type.Literal('expired')], {
        description: 'If coupon enabled.',
        readOnly: true,
      }),
    ),
    updatedTime: Type.Optional(ServerTimestampSchema),
  },
  { ref: 'Coupon', description: 'Coupons and Discounts.' },
)

export type Coupon = Static<typeof CouponSchema>

export const CouponExpirationSchema = Type.Object(
  {
    expiredTime: Type.String({
      format: 'date-time',
      description:
        "The coupon's expiry time, must be greater than the issued time. Null or empty string will immediately expire the coupon.",
    }),
  },
  { ref: 'CouponExpiration' },
)

export type CouponExpiration = Static<typeof CouponExpirationSchema>

export const RedemptionRestrictionSchema = Type.Object(
  {
    type: Type.Union(
      [
        Type.Literal('discounts-per-redemption'),
        Type.Literal('minimum-order-amount'),
        Type.Literal('restrict-to-invoices'),
        Type.Literal('restrict-to-plans'),
        Type.Literal('restrict-to-subscriptions'),
        Type.Literal('restrict-to-products'),
        Type.Literal('paid-by-time'),
      ],
      { description: "Redemption's additional restriction type." },
    ),
  },
  { ref: 'RedemptionRestriction', description: 'Redemption restrictions.' },
)

export type RedemptionRestriction = Static<typeof RedemptionRestrictionSchema>

export const CouponRedemptionSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    additionalRestrictions: Type.Optional(
      Type.Array(RedemptionRestrictionSchema, {
        description: "Additional restrictions for coupon's redemptions.",
      }),
    ),
    canceledTime: Type.Optional(ServerTimestampSchema),
    couponId: Type.Optional(ResourceIdSchema),
    createdTime: Type.Optional(ServerTimestampSchema),
    customerId: Type.Optional(ResourceIdSchema),
    id: Type.Optional(ResourceIdSchema),
  },
  { ref: 'CouponRedemption', description: 'Coupons redemption log.' },
)

export type CouponRedemption = Static<typeof CouponRedemptionSchema>

export const CredentialSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(Type.Union([SelfLinkSchema, CustomerLinkSchema]), {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    customerId: Type.String({ description: "The credential's customer ID." }),
    expiredTime: Type.Optional(
      Type.String({ format: 'date-time', description: "The credential's expired time." }),
    ),
    id: Type.Optional(ResourceIdSchema),
    password: Type.String({ description: "The credential's password.", writeOnly: true }),
    username: Type.String({ description: "Credential's username." }),
  },
  { ref: 'Credential' },
)

export type Credential = Static<typeof CredentialSchema>

export const CredoraxSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        merchantId: Type.String({ description: 'Credorax Gateway merchant ID.' }),
        merchantMd5Signature: Type.String({ description: 'Credorax Gateway md5 signature.' }),
      }),
    }),
  ],
  { ref: 'Credorax', description: 'Credorax Gateway config.' },
)

export type Credorax = Static<typeof CredoraxSchema>

export const CryptonatorSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          merchant_id: Type.String({ description: 'Cryptonator merchant ID.' }),
          secret: Type.String({ description: 'Cryptonator secret.' }),
        },
        { description: 'Cryptonator credentials object.' },
      ),
    }),
  ],
  { ref: 'Cryptonator', description: 'Cryptonator config.' },
)

export type Cryptonator = Static<typeof CryptonatorSchema>

export const CustomEventScheduleInstructionSchema = Type.Object(
  {
    method: Type.Union([
      Type.Literal('date-interval'),
      Type.Literal('day-of-month'),
      Type.Literal('day-of-week'),
    ]),
  },
  {
    ref: 'CustomEventScheduleInstruction',
    description: 'The calculation instruction of scheduled time.',
  },
)

export type CustomEventScheduleInstruction = Static<typeof CustomEventScheduleInstructionSchema>

export const CustomFieldSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    additionalSchema: Type.Optional(
      Type.Any({
        description:
          'Additional parameters which can be added according to type:\nParameter Name | Types         | Description\n-------------- | ------------- | -------------\nallowedValues  | string, array | List of allowed values maxLength      | string        | Maximum allowed length for the string, 255 by default, up to 4000\nThe additional schema adds additional constrains for values.\n',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'The custom field description.' })),
    name: Type.Optional(
      Type.String({ description: 'The name of the custom field.', readOnly: true }),
    ),
    type: Type.Union(
      [
        Type.Literal('array'),
        Type.Literal('boolean'),
        Type.Literal('datetime'),
        Type.Literal('integer'),
        Type.Literal('number'),
        Type.Literal('string'),
        Type.Literal('monetary'),
      ],
      {
        description:
          'Type value    | Description\n------------- | -------------\narray         | An array of strings up to 255 characters, maximum size is 1000 elements boolean       | true or false date          | String of format "full-date" (YYYY-MM-DD) from RFC-3339 (full-date) datetime      | String of format "date-time" (YYYY-MM-DDTHH:MM:SSZ) from RFC-3339 (date-time) integer       | Cardinal value of -2^31..2^31-1 number        | Float value. It can take cardinal values also which are interpreted as float string        | Regular string up to 255 characters monetary      | A map of 3-letters currency code and amount, e.g. {"currency": "EUR", "amount": 25.30}\nThe type cannot be changed.\n',
      },
    ),
  },
  { ref: 'CustomField', description: 'A separate Custom Field schema.' },
)

export type CustomField = Static<typeof CustomFieldSchema>

export const CustomerJWTSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(CustomerLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    acl: Type.Optional(AclSchema),
    createdTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Session created time.', readOnly: true }),
    ),
    customClaims: Type.Optional(
      Type.Any({
        examples: [
          { documents: ['identity-proof', 'address-proof'], redirectUrl: 'https://mywebsite.com' },
        ],
      }),
    ),
    customerId: Type.Optional(ResourceIdSchema),
    expiredTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Session expired time. Defaults to one hour.',
      }),
    ),
    id: Type.Optional(ResourceIdSchema),
    invalidate: Type.Optional(
      Type.Boolean({
        description: 'Whether to invalidate token after exchange or not.',
        examples: [true],
        writeOnly: true,
        default: true,
      }),
    ),
    oneTimePassword: Type.Optional(
      Type.String({
        pattern: '^[0-9]{6}$',
        description: 'The one time password sent via an email. Should contain digits only.',
        examples: ['123456'],
        writeOnly: true,
      }),
    ),
    token: Type.Optional(
      Type.String({ description: "The session's token used for authentication.", readOnly: true }),
    ),
    type: Type.Optional(Type.Literal('customer', { description: 'Session type.', readOnly: true })),
    updatedTime: Type.Optional(ServerTimestampSchema),
  },
  { ref: 'CustomerJWT' },
)

export type CustomerJWT = Static<typeof CustomerJWTSchema>

export const TimelineActionSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union([
        Type.Literal('resend-email'),
        Type.Literal('redemption-cancel'),
        Type.Literal('ruleset-restore'),
      ]),
    ),
  },
  { ref: 'TimelineAction', readOnly: true },
)

export type TimelineAction = Static<typeof TimelineActionSchema>

export const TimelineTableSchema = Type.Object(
  {
    footer: Type.Optional(Type.String({ description: 'Data table footer.' })),
    title: Type.Optional(Type.String({ description: 'Data table title.' })),
    type: Type.Optional(
      Type.Union([
        Type.Literal('list'),
        Type.Literal('one-columns'),
        Type.Literal('two-columns'),
        Type.Literal('three-columns'),
      ]),
    ),
  },
  { ref: 'TimelineTable', description: 'Additional information about Timeline message.' },
)

export type TimelineTable = Static<typeof TimelineTableSchema>

export const TimelineExtraDataSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(TimelineActionSchema, {
        minItems: 0,
        description:
          'Actions available to a Timeline message. Can be empty in case no actions are available for a message.',
      }),
    ),
    author: Type.Optional(
      Type.Object(
        { userFullName: Type.Optional(Type.String()), userId: Type.Optional(Type.String()) },
        { description: 'Timeline comment author data.' },
      ),
    ),
    links: Type.Optional(
      Type.Array(
        Type.Object({
          placeholder: Type.Optional(Type.String({ examples: ['KYC Document'] })),
          resourceId: Type.Optional(ResourceIdSchema),
          resourceType: Type.Optional(
            Type.Union([
              Type.Literal('kyc-document'),
              Type.Literal('invoice'),
              Type.Literal('subscription'),
              Type.Literal('transaction'),
              Type.Literal('email-message'),
              Type.Literal('dispute'),
              Type.Literal('coupon'),
            ]),
          ),
        }),
      ),
    ),
    mentions: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [{ '@test@mail.com': 'userId-1' }] })),
    ),
    tables: Type.Optional(Type.Array(TimelineTableSchema, { minItems: 0 })),
  },
  { ref: 'TimelineExtraData', description: 'Additional data.', readOnly: true },
)

export type TimelineExtraData = Static<typeof TimelineExtraDataSchema>

export const CustomerTimelineSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    customData: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Timeline custom event data. Used with `custom-event` type. Will be transformed to `extraData` two-column table in response.',
          examples: [{ customAttribute: 'customValue', otherAttribute: 'otherValue' }],
          writeOnly: true,
        },
      ),
    ),
    customEventType: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          maxLength: 255,
          description:
            'Timeline custom event type. Used with `custom-event` type. Must be defined using [Customer Timeline custom event API](#operation/PostCustomerTimelineCustomEventType).',
        }),
        Type.Null(),
      ]),
    ),
    extraData: Type.Optional(TimelineExtraDataSchema),
    id: Type.Optional(ResourceIdSchema),
    message: Type.Optional(
      Type.String({ description: 'The message that describes the message details.' }),
    ),
    occurredTime: Type.Optional(ServerTimestampSchema),
    triggeredBy: Type.Optional(
      Type.Union([Type.Literal('rebilly'), Type.Literal('app'), Type.Literal('direct-api')], {
        description: 'Shows who or what triggered the Timeline message.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('customer-comment-created'),
          Type.Literal('customer-created'),
          Type.Literal('primary-address-changed'),
          Type.Literal('default-payment-instrument-changed'),
          Type.Literal('lead-source-changed'),
          Type.Literal('custom-fields-changed'),
          Type.Literal('coupon-applied'),
          Type.Literal('coupon-redeemed'),
          Type.Literal('coupon-redemption-canceled'),
          Type.Literal('kyc-document-created'),
          Type.Literal('kyc-document-accepted'),
          Type.Literal('kyc-document-manually-accepted'),
          Type.Literal('kyc-document-rejected'),
          Type.Literal('kyc-document-manually-rejected'),
          Type.Literal('kyc-document-modified'),
          Type.Literal('payment-card-expired'),
          Type.Literal('payment-instrument-created'),
          Type.Literal('payment-instrument-deactivated'),
          Type.Literal('customer-bank-account-blocked'),
          Type.Literal('customer-blocked'),
          Type.Literal('customer-payment-card-blocked'),
          Type.Literal('invoice-created'),
          Type.Literal('invoice-issued'),
          Type.Literal('invoice-abandoned'),
          Type.Literal('invoice-voided'),
          Type.Literal('invoice-past-due'),
          Type.Literal('invoice-paid'),
          Type.Literal('invoice-partially-paid'),
          Type.Literal('invoice-disputed'),
          Type.Literal('invoice-refunded'),
          Type.Literal('invoice-partially-refunded'),
          Type.Literal('order-created'),
          Type.Literal('order-renewed'),
          Type.Literal('order-activated'),
          Type.Literal('order-completed'),
          Type.Literal('order-reactivated'),
          Type.Literal('order-canceled'),
          Type.Literal('order-upgraded'),
          Type.Literal('order-downgraded'),
          Type.Literal('order-churned'),
          Type.Literal('order-paid-early'),
          Type.Literal('transaction-approved'),
          Type.Literal('transaction-canceled'),
          Type.Literal('transaction-declined'),
          Type.Literal('transaction-abandoned'),
          Type.Literal('transaction-refunded'),
          Type.Literal('transaction-voided'),
          Type.Literal('transaction-discrepancy-found'),
          Type.Literal('transaction-amount-discrepancy-found'),
          Type.Literal('email-message-sent'),
          Type.Literal('custom-event-processed'),
          Type.Literal('custom-event'),
          Type.Literal('transaction-waiting-gateway'),
          Type.Literal('aml-list-was-possibly-matched'),
          Type.Literal('experian-check-performed'),
        ],
        { description: 'Timeline message type.' },
      ),
    ),
  },
  { ref: 'CustomerTimeline' },
)

export type CustomerTimeline = Static<typeof CustomerTimelineSchema>

export const CustomerTimelineCustomEventSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    createdTime: Type.Optional(ServerTimestampSchema),
    id: Type.Optional(ResourceIdSchema),
    name: Type.String({
      minLength: 1,
      maxLength: 255,
      description:
        'Customer Timeline Custom Event type name. It must not be similar to any Rebilly system event.',
    }),
    updatedTime: Type.Optional(ServerTimestampSchema),
  },
  { ref: 'CustomerTimelineCustomEvent' },
)

export type CustomerTimelineCustomEvent = Static<typeof CustomerTimelineCustomEventSchema>

export const CyberSourceSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          accessKey: Type.String({ description: 'CyberSource access key.' }),
          profileId: Type.String({ description: 'CyberSource profile ID.' }),
          secretKey: Type.String({ description: 'CyberSource secret key.' }),
        },
        { description: 'CyberSource credentials object.' },
      ),
    }),
  ],
  { ref: 'CyberSource', description: 'CyberSource config.' },
)

export type CyberSource = Static<typeof CyberSourceSchema>

export const DataCash3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'DataCash3dsServers', description: 'DataCash 3DS Servers.' },
)

export type DataCash3dsServers = Static<typeof DataCash3dsServersSchema>

export const DataCashSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        client: Type.String({ description: 'DataCash Gateway client.' }),
        masterCardPayoutsClient: Type.Optional(
          Type.String({ description: 'DataCash Gateway client for MasterCard payouts (OCT).' }),
        ),
        masterCardPayoutsPassword: Type.Optional(
          Type.String({ description: 'DataCash Gateway password for MasterCard payouts (OCT).' }),
        ),
        password: Type.String({ description: 'DataCash Gateway password.' }),
        reportGroup: Type.Optional(Type.String({ description: 'DataCash report group.' })),
        reportPassword: Type.Optional(Type.String({ description: 'DataCash report password.' })),
        reportUser: Type.Optional(Type.String({ description: 'DataCash report user.' })),
        visaPayoutsClient: Type.Optional(
          Type.String({ description: 'DataCash Gateway client for Visa payouts (OCT).' }),
        ),
        visaPayoutsPassword: Type.Optional(
          Type.String({ description: 'DataCash Gateway password for Visa payouts (OCT).' }),
        ),
      }),
      settings: Type.Optional(
        Type.Object(
          {
            delay: Type.Optional(
              Type.Integer({
                minimum: 0,
                description: 'Auto Capture delay (in hours).',
                default: 0,
              }),
            ),
            policy: Type.Optional(
              Type.Integer({ minimum: 0, maximum: 7, description: 'Policy.', default: 2 }),
            ),
          },
          { description: 'Datacash settings object.' },
        ),
      ),
      threeDSecureServer: Type.Optional(DataCash3dsServersSchema),
    }),
  ],
  { ref: 'DataCash', description: 'DataCash Gateway config.' },
)

export type DataCash = Static<typeof DataCashSchema>

export const DataCash3dsServerSchema = DataCash3dsServersSchema

export type DataCash3dsServer = Static<typeof DataCash3dsServerSchema>

export const DayOfWeekLongSchema = Type.Union(
  [
    Type.Literal('Sunday'),
    Type.Literal('Monday'),
    Type.Literal('Tuesday'),
    Type.Literal('Wednesday'),
    Type.Literal('Thursday'),
    Type.Literal('Friday'),
    Type.Literal('Saturday'),
  ],
  { ref: 'DayOfWeekLong' },
)

export type DayOfWeekLong = Static<typeof DayOfWeekLongSchema>

export const DengiSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        projectId: Type.String({ description: 'Dengi Gateway project ID.' }),
        publicKey: Type.String({ description: 'Dengi Gateway public key.' }),
        refundKey: Type.String({ description: 'Dengi Gateway refund key.' }),
      }),
    }),
  ],
  { ref: 'Dengi', description: 'Dengi Gateway config.' },
)

export type Dengi = Static<typeof DengiSchema>

export const DetailedProblemSchema = Type.Intersect(
  [
    BlankProblemSchema,
    Type.Object({
      detail: Type.Optional(
        Type.String({
          description: 'A human-readable explanation specific to this occurrence of the problem.',
        }),
      ),
    }),
  ],
  { ref: 'DetailedProblem' },
)

export type DetailedProblem = Static<typeof DetailedProblemSchema>

export const Directa24BanksSchema = Type.Union(
  [
    Type.Literal('AA'),
    Type.Literal('AL'),
    Type.Literal('AZ'),
    Type.Literal('B'),
    Type.Literal('BB'),
    Type.Literal('BC'),
    Type.Literal('BE'),
    Type.Literal('BL'),
    Type.Literal('BM'),
    Type.Literal('BN'),
    Type.Literal('BP'),
    Type.Literal('BQ'),
    Type.Literal('BU'),
    Type.Literal('BV'),
    Type.Literal('BW'),
    Type.Literal('BX'),
    Type.Literal('BZ'),
    Type.Literal('CA'),
    Type.Literal('CE'),
    Type.Literal('CI'),
    Type.Literal('CU'),
    Type.Literal('EF'),
    Type.Literal('EN'),
    Type.Literal('EY'),
    Type.Literal('FA'),
    Type.Literal('FB'),
    Type.Literal('FC'),
    Type.Literal('GC'),
    Type.Literal('GG'),
    Type.Literal('HC'),
    Type.Literal('I'),
    Type.Literal('IA'),
    Type.Literal('IB'),
    Type.Literal('JM'),
    Type.Literal('LC'),
    Type.Literal('LE'),
    Type.Literal('LL'),
    Type.Literal('MC'),
    Type.Literal('MD'),
    Type.Literal('MP'),
    Type.Literal('MT'),
    Type.Literal('NB'),
    Type.Literal('OM'),
    Type.Literal('OX'),
    Type.Literal('PC'),
    Type.Literal('PH'),
    Type.Literal('PL'),
    Type.Literal('SB'),
    Type.Literal('SC'),
    Type.Literal('SE'),
    Type.Literal('SF'),
    Type.Literal('SM'),
    Type.Literal('SS'),
    Type.Literal('ST'),
    Type.Literal('SU'),
    Type.Literal('TC'),
    Type.Literal('TG'),
    Type.Literal('TY'),
    Type.Literal('UB'),
    Type.Literal('UI'),
    Type.Literal('UL'),
    Type.Literal('US'),
    Type.Literal('VD'),
    Type.Literal('VI'),
    Type.Literal('WA'),
    Type.Literal('WP'),
    Type.Literal('WU'),
  ],
  { ref: 'Directa24Banks' },
)

export type Directa24Banks = Static<typeof Directa24BanksSchema>

export const Directa24Schema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          secret_key: Type.String({ description: 'Directa24 secret key.' }),
          web_pay_login: Type.String({ description: 'Directa24 web pay status login.' }),
          web_pay_tran_key: Type.String({ description: 'Directa24 web pay status password.' }),
          x_login: Type.String({ description: 'Directa24 login.' }),
          x_tran_key: Type.String({ description: 'Directa24 transaction key.' }),
        },
        { description: 'Directa24 credentials object.' },
      ),
      settings: Type.Optional(
        Type.Object(
          {
            banks: Type.Optional(
              Type.Array(Directa24BanksSchema, {
                description: 'List of banks which will be shown to customers.',
              }),
            ),
            skipStep: Type.Optional(
              Type.Boolean({
                description: 'Skip step for user to enter their personal information.',
              }),
            ),
          },
          { description: 'Directa24 settings object.' },
        ),
      ),
    }),
  ],
  { ref: 'Directa24', description: 'Directa24 config.' },
)

export type Directa24 = Static<typeof Directa24Schema>

export const TransactionEmbedSchema = Type.Object(
  { transaction: Type.Optional(TransactionSchema) },
  { ref: 'TransactionEmbed', description: 'Transaction object.', readOnly: true },
)

export type TransactionEmbed = Static<typeof TransactionEmbedSchema>

export const TransactionLinkSchema = LinkSchema

export type TransactionLink = Static<typeof TransactionLinkSchema>

export const DisputeSchema = Type.Object(
  {
    _embedded: Type.Optional(
      Type.Array(Type.Union([TransactionEmbedSchema]), {
        minItems: 1,
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      }),
    ),
    _links: Type.Optional(
      Type.Array(Type.Union([SelfLinkSchema, TransactionLinkSchema]), {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    acquirerReferenceNumber: Type.Optional(
      Type.String({ description: "The dispute's acquirer reference number." }),
    ),
    amount: Type.Number({ description: 'The dispute amount.' }),
    caseId: Type.Optional(Type.String({ description: 'The case ID for the dispute.' })),
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('fraud'),
          Type.Literal('unrecognized'),
          Type.Literal('product-not-received'),
          Type.Literal('product-unacceptable'),
          Type.Literal('product-not-refunded'),
          Type.Literal('duplicate'),
          Type.Literal('subscription-canceled'),
          Type.Literal('uncategorized'),
        ],
        { description: "The dispute's category.", readOnly: true },
      ),
    ),
    createdTime: Type.Optional(ServerTimestampSchema),
    currency: CurrencyCodeSchema,
    customerId: Type.Optional(
      Type.String({ description: "The dispute's customer ID.", readOnly: true }),
    ),
    deadlineTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Dispute deadline time.' }),
    ),
    id: Type.Optional(ResourceIdSchema),
    postedTime: Type.String({ format: 'date-time', description: 'Dispute posted time.' }),
    rawResponse: Type.Optional(
      Type.String({ description: 'Dispute raw response from gateway.', readOnly: true }),
    ),
    reasonCode: Type.Union(
      [
        Type.Literal('1000'),
        Type.Literal('10.1'),
        Type.Literal('10.2'),
        Type.Literal('10.3'),
        Type.Literal('10.4'),
        Type.Literal('10.5'),
        Type.Literal('11.1'),
        Type.Literal('11.2'),
        Type.Literal('11.3'),
        Type.Literal('12'),
        Type.Literal('12.1'),
        Type.Literal('12.2'),
        Type.Literal('12.3'),
        Type.Literal('12.4'),
        Type.Literal('12.5'),
        Type.Literal('12.6'),
        Type.Literal('12.7'),
        Type.Literal('13.1'),
        Type.Literal('13.2'),
        Type.Literal('13.3'),
        Type.Literal('13.4'),
        Type.Literal('13.5'),
        Type.Literal('13.6'),
        Type.Literal('13.7'),
        Type.Literal('13.8'),
        Type.Literal('13.9'),
        Type.Literal('2'),
        Type.Literal('30'),
        Type.Literal('31'),
        Type.Literal('35'),
        Type.Literal('37'),
        Type.Literal('40'),
        Type.Literal('41'),
        Type.Literal('42'),
        Type.Literal('46'),
        Type.Literal('47'),
        Type.Literal('49'),
        Type.Literal('50'),
        Type.Literal('53'),
        Type.Literal('54'),
        Type.Literal('55'),
        Type.Literal('57'),
        Type.Literal('59'),
        Type.Literal('60'),
        Type.Literal('62'),
        Type.Literal('7'),
        Type.Literal('70'),
        Type.Literal('71'),
        Type.Literal('72'),
        Type.Literal('73'),
        Type.Literal('74'),
        Type.Literal('75'),
        Type.Literal('76'),
        Type.Literal('77'),
        Type.Literal('79'),
        Type.Literal('8'),
        Type.Literal('80'),
        Type.Literal('81'),
        Type.Literal('82'),
        Type.Literal('83'),
        Type.Literal('85'),
        Type.Literal('86'),
        Type.Literal('93'),
        Type.Literal('00'),
        Type.Literal('63'),
        Type.Literal('A01'),
        Type.Literal('A02'),
        Type.Literal('A08'),
        Type.Literal('F10'),
        Type.Literal('F14'),
        Type.Literal('F22'),
        Type.Literal('F24'),
        Type.Literal('F29'),
        Type.Literal('C02'),
        Type.Literal('C04'),
        Type.Literal('C05'),
        Type.Literal('C08'),
        Type.Literal('C14'),
        Type.Literal('C18'),
        Type.Literal('C28'),
        Type.Literal('C31'),
        Type.Literal('C32'),
        Type.Literal('M10'),
        Type.Literal('M49'),
        Type.Literal('P01'),
        Type.Literal('P03'),
        Type.Literal('P04'),
        Type.Literal('P05'),
        Type.Literal('P07'),
        Type.Literal('P08'),
        Type.Literal('P22'),
        Type.Literal('P23'),
        Type.Literal('R03'),
        Type.Literal('R13'),
        Type.Literal('M01'),
        Type.Literal('FR1'),
        Type.Literal('FR4'),
        Type.Literal('FR6'),
        Type.Literal('AL'),
        Type.Literal('AP'),
        Type.Literal('AW'),
        Type.Literal('CA'),
        Type.Literal('CD'),
        Type.Literal('CR'),
        Type.Literal('DA'),
        Type.Literal('DP'),
        Type.Literal('DP1'),
        Type.Literal('EX'),
        Type.Literal('IC'),
        Type.Literal('IN'),
        Type.Literal('IS'),
        Type.Literal('LP'),
        Type.Literal('N'),
        Type.Literal('NA'),
        Type.Literal('NC'),
        Type.Literal('P'),
        Type.Literal('RG'),
        Type.Literal('RM'),
        Type.Literal('RN1'),
        Type.Literal('RN2'),
        Type.Literal('SV'),
        Type.Literal('TF'),
        Type.Literal('TNM'),
        Type.Literal('UA01'),
        Type.Literal('UA02'),
        Type.Literal('UA32'),
        Type.Literal('UA99'),
        Type.Literal('UA03'),
        Type.Literal('UA10'),
        Type.Literal('UA11'),
        Type.Literal('UA12'),
        Type.Literal('UA18'),
        Type.Literal('UA20'),
        Type.Literal('UA21'),
        Type.Literal('UA22'),
        Type.Literal('UA23'),
        Type.Literal('UA28'),
        Type.Literal('UA30'),
        Type.Literal('UA31'),
        Type.Literal('UA38'),
        Type.Literal('duplicate'),
        Type.Literal('fraudulent'),
        Type.Literal('subscription_canceled'),
        Type.Literal('product_unacceptable'),
        Type.Literal('product_not_received'),
        Type.Literal('unrecognized'),
        Type.Literal('credit_not_processed'),
        Type.Literal('customer_initiated'),
        Type.Literal('incorrect_account_details'),
        Type.Literal('insufficient_funds'),
        Type.Literal('bank_cannot_process'),
        Type.Literal('debit_not_authorized'),
        Type.Literal('general'),
        Type.Literal('pre-chargeback-alert'),
        Type.Literal('0'),
        Type.Literal('1'),
        Type.Literal('2'),
        Type.Literal('3'),
        Type.Literal('4'),
        Type.Literal('5'),
        Type.Literal('6'),
        Type.Literal('7'),
        Type.Literal('9'),
        Type.Literal('51'),
        Type.Literal('A'),
        Type.Literal('B'),
      ],
      { description: "The dispute's reason code." },
    ),
    resolvedTime: Type.Optional(ServerTimestampSchema),
    status: Type.Union(
      [
        Type.Literal('response-needed'),
        Type.Literal('under-review'),
        Type.Literal('forfeited'),
        Type.Literal('won'),
        Type.Literal('lost'),
        Type.Literal('unknown'),
      ],
      { description: "The dispute's status." },
    ),
    transactionId: Type.String({ description: "The dispute's transaction ID." }),
    type: Type.Union(
      [
        Type.Literal('information-request'),
        Type.Literal('first-chargeback'),
        Type.Literal('second-chargeback'),
        Type.Literal('arbitration'),
        Type.Literal('fraud'),
        Type.Literal('ethoca-alert'),
        Type.Literal('verifi-alert'),
      ],
      { description: "The dispute's type." },
    ),
    updatedTime: Type.Optional(ServerTimestampSchema),
  },
  { ref: 'Dispute' },
)

export type Dispute = Static<typeof DisputeSchema>

export const DocumentedProblemSchema = Type.Intersect(
  [
    Type.Object({
      type: Type.Optional(
        Type.String({
          format: 'uri',
          description:
            'A URI reference [[RFC3986](https://tools.ietf.org/html/rfc3986)] that identifies the problem type. It should provide human-readable documentation for the problem type. When this member is not present, its value is assumed to be "about:blank".',
        }),
      ),
    }),
    BlankProblemSchema,
  ],
  { ref: 'DocumentedProblem' },
)

export type DocumentedProblem = Static<typeof DocumentedProblemSchema>

export const DragonphoenixSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          rcode: Type.String({ description: 'Dragonphoenix rcode.' }),
          sid: Type.String({ description: 'Dragonphoenix site ID.' }),
        },
        { description: 'Dragonphoenix credentials object.' },
      ),
    }),
  ],
  { ref: 'Dragonphoenix', description: 'Dragonphoenix config.' },
)

export type Dragonphoenix = Static<typeof DragonphoenixSchema>

export const EBANXSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        { integrationKey: Type.String({ description: 'EBANX integration key.' }) },
        { description: 'EBANX credentials object.' },
      ),
    }),
  ],
  { ref: 'EBANX', description: 'EBANX config.' },
)

export type EBANX = Static<typeof EBANXSchema>

export const EMS3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'EMS3dsServers', description: 'EMS 3DS Servers.' },
)

export type EMS3dsServers = Static<typeof EMS3dsServersSchema>

export const EMSSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          clientCertificate: Type.String({ description: 'Client Certificate.' }),
          clientCertificatePassword: Type.String({ description: 'Client Certificate password.' }),
          merchantName: Type.Optional(
            Type.String({ description: 'Merchant Name for SFTP reconciliation.' }),
          ),
          password: Type.String({ description: 'EMS password.' }),
          privateKey: Type.String({ description: 'Private Key.' }),
          privateKeyPassword: Type.String({ description: 'Private key password.' }),
          serverCertificate: Type.String({ description: 'Server Certificate.' }),
          sftpPrivateKey: Type.Optional(
            Type.String({ description: 'SFTP reconciliation private key.' }),
          ),
          storeId: Type.String({ description: 'EMS store id.' }),
          userId: Type.String({ description: 'EMS account id.' }),
        },
        { description: 'EMS credentials object.' },
      ),
      settings: Type.Optional(
        Type.Object(
          {
            delay: Type.Optional(
              Type.Integer({ description: 'Automatic capture delay in hours.' }),
            ),
          },
          { description: 'EMS settings object.' },
        ),
      ),
      threeDSecureServer: Type.Optional(EMS3dsServersSchema),
    }),
  ],
  { ref: 'EMS', description: 'EMS e-Commerce (XML) API config.' },
)

export type EMS = Static<typeof EMSSchema>

export const EPGSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          merchantId: Type.String({ description: 'Merchant ID.' }),
          merchantKey: Type.String({ description: 'Merchant key.' }),
          merchantPassword: Type.String({ description: 'Merchant password.' }),
          productId: Type.String({ description: 'Product ID.' }),
        },
        { description: 'EPG credentials object.' },
      ),
    }),
  ],
  { ref: 'EPG', description: 'EPG config.' },
)

export type EPG = Static<typeof EPGSchema>

export const EProSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        { apiSecretKey: Type.String({ description: 'EPro API secret key.' }) },
        { description: 'EPro credentials object.' },
      ),
    }),
  ],
  { ref: 'EPro', description: 'EPro config.' },
)

export type EPro = Static<typeof EProSchema>

export const EcorePaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        accountAuth: Type.String({ description: 'EcorePay Account Auth.' }),
        accountId: Type.String({ description: 'EcorePay Account ID.' }),
      }),
    }),
  ],
  { ref: 'EcorePay', description: 'EcorePay Gateway config.' },
)

export type EcorePay = Static<typeof EcorePaySchema>

export const ElavonSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          ssl_merchant_id: Type.String({ description: 'Elavon merchant ID.' }),
          ssl_pin: Type.String({ description: 'Elavon pin.' }),
          ssl_user_id: Type.String({ description: 'Elavon user ID.' }),
        },
        { description: 'Elavon credentials object.' },
      ),
    }),
  ],
  { ref: 'Elavon', description: 'Elavon config.' },
)

export type Elavon = Static<typeof ElavonSchema>

export const ProblemSchema = Type.Intersect([DocumentedProblemSchema, DetailedProblemSchema], {
  ref: 'Problem',
})

export type Problem = Static<typeof ProblemSchema>

export const ErrorSchema = Type.Intersect(
  [ProblemSchema, Type.Object({ error: Type.Optional(Type.String({ deprecated: true })) })],
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const EutellerSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        { password: Type.String(), username: Type.String() },
        { description: 'Euteller credentials object.' },
      ),
    }),
  ],
  { ref: 'Euteller', description: 'Euteller config.' },
)

export type Euteller = Static<typeof EutellerSchema>

export const FileCreateFromInlineSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The file description.', examples: ['My file description'] }),
    ),
    file: Type.String({
      description: 'The file in base64 encoded format.',
      examples: ['R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs='],
    }),
    isPublic: Type.Optional(
      Type.Boolean({
        description: 'The File visibility. If public a permalink is provided.',
        examples: [false],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The file name used for downloading.', examples: ['logo.png'] }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), { description: 'The tags list.', examples: [['test', 'tags']] }),
    ),
  },
  { ref: 'FileCreateFromInline' },
)

export type FileCreateFromInline = Static<typeof FileCreateFromInlineSchema>

export const FileCreateFromUrlSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The file description.', examples: ['My file description'] }),
    ),
    isPublic: Type.Optional(
      Type.Boolean({
        description: 'The File visibility. If public a permalink is provided.',
        examples: [false],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The file name used for downloading.', examples: ['logo.png'] }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), { description: 'The tags list.', examples: [['test', 'tags']] }),
    ),
    url: Type.String({
      description: 'The URL of the file to upload.',
      examples: ['https://blog.rebilly.com/wp-content/uploads/2017/09/rb_LogoInverted_Small.png'],
    }),
  },
  { ref: 'FileCreateFromUrl' },
)

export type FileCreateFromUrl = Static<typeof FileCreateFromUrlSchema>

export const FinTecSystemsSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        { apiKey: Type.String({ description: 'FinTecSystems api key.' }) },
        { description: 'FinTecSystems credentials object.' },
      ),
      settings: Type.Object(
        {
          recipientBIC: Type.String({ description: 'BIC of the recipient account.' }),
          recipientCountry: Type.Union(
            [Type.Literal('AT'), Type.Literal('CH'), Type.Literal('DE')],
            { description: 'Two letter country code.' },
          ),
          recipientHolder: Type.String({ description: 'Account holder of the recipient account.' }),
          recipientIBAN: Type.String({ description: 'IBAN of the recipient account.' }),
        },
        { description: 'FinTecSystems settings object.' },
      ),
    }),
  ],
  { ref: 'FinTecSystems', description: 'FinTecSystems config.' },
)

export type FinTecSystems = Static<typeof FinTecSystemsSchema>

export const FinraxSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          apiKey: Type.String({ description: 'Finrax API Key.' }),
          apiSecret: Type.String({ description: 'Finrax API Secret.' }),
          businessId: Type.String({ description: 'Finrax Business Id.' }),
        },
        { description: 'Finrax credentials object.' },
      ),
      settings: Type.Optional(
        Type.Object(
          { tolerancePercentage: AmountAdjustmentToleranceSchema },
          { description: 'Finrax settings object.' },
        ),
      ),
    }),
  ],
  { ref: 'Finrax', description: 'Finrax config.' },
)

export type Finrax = Static<typeof FinraxSchema>

export const FlexepinSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        apiKey: Type.String({ description: 'Flexepin API Key.' }),
        apiSecret: Type.String({ description: 'Flexepin API Secret.' }),
      }),
    }),
  ],
  { ref: 'Flexepin', description: 'Flexepin Gateway config.' },
)

export type Flexepin = Static<typeof FlexepinSchema>

export const ForteSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        accountId: Type.String({ description: 'Forte Gateway account ID.' }),
        apiAccessId: Type.String({ description: 'Forte Gateway api access ID.' }),
        apiSecretKey: Type.String({ description: 'Forte Gateway api secret key.' }),
        locationId: Type.String({ description: 'Forte Gateway location ID.' }),
      }),
    }),
  ],
  { ref: 'Forte', description: 'Forte Gateway config.' },
)

export type Forte = Static<typeof ForteSchema>

export const FundSendSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        clientId: Type.String({ description: 'FundSend Gateway client ID.' }),
        secretWord: Type.String({ description: 'FundSend Gateway secret word.' }),
      }),
    }),
  ],
  { ref: 'FundSend', description: 'FundSend Gateway config.' },
)

export type FundSend = Static<typeof FundSendSchema>

export const GET3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'GET3dsServers', description: 'GET 3DS Servers.' },
)

export type GET3dsServers = Static<typeof GET3dsServersSchema>

export const GETSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        accountId: Type.String({ description: 'GET Gateway account ID.' }),
      }),
      threeDSecureServer: Type.Optional(GET3dsServersSchema),
    }),
  ],
  { ref: 'GET', description: 'GET Gateway config.' },
)

export type GET = Static<typeof GETSchema>

export const GatewayAccountLimitSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    cap: Type.Integer({
      description:
        "The limit's value cap is the maximum desired value.\nIf type is money, the currency is the report currency.\nThe cap only applies to approved transactions of type `authorize` or `sale`.\n",
      examples: [1000],
    }),
    createdTime: Type.Optional(ServerTimestampSchema),
    endTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "The limit's current period end time. At this time, the limit will reset.",
        readOnly: true,
      }),
    ),
    frequency: Type.Optional(
      Type.Union([Type.Literal('daily'), Type.Literal('monthly')], {
        description: "The limit's period will reset according to the frequency.",
        readOnly: true,
      }),
    ),
    id: Type.Optional(ResourceIdSchema),
    startTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "The limit's current period start time.",
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('monitoring'), Type.Literal('reached')], {
        description: 'The gateway account limit status.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('count'), Type.Literal('money')], {
        description:
          'The limit can be on `money` or `count` of transactions.\nIf `money` is chosen, the currency is the report currency.\n',
        readOnly: true,
      }),
    ),
    updatedTime: Type.Optional(ServerTimestampSchema),
    usage: Type.Optional(
      Type.Integer({
        description: "The limit's actual usage during this period.",
        examples: [375],
        readOnly: true,
      }),
    ),
  },
  { ref: 'GatewayAccountLimit' },
)

export type GatewayAccountLimit = Static<typeof GatewayAccountLimitSchema>

export const GatewayAccountLimitLinkSchema = LinkSchema

export type GatewayAccountLimitLink = Static<typeof GatewayAccountLimitLinkSchema>

export const GigadatSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          accessToken: Type.String({ description: 'Gigadat access token.' }),
          campaignId: Type.String({ description: 'Gigadat campaign ID.' }),
          securityToken: Type.String({ description: 'Gigadat security token.' }),
        },
        { description: 'Gigadat credentials object.' },
      ),
      settings: Type.Optional(
        Type.Object({
          sandbox: Type.Optional(
            Type.Boolean({
              description: 'True if gateway account is in sandbox mode.',
              default: false,
            }),
          ),
        }),
      ),
    }),
  ],
  { ref: 'Gigadat', description: 'Gigadat config.' },
)

export type Gigadat = Static<typeof GigadatSchema>

export const GlobalOneSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        sharedSecret: Type.String({ description: 'GlobalOne Gateway shared secret.' }),
        terminalId: Type.String({ description: 'GlobalOne Gateway terminal ID.' }),
      }),
    }),
  ],
  { ref: 'GlobalOne', description: 'GlobalOne Gateway config.' },
)

export type GlobalOne = Static<typeof GlobalOneSchema>

export const GlobalWebhookEventTypeSchema = Type.Union(
  [
    Type.Literal('aml-list-possibly-matched'),
    Type.Literal('customer-created'),
    Type.Literal('customer-merged'),
    Type.Literal('customer-one-time-password-requested'),
    Type.Literal('customer-updated'),
    Type.Literal('dispute-created'),
    Type.Literal('experian-check-performed'),
    Type.Literal('gateway-account-downtime-ended'),
    Type.Literal('gateway-account-downtime-started'),
    Type.Literal('gateway-account-limit-reached'),
    Type.Literal('gateway-account-requested'),
    Type.Literal('invoice-abandoned'),
    Type.Literal('invoice-created'),
    Type.Literal('invoice-issued'),
    Type.Literal('invoice-modified'),
    Type.Literal('invoice-paid'),
    Type.Literal('invoice-past-due'),
    Type.Literal('invoice-past-due-reminder'),
    Type.Literal('invoice-reissued'),
    Type.Literal('invoice-voided'),
    Type.Literal('kyc-document-accepted'),
    Type.Literal('kyc-document-created'),
    Type.Literal('kyc-document-modified'),
    Type.Literal('kyc-document-rejected'),
    Type.Literal('kyc-document-reviewed'),
    Type.Literal('lead-source-changed'),
    Type.Literal('nsf-response-received'),
    Type.Literal('offsite-payment-completed'),
    Type.Literal('order-completed'),
    Type.Literal('payment-card-created'),
    Type.Literal('payment-card-expiration-reminder'),
    Type.Literal('payment-card-expired'),
    Type.Literal('payment-instrument-modified'),
    Type.Literal('renewal-invoice-issued'),
    Type.Literal('renewal-invoice-payment-canceled'),
    Type.Literal('renewal-invoice-payment-declined'),
    Type.Literal('risk-score-changed'),
    Type.Literal('subscription-activated'),
    Type.Literal('subscription-canceled'),
    Type.Literal('subscription-modified'),
    Type.Literal('subscription-reactivated'),
    Type.Literal('subscription-renewal-reminder'),
    Type.Literal('subscription-renewed'),
    Type.Literal('subscription-trial-converted'),
    Type.Literal('subscription-trial-end-reminder'),
    Type.Literal('subscription-trial-ended'),
    Type.Literal('subscription-trial-end-changed'),
    Type.Literal('transaction-amount-discrepancy-found'),
    Type.Literal('transaction-declined'),
    Type.Literal('transaction-discrepancy-found'),
    Type.Literal('transaction-process-requested'),
    Type.Literal('transaction-processed'),
    Type.Literal('transaction-reconciled'),
    Type.Literal('transaction-timeout-resolved'),
    Type.Literal('waiting-gateway-transaction-completed'),
  ],
  { ref: 'GlobalWebhookEventType', description: 'Rebilly webhooks event type.' },
)

export type GlobalWebhookEventType = Static<typeof GlobalWebhookEventTypeSchema>

export const GooneySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          apiKey: Type.String({ description: 'Gooney API key.' }),
          apiPassword: Type.Optional(Type.String({ description: 'Gooney API password.' })),
          apiSecret: Type.String({ description: 'Gooney API secret.' }),
          apiUser: Type.Optional(Type.String({ description: 'Gooney API user.' })),
          username: Type.Unknown(),
          password: Type.Unknown(),
        },
        { description: 'Gooney credentials object.' },
      ),
    }),
  ],
  { ref: 'Gooney', description: 'Gooney config.' },
)

export type Gooney = Static<typeof GooneySchema>

export const GpaysafeSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({ apiKey: Type.String({ description: 'Gpaysafe apiKey.' }) }),
    }),
  ],
  { ref: 'Gpaysafe', description: 'Gpaysafe Gateway config.' },
)

export type Gpaysafe = Static<typeof GpaysafeSchema>

export const GreenboxSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          clientId: Type.String({ description: 'Greenbox client ID.' }),
          clientSecret: Type.String({ description: 'Greenbox client secret.' }),
          locationId: Type.String({ description: 'Greenbox location ID.' }),
        },
        { description: 'Greenbox credentials object.' },
      ),
    }),
  ],
  { ref: 'Greenbox', description: 'Greenbox config.' },
)

export type Greenbox = Static<typeof GreenboxSchema>

export const HiPaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          apiPassword: Type.String({ description: 'HiPay API password.' }),
          apiUsername: Type.String({ description: 'HiPay API user name.' }),
        },
        { description: 'HiPay credentials object.' },
      ),
    }),
  ],
  { ref: 'HiPay', description: 'HiPay config.' },
)

export type HiPay = Static<typeof HiPaySchema>

export const IBANInstrumentSchema = Type.Intersect(
  [
    BankAccountInstrumentSchema,
    Type.Object({
      accountNumber: Type.String({
        description:
          'Bank Account Number. Detailed information about all ISO 13616-compliant national IBAN formats is available in [SWIFT IBAN Registry](https://www.swift.com/standards/data-standards/iban).\n',
        writeOnly: true,
      }),
      bankName: Type.Optional(Type.String({ description: 'Bank name.' })),
      bic: Type.Optional(Type.String({ description: 'Bank Identifier Code.' })),
      last4: Type.Optional(
        Type.String({ description: "Bank Account Number's last 4 digits.", readOnly: true }),
      ),
    }),
  ],
  { ref: 'IBANInstrument', description: 'Bank account IBAN instrument.' },
)

export type IBANInstrument = Static<typeof IBANInstrumentSchema>

export const ICEPAYSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          merchantId: Type.String({ description: 'ICEPAY merchant ID.' }),
          secretKey: Type.String({ description: 'ICEPAY API secret key.' }),
        },
        { description: 'ICEPAY credentials object.' },
      ),
    }),
  ],
  { ref: 'ICEPAY', description: 'ICEPAY config.' },
)

export type ICEPAY = Static<typeof ICEPAYSchema>

export const INOVAPAYSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          apiKey: Type.String({ description: 'INOVAPAY API key.' }),
          apiSecret: Type.String({ description: 'INOVAPAY API secret.' }),
        },
        { description: 'INOVAPAY credentials object.' },
      ),
    }),
  ],
  { ref: 'INOVAPAY', description: 'INOVAPAY config.' },
)

export type INOVAPAY = Static<typeof INOVAPAYSchema>

export const IdentityMatchesSchema = Type.Object(
  {
    containsImage: Type.Optional(
      Type.Boolean({
        description: 'Flag that indicates if there is an image that contains a face on it.',
        examples: [true],
      }),
    ),
    dateOfBirth: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date of birth found on the document, null if not found.',
      }),
    ),
    expiryDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The expiry date found on the document, null if not found.',
      }),
    ),
    firstName: Type.Optional(
      Type.String({
        description: 'The customer first name if it was matched, null otherwise.',
        examples: ['John'],
      }),
    ),
    hasMinimalAge: Type.Optional(
      Type.Boolean({
        description:
          'Checks the minimal age, 21+ for USA and 18+ for all other countries. Null if dateOfBirth could not be determined.',
        examples: [true],
        readOnly: true,
      }),
    ),
    isIdentityDocument: Type.Optional(
      Type.Boolean({
        description: 'Flag that indicates if this looks like and ID.',
        examples: [true],
      }),
    ),
    isPublishedOnline: Type.Optional(
      Type.Boolean({ description: 'If there is an exact match found online.', examples: [false] }),
    ),
    issueDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The issued date found on the document, null if not found.',
      }),
    ),
    lastName: Type.Optional(
      Type.String({
        description: 'The customer last name if it was matched, null otherwise.',
        examples: ['Doe'],
      }),
    ),
    nationality: Type.Optional(
      Type.String({
        maxLength: 3,
        description: 'The nationality found on the document, null otherwise.',
        examples: ['US'],
      }),
    ),
  },
  { ref: 'IdentityMatches' },
)

export type IdentityMatches = Static<typeof IdentityMatchesSchema>

export const Ilixium3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'Ilixium3dsServers', description: 'Ilixium3dsServers 3DS Servers.' },
)

export type Ilixium3dsServers = Static<typeof Ilixium3dsServersSchema>

export const IlixiumSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          accountId: Type.String({ description: 'Ilixium Gateway account ID.' }),
          digestPassword: Type.String({ description: 'Ilixium Gateway digest password.' }),
          merchantId: Type.String({ description: 'Ilixium Gateway merchant ID.' }),
        },
        { description: 'Ilixium credentials object.' },
      ),
      settings: Type.Optional(
        Type.Object(
          {
            platform: Type.Optional(
              Type.Union([Type.Literal('itix'), Type.Literal('tpg')], {
                description: 'Direct API platform.',
                default: 'itix',
              }),
            ),
            useCreditEndpoint: Type.Optional(
              Type.Boolean({ description: 'Use previous approval credit endpoint for payouts.' }),
            ),
            useIpFrame: Type.Optional(
              Type.Boolean({ description: 'Force Ilixium to process via Ip Frame.' }),
            ),
            useStandaloneCreditEndpoint: Type.Optional(
              Type.Boolean({ description: 'Use standalone (token) credit endpoint for payouts.' }),
            ),
          },
          { description: 'Ilixium settings object.' },
        ),
      ),
      threeDSecureServer: Type.Optional(Ilixium3dsServersSchema),
    }),
  ],
  { ref: 'Ilixium', description: 'Ilixium Gateway config.' },
)

export type Ilixium = Static<typeof IlixiumSchema>

export const Ilixium3dsServerSchema = Ilixium3dsServersSchema

export type Ilixium3dsServer = Static<typeof Ilixium3dsServerSchema>

export const Ingenico3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'Ingenico3dsServers', description: 'Ingenico 3DS Servers.' },
)

export type Ingenico3dsServers = Static<typeof Ingenico3dsServersSchema>

export const IngenicoSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        apiKeyId: Type.String({ description: 'Ingenico Gateway api key ID.' }),
        apiSecretKey: Type.String({ description: 'Ingenico Gateway api secret key.' }),
        merchantId: Type.String({ description: 'Ingenico Gateway merchant ID.' }),
        skipFraudService: Type.Optional(
          Type.Boolean({ description: 'Ingenico skip fraud service.' }),
        ),
      }),
      threeDSecureServer: Type.Optional(Ingenico3dsServersSchema),
    }),
  ],
  { ref: 'Ingenico', description: 'Ingenico Gateway config.' },
)

export type Ingenico = Static<typeof IngenicoSchema>

export const Ingenico3dsServerSchema = Ingenico3dsServersSchema

export type Ingenico3dsServer = Static<typeof Ingenico3dsServerSchema>

export const InitialInvoiceEmbedSchema = Type.Object(
  { initialInvoice: Type.Optional(InvoiceSchema) },
  { ref: 'InitialInvoiceEmbed', description: 'Initial Invoice object.', readOnly: true },
)

export type InitialInvoiceEmbed = Static<typeof InitialInvoiceEmbedSchema>

export const InitialInvoiceLinkSchema = LinkSchema

export type InitialInvoiceLink = Static<typeof InitialInvoiceLinkSchema>

export const Inovio3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'Inovio3dsServers', description: 'Inovio 3DS Servers.' },
)

export type Inovio3dsServers = Static<typeof Inovio3dsServersSchema>

export const InovioSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          password: Type.String({ description: 'Inovio password.' }),
          username: Type.String({ description: 'Inovio username.' }),
        },
        { description: 'Inovio credentials object.' },
      ),
      settings: Type.Object(
        {
          merchantAccountId: Type.String({ description: 'Inovio merchant account ID.' }),
          productId: Type.String({ description: 'Inovio product ID.' }),
          websiteId: Type.String({ description: 'Inovio website ID.' }),
        },
        { description: 'Inovio settings object.' },
      ),
      threeDSecureServer: Type.Optional(Inovio3dsServersSchema),
    }),
  ],
  { ref: 'Inovio', description: 'Inovio config.' },
)

export type Inovio = Static<typeof InovioSchema>

export const Inovio3dsServerSchema = Inovio3dsServersSchema

export type Inovio3dsServer = Static<typeof Inovio3dsServerSchema>

export const InstaDebitSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          merchantId: Type.String({ description: 'InstaDebit merchant account number.' }),
          password: Type.String({ description: 'InstaDebit merchant account password.' }),
        },
        { description: 'InstaDebit credentials object.' },
      ),
    }),
  ],
  { ref: 'InstaDebit', description: 'InstaDebit config.' },
)

export type InstaDebit = Static<typeof InstaDebitSchema>

export const IntuitSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        clientId: Type.String({ description: 'The Intuit client_id key.' }),
        clientSecret: Type.String({ description: 'The Intuit client_secret key.' }),
      }),
    }),
  ],
  { ref: 'Intuit', description: 'Intuit Gateway config.' },
)

export type Intuit = Static<typeof IntuitSchema>

export const ValidationErrorExtensionsSchema = Type.Object(
  {
    invalidFields: Type.Optional(
      Type.Array(
        Type.Object({
          field: Type.Optional(
            Type.String({
              description: 'The field name. Dot notation is used for nested object field names.',
            }),
          ),
          message: Type.Optional(Type.String()),
        }),
        {
          examples: [
            [
              { field: 'field1', message: 'field1 is invalid' },
              { field: 'subObject.field2', message: 'field2 is invalid' },
              { field: 'subObject.field2', message: 'another error in the field2' },
            ],
          ],
        },
      ),
    ),
  },
  { ref: 'ValidationErrorExtensions' },
)

export type ValidationErrorExtensions = Static<typeof ValidationErrorExtensionsSchema>

export const InvalidErrorSchema = Type.Intersect([ErrorSchema, ValidationErrorExtensionsSchema], {
  ref: 'InvalidError',
  description: 'Invalid data was sent.',
})

export type InvalidError = Static<typeof InvalidErrorSchema>

export const InvoiceIssueSchema = Type.Object(
  {
    dueTime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Invoice due time. Will be set same as `issuedTime` if `null` or omitted.',
        }),
        Type.Null(),
      ]),
    ),
    issuedTime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Invoice issued time. Will be issued immediately if `null` or omitted.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'InvoiceIssue' },
)

export type InvoiceIssue = Static<typeof InvoiceIssueSchema>

export const InvoiceLinkSchema = LinkSchema

export type InvoiceLink = Static<typeof InvoiceLinkSchema>

export const InvoiceReissueSchema = Type.Object(
  {
    dueTime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Invoice due time. Will be set as current date-time if `null` or omitted.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'InvoiceReissue' },
)

export type InvoiceReissue = Static<typeof InvoiceReissueSchema>

export const InvoiceTaxItemSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'Tax amount.' })),
    description: Type.Optional(Type.String({ description: 'Tax description.' })),
  },
  { ref: 'InvoiceTaxItem' },
)

export type InvoiceTaxItem = Static<typeof InvoiceTaxItemSchema>

export const InvoiceTimelineSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    extraData: Type.Optional(TimelineExtraDataSchema),
    id: Type.Optional(ResourceIdSchema),
    message: Type.Optional(
      Type.String({ description: 'The message that describes the message details.' }),
    ),
    occurredTime: Type.Optional(ServerTimestampSchema),
    triggeredBy: Type.Optional(
      Type.Union([Type.Literal('rebilly'), Type.Literal('app'), Type.Literal('direct-api')], {
        description: 'Shows who or what triggered the Timeline event.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('timeline-comment-created'),
          Type.Literal('invoice-created'),
          Type.Literal('invoice-issued'),
          Type.Literal('invoice-abandoned'),
          Type.Literal('invoice-voided'),
          Type.Literal('invoice-past-due'),
          Type.Literal('invoice-paid'),
          Type.Literal('invoice-partially-paid'),
          Type.Literal('invoice-disputed'),
          Type.Literal('invoice-refunded'),
          Type.Literal('invoice-partially-refunded'),
          Type.Literal('invoice-renewal-payment-declined'),
          Type.Literal('email-message-sent'),
          Type.Literal('coupon-applied'),
          Type.Literal('transaction-approved'),
          Type.Literal('transaction-abandoned'),
          Type.Literal('transaction-canceled'),
          Type.Literal('transaction-declined'),
          Type.Literal('transaction-initiated'),
          Type.Literal('transaction-refunded'),
          Type.Literal('transaction-voided'),
        ],
        { description: 'Timeline message type.', readOnly: true },
      ),
    ),
  },
  { ref: 'InvoiceTimeline' },
)

export type InvoiceTimeline = Static<typeof InvoiceTimelineSchema>

export const InvoiceTransactionSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Number({
        description:
          "Amount which needs to be applied to the invoice. Can't be more than the transaction's amount. If omitted, the lesser of the transaction's unused amount or the invoice's amount due will be used.\n",
      }),
    ),
    transactionId: Type.String({ description: 'Transaction to be applied to the invoice.' }),
  },
  { ref: 'InvoiceTransaction' },
)

export type InvoiceTransaction = Static<typeof InvoiceTransactionSchema>

export const InvoiceTransactionAllocationSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(Type.Union([InvoiceLinkSchema, TransactionLinkSchema]), {
        minItems: 2,
        maxItems: 2,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    amount: Type.Optional(Type.Number()),
    currency: Type.Optional(CurrencyCodeSchema),
    invoiceId: Type.Optional(ResourceIdSchema),
    transactionId: Type.Optional(ResourceIdSchema),
  },
  { ref: 'InvoiceTransactionAllocation' },
)

export type InvoiceTransactionAllocation = Static<typeof InvoiceTransactionAllocationSchema>

export const IpayOptionsSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          rcode: Type.String({ description: 'Ipay Options rcode.' }),
          sid: Type.String({ description: 'Ipay Options website ID.' }),
        },
        { description: 'Ipay Options credentials object.' },
      ),
      settings: Type.Object(
        {
          cardType: Type.Optional(
            Type.Union([Type.Literal('ideal'), Type.Literal('idealqr'), Type.Literal('sofort')], {
              description: 'Manually set the card_type for iDEAL.',
            }),
          ),
          extraStep: Type.Optional(
            Type.Boolean({
              description: 'Show extra step for user to enter their email and DNI number.',
            }),
          ),
          platform: Type.Optional(
            Type.Union(
              [Type.Literal('SOAP'), Type.Literal('TxHandler'), Type.Literal('SecureHosted')],
              { description: 'Platform which IpayOptions will process.' },
            ),
          ),
          subdomain: Type.Optional(
            Type.Union([Type.Literal('miglite'), Type.Literal('w88asiapay')], {
              description: 'Subdomain to use when sending request to IpayOptions.',
            }),
          ),
        },
        { description: 'Ipay Options settings object.' },
      ),
    }),
  ],
  { ref: 'IpayOptions', description: 'Ipay Options config.' },
)

export type IpayOptions = Static<typeof IpayOptionsSchema>

export const JetPaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        TerminalID: Type.String({ description: 'JetPay Gateway terminal ID.' }),
      }),
    }),
  ],
  { ref: 'JetPay', description: 'JetPay Gateway config.' },
)

export type JetPay = Static<typeof JetPaySchema>

export const JetonSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({ apiKey: Type.String({ description: 'Jeton apiKey.' }) }),
      settings: Type.Optional(
        Type.Object({
          method: Type.Union(
            [
              Type.Literal('CHECKOUT'),
              Type.Literal('DIRECT'),
              Type.Literal('QR'),
              Type.Literal('JETGO'),
            ],
            { description: "Jeton's method." },
          ),
        }),
      ),
    }),
  ],
  { ref: 'Jeton', description: 'Jeton Gateway config.' },
)

export type Jeton = Static<typeof JetonSchema>

export const KhelocardSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          apiKey: Type.String({ description: 'API key.' }),
          apiSecret: Type.String({ description: 'API secret.' }),
          merchantId: Type.String({ description: 'Merchant ID.' }),
          referrer: Type.String({
            format: 'uri',
            description: 'The referrer URL registered on Khelocard.',
          }),
        },
        { description: 'Credentials object.' },
      ),
    }),
  ],
  { ref: 'Khelocard', description: 'Khelocard config.' },
)

export type Khelocard = Static<typeof KhelocardSchema>

export const KhelocardCardSchema = Type.Object(
  {
    _embedded: Type.Optional(
      Type.Array(Type.Union([CustomerEmbedSchema]), {
        minItems: 1,
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      }),
    ),
    _links: Type.Optional(
      Type.Array(Type.Union([SelfLinkSchema, CustomerLinkSchema]), {
        minItems: 1,
        description: 'Links related to the resource.',
        readOnly: true,
      }),
    ),
    billingAddress: Type.Optional(ContactObjectSchema),
    createdTime: Type.Optional(ServerTimestampSchema),
    customFields: Type.Optional(ResourceCustomFieldsSchema),
    customerId: Type.Optional(ResourceIdSchema),
    expMonth: Type.Optional(Type.Integer({ description: "Khelocard card's expiration month." })),
    expYear: Type.Optional(Type.Integer({ description: "Khelocard card's expiration year." })),
    fingerprint: Type.Optional(
      Type.String({
        description:
          'A unique value to identify the payment instrument regardless of variable values. It contains alphanumeric values.',
      }),
    ),
    id: Type.Optional(ResourceIdSchema),
    last4: Type.Optional(Type.String({ description: "The number's last 4 digits." })),
    method: Type.Optional(
      Type.Literal('Khelocard', { description: 'The method of payment instrument.' }),
    ),
    number: Type.Optional(Type.String({ description: "Khelocard card's masked number." })),
    riskMetadata: Type.Optional(RiskMetadataSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('deactivated')], {
        description: 'The payment instrument status.',
      }),
    ),
    updatedTime: Type.Optional(ServerTimestampSchema),
  },
  { ref: 'KhelocardCard' },
)

export type KhelocardCard = Static<typeof KhelocardCardSchema>

export const KonnektiveSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          loginId: Type.String({ description: 'Konnektive API login ID.' }),
          password: Type.String({ description: 'Konnektive API password.' }),
        },
        { description: 'Credentials object.' },
      ),
      settings: Type.Object(
        {
          campaignId: Type.String({
            description: 'Konnektive campaign ID for which the order is being placed.',
          }),
          productId: Type.String({
            description: 'Konnektive campaign product ID for which the order is being placed.',
          }),
        },
        { description: 'Settings object.' },
      ),
    }),
  ],
  { ref: 'Konnektive', description: 'Konnektive config.' },
)

export type Konnektive = Static<typeof KonnektiveSchema>

export const KycDocumentSchema = Type.Intersect(
  [
    CommonKycDocumentSchema,
    Type.Object({
      customerId: Type.Optional(ResourceIdSchema),
      matchLevel: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 2,
          description: 'The level of strictness for the document matches.',
          examples: [2],
        }),
      ),
      notes: Type.Optional(
        Type.Union([Type.String({ description: 'Reviewer notes.' }), Type.Null()]),
      ),
      reason: Type.Optional(Type.String({ description: 'Reason for uploading.' })),
      reviewTime: Type.Optional(Type.Union([ServerTimestampSchema, Type.Null()])),
      reviewerId: Type.Optional(Type.Union([ResourceIdSchema, Type.Null()])),
      reviewerName: Type.Optional(
        Type.Union([
          Type.String({ description: "Reviewer's first and last name.", readOnly: true }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'KycDocument' },
)

export type KycDocument = Static<typeof KycDocumentSchema>

export const ProofOfIdentitySchema = Type.Intersect(
  [
    KycDocumentSchema,
    Type.Object({
      _links: Type.Optional(
        Type.Array(Type.Union([SelfLinkSchema, FileLinkSchema, CustomerLinkSchema]), {
          minItems: 3,
          description: 'The links related to resource.',
          readOnly: true,
        }),
      ),
      documentMatches: Type.Optional(
        Type.Object(
          {
            data: Type.Optional(IdentityMatchesSchema),
            score: Type.Optional(
              Type.Number({
                description:
                  'The calculated score that represents the % of confidence that this ID represents the given customer.',
                examples: [0.75],
              }),
            ),
          },
          { readOnly: true },
        ),
      ),
      parsedData: Type.Optional(
        Type.Object(
          {
            data: Type.Optional(IdentityMatchesSchema),
            score: Type.Optional(
              Type.Number({
                description:
                  'The calculated score that represents the % of confidence that this ID represents the given customer.',
                examples: [0.75],
              }),
            ),
          },
          { readOnly: true },
        ),
      ),
    }),
  ],
  { ref: 'ProofOfIdentity' },
)

export type ProofOfIdentity = Static<typeof ProofOfIdentitySchema>

export const ProofOfAddressSchema = Type.Intersect(
  [
    KycDocumentSchema,
    Type.Object({
      _links: Type.Optional(
        Type.Array(Type.Union([SelfLinkSchema, FileLinkSchema, CustomerLinkSchema]), {
          minItems: 3,
          description: 'The links related to resource.',
          readOnly: true,
        }),
      ),
      documentMatches: Type.Optional(
        Type.Object(
          {
            data: Type.Optional(AddressMatchesSchema),
            score: Type.Optional(
              Type.Number({
                description:
                  'The calculated score that represents the % of confidence that this proof of address represents the given customer.',
                examples: [0.75],
              }),
            ),
          },
          { readOnly: true },
        ),
      ),
      parsedData: Type.Optional(
        Type.Object(
          {
            data: Type.Optional(AddressMatchesSchema),
            score: Type.Optional(
              Type.Number({
                description:
                  'The calculated score that represents the % of confidence that this proof of address represents the given customer.',
                examples: [0.75],
              }),
            ),
          },
          { readOnly: true },
        ),
      ),
    }),
  ],
  { ref: 'ProofOfAddress' },
)

export type ProofOfAddress = Static<typeof ProofOfAddressSchema>

export const ProofOfFundsSchema = KycDocumentSchema

export type ProofOfFunds = Static<typeof ProofOfFundsSchema>

export const ProofOfPurchaseSchema = KycDocumentSchema

export type ProofOfPurchase = Static<typeof ProofOfPurchaseSchema>

export const KycDocument2Schema = Type.Union(
  [
    Type.Intersect([
      ProofOfIdentitySchema,
      Type.Object({ documentType: Type.Literal('identity-proof') }),
    ]),
    Type.Intersect([
      ProofOfAddressSchema,
      Type.Object({ documentType: Type.Literal('address-proof') }),
    ]),
    Type.Intersect([
      ProofOfFundsSchema,
      Type.Object({ documentType: Type.Literal('funds-proof') }),
    ]),
    Type.Intersect([
      ProofOfPurchaseSchema,
      Type.Object({ documentType: Type.Literal('purchase-proof') }),
    ]),
  ],
  { ref: 'KycDocument-2' },
)

export type KycDocument2 = Static<typeof KycDocument2Schema>

export const KycDocumentLinkSchema = LinkSchema

export type KycDocumentLink = Static<typeof KycDocumentLinkSchema>

export const KycDocumentsLinkSchema = LinkSchema

export type KycDocumentsLink = Static<typeof KycDocumentsLinkSchema>

export const KycGathererLinkSchema = LinkSchema

export type KycGathererLink = Static<typeof KycGathererLinkSchema>

export const KycRequestSchema = Type.Intersect(
  [
    CommonKycRequestSchema,
    Type.Object({
      _links: Type.Optional(
        Type.Array(Type.Union([SelfLinkSchema, KycDocumentsLinkSchema, KycGathererLinkSchema]), {
          minItems: 1,
          description: 'The links related to resource.',
          readOnly: true,
        }),
      ),
      customerId: ResourceIdSchema,
      matchLevel: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 2,
          description: 'The level of strictness for the document matches.',
          examples: [2],
        }),
      ),
      reason: Type.Optional(Type.String({ description: 'Reason for uploading.' })),
    }),
  ],
  { ref: 'KycRequest' },
)

export type KycRequest = Static<typeof KycRequestSchema>

export const LPGSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          payoutPassword: Type.Optional(
            Type.String({ description: 'LPG payout account password.' }),
          ),
          payoutUsername: Type.Optional(
            Type.String({ description: 'LPG payout account username.' }),
          ),
          publicKey: Type.String({ description: 'LPG public API key.' }),
          secureKey: Type.String({ description: 'LPG secure API key.' }),
        },
        { description: 'LPG credentials object.' },
      ),
    }),
  ],
  { ref: 'LPG', description: 'LPG config.' },
)

export type LPG = Static<typeof LPGSchema>

export const MiFinitySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          accountHolderId: Type.String(),
          apiKey: Type.String(),
          mifinityAccountNumber: Type.String(),
        },
        { description: 'MiFinity credentials object.' },
      ),
    }),
  ],
  { ref: 'MiFinity', description: 'MiFinity config.' },
)

export type MiFinity = Static<typeof MiFinitySchema>

export const MonerisSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        apiToken: Type.String({ description: 'Moneris Gateway api token.' }),
        storeId: Type.String({ description: 'Moneris Gateway store ID.' }),
      }),
    }),
  ],
  { ref: 'Moneris', description: 'Moneris Gateway config.' },
)

export type Moneris = Static<typeof MonerisSchema>

export const MtaPaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        accountId: Type.String({ description: 'MTA Pay Gateway account ID.' }),
        md5key: Type.String({ description: 'MTA Pay Gateway md5key.' }),
        partyId: Type.String({ description: 'MTA Pay Gateway party ID.' }),
      }),
      settings: Type.Object(
        {
          goods: Type.String({ description: 'MTA Pay Gateway goods.' }),
          mobilePay: Type.String({ description: 'MTA Pay Gateway mobile pay param.' }),
        },
        { description: 'MTA Pay settings object.' },
      ),
    }),
  ],
  { ref: 'MtaPay', description: 'MTA Pay Gateway config.' },
)

export type MtaPay = Static<typeof MtaPaySchema>

export const MuchBetterSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          apiKey: Type.String({ description: 'MuchBetter api key.' }),
          merchantAccountId: Type.String({ description: 'MuchBetter merchant account ID.' }),
        },
        { description: 'MuchBetter credentials object.' },
      ),
      settings: Type.Optional(
        Type.Object(
          {
            brandName: Type.Optional(
              Type.String({ description: 'MuchBetter brand name used for reporting and logo.' }),
            ),
            hasPhoneNumberRequest: Type.Optional(
              Type.Boolean({
                description: 'Request phone number before submitting the request to MuchBetter.',
                default: false,
              }),
            ),
          },
          { description: 'MuchBetter settings object.' },
        ),
      ),
    }),
  ],
  { ref: 'MuchBetter', description: 'MuchBetter config.' },
)

export type MuchBetter = Static<typeof MuchBetterSchema>

export const MyFatoorahSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        { apiKey: Type.String({ description: 'MyFatoorah api key.' }) },
        { description: 'MyFatoorah credentials object.' },
      ),
    }),
  ],
  { ref: 'MyFatoorah', description: 'MyFatoorah config.' },
)

export type MyFatoorah = Static<typeof MyFatoorahSchema>

export const NGenius3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'NGenius3dsServers', description: 'NGenius 3DS Servers.' },
)

export type NGenius3dsServers = Static<typeof NGenius3dsServersSchema>

export const NGeniusSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          apiKey: Type.String({ description: 'NGenius API key.' }),
          outletId: Type.String({ description: 'NGenius outlet ID.' }),
        },
        { description: 'NGenius credentials object.' },
      ),
      threeDSecureServer: Type.Optional(NGenius3dsServersSchema),
    }),
  ],
  { ref: 'NGenius', description: 'NGenius config.' },
)

export type NGenius = Static<typeof NGeniusSchema>

export const NGenius3dsServerSchema = NGenius3dsServersSchema

export type NGenius3dsServer = Static<typeof NGenius3dsServerSchema>

export const NMI3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'NMI3dsServers', description: 'NMI 3DS Servers.' },
)

export type NMI3dsServers = Static<typeof NMI3dsServersSchema>

export const NMISchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        password: Type.String({ description: 'NMI Gateway store ID.' }),
        username: Type.String({ description: 'NMI Gateway api token.' }),
      }),
      settings: Type.Optional(
        Type.Object({
          disableStoredCredentials: Type.Optional(
            Type.Boolean({
              description: 'Disable NMI Stored Credentials (CIT/MIT).',
              default: false,
            }),
          ),
        }),
      ),
      threeDSecureServer: Type.Optional(NMI3dsServersSchema),
    }),
  ],
  { ref: 'NMI', description: 'NMI Gateway config.' },
)

export type NMI = Static<typeof NMISchema>

export const NeosurfSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          merchantId: Type.String({ description: 'Neosurf merchant ID.' }),
          secretKey: Type.String({ description: 'Neosurf API secret key.' }),
        },
        { description: 'Neosurf credentials object.' },
      ),
    }),
  ],
  { ref: 'Neosurf', description: 'Neosurf config.' },
)

export type Neosurf = Static<typeof NeosurfSchema>

export const NetbankingSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          midcode: Type.String({ description: 'Netbanking MID code.' }),
          midsecret: Type.String({ description: 'Netbanking MID secret key.' }),
        },
        { description: 'Netbanking credentials object.' },
      ),
    }),
  ],
  { ref: 'Netbanking', description: 'Netbanking config.' },
)

export type Netbanking = Static<typeof NetbankingSchema>

export const NetellerSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          paysafePaymentsApiPassword: Type.String({
            description: 'Neteller App Paysafe Payments API Password for a private key.',
          }),
          paysafePaymentsApiUsername: Type.String({
            description: 'Neteller App Paysafe Payments API Username for a private key.',
          }),
        },
        { description: 'Neteller credentials object.' },
      ),
      settings: Type.Optional(
        Type.Object({
          populateCustomerEmail: Type.Optional(
            Type.Boolean({ description: 'Populate customer email for payment.' }),
          ),
        }),
      ),
    }),
  ],
  { ref: 'Neteller', description: 'Neteller Gateway config.' },
)

export type Neteller = Static<typeof NetellerSchema>

export const NinjaWalletSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          apiKey: Type.String({ description: 'NinjaWallet api key.' }),
          passphrase: Type.String({ description: 'NinjaWallet passphrase.' }),
          secret: Type.String({ description: 'NinjaWallet secret.' }),
        },
        { description: 'NinjaWallet credentials object.' },
      ),
    }),
  ],
  { ref: 'NinjaWallet', description: 'NinjaWallet config.' },
)

export type NinjaWallet = Static<typeof NinjaWalletSchema>

export const NuaPaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          nuaPayAccountId: Type.String({ description: 'NuaPay account ID.' }),
          nuaPayApiKey: Type.String({ description: 'NuaPay api key.' }),
          nuaPayCommonName: Type.String({ description: 'NuaPay common name.' }),
          nuaPayOriginatorIban: Type.String({ description: 'NuaPay origiantor IBAN.' }),
          nuaPayPrivateKey: Type.String({ description: 'NuaPay private key.' }),
          nuaPaySerialNumber: Type.String({ description: 'NuaPay serial number.' }),
        },
        { description: 'NuaPay credentials object.' },
      ),
    }),
  ],
  { ref: 'NuaPay', description: 'NuaPay Gateway config.' },
)

export type NuaPay = Static<typeof NuaPaySchema>

export const OchaPaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        apiPassword: Type.String({ description: 'OchaPay Gateway api password.' }),
        apiUsername: Type.String({ description: 'OchaPay Gateway username.' }),
        secretWord: Type.String({ description: 'OchaPay Gateway secret word.' }),
      }),
    }),
  ],
  { ref: 'OchaPay', description: 'OchaPay Gateway config.' },
)

export type OchaPay = Static<typeof OchaPaySchema>

export const OnRampSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        { apiKey: Type.String() },
        { description: 'OnRamp credentials object.' },
      ),
    }),
  ],
  { ref: 'OnRamp', description: 'OnRamp config.' },
)

export type OnRamp = Static<typeof OnRampSchema>

export const RecentInvoiceEmbedSchema = Type.Object(
  { recentInvoice: Type.Optional(InvoiceSchema) },
  { ref: 'RecentInvoiceEmbed', description: 'Recent Invoice object.', readOnly: true },
)

export type RecentInvoiceEmbed = Static<typeof RecentInvoiceEmbedSchema>

export const RecentInvoiceLinkSchema = LinkSchema

export type RecentInvoiceLink = Static<typeof RecentInvoiceLinkSchema>

export const SubscriptionMetadataSchema = Type.Object(
  {
    _embedded: Type.Optional(
      Type.Array(
        Type.Union([
          RecentInvoiceEmbedSchema,
          InitialInvoiceEmbedSchema,
          CustomerEmbedSchema,
          WebsiteEmbedSchema,
          LeadSourceEmbedSchema,
        ]),
        {
          minItems: 1,
          description:
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          readOnly: true,
        },
      ),
    ),
    _links: Type.Optional(
      Type.Array(
        Type.Union([
          SelfLinkSchema,
          CustomerLinkSchema,
          InitialInvoiceLinkSchema,
          RecentInvoiceLinkSchema,
          WebsiteLinkSchema,
          ApprovalUrlLinkSchema,
        ]),
        { minItems: 1, description: 'The links related to resource.', readOnly: true },
      ),
    ),
    createdTime: Type.Optional(ServerTimestampSchema),
    customFields: Type.Optional(ResourceCustomFieldsSchema),
    revision: Type.Optional(
      Type.Integer({
        description:
          'The number of times the order data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
        readOnly: true,
      }),
    ),
    riskMetadata: Type.Optional(Type.Union([RiskMetadataSchema, Type.Null()])),
    updatedTime: Type.Optional(ServerTimestampSchema),
  },
  { ref: 'SubscriptionMetadata' },
)

export type SubscriptionMetadata = Static<typeof SubscriptionMetadataSchema>

export const OneTimeOrderSchema = Type.Intersect(
  [
    CommonOneTimeOrderSchema,
    Type.Object({ customerId: Type.Optional(ResourceIdSchema) }),
    SubscriptionMetadataSchema,
  ],
  { ref: 'OneTimeOrder' },
)

export type OneTimeOrder = Static<typeof OneTimeOrderSchema>

export const OnlineueberweisenSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          apiKey: Type.String({ description: 'Onlineueberweisen API Key.' }),
          nuaPayAccountId: Type.Optional(
            Type.String({ description: 'NuaPay account ID for reconciliation.' }),
          ),
          nuaPayApiKey: Type.Optional(
            Type.String({ description: 'NuaPay API Key for reconciliation.' }),
          ),
        },
        { description: 'Onlineueberweisen credentials object.' },
      ),
      settings: Type.Object(
        {
          payformCode: Type.Optional(
            Type.String({
              description: 'Onlineueberweisen payform code to use customized Payform template.',
              default: 'default',
            }),
          ),
        },
        { description: 'Onlineueberweisen settings object.' },
      ),
    }),
  ],
  { ref: 'Onlineueberweisen', description: 'Onlineueberweisen config.' },
)

export type Onlineueberweisen = Static<typeof OnlineueberweisenSchema>

export const OrderTimelineSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    extraData: Type.Optional(TimelineExtraDataSchema),
    id: Type.Optional(ResourceIdSchema),
    message: Type.Optional(
      Type.String({ description: 'The message that describes the message details.' }),
    ),
    occurredTime: Type.Optional(ServerTimestampSchema),
    triggeredBy: Type.Optional(
      Type.Union([Type.Literal('rebilly'), Type.Literal('app'), Type.Literal('direct-api')], {
        description: 'Shows who or what triggered the Timeline message.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('timeline-comment-created'),
          Type.Literal('order-renewed'),
          Type.Literal('order-activated'),
          Type.Literal('order-completed'),
          Type.Literal('order-reactivated'),
          Type.Literal('order-canceled'),
          Type.Literal('order-upgraded'),
          Type.Literal('order-downgraded'),
          Type.Literal('order-billing-address-changed'),
          Type.Literal('order-delivery-address-changed'),
          Type.Literal('order-renewal-time-changed'),
          Type.Literal('order-churned'),
          Type.Literal('order-custom-fields-changed'),
          Type.Literal('order-items-changed'),
          Type.Literal('order-billing-anchor-changed'),
          Type.Literal('order-recurring-interval-changed'),
          Type.Literal('order-risk-metadata-changed'),
          Type.Literal('order-paid-early'),
          Type.Literal('order-quantity-changed'),
          Type.Literal('email-message-sent'),
          Type.Literal('coupon-applied'),
          Type.Literal('invoice-created'),
          Type.Literal('invoice-issued'),
          Type.Literal('invoice-abandoned'),
          Type.Literal('invoice-voided'),
          Type.Literal('invoice-past-due'),
          Type.Literal('invoice-paid'),
          Type.Literal('invoice-partially-paid'),
          Type.Literal('invoice-disputed'),
          Type.Literal('invoice-refunded'),
          Type.Literal('invoice-partially-refunded'),
          Type.Literal('invoice-renewal-payment-declined'),
        ],
        { description: 'Timeline message type.', readOnly: true },
      ),
    ),
  },
  { ref: 'OrderTimeline' },
)

export type OrderTimeline = Static<typeof OrderTimelineSchema>

export const EMerchantPay3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'eMerchantPay3dsServers', description: 'eMerchantPay 3DS Servers.' },
)

export type EMerchantPay3dsServers = Static<typeof EMerchantPay3dsServersSchema>

export const VantivLitle3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'VantivLitle3dsServers', description: 'VantivLitle 3DS Servers.' },
)

export type VantivLitle3dsServers = Static<typeof VantivLitle3dsServersSchema>

export const Walpay3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'Walpay3dsServers', description: 'Walpay 3DS Servers.' },
)

export type Walpay3dsServers = Static<typeof Walpay3dsServersSchema>

export const Worldpay3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'Worldpay3dsServers', description: 'Worldpay 3DS Servers.' },
)

export type Worldpay3dsServers = Static<typeof Worldpay3dsServersSchema>

export const OtherSchema = Type.Intersect(
  [
    A1Gateway3dsServersSchema,
    EMerchantPay3dsServersSchema,
    GET3dsServersSchema,
    NMI3dsServersSchema,
    Payvision3dsServersSchema,
    VantivLitle3dsServersSchema,
    Walpay3dsServersSchema,
    Worldpay3dsServersSchema,
  ],
  { ref: 'Other', description: 'Other.' },
)

export type Other = Static<typeof OtherSchema>

export const Paay3dsServerSchema = Type.Intersect(
  [
    A1Gateway3dsServersSchema,
    EMerchantPay3dsServersSchema,
    GET3dsServersSchema,
    NMI3dsServersSchema,
    Payvision3dsServersSchema,
    VantivLitle3dsServersSchema,
    Walpay3dsServersSchema,
    Worldpay3dsServersSchema,
    Type.Object({
      apiKey: Type.String({ description: 'Paay ApiKey.' }),
      mpiUrl: Type.String({ description: 'Paay 3DS Server url.' }),
      sandboxMpiUrl: Type.String({ description: 'Paay sandbox 3DS Server url.' }),
      secret: Type.String({ description: 'Paay secret.' }),
    }),
  ],
  { ref: 'Paay3dsServer', description: 'Paay.' },
)

export type Paay3dsServer = Static<typeof Paay3dsServerSchema>

export const PagsmileSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        appId: Type.String({ description: 'Pagsmile app ID.' }),
        merchantId: Type.String({ description: 'Pagsmile merchant ID.' }),
        secretKey: Type.String({ description: 'Pagsmile secret key.' }),
      }),
    }),
  ],
  { ref: 'Pagsmile', description: 'Pagsmile Gateway config.' },
)

export type Pagsmile = Static<typeof PagsmileSchema>

export const Panamerican3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'Panamerican3dsServers', description: 'Panamerican 3DS Servers.' },
)

export type Panamerican3dsServers = Static<typeof Panamerican3dsServersSchema>

export const PanamericanSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          key: Type.String({ description: "Panamerican's key." }),
          password: Type.String({ description: "Panamerican's Password." }),
        },
        { description: 'Panamerican credentials object.' },
      ),
      settings: Type.Object(
        {
          convertToAscii: Type.Optional(
            Type.Boolean({ description: 'Will convert all chars to ascii.' }),
          ),
          extraStep: Type.Boolean({
            description: 'Show extra step for user to enter their ID number.',
          }),
        },
        { description: 'Panamerican settings object.' },
      ),
      threeDSecureServer: Type.Optional(Panamerican3dsServersSchema),
    }),
  ],
  { ref: 'Panamerican', description: 'Panamerican config.' },
)

export type Panamerican = Static<typeof PanamericanSchema>

export const Panamerican3dsServerSchema = Panamerican3dsServersSchema

export type Panamerican3dsServer = Static<typeof Panamerican3dsServerSchema>

export const PandaGatewaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        apiCode: Type.String({ description: 'Panda Gateway api code.' }),
        merchantCode: Type.String({ description: 'Panda Gateway merchant code.' }),
        signKey: Type.String({ description: 'Panda Gateway sign key.' }),
      }),
    }),
  ],
  { ref: 'PandaGateway', description: 'Panda Gateway config.' },
)

export type PandaGateway = Static<typeof PandaGatewaySchema>

export const ParamountEftSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          merchant_id: Type.String({ description: 'Merchant account ID.' }),
          merchant_pass: Type.String({ description: 'Merchant account password.' }),
          payee: Type.String({ description: 'Merchant name/descriptor.' }),
        },
        { description: 'Paramount credentials object.' },
      ),
    }),
  ],
  { ref: 'ParamountEft', description: 'Paramount config.' },
)

export type ParamountEft = Static<typeof ParamountEftSchema>

export const ParamountInteracSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          encryptionKey: Type.String({ description: 'ParamountInterac encryption key.' }),
          merchantId: Type.String({ description: 'ParamountInterac merchant ID.' }),
          password: Type.String({ description: 'ParamountInterac password for query.' }),
        },
        { description: 'ParamountInterac credentials object.' },
      ),
      settings: Type.Optional(
        Type.Object({
          sandbox: Type.Optional(
            Type.Boolean({
              description: 'True if gateway account is in sandbox mode.',
              default: false,
            }),
          ),
        }),
      ),
    }),
  ],
  { ref: 'ParamountInterac', description: 'ParamountInterac config.' },
)

export type ParamountInterac = Static<typeof ParamountInteracSchema>

export const Pay4FunSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          merchantId: Type.String({ description: 'Pay4Fun merchant ID.' }),
          merchantKey: Type.String({ description: 'Pay4Fun merchant key.' }),
          merchantSecret: Type.String({ description: 'Pay4Fun merchant secret.' }),
        },
        { description: 'Pay4Fun credentials object.' },
      ),
    }),
  ],
  { ref: 'Pay4Fun', description: 'Pay4Fun config.' },
)

export type Pay4Fun = Static<typeof Pay4FunSchema>

export const PayCashSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          emisor: Type.String({ description: 'Identify of the company.' }),
          token: Type.String({ description: 'Token.' }),
        },
        { description: 'PayCash credentials object.' },
      ),
    }),
  ],
  { ref: 'PayCash', description: 'PayCash config.' },
)

export type PayCash = Static<typeof PayCashSchema>

export const PayClubSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          accountNumber: Type.String(),
          merchantId: Type.Optional(Type.String()),
          signKey: Type.String(),
          apiKey: Type.Unknown(),
        },
        { description: 'PayClub credentials object.' },
      ),
      settings: Type.Optional(
        Type.Object({
          use3DSChannel: Type.Optional(Type.Boolean({ description: 'Use 3DS channel.' })),
        }),
      ),
    }),
  ],
  { ref: 'PayClub', description: 'PayClub config.' },
)

export type PayClub = Static<typeof PayClubSchema>

export const PayPalSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      settings: Type.Object(
        {
          enableGuestCheckout: Type.Optional(
            Type.Boolean({
              description:
                'Allow users without PayPal accounts to pay using credit or debit cards.',
              default: false,
            }),
          ),
          redirectUrl: Type.String({
            description:
              'The URL where the user will be redirected after authorizing the account on PayPal.',
          }),
        },
        { description: 'PayPal settings object.' },
      ),
    }),
  ],
  { ref: 'PayPal', description: 'PayPal Gateway config.' },
)

export type PayPal = Static<typeof PayPalSchema>

export const PayPalAccountSchema = Type.Intersect(
  [
    CommonPayPalAccountSchema,
    Type.Object({
      _embedded: Type.Optional(
        Type.Array(Type.Union([AuthTransactionEmbedSchema, CustomerEmbedSchema]), {
          minItems: 1,
          description:
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          readOnly: true,
        }),
      ),
      _links: Type.Optional(
        Type.Array(
          Type.Union([
            SelfLinkSchema,
            CustomerLinkSchema,
            AuthTransactionLinkSchema,
            ApprovalUrlLinkSchema,
          ]),
          { minItems: 1, description: 'The links related to resource.', readOnly: true },
        ),
      ),
    }),
  ],
  { ref: 'PayPalAccount' },
)

export type PayPalAccount = Static<typeof PayPalAccountSchema>

export const PayTabsSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        { clientKey: Type.String(), profileId: Type.String(), serverKey: Type.String() },
        { description: 'PayTabs credentials object.' },
      ),
    }),
  ],
  { ref: 'PayTabs', description: 'PayTabs config.' },
)

export type PayTabs = Static<typeof PayTabsSchema>

export const PayULatamSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          accountId: Type.String({ description: 'PayULatam account id.' }),
          apiKey: Type.String({ description: 'PayULatam API key.' }),
          apiLogin: Type.String({ description: 'PayULatam API login.' }),
          merchantId: Type.String({ description: 'PayULatam merchant id.' }),
        },
        { description: 'PayULatam credentials object.' },
      ),
    }),
  ],
  { ref: 'PayULatam', description: 'PayULatam config.' },
)

export type PayULatam = Static<typeof PayULatamSchema>

export const PayeezySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        apiKey: Type.String({ description: 'API Key.' }),
        apiSecret: Type.String({ description: 'API Secret.' }),
        merchantId: Type.String({ description: 'Payeezy Merchant ID.' }),
        merchantToken: Type.String({ description: 'Merchant Token.' }),
      }),
    }),
  ],
  { ref: 'Payeezy', description: 'Payeezy Gateway config.' },
)

export type Payeezy = Static<typeof PayeezySchema>

export const PayflowSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          password: Type.String({
            description: 'The password you defined while registering for the account.',
          }),
          user: Type.String({
            description:
              'If you set up one or more additional users on the account, this value is the ID of the user authorized to process transactions. If, however, you have not set up additional users, USER has the same value as VENDOR.',
          }),
          vendor: Type.String({
            description: 'Your merchant login ID created when you registered for the account.',
          }),
        },
        { description: 'Payflow credentials object.' },
      ),
    }),
  ],
  { ref: 'Payflow', description: 'Payflow config.' },
)

export type Payflow = Static<typeof PayflowSchema>

export const PaymenTechnologiesSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        apiKey: Type.String({
          description: 'PaymenTechnologies API key required for query operations.',
        }),
        authenticateId: Type.String({ description: 'PaymenTechnologies Gateway authenticate ID.' }),
        authenticatePw: Type.String({
          description: 'PaymenTechnologies Gateway authenticate password.',
        }),
        publicKey: Type.String({ description: 'PaymenTechnologies Gateway API public key.' }),
        secretKey: Type.String({ description: 'PaymenTechnologies Gateway API secret key.' }),
      }),
      settings: Type.Optional(
        Type.Object({
          use3DSEndpoint: Type.Optional(Type.Boolean({ description: 'Use 3DS endpoint.' })),
        }),
      ),
    }),
  ],
  { ref: 'PaymenTechnologies', description: 'PaymenTechnologies Gateway config.' },
)

export type PaymenTechnologies = Static<typeof PaymenTechnologiesSchema>

export const PaymentAsiaSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        { apiKey: Type.String() },
        { description: 'PaymentAsia credentials object.' },
      ),
    }),
  ],
  { ref: 'PaymentAsia', description: 'PaymentAsia config.' },
)

export type PaymentAsia = Static<typeof PaymentAsiaSchema>

export const PaymentCardCreatePlainSchema = Type.Object(
  {
    billingAddress: ContactObjectSchema,
    customFields: Type.Optional(ResourceCustomFieldsSchema),
    customerId: ResourceIdSchema,
    cvv: Type.Optional(
      Type.String({ description: "Card's cvv (card verification value).", writeOnly: true }),
    ),
    expMonth: Type.Integer({ description: "Card's expiration month." }),
    expYear: Type.Integer({ description: "Card's expiration year." }),
    method: Type.Literal('payment-card', { description: 'The method of payment instrument.' }),
    pan: Type.String({ description: 'The card PAN (Primary Account Number).', writeOnly: true }),
    riskMetadata: Type.Optional(RiskMetadataSchema),
  },
  { ref: 'PaymentCardCreatePlain' },
)

export type PaymentCardCreatePlain = Static<typeof PaymentCardCreatePlainSchema>

export const PaymentCardCreateTokenSchema = Type.Object(
  {
    customFields: Type.Optional(ResourceCustomFieldsSchema),
    customerId: ResourceIdSchema,
    token: Type.String({ description: 'PaymentCardToken ID.' }),
  },
  { ref: 'PaymentCardCreateToken' },
)

export type PaymentCardCreateToken = Static<typeof PaymentCardCreateTokenSchema>

export const PaymentCardDigitalWalletFeatureSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([Type.Literal('Google Pay'), Type.Literal('Apple Pay')], {
        description: 'The feature name.',
      }),
    ),
  },
  { ref: 'PaymentCardDigitalWalletFeature' },
)

export type PaymentCardDigitalWalletFeature = Static<typeof PaymentCardDigitalWalletFeatureSchema>

export const PaymentCardUpdatePlainSchema = Type.Object(
  {
    billingAddress: Type.Optional(ContactObjectSchema),
    customFields: Type.Optional(ResourceCustomFieldsSchema),
    cvv: Type.Optional(Type.String({ description: "Card's cvv (card verification value)." })),
    expMonth: Type.Optional(Type.Integer({ description: "Card's expiration month." })),
    expYear: Type.Optional(Type.Integer({ description: "Card's expiration year." })),
    stickyGatewayAccountId: Type.Optional(ResourceIdSchema),
  },
  { ref: 'PaymentCardUpdatePlain' },
)

export type PaymentCardUpdatePlain = Static<typeof PaymentCardUpdatePlainSchema>

export const PaymentInstrument2Schema = Type.Union(
  [
    PaymentCardSchema,
    BankAccountSchema,
    PayPalAccountSchema,
    KhelocardCardSchema,
    AlternativePaymentInstrument2Schema,
  ],
  { ref: 'PaymentInstrument-2' },
)

export type PaymentInstrument2 = Static<typeof PaymentInstrument2Schema>

export const PaymentInstrumentCreateTokenSchema = Type.Object(
  {
    customFields: Type.Optional(ResourceCustomFieldsSchema),
    customerId: ResourceIdSchema,
    token: Type.String({ description: 'Payment token ID.' }),
  },
  { ref: 'PaymentInstrumentCreateToken' },
)

export type PaymentInstrumentCreateToken = Static<typeof PaymentInstrumentCreateTokenSchema>

export const PaymentInstrumentUpdateTokenSchema = Type.Object(
  {
    billingAddress: Type.Optional(ContactObjectSchema),
    customFields: Type.Optional(ResourceCustomFieldsSchema),
    token: Type.Optional(Type.String({ description: 'Payment token ID.' })),
  },
  { ref: 'PaymentInstrumentUpdateToken' },
)

export type PaymentInstrumentUpdateToken = Static<typeof PaymentInstrumentUpdateTokenSchema>

export const PaymentsOSSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({ credentials: Type.Object({ appId: Type.String(), privateKey: Type.String() }) }),
  ],
  { ref: 'PaymentsOS', description: 'PaymentsOS config.' },
)

export type PaymentsOS = Static<typeof PaymentsOSSchema>

export const PaymeroSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        { apiKey: Type.String({ description: 'Paymero API key.' }) },
        { description: 'Paymero credentials object.' },
      ),
      settings: Type.Optional(
        Type.Object(
          {
            amountExceeded: Type.Optional(
              Type.Boolean({
                description:
                  'Decline transactions when the amount received exceeds the amount requested.',
                default: false,
              }),
            ),
            mainCurrency: Type.Optional(
              Type.Union([Type.Literal('TRX'), Type.Literal('ETH')], {
                description: 'This will be the blockchain on which currency runs.',
              }),
            ),
            targetCurrency: Type.Optional(
              Type.String({
                minLength: 3,
                maxLength: 3,
                description:
                  'This will be the currency to which you want to auto-convert the received cryptocurrency in to.',
                examples: ['USD'],
              }),
            ),
          },
          { description: 'Paymero settings object.' },
        ),
      ),
    }),
  ],
  { ref: 'Paymero', description: 'Paymero config.' },
)

export type Paymero = Static<typeof PaymeroSchema>

export const PayoutRequestSchema = CommonTransactionRequestSchema

export type PayoutRequest = Static<typeof PayoutRequestSchema>

export const PayrSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        apiSecurityToken: Type.Optional(
          Type.String({
            description: 'Hash of the password for the Alliance API (transaction reporting).',
          }),
        ),
        apiUserId: Type.Optional(
          Type.String({ description: 'Username for the Alliance API (transaction reporting).' }),
        ),
        clientId: Type.String({ description: 'Payr Gateway client ID.' }),
        secretWord: Type.String({ description: 'Payr Gateway secret word.' }),
      }),
    }),
  ],
  { ref: 'Payr', description: 'Payr Gateway config.' },
)

export type Payr = Static<typeof PayrSchema>

export const Paysafe3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'Paysafe3dsServers', description: 'Paysafe 3DS Servers.' },
)

export type Paysafe3dsServers = Static<typeof Paysafe3dsServersSchema>

export const PaysafeSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        accountNum: Type.String({ description: 'Paysafe Gateway account number.' }),
        storeId: Type.String({ description: 'Paysafe Gateway store ID.' }),
        storePwd: Type.String({ description: 'Paysafe Gateway store password.' }),
      }),
      threeDSecureServer: Type.Optional(Paysafe3dsServersSchema),
    }),
  ],
  { ref: 'Paysafe', description: 'Paysafe Gateway config.' },
)

export type Paysafe = Static<typeof PaysafeSchema>

export const Paysafe3dsServerSchema = Paysafe3dsServersSchema

export type Paysafe3dsServer = Static<typeof Paysafe3dsServerSchema>

export const PaysafecashSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({ apiKey: Type.String({ description: 'Paysafecash API key.' }) }),
    }),
  ],
  { ref: 'Paysafecash', description: 'Paysafecash Gateway config.' },
)

export type Paysafecash = Static<typeof PaysafecashSchema>

export const PayvisionSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        memberGuid: Type.String({ description: 'Payvision Gateway member guid.' }),
        memberId: Type.String({ description: 'Payvision Gateway member id.' }),
      }),
      settings: Type.Optional(
        Type.Object(
          {
            avs: Type.Optional(Type.Boolean({ description: 'Payvision Gateway avs.' })),
            delay: Type.Optional(Type.Integer({ description: 'Payvision Gateway delay.' })),
            merchantAccountType: Type.Integer({ description: 'Payvision merchant account type.' }),
          },
          { description: 'Payvision settings object.' },
        ),
      ),
      threeDSecureServer: Type.Optional(Payvision3dsServersSchema),
    }),
  ],
  { ref: 'Payvision', description: 'Payvision Gateway config.' },
)

export type Payvision = Static<typeof PayvisionSchema>

export const Payvision3dsServerSchema = Payvision3dsServersSchema

export type Payvision3dsServer = Static<typeof Payvision3dsServerSchema>

export const Piastrix3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'Piastrix3dsServers', description: 'Piastrix 3DS Servers.' },
)

export type Piastrix3dsServers = Static<typeof Piastrix3dsServersSchema>

export const PiastrixSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          secretKey: Type.String({ description: 'Secret Key.' }),
          shopId: Type.String({ description: 'Shop ID.' }),
        },
        { description: 'Piastrix credentials object.' },
      ),
      settings: Type.Optional(
        Type.Object(
          {
            tolerancePercentage: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 5,
                description: 'Tolerance percentage for settled amount.',
                examples: [5],
              }),
            ),
          },
          { description: 'Piastrix settings object.' },
        ),
      ),
      threeDSecureServer: Type.Optional(Piastrix3dsServersSchema),
    }),
  ],
  { ref: 'Piastrix', description: 'Piastrix config.' },
)

export type Piastrix = Static<typeof PiastrixSchema>

export const Piastrix3dsServerSchema = Piastrix3dsServersSchema

export type Piastrix3dsServer = Static<typeof Piastrix3dsServerSchema>

export const PlugnpaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        'publisher-name': Type.String({ description: 'Plugnpay Gateway member id.' }),
        'publisher-password': Type.String({ description: 'Plugnpay Gateway avs.' }),
      }),
    }),
  ],
  { ref: 'Plugnpay', description: 'Plugnpay Gateway config.' },
)

export type Plugnpay = Static<typeof PlugnpaySchema>

export const PostFinanceSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          keyPassphrase: Type.String(),
          merchantId: Type.String(),
          privateKey: Type.String(),
          pspId: Type.String(),
          publicKey: Type.String(),
          sftpKeyPassphrase: Type.String(),
          sftpPrivateKey: Type.String(),
          sftpUsername: Type.String(),
        },
        { description: 'PostFinance credentials object.' },
      ),
    }),
  ],
  { ref: 'PostFinance', description: 'PostFinance config.' },
)

export type PostFinance = Static<typeof PostFinanceSchema>

export const PriceBasedShippingRateSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    currency: CurrencyCodeSchema,
    maxOrderSubtotal: Type.Optional(
      Type.Number({
        description:
          'Maximum order subtotal for which this shipping rate is applicable (NULL if no maximum).',
      }),
    ),
    minOrderSubtotal: Type.Optional(
      Type.Number({
        description:
          'Minimum order subtotal for which this shipping rate is applicable, defaults to 0.00.',
        default: 0,
      }),
    ),
    name: Type.String({ maxLength: 255, description: 'The shipping rate name.' }),
    price: Type.Number({ description: 'The shipping price - 0 is a valid value (for free).' }),
  },
  { ref: 'PriceBasedShippingRate' },
)

export type PriceBasedShippingRate = Static<typeof PriceBasedShippingRateSchema>

export const ProsaSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          accessToken: Type.String({ description: 'Access token.' }),
          entityId: Type.String({ description: 'Entity ID.' }),
        },
        { description: 'Prosa credentials object.' },
      ),
    }),
  ],
  { ref: 'Prosa', description: 'Prosa config.' },
)

export type Prosa = Static<typeof ProsaSchema>

export const RPNSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        key: Type.String({ description: 'RPN Key.' }),
        mid: Type.String({ description: 'RPN MID.' }),
      }),
    }),
  ],
  { ref: 'RPN', description: 'RPN Gateway config.' },
)

export type RPN = Static<typeof RPNSchema>

export const RapydSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        { accessKey: Type.String(), secretKey: Type.String() },
        { description: 'Rapyd credentials object.' },
      ),
    }),
  ],
  { ref: 'Rapyd', description: 'Rapyd config.' },
)

export type Rapyd = Static<typeof RapydSchema>

export const ReadyToPayAchMethodSchema = Type.Object(
  {
    feature: Type.Optional(
      Type.Union([
        Type.Union([AchPlaidFeatureSchema], {
          description:
            "The specific feature (eg. digital wallet or a processor) of this method. If method doesn't have any features – will be null.\n",
        }),
        Type.Null(),
      ]),
    ),
    filters: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'For the method to be applicable any of the following filters should match.\nIf no filters sent – no restrictions applied. This follows our standard filter format.\n',
      }),
    ),
    method: Type.Literal('ach', { description: 'The payment method.' }),
  },
  { ref: 'ReadyToPayAchMethod' },
)

export type ReadyToPayAchMethod = Static<typeof ReadyToPayAchMethodSchema>

export const ReadyToPayGenericMethodSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'For the method to be applicable any of the following filters should match.\nIf no filters sent – no restrictions applied. This follows our standard filter format.\n',
      }),
    ),
    method: AlternativePaymentMethodsSchema,
  },
  { ref: 'ReadyToPayGenericMethod' },
)

export type ReadyToPayGenericMethod = Static<typeof ReadyToPayGenericMethodSchema>

export const ReadyToPayPaymentCardMethodSchema = Type.Object(
  {
    brands: Type.Optional(
      Type.Array(PaymentCardBrandSchema, {
        minItems: 1,
        description: 'The list of supported brands.',
      }),
    ),
    feature: Type.Optional(
      Type.Union([
        Type.Union([PaymentCardDigitalWalletFeatureSchema], {
          description:
            "The specific feature (eg. digital wallet or a processor) of this method. If method doesn't have any features – will be null.\n",
        }),
        Type.Null(),
      ]),
    ),
    filters: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'For the method to be applicable any of the following filters should match.\nIf no filters sent – no restrictions applied. This follows our standard filter format.\n',
      }),
    ),
    method: Type.Literal('payment-card', { description: 'The payment method.' }),
  },
  { ref: 'ReadyToPayPaymentCardMethod' },
)

export type ReadyToPayPaymentCardMethod = Static<typeof ReadyToPayPaymentCardMethodSchema>

export const ReadyToPayMethodsSchema = Type.Array(
  Type.Union([
    ReadyToPayPaymentCardMethodSchema,
    ReadyToPayAchMethodSchema,
    ReadyToPayGenericMethodSchema,
  ]),
  {
    ref: 'ReadyToPayMethods',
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
  },
)

export type ReadyToPayMethods = Static<typeof ReadyToPayMethodsSchema>

export const RealexSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        account: Type.String({ description: 'Realex Gateway account.' }),
        merchantId: Type.String({ description: 'Realex Gateway merchant id.' }),
        rebatePassword: Type.String({ description: 'Realex Gateway rebate password.' }),
        secretKey: Type.String({ description: 'Realex Gateway secret key.' }),
      }),
    }),
  ],
  { ref: 'Realex', description: 'Realex Gateway config.' },
)

export type Realex = Static<typeof RealexSchema>

export const RealtimeSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        clientId: Type.String({ description: 'Realtime Gateway client ID.' }),
        secretWord: Type.String({ description: 'Realtime Gateway secret word.' }),
      }),
    }),
  ],
  { ref: 'Realtime', description: 'Realtime Gateway config.' },
)

export type Realtime = Static<typeof RealtimeSchema>

export const RedsysSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        merchantCode: Type.String({ description: 'Redsys Gateway merchant code.' }),
        secretCode: Type.String({ description: 'Redsys Gateway secret code.' }),
      }),
    }),
  ],
  { ref: 'Redsys', description: 'Redsys Gateway config.' },
)

export type Redsys = Static<typeof RedsysSchema>

export const ResetPasswordTokenSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    credentialId: Type.Optional(
      Type.String({ description: "Token's credential ID.", readOnly: true }),
    ),
    expiredTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Password expired time.' }),
    ),
    token: Type.Optional(
      Type.String({ description: "The token's identifier string.", readOnly: true }),
    ),
    username: Type.String({ description: "The token's username." }),
    password: Type.Unknown(),
  },
  { ref: 'ResetPasswordToken' },
)

export type ResetPasswordToken = Static<typeof ResetPasswordTokenSchema>

export const RotessaSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        { apiKey: Type.String({ description: 'Rotessa api key.' }) },
        { description: 'Rotessa credentials object.' },
      ),
      settings: Type.Object(
        {
          delay: Type.Integer({
            description: 'Rotessa Gateway time delay for them to process transaction.',
          }),
        },
        { description: 'Rotessa settings object.' },
      ),
    }),
  ],
  { ref: 'Rotessa', description: 'Rotessa config.' },
)

export type Rotessa = Static<typeof RotessaSchema>

export const SMSVoucherSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({ AppId: Type.String({ description: 'SMSVoucher AppId.' }) }),
    }),
  ],
  { ref: 'SMSVoucher', description: 'SMSVoucher Gateway config.' },
)

export type SMSVoucher = Static<typeof SMSVoucherSchema>

export const SagepaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        M_ID: Type.String({ description: 'Sagepay Gateway merchant ID.' }),
        M_KEY: Type.String({ description: 'Sagepay Gateway merchant key.' }),
      }),
    }),
  ],
  { ref: 'Sagepay', description: 'Sagepay Gateway config.' },
)

export type Sagepay = Static<typeof SagepaySchema>

export const SaltarPaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          apiKey: Type.String({ description: 'SaltarPay API key.' }),
          secretKey: Type.String({ description: 'SaltarPay secret key.' }),
        },
        { description: 'SaltarPay credentials object.' },
      ),
    }),
  ],
  { ref: 'SaltarPay', description: 'SaltarPay config.' },
)

export type SaltarPay = Static<typeof SaltarPaySchema>

export const SeamlessChexSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          publicKey: Type.String({ description: 'SeamlessChex publishable key.' }),
          secretKey: Type.String({ description: 'SeamlessChex secret key.' }),
        },
        { description: 'SeamlessChex credentials object.' },
      ),
    }),
  ],
  { ref: 'SeamlessChex', description: 'SeamlessChex config.' },
)

export type SeamlessChex = Static<typeof SeamlessChexSchema>

export const SubscriptionSchema = Type.Object(
  {
    orderType: Type.Optional(
      Type.Union([Type.Literal('subscription-order'), Type.Literal('one-time-order')], {
        description: 'Specifies the type of order, a subscription or a one-time purchase.\n',
      }),
    ),
  },
  { ref: 'Subscription' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const SearchSchema = Type.Object(
  {
    customers: Type.Optional(
      Type.Array(CustomerSchema, { description: 'List of returned customers.', readOnly: true }),
    ),
    invoices: Type.Optional(
      Type.Array(InvoiceSchema, { description: 'List of returned invoices.', readOnly: true }),
    ),
    orders: Type.Optional(
      Type.Array(SubscriptionSchema, { description: 'List of returned orders.', readOnly: true }),
    ),
    searched: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Names of searched resources, even if they returned nothing.',
        readOnly: true,
      }),
    ),
    transactions: Type.Optional(
      Type.Array(TransactionSchema, {
        description: 'List of returned transactions.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Search' },
)

export type Search = Static<typeof SearchSchema>

export const SecureTrading3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'SecureTrading3dsServers', description: 'SecureTrading 3DS Servers.' },
)

export type SecureTrading3dsServers = Static<typeof SecureTrading3dsServersSchema>

export const SecureTradingSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          password: Type.String({ description: 'SecureTrading web service password.' }),
          username: Type.String({ description: 'SecureTrading web service username.' }),
          websiteId: Type.String({ description: 'Website ID.' }),
        },
        { description: 'SecureTrading credentials object.' },
      ),
      threeDSecureServer: Type.Optional(SecureTrading3dsServersSchema),
    }),
  ],
  { ref: 'SecureTrading', description: 'SecureTrading config.' },
)

export type SecureTrading = Static<typeof SecureTradingSchema>

export const SecureTrading3dsServerSchema = SecureTrading3dsServersSchema

export type SecureTrading3dsServer = Static<typeof SecureTrading3dsServerSchema>

export const SecurionPay3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'SecurionPay3dsServers', description: 'SecurionPay 3DS Servers.' },
)

export type SecurionPay3dsServers = Static<typeof SecurionPay3dsServersSchema>

export const SecurionPaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        { secretApiKey: Type.String() },
        { description: 'SecurionPay credentials object.' },
      ),
      threeDSecureServer: Type.Optional(SecurionPay3dsServersSchema),
    }),
  ],
  { ref: 'SecurionPay', description: 'SecurionPay config.' },
)

export type SecurionPay = Static<typeof SecurionPaySchema>

export const ShippingZoneSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    countries: Type.Optional(
      Type.Array(Type.String({ pattern: '^[A-Z]{2}$', description: 'Country ISO Alpha-2 code.' }), {
        description:
          'Countries covered by the shipping zone. A country can only belong to one shipping zone (no overlapping).\nThis property can be empty or null to create a default shipping zone for countries that were not specified in other zones.\n',
      }),
    ),
    createdTime: Type.Optional(ServerTimestampSchema),
    id: Type.Optional(ResourceIdSchema),
    isDefault: Type.Optional(
      Type.Any({ description: 'Is this Shipping Zone default.', readOnly: true }),
    ),
    name: Type.String({ maxLength: 255, description: 'The shipping zone name.' }),
    rates: Type.Optional(
      Type.Array(PriceBasedShippingRateSchema, {
        description: 'Price-based shipping rate instructions.',
      }),
    ),
    updatedTime: Type.Optional(ServerTimestampSchema),
  },
  { ref: 'ShippingZone' },
)

export type ShippingZone = Static<typeof ShippingZoneSchema>

export const SkrillSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          accountEmail: Type.String({
            description: 'Email address of your Skrill merchant account.',
          }),
          mqiPassword: Type.Optional(
            Type.String({ description: 'Password used during MQI/API requests.' }),
          ),
          secretWord: Type.String({
            description: 'Secret word used for MD5 signature verifications.',
          }),
        },
        { description: 'Skrill credentials object.' },
      ),
    }),
  ],
  { ref: 'Skrill', description: 'Skrill config.' },
)

export type Skrill = Static<typeof SkrillSchema>

export const SmartInvoice3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'SmartInvoice3dsServers', description: 'SmartInvoice 3DS Servers.' },
)

export type SmartInvoice3dsServers = Static<typeof SmartInvoice3dsServersSchema>

export const SmartInvoiceSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          applicationId: Type.String({ description: 'SmartInvoice application UID.' }),
          merchantId: Type.String({ description: 'SmartInvoice merchant account UID.' }),
        },
        { description: 'SmartInvoice credentials object.' },
      ),
      threeDSecureServer: Type.Optional(SmartInvoice3dsServersSchema),
    }),
  ],
  { ref: 'SmartInvoice', description: 'SmartInvoice config.' },
)

export type SmartInvoice = Static<typeof SmartInvoiceSchema>

export const SmartInvoice3dsServerSchema = SmartInvoice3dsServersSchema

export type SmartInvoice3dsServer = Static<typeof SmartInvoice3dsServerSchema>

export const SofortSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          configKey: Type.String({ description: 'Sofort configuration key.' }),
          nuaPayAccountId: Type.Optional(
            Type.String({ description: 'NuaPay account ID for reconciliation.' }),
          ),
          nuaPayApiKey: Type.Optional(
            Type.String({ description: 'NuaPay API Key for reconciliation.' }),
          ),
        },
        { description: 'Sofort credentials object.' },
      ),
    }),
  ],
  { ref: 'Sofort', description: 'Sofort config.' },
)

export type Sofort = Static<typeof SofortSchema>

export const SparkPaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          secretKey: Type.String({ description: 'SparkPay secret key.' }),
          shopId: Type.String({ description: 'SparkPay shop ID.' }),
        },
        { description: 'SparkPay credentials object.' },
      ),
    }),
  ],
  { ref: 'SparkPay', description: 'SparkPay config.' },
)

export type SparkPay = Static<typeof SparkPaySchema>

export const StaticGatewaySchema = Type.Intersect([GatewayAccountSchema, Type.Object({})], {
  ref: 'StaticGateway',
  description: 'StaticGateway Gateway config.',
})

export type StaticGateway = Static<typeof StaticGatewaySchema>

export const Stripe3dsServersSchema = Type.Object(
  { name: Type.Optional(ThreeDSecureServerNameSchema) },
  { ref: 'Stripe3dsServers', description: 'Stripe 3DS Servers.' },
)

export type Stripe3dsServers = Static<typeof Stripe3dsServersSchema>

export const StripeSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      settings: Type.Object(
        {
          enforceOffSession: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, `off_session` param will always be `true` in Stripe requests.',
              default: false,
            }),
          ),
          redirectUrl: Type.String({
            description:
              'The URL where the user will be redirected after authorizing the account on Stripe.',
          }),
          usePaymentIntents: Type.Optional(
            Type.Boolean({
              description:
                'If `true` the `PaymentIntents` API will be used instead of `Charges` API.',
              default: false,
            }),
          ),
        },
        { description: 'Stripe settings object.' },
      ),
      threeDSecureServer: Type.Optional(Stripe3dsServersSchema),
    }),
  ],
  { ref: 'Stripe', description: 'Stripe Gateway config.' },
)

export type Stripe = Static<typeof StripeSchema>

export const Stripe3dsServerSchema = Type.Intersect(
  [
    Stripe3dsServersSchema,
    Type.Object({
      enforceThreeDSecure: Type.Optional(
        Type.Boolean({
          description:
            'If true, Stripe will attempt to perform 3D Secure\nand overrides any [dynamic 3D Secure Radar rules](https://stripe.com/docs/radar/rules#request-3ds).\n',
        }),
      ),
    }),
  ],
  { ref: 'Stripe3dsServer', description: 'Stripe Integrated.' },
)

export type Stripe3dsServer = Static<typeof Stripe3dsServerSchema>

export const SubscriptionCancellationSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    appliedInvoiceId: Type.Optional(ResourceIdSchema),
    canceledBy: Type.Optional(
      Type.Union([Type.Literal('merchant'), Type.Literal('customer')], {
        description: 'Who did the cancellation.',
        default: 'customer',
      }),
    ),
    canceledTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The cancellation time (when the status is confirmed which is by default unless specified "draft").',
        readOnly: true,
      }),
    ),
    churnTime: Type.String({
      format: 'date-time',
      description: 'The time when the subscription will be deactivated.',
    }),
    createdTime: Type.Optional(ServerTimestampSchema),
    description: Type.Optional(
      Type.String({ maxLength: 255, description: 'Cancel reason description in free form.' }),
    ),
    id: Type.Optional(ResourceIdSchema),
    lineItemSubtotal: Type.Optional(
      Type.Number({
        description:
          "Subtotal of the line items which will be added after the subscription's cancellation.",
        examples: [49.95],
        readOnly: true,
      }),
    ),
    lineItems: Type.Optional(UpcomingInvoiceItemCollectionSchema),
    prorated: Type.Optional(
      Type.Boolean({
        description:
          "Defines if the customer gets a pro-rata credit for the time remaining between `churnTime` and\nsubscription's next renewal time.\n",
        default: false,
      }),
    ),
    proratedInvoiceId: Type.Optional(ResourceIdSchema),
    reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('did-not-use'),
          Type.Literal('did-not-want'),
          Type.Literal('missing-features'),
          Type.Literal('bugs-or-problems'),
          Type.Literal('do-not-remember'),
          Type.Literal('risk-warning'),
          Type.Literal('contract-expired'),
          Type.Literal('too-expensive'),
          Type.Literal('other'),
          Type.Literal('billing-failure'),
        ],
        { description: 'Cancellation reason.', default: 'other' },
      ),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('draft'),
          Type.Literal('confirmed'),
          Type.Literal('completed'),
          Type.Literal('revoked'),
        ],
        {
          description:
            '"draft" defines that the cancellation isn\'t applied on an invoice and subscription but\ncan be inspected to see the charge.\n"confirmed" will set a subscription to be canceled when the `churnTime` is reached.\n"completed" is a read-only status which is set by the system when the churnTime is reached.\nThe cancellation may not be changed or deleted when the status is "completed".\n',
          default: 'confirmed',
        },
      ),
    ),
    subscriptionId: ResourceIdSchema,
  },
  { ref: 'SubscriptionCancellation' },
)

export type SubscriptionCancellation = Static<typeof SubscriptionCancellationSchema>

export const SubscriptionCancellationStateSchema = Type.Object(
  {
    cancelCategory: Type.Optional(
      Type.Union(
        [
          Type.Literal('billing-failure'),
          Type.Literal('did-not-use'),
          Type.Literal('did-not-want'),
          Type.Literal('missing-features'),
          Type.Literal('bugs-or-problems'),
          Type.Literal('do-not-remember'),
          Type.Literal('risk-warning'),
          Type.Literal('contract-expired'),
          Type.Literal('too-expensive'),
          Type.Literal('never-started'),
          Type.Literal('switched-plan'),
          Type.Literal('other'),
        ],
        { description: 'Cancel category.', readOnly: true },
      ),
    ),
    cancelDescription: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'Cancel reason description in free form.',
        readOnly: true,
      }),
    ),
    canceledBy: Type.Optional(
      Type.Union([Type.Literal('merchant'), Type.Literal('customer'), Type.Literal('rebilly')], {
        description: 'Canceled by.',
        readOnly: true,
      }),
    ),
    canceledTime: Type.Optional(ServerTimestampSchema),
  },
  { ref: 'SubscriptionCancellationState' },
)

export type SubscriptionCancellationState = Static<typeof SubscriptionCancellationStateSchema>

export const SubscriptionChangeSchema = Type.Object(
  {
    effectiveTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date from which the renewal time (for `reset` operations) and proration calculations are made.  If omitted, it will default to the current time.',
      }),
    ),
    items: Type.Array(
      Type.Object(
        {
          plan: FlexiblePlanSchema,
          quantity: Type.Integer({
            description: 'Number of units of the product on the given plan.',
          }),
        },
        {
          description:
            'A new set of items for the subscription. To remove an item, you include the items array without the items you wish to remove.',
        },
      ),
      { minItems: 1 },
    ),
    keepTrial: Type.Optional(
      Type.Boolean({
        description:
          "If set to true and the subscription order has an active trial, it will use that trial further. Works with 'retain' renewalPolicy only.",
        default: false,
      }),
    ),
    preview: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, it will not change the subscription.  It allows for a way to preview the changes that would be made to a subscription.',
        default: false,
      }),
    ),
    prorated: Type.Boolean({
      description:
        'Whether or not to give a pro rata credit for the amount of time remaining between the `effectiveTime` and the end of the current period.\nIn addition, if the `renewalTime` is retained (by setting the `renewalPolicy` to `retain`), then a pro rata debit will occur as well,\nfor the amount between the `effectiveTime` and the `renewalTime` as a percentage of the normal period size.\n',
    }),
    renewalPolicy: Type.Union([Type.Literal('reset'), Type.Literal('retain')], {
      description:
        'The value determines whether the subscription retains its current `renewalTime` or resets it to a newly calculated `renewalTime`.',
    }),
  },
  { ref: 'SubscriptionChange' },
)

export type SubscriptionChange = Static<typeof SubscriptionChangeSchema>

export const SubscriptionInvoiceSchema = Type.Object(
  { transactionId: Type.Optional(ResourceIdSchema) },
  { ref: 'SubscriptionInvoice' },
)

export type SubscriptionInvoice = Static<typeof SubscriptionInvoiceSchema>

export const SubscriptionOrderSchema = Type.Intersect(
  [
    CommonSubscriptionOrderSchema,
    Type.Object({
      customerId: Type.Optional(ResourceIdSchema),
      renewalReminderNumber: Type.Optional(
        Type.Integer({
          description: 'Number of renewal reminder events triggered.',
          readOnly: true,
        }),
      ),
      renewalReminderTime: Type.Optional(Type.Union([ServerTimestampSchema, Type.Null()])),
      trialReminderNumber: Type.Optional(
        Type.Integer({
          description: 'Number of renewal reminder events triggered.',
          readOnly: true,
        }),
      ),
      trialReminderTime: Type.Optional(Type.Union([ServerTimestampSchema, Type.Null()])),
    }),
    SubscriptionCancellationStateSchema,
    SubscriptionMetadataSchema,
  ],
  { ref: 'SubscriptionOrder' },
)

export type SubscriptionOrder = Static<typeof SubscriptionOrderSchema>

export const SubscriptionReactivationSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    cancellationId: Type.Optional(ResourceIdSchema),
    createdTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time of resource creation (when it is posted).',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ maxLength: 255, description: 'Reactivation reason description in free form.' }),
    ),
    effectiveTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date from which the service period would start, unless the subscription is canceled but still active.\nIn case the susbcription is still active, the subscription will continue the current service period.\nIf omitted, it will default to the current time.\n',
      }),
    ),
    id: Type.Optional(ResourceIdSchema),
    renewalTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time of the next subscription renewal. If omitted then it is computed from the effective time.\nIf the subscription is canceled but active it is ignored, so the next renewal will happen as scheduled.\n',
      }),
    ),
    subscriptionId: ResourceIdSchema,
  },
  { ref: 'SubscriptionReactivation' },
)

export type SubscriptionReactivation = Static<typeof SubscriptionReactivationSchema>

export const TWINTSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          cashRegisterId: Type.String({ description: 'Cash register ID.' }),
          keyPassphrase: Type.String({ description: "TWINT key's passphrase." }),
          privateKey: Type.String({ description: 'TWINT private key.' }),
          publicKey: Type.String({ description: 'TWINT public key.' }),
          storeUuid: Type.String({ description: 'TWINT store UUID.' }),
        },
        { description: 'TWINT credentials object.' },
      ),
      settings: Type.Object(
        { cashRegisterType: Type.String({ description: 'TWINT cash register type.' }) },
        { description: 'TWINT settings object.' },
      ),
    }),
  ],
  { ref: 'TWINT', description: 'TWINT config.' },
)

export type TWINT = Static<typeof TWINTSchema>

export const TestProcessor3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'TestProcessor3dsServers', description: 'TestProcessor3dsServers 3DS Servers.' },
)

export type TestProcessor3dsServers = Static<typeof TestProcessor3dsServersSchema>

export const TestProcessorSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({ threeDSecureServer: Type.Optional(TestProcessor3dsServersSchema) }),
  ],
  { ref: 'TestProcessor', description: 'TestProcessor Gateway config.' },
)

export type TestProcessor = Static<typeof TestProcessorSchema>

export const TestProcessor3dsServerSchema = TestProcessor3dsServersSchema

export type TestProcessor3dsServer = Static<typeof TestProcessor3dsServerSchema>

export const ThreeDSecureSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    amount: Type.Number({ description: 'Transaction amount.' }),
    cavv: Type.Optional(
      Type.String({
        description: 'The 3D Secure entry cardholder authentication verification value.',
      }),
    ),
    createdTime: Type.Optional(ServerTimestampSchema),
    currency: CurrencyCodeSchema,
    customerId: ResourceIdSchema,
    eci: Type.Optional(
      Type.Integer({ description: 'The 3D Secure entry electronic commerce indicator.' }),
    ),
    enrolled: Type.Union([Type.Literal('Y'), Type.Literal('N'), Type.Literal('U')], {
      description: 'Is the cardholder enrolled in 3DSecure.',
    }),
    enrollmentEci: Type.String({ description: 'The 3D Secure entry enrollment eci.' }),
    gatewayAccountId: ResourceIdSchema,
    id: Type.Optional(ResourceIdSchema),
    payerAuthResponseStatus: Type.Optional(
      Type.Union([Type.Literal('Y'), Type.Literal('N'), Type.Literal('U'), Type.Literal('A')], {
        description: 'The 3D Secure entry Auth Response Status.',
      }),
    ),
    paymentCardId: ResourceIdSchema,
    signatureVerification: Type.Optional(
      Type.Union([Type.Literal('Y'), Type.Literal('N')], {
        description: 'If signature was verified.',
      }),
    ),
    websiteId: ResourceIdSchema,
    xid: Type.Optional(Type.String({ description: 'The 3D Secure entry transaction Id.' })),
  },
  { ref: 'ThreeDSecure' },
)

export type ThreeDSecure = Static<typeof ThreeDSecureSchema>

export const WorldlineAtosFrankfurt3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'WorldlineAtosFrankfurt3dsServers', description: 'WorldlineAtosFrankfurt 3DS Servers.' },
)

export type WorldlineAtosFrankfurt3dsServers = Static<typeof WorldlineAtosFrankfurt3dsServersSchema>

export const ThreeDSecureIO3dsServerSchema = Type.Intersect(
  [
    WorldlineAtosFrankfurt3dsServersSchema,
    TestProcessor3dsServersSchema,
    EMS3dsServersSchema,
    Type.Object({
      merchantAcquirerBinMastercard: Type.String({
        minLength: 6,
        maxLength: 11,
        description: 'Mastercard Acquirer BIN.',
      }),
      merchantAcquirerBinVisa: Type.String({
        minLength: 6,
        maxLength: 11,
        description: 'Visa Acquirer BIN.',
      }),
      merchantCountry: Type.String({
        maxLength: 2,
        description: 'Merchant Country ISO Alpha-2 Code.',
        examples: ['US'],
      }),
      merchantId: Type.String({ maxLength: 35, description: 'Merchant Id.' }),
      merchantName: Type.String({ maxLength: 40, description: 'Merchant Name.' }),
      merchantUrl: Type.String({ maxLength: 2048, description: 'Merchant URL.' }),
      transactionType: Type.Optional(
        Type.Union(
          [
            Type.Literal('01'),
            Type.Literal('03'),
            Type.Literal('10'),
            Type.Literal('11'),
            Type.Literal('28'),
          ],
          {
            description:
              '01 - Goods/Service Purchase\n03 - Check Acceptance\n10 - Account Funding\n11 - Quasi-Cash Transaction\n28 - Prepaid Activation and Load\n\nIdentifies the type of transaction being authenticated.\n',
          },
        ),
      ),
      v1: Type.Optional(
        Type.Boolean({
          description:
            'Value determines if requests can use version 1 of 3DS.\nIn case both v1 and v2 are enabled it will prefer v2.\nIf v2 is not supported for the issuer, it will coalesce to v1.\n',
        }),
      ),
      v2: Type.Optional(
        Type.Boolean({
          description:
            'Value determines if requests will attempt version 2 of 3DS.\nIn case both v1 and v2 are enabled it will prefer v2.\nIf v2 is not supported for the issuer, it will coalesce to v1.\n',
        }),
      ),
    }),
  ],
  { ref: 'ThreeDSecureIO3dsServer', description: 'ThreeDSecureIO3dsServer.' },
)

export type ThreeDSecureIO3dsServer = Static<typeof ThreeDSecureIO3dsServerSchema>

export const TimeIso8601ExtendedSchema = Type.String({
  ref: 'TimeIso8601Extended',
  pattern:
    '^(([01][0-9]|2[0-3]):([0-5][0-9])(?::([0-5][0-9]))?)((?:[+-](?:0[0-9]|1[12])(?::?[0-5][0-9])?)|Z)?$',
  description: 'Extended ISO-8601 format of time.',
})

export type TimeIso8601Extended = Static<typeof TimeIso8601ExtendedSchema>

export const ToditoCashSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        { apiKey: Type.String({ description: 'ToditoCash API key.' }) },
        { description: 'ToditoCash credentials object.' },
      ),
    }),
  ],
  { ref: 'ToditoCash', description: 'ToditoCash config.' },
)

export type ToditoCash = Static<typeof ToditoCashSchema>

export const TransactionQuerySchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Number({ description: "The transaction's amount.", readOnly: true }),
    ),
    currency: Type.Optional(CurrencyCodeSchema),
    result: Type.Optional(
      Type.Union(
        [
          Type.Literal('abandoned'),
          Type.Literal('approved'),
          Type.Literal('canceled'),
          Type.Literal('declined'),
          Type.Literal('unknown'),
        ],
        { description: 'Transaction result.', readOnly: true },
      ),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('completed'),
          Type.Literal('conn-error'),
          Type.Literal('disputed'),
          Type.Literal('never-sent'),
          Type.Literal('offsite'),
          Type.Literal('partially-refunded'),
          Type.Literal('pending'),
          Type.Literal('refunded'),
          Type.Literal('sending'),
          Type.Literal('suspended'),
          Type.Literal('timeout'),
          Type.Literal('voided'),
          Type.Literal('waiting-approval'),
          Type.Literal('waiting-capture'),
          Type.Literal('waiting-gateway'),
          Type.Literal('waiting-refund'),
        ],
        { description: 'Transaction status.', readOnly: true },
      ),
    ),
  },
  { ref: 'TransactionQuery' },
)

export type TransactionQuery = Static<typeof TransactionQuerySchema>

export const TransactionRefundSchema = Type.Object(
  { amount: Type.Number({ description: 'Refund amount.' }) },
  { ref: 'TransactionRefund' },
)

export type TransactionRefund = Static<typeof TransactionRefundSchema>

export const TransactionRequestSchema = Type.Intersect(
  [
    CommonTransactionRequestSchema,
    Type.Any(),
    Type.Object({
      type: Type.Optional(
        Type.Union(
          [Type.Literal('3ds-authentication'), Type.Literal('sale'), Type.Literal('authorize')],
          {
            description:
              'The type of transaction requested.\nYou should always include the type within your API request.\nThis supports a limited subset of Transaction types.  To refund or void, use the refund endpoint.\nTo `capture` use the `sale` type. If any existing `authorize` transactions are eligible, then they will be captured and the `sale` will be converted to a `capture` type.\n',
          },
        ),
      ),
    }),
  ],
  { ref: 'TransactionRequest' },
)

export type TransactionRequest = Static<typeof TransactionRequestSchema>

export const TransactionTimelineSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    extraData: Type.Optional(TimelineExtraDataSchema),
    id: Type.Optional(ResourceIdSchema),
    message: Type.Optional(
      Type.String({ description: 'The message that describes the message details.' }),
    ),
    occurredTime: Type.Optional(ServerTimestampSchema),
    triggeredBy: Type.Optional(
      Type.Union([Type.Literal('rebilly'), Type.Literal('app'), Type.Literal('direct-api')], {
        description: 'Shows who or what triggered the Timeline message.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('amount-adjusted'),
          Type.Literal('blocklist-matched'),
          Type.Literal('bump-offer-accepted'),
          Type.Literal('bump-offer-presented'),
          Type.Literal('bump-offer-rejected'),
          Type.Literal('customer-redirected-offsite'),
          Type.Literal('customer-returned'),
          Type.Literal('dcc-offer-accepted'),
          Type.Literal('dcc-offer-forced'),
          Type.Literal('dcc-offer-presented'),
          Type.Literal('dcc-offer-rejected'),
          Type.Literal('dispute-changed'),
          Type.Literal('dispute-created'),
          Type.Literal('dispute-forfeited'),
          Type.Literal('dispute-lost'),
          Type.Literal('dispute-responded'),
          Type.Literal('dispute-won'),
          Type.Literal('gateway-connection-failed'),
          Type.Literal('gateway-connection-timed-out'),
          Type.Literal('gateway-response-received'),
          Type.Literal('risk-score-changed'),
          Type.Literal('timeline-comment-created'),
          Type.Literal('transaction-abandoned'),
          Type.Literal('transaction-amount-discrepancy-found'),
          Type.Literal('transaction-approved'),
          Type.Literal('transaction-canceled'),
          Type.Literal('transaction-capture-delayed'),
          Type.Literal('transaction-captured'),
          Type.Literal('transaction-declined'),
          Type.Literal('transaction-discrepancy-found'),
          Type.Literal('transaction-initiated'),
          Type.Literal('transaction-reconciled'),
          Type.Literal('transaction-refunded'),
          Type.Literal('transaction-retried'),
          Type.Literal('transaction-rules-processed'),
          Type.Literal('transaction-scheduled-time-changed'),
          Type.Literal('transaction-timeout-resolved'),
          Type.Literal('transaction-voided'),
          Type.Literal('transaction-waiting-gateway'),
          Type.Literal('transaction-queried'),
          Type.Literal('transaction-updated'),
        ],
        { description: 'Timeline message type.', readOnly: true },
      ),
    ),
  },
  { ref: 'TransactionTimeline' },
)

export type TransactionTimeline = Static<typeof TransactionTimelineSchema>

export const TransactionUpdateSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'The transaction amount.' })),
    currency: Type.Optional(CurrencyCodeSchema),
    result: Type.Union(
      [
        Type.Literal('abandoned'),
        Type.Literal('approved'),
        Type.Literal('canceled'),
        Type.Literal('declined'),
      ],
      { description: 'Transaction result.' },
    ),
  },
  {
    ref: 'TransactionUpdate',
    description:
      'Update a Transaction manually to completed status with given result with optional currency and amount.',
  },
)

export type TransactionUpdate = Static<typeof TransactionUpdateSchema>

export const TrustPaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        { accessToken: Type.String(), entityId: Type.String() },
        { description: 'TrustPay credentials object.' },
      ),
    }),
  ],
  { ref: 'TrustPay', description: 'TrustPay config.' },
)

export type TrustPay = Static<typeof TrustPaySchema>

export const TrustlySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          password: Type.String({ description: 'Trustly password.' }),
          privateKey: Type.String({ description: 'Trustly private key.' }),
          publicKey: Type.String({ description: 'Trustly public key.' }),
          username: Type.Optional(Type.String({ description: 'Trustly username.' })),
          usernmae: Type.Unknown(),
        },
        { description: 'Trustly credentials object.' },
      ),
    }),
  ],
  { ref: 'Trustly', description: 'Trustly config.' },
)

export type Trustly = Static<typeof TrustlySchema>

export const TrustsPaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        { gatewayNo: Type.String(), merchantNo: Type.String(), signkey: Type.String() },
        { description: 'TrustsPay credentials object.' },
      ),
    }),
  ],
  { ref: 'TrustsPay', description: 'TrustsPay config.' },
)

export type TrustsPay = Static<typeof TrustsPaySchema>

export const UPayCardSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        key: Type.String({ description: 'merchant key.' }),
        receiver_account: Type.String({ description: 'merchant receiver account.' }),
        secret: Type.String({ description: 'merchant secret.' }),
      }),
      settings: Type.Optional(
        Type.Object(
          { tolerancePercentage: AmountAdjustmentToleranceSchema },
          { description: 'UpayCard settings object.' },
        ),
      ),
    }),
  ],
  { ref: 'UPayCard', description: 'UPayCard Gateway config.' },
)

export type UPayCard = Static<typeof UPayCardSchema>

export const USAePaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        pin: Type.String({ description: 'USAePay Gateway pin.' }),
        sourceKey: Type.String({ description: 'USAePay Gateway source key.' }),
      }),
    }),
  ],
  { ref: 'USAePay', description: 'USAePay Gateway config.' },
)

export type USAePay = Static<typeof USAePaySchema>

export const VCreditosSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          publicKey: Type.String({ description: 'VCreditos API public key.' }),
          secretKey: Type.String({ description: 'VCreditos API secret key.' }),
        },
        { description: 'VCreditos credentials object.' },
      ),
    }),
  ],
  { ref: 'VCreditos', description: 'VCreditos config.' },
)

export type VCreditos = Static<typeof VCreditosSchema>

export const VantivLitleSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        merchantId: Type.String({ description: 'VantivLitle Gateway merchant ID.' }),
        password: Type.String({ description: 'VantivLitle Gateway password.' }),
        username: Type.String({ description: 'VantivLitle Gateway username.' }),
      }),
      threeDSecureServer: Type.Optional(VantivLitle3dsServersSchema),
    }),
  ],
  { ref: 'VantivLitle', description: 'VantivLitle Gateway config.' },
)

export type VantivLitle = Static<typeof VantivLitleSchema>

export const Wallet88Schema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          password: Type.String({ description: 'Wallet88 API password.' }),
          username: Type.String({ description: 'Wallet88 API user.' }),
        },
        { description: 'Wallet88 credentials object.' },
      ),
    }),
  ],
  { ref: 'Wallet88', description: 'Wallet88 config.' },
)

export type Wallet88 = Static<typeof Wallet88Schema>

export const WalpaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        merchantName: Type.String({ description: 'Walpay Gateway merchant name.' }),
        merchantPin: Type.String({ description: 'Walpay Gateway merchant pin.' }),
      }),
      threeDSecureServer: Type.Optional(Walpay3dsServersSchema),
    }),
  ],
  { ref: 'Walpay', description: 'Walpay Gateway config.' },
)

export type Walpay = Static<typeof WalpaySchema>

export const Wirecard3dsServersSchema = Type.Object(
  { name: ThreeDSecureServerNameSchema },
  { ref: 'Wirecard3dsServers', description: 'Wirecard 3DS Servers.' },
)

export type Wirecard3dsServers = Static<typeof Wirecard3dsServersSchema>

export const WirecardSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        businessSignature: Type.String({
          description: 'Wirecard Gateway merchant business case signature.',
        }),
        delay: Type.Integer({ description: 'Wirecard Gateway delay.' }),
        merchantPassword: Type.String({ description: 'Wirecard Gateway merchant password.' }),
        merchantUsername: Type.String({ description: 'Wirecard Gateway merchant username.' }),
        sftpPrivateKey: Type.Optional(Type.String({ description: 'Wirecard sftp private key.' })),
        sftpUsername: Type.Optional(Type.String({ description: 'Wirecard sftp username.' })),
      }),
      threeDSecureServer: Type.Optional(Wirecard3dsServersSchema),
    }),
  ],
  { ref: 'Wirecard', description: 'Wirecard Gateway config.' },
)

export type Wirecard = Static<typeof WirecardSchema>

export const Wirecard3dsServerSchema = Wirecard3dsServersSchema

export type Wirecard3dsServer = Static<typeof Wirecard3dsServerSchema>

export const WorldlineAtosFrankfurtSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          acquiringInstitutionIdentificationCode: Type.String({
            description: 'Acquiring Institution Identification Code.',
          }),
          cardAcceptorIdCode: Type.String({ description: 'Card Acceptor ID Code.' }),
        },
        { description: 'WorldlineAtosFrankfurt credentials.' },
      ),
      settings: Type.Object(
        {
          cardAcceptorCountryCode: Type.String({ description: 'Card Acceptor Country Code.' }),
          cardAcceptorLocation: Type.String({ description: 'Card Acceptor Location.' }),
          cardAcceptorName: Type.String({ description: 'Card Acceptor Name.' }),
        },
        { description: 'WorldlineAtosFrankfurt settings.' },
      ),
      threeDSecureServer: Type.Optional(WorldlineAtosFrankfurt3dsServersSchema),
    }),
  ],
  { ref: 'WorldlineAtosFrankfurt', description: 'WorldlineAtosFrankfurt Gateway config.' },
)

export type WorldlineAtosFrankfurt = Static<typeof WorldlineAtosFrankfurtSchema>

export const WorldpaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        merchantCode: Type.String({ description: 'Worldpay Gateway merchant code.' }),
        merchantPassword: Type.String({ description: 'Worldpay Gateway merchant password.' }),
        payoutMerchantCode: Type.Optional(
          Type.String({ description: 'Optional alternate merchant code for payouts.' }),
        ),
        payoutMerchantPassword: Type.Optional(
          Type.String({ description: 'Optional alternate merchant password for payouts.' }),
        ),
      }),
      settings: Type.Optional(
        Type.Object({
          delay: Type.Optional(
            Type.Integer({ minimum: 0, description: 'Auto Capture delay (in hours).', default: 0 }),
          ),
          enableStoredCredentials: Type.Optional(
            Type.Boolean({ description: 'True to enable Stored Credentials.', default: false }),
          ),
          merchantInitiatedReason: Type.Optional(
            Type.Union(
              [
                Type.Literal('UNSCHEDULED'),
                Type.Literal('RECURRING'),
                Type.Literal('INSTALMENT'),
                Type.Literal('REAUTH'),
                Type.Literal('DELAYED'),
                Type.Literal('INCREMENTAL'),
                Type.Literal('RESUBMISSION'),
                Type.Literal('NOSHOW'),
              ],
              {
                description:
                  'The value of merchantInitiatedReason to send with merchant-initiated transactions.',
                default: 'UNSCHEDULED',
              },
            ),
          ),
        }),
      ),
      threeDSecureServer: Type.Optional(Worldpay3dsServersSchema),
    }),
  ],
  { ref: 'Worldpay', description: 'Worldpay Gateway config.' },
)

export type Worldpay = Static<typeof WorldpaySchema>

export const XPaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        { encryptionKey: Type.String(), merchantId: Type.String() },
        { description: 'XPay credentials object.' },
      ),
    }),
  ],
  { ref: 'XPay', description: 'XPay config.' },
)

export type XPay = Static<typeof XPaySchema>

export const ZimplerSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          apiKey: Type.String({ description: 'Zimpler API key.' }),
          merchantId: Type.String({ description: 'Zimpler merchant id.' }),
        },
        { description: 'Zimpler credentials object.' },
      ),
    }),
  ],
  { ref: 'Zimpler', description: 'Zimpler config.' },
)

export type Zimpler = Static<typeof ZimplerSchema>

export const ZotapaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        endpointId: Type.String({ description: "Zotapay's endpoint ID." }),
        merchantId: Type.String({ description: "Zotapay's merchant ID." }),
        merchantSecretKey: Type.String({ description: "Zotapay's merchant secret key." }),
      }),
    }),
  ],
  { ref: 'Zotapay', description: 'Zotapay Gateway config.' },
)

export type Zotapay = Static<typeof ZotapaySchema>

export const AutoSchema = CommonScheduleInstructionSchema

export type Auto = Static<typeof AutoSchema>

export const DLocalSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        secretKey: Type.String(),
        xLogin: Type.String(),
        xTransKey: Type.String(),
      }),
      settings: Type.Optional(
        Type.Object(
          {
            createInstallmentPlan: Type.Optional(
              Type.Boolean({
                description: 'Create installment plan and use it for payment.',
                default: false,
              }),
            ),
          },
          { description: 'dLocal settings object.' },
        ),
      ),
    }),
  ],
  { ref: 'dLocal', description: 'dLocal config.' },
)

export type DLocal = Static<typeof DLocalSchema>

export const DateIntervalSchema = Type.Intersect(
  [
    CommonScheduleInstructionSchema,
    CustomEventScheduleInstructionSchema,
    InvoiceRetryScheduleInstructionSchema,
    Type.Object({
      duration: Type.Integer({ minimum: 1, description: 'The number of the units.' }),
      unit: Type.Union([TimeUnitSchema, TimePluralUnitSchema]),
    }),
  ],
  { ref: 'date-interval' },
)

export type DateInterval = Static<typeof DateIntervalSchema>

export const DayOfMonthSchema = Type.Intersect(
  [
    CommonScheduleInstructionSchema,
    CustomEventScheduleInstructionSchema,
    ServicePeriodAnchorInstructionSchema,
    InvoiceRetryScheduleInstructionSchema,
    Type.Object({
      day: Type.Integer({
        minimum: 1,
        maximum: 31,
        description:
          'The day of the month when event will be scheduled.\nBe aware if the month has less days,\nthe last day of the month will be selected.\n',
      }),
      time: Type.Optional(TimeIso8601ExtendedSchema),
    }),
  ],
  { ref: 'day-of-month' },
)

export type DayOfMonth = Static<typeof DayOfMonthSchema>

export const DayOfWeekSchema = Type.Intersect(
  [
    CommonScheduleInstructionSchema,
    CustomEventScheduleInstructionSchema,
    ServicePeriodAnchorInstructionSchema,
    InvoiceRetryScheduleInstructionSchema,
    Type.Object({
      day: DayOfWeekLongSchema,
      time: Type.Optional(TimeIso8601ExtendedSchema),
      week: Type.Optional(
        Type.Union(
          [Type.Literal('next'), Type.Literal('first-in-month'), Type.Literal('last-in-month')],
          { default: 'next' },
        ),
      ),
    }),
  ],
  { ref: 'day-of-week' },
)

export type DayOfWeek = Static<typeof DayOfWeekSchema>

export const Discount2Schema = Type.Intersect(
  [
    AmountAdjustmentSchema,
    Type.Object({
      type: Type.Union([Type.Literal('percent'), Type.Literal('fixed')], {
        description: 'The payment amount discount type.',
      }),
      value: Type.Number({ description: 'The payment amount discount.' }),
    }),
  ],
  { ref: 'discount' },
)

export type Discount2 = Static<typeof Discount2Schema>

export const DiscountsPerRedemptionSchema = Type.Intersect(
  [
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    Type.Object({ quantity: Type.Integer({ description: 'Restriction quantity.' }) }),
  ],
  { ref: 'discounts-per-redemption', description: 'discounts-per-redemption restrictions.' },
)

export type DiscountsPerRedemption = Static<typeof DiscountsPerRedemptionSchema>

export const EMerchantPaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        apiKey: Type.Optional(Type.String({ description: 'eMerchantPay Gateway api key.' })),
        clientId: Type.Optional(Type.String({ description: 'eMerchantPay Gateway client ID.' })),
        password: Type.Optional(
          Type.String({ description: 'eMerchantPay password for Genesis platform.' }),
        ),
        token: Type.Optional(
          Type.String({ description: 'eMerchantPay token for Genesis platform.' }),
        ),
        username: Type.Optional(
          Type.String({ description: 'eMerchantPay username for Genesis platform.' }),
        ),
      }),
      settings: Type.Optional(
        Type.Object(
          {
            platform: Type.Optional(
              Type.Union([Type.Literal('IPG'), Type.Literal('Genesis')], {
                description: 'eMerchantPay platform to process payment.',
                default: 'IPG',
              }),
            ),
          },
          { description: 'eMerchantPay settings object.' },
        ),
      ),
      threeDSecureServer: Type.Optional(EMerchantPay3dsServersSchema),
    }),
  ],
  { ref: 'eMerchantPay', description: 'eMerchantPay Gateway config.' },
)

export type EMerchantPay = Static<typeof EMerchantPaySchema>

export const EMerchantPay3dsServerSchema = EMerchantPay3dsServersSchema

export type EMerchantPay3dsServer = Static<typeof EMerchantPay3dsServerSchema>

export const EZeeWalletSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          apiPassword: Type.String({ description: 'eZeeWallet API password.' }),
          apiUsername: Type.String({ description: 'eZeeWallet API username.' }),
        },
        { description: 'eZeeWallet credentials object.' },
      ),
    }),
  ],
  { ref: 'eZeeWallet', description: 'eZeeWallet config.' },
)

export type EZeeWallet = Static<typeof EZeeWalletSchema>

export const EcoPayzSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          merchantAccountNumber: Type.String({ description: 'ecoPayz merchant account number.' }),
          merchantPassword: Type.String({ description: 'ecoPayz merchant password.' }),
          paymentPageId: Type.String({ description: 'ecoPayz payment page ID.' }),
        },
        { description: 'ecoPayz credentials object.' },
      ),
      settings: Type.Optional(
        Type.Object(
          {
            validCurrency: Type.Union(
              [Type.Literal('CAD'), Type.Literal('EUR'), Type.Literal('GBP'), Type.Literal('USD')],
              { description: 'Three letter currency code.' },
            ),
          },
          { description: 'ecoPayz settings object.' },
        ),
      ),
    }),
  ],
  { ref: 'ecoPayz', description: 'ecoPayz config.' },
)

export type EcoPayz = Static<typeof EcoPayzSchema>

export const EzyEFTSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        { merchantId: Type.String(), merchantToken: Type.String() },
        { description: 'ezyEFT credentials object.' },
      ),
    }),
  ],
  { ref: 'ezyEFT', description: 'ezyEFT config.' },
)

export type EzyEFT = Static<typeof EzyEFTSchema>

export const FixedSchema = Type.Intersect(
  [
    DiscountSchema,
    Type.Object({
      amount: Type.Number({ exclusiveMinimum: 0, description: 'Discount amount.' }),
      currency: CurrencyCodeSchema,
    }),
  ],
  { ref: 'fixed', description: 'Coupon fixed amount discount.' },
)

export type Fixed = Static<typeof FixedSchema>

export const FixedFeeSchema = Type.Intersect(
  [
    PlanPriceFormulaSchema,
    Type.Object({
      price: Type.Number({
        description:
          "For the very simple price when it's fixed and does not depend on the quantity chosen by customer.\n\nIf the price is 0, it's free.\n",
        examples: [99.95],
      }),
    }),
  ],
  { ref: 'fixed-fee' },
)

export type FixedFee = Static<typeof FixedFeeSchema>

export const FlatRateSchema = Type.Intersect(
  [
    PlanPriceFormulaSchema,
    Type.Object({
      maxQuantity: Type.Optional(
        Type.Integer({
          description: "If the value is `null`, it''s assumed to be infinite.",
          examples: [1],
        }),
      ),
      price: Type.Number({
        description:
          "Flat-rate pricing is represented in a simple price per unit.\nSome examples:\n\n- $30 per unit\n- $0.10 per transaction\n- $50 per period\n\nIf the price is 0, it's free.\n",
        examples: [99.95],
      }),
    }),
  ],
  { ref: 'flat-rate' },
)

export type FlatRate = Static<typeof FlatRateSchema>

export const ICanPaySchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        authenticateId: Type.String({ description: 'iCanPay Gateway authenticate ID.' }),
        authenticatePw: Type.String({ description: 'iCanPay Gateway authenticate password.' }),
        publicKey: Type.String({ description: 'iCanPay Gateway API public key.' }),
        secretKey: Type.String({ description: 'iCanPay Gateway API secret key.' }),
      }),
      settings: Type.Optional(
        Type.Object({
          use3DSEndpoint: Type.Optional(Type.Boolean({ description: 'Use 3DS endpoint.' })),
        }),
      ),
    }),
  ],
  { ref: 'iCanPay', description: 'iCanPay Gateway config.' },
)

export type ICanPay = Static<typeof ICanPaySchema>

export const IChequeSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        apiSecurityToken: Type.Optional(
          Type.String({
            description: 'Hash of the password for the Alliance API (transaction reporting).',
          }),
        ),
        apiUserId: Type.Optional(
          Type.String({ description: 'Username for the Alliance API (transaction reporting).' }),
        ),
        clientId: Type.String({ description: 'iCheque Gateway client ID.' }),
        secretWord: Type.String({ description: 'iCheque Gateway secret word.' }),
      }),
    }),
  ],
  { ref: 'iCheque', description: 'iCheque Gateway config.' },
)

export type ICheque = Static<typeof IChequeSchema>

export const IDebitSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        {
          merchantId: Type.String({ description: 'iDebit merchant account number.' }),
          password: Type.String({ description: 'iDebit merchant account password.' }),
        },
        { description: 'iDebit credentials object.' },
      ),
    }),
  ],
  { ref: 'iDebit', description: 'iDebit config.' },
)

export type IDebit = Static<typeof IDebitSchema>

export const ImmediatelySchema = Type.Intersect(
  [
    CommonScheduleInstructionSchema,
    ServicePeriodAnchorInstructionSchema,
    InvoiceRetryScheduleInstructionSchema,
  ],
  { ref: 'immediately' },
)

export type Immediately = Static<typeof ImmediatelySchema>

export const IntelligentSchema = Type.Intersect(
  [
    CommonScheduleInstructionSchema,
    CustomEventScheduleInstructionSchema,
    InvoiceRetryScheduleInstructionSchema,
    Type.Object({
      duration: Type.Integer({ minimum: 1, description: 'The number of the units.' }),
      unit: Type.Union([TimeUnitSchema, TimePluralUnitSchema]),
    }),
  ],
  { ref: 'intelligent' },
)

export type Intelligent = Static<typeof IntelligentSchema>

export const ListSchema = Type.Intersect(
  [
    TimelineTableSchema,
    Type.Object({
      data: Type.Optional(
        Type.Array(Type.String(), {
          description: 'Table data. Each array element represents a line.',
        }),
      ),
    }),
  ],
  { ref: 'list' },
)

export type List = Static<typeof ListSchema>

export const LoonieSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object(
        { merchantId: Type.String(), merchantToken: Type.String() },
        { description: 'loonie credentials object.' },
      ),
    }),
  ],
  { ref: 'loonie', description: 'loonie config.' },
)

export type Loonie = Static<typeof LoonieSchema>

export const ManualSchema = Type.Intersect(
  [
    InvoiceShippingSchema,
    Type.Object({ amount: Type.Integer({ description: "The invoice's shipping amount." }) }),
  ],
  { ref: 'manual', description: 'Manually set shipping amount.' },
)

export type Manual = Static<typeof ManualSchema>

export const Manual2Schema = Type.Intersect(
  [
    InvoiceTaxSchema,
    Type.Object({
      items: Type.Optional(
        Type.Array(InvoiceTaxItemSchema, { description: 'Taxes applied to this invoice.' }),
      ),
      amount: Type.Unknown(),
    }),
  ],
  { ref: 'manual-2', description: 'Manually set tax items.' },
)

export type Manual2 = Static<typeof Manual2Schema>

export const MinimumOrderAmountSchema = Type.Intersect(
  [
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    Type.Object({
      amount: Type.Integer({ description: 'Minimum order quantity.' }),
      currency: CurrencyCodeSchema,
    }),
  ],
  { ref: 'minimum-order-amount', description: 'minimum-order-amount restrictions.' },
)

export type MinimumOrderAmount = Static<typeof MinimumOrderAmountSchema>

export const OneColumnSchema = Type.Intersect(
  [
    TimelineTableSchema,
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Object(
            { attribute: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
            { examples: [{ attribute: 'Who', value: 'John Doe' }] },
          ),
          { description: 'Table data. Each array element represents a table row.' },
        ),
      ),
    }),
  ],
  { ref: 'one-column' },
)

export type OneColumn = Static<typeof OneColumnSchema>

export const PaidByTimeSchema = Type.Intersect(
  [
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    Type.Object({
      time: Type.String({
        format: 'date-time',
        description:
          "The time when the coupon's redemption is no longer valid and removed from unpaid invoices if applied. Note that this datetime cannot be changed.",
      }),
    }),
  ],
  { ref: 'paid-by-time', description: 'paid-by-time restrictions.' },
)

export type PaidByTime = Static<typeof PaidByTimeSchema>

export const PartialSchema = Type.Intersect(
  [
    AmountAdjustmentSchema,
    Type.Object({
      type: Type.Union([Type.Literal('percent'), Type.Literal('fixed')], {
        description: 'The payment amount type.',
      }),
      value: Type.Number({ description: 'The payment amount.' }),
    }),
  ],
  { ref: 'partial' },
)

export type Partial = Static<typeof PartialSchema>

export const PasswordSchema = Type.Intersect(
  [
    AuthenticationTokenSchema,
    Type.Object({
      customerId: Type.Optional(ResourceIdSchema),
      password: Type.Optional(
        Type.String({ description: "The token's password.", writeOnly: true }),
      ),
      username: Type.Optional(Type.String({ description: "The token's username." })),
    }),
    AuthenticationTokenMetadataSchema,
  ],
  { ref: 'password' },
)

export type Password = Static<typeof PasswordSchema>

export const PasswordlessSchema = Type.Intersect(
  [
    AuthenticationTokenSchema,
    Type.Object({ customerId: Type.Optional(ResourceIdSchema) }),
    AuthenticationTokenMetadataSchema,
  ],
  { ref: 'passwordless' },
)

export type Passwordless = Static<typeof PasswordlessSchema>

export const PercentSchema = Type.Intersect(
  [
    DiscountSchema,
    Type.Object({
      value: Type.Number({ exclusiveMinimum: 0, maximum: 100, description: 'Discount percent.' }),
    }),
  ],
  { ref: 'percent', description: 'Coupon percent discount.' },
)

export type Percent = Static<typeof PercentSchema>

export const RebillySchema = Type.Intersect(
  [
    InvoiceShippingSchema,
    Type.Object({
      amount: Type.Optional(
        Type.Integer({
          description:
            "The invoice's shipping amount which is calculated from [Shipping Zones](#tag/Shipping-Zones).",
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'rebilly', description: 'Rebilly-based shipping which is calculated by shipping zones.' },
)

export type Rebilly = Static<typeof RebillySchema>

export const RebillyTaxjarSchema = Type.Intersect(
  [
    InvoiceTaxSchema,
    Type.Object({
      items: Type.Optional(
        Type.Array(InvoiceTaxItemSchema, {
          description:
            "Taxes applied to this invoice and calculated based on the related Product's `taxCategoryId`.\n",
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'rebilly-taxjar', description: 'Taxjar-based taxes.' },
)

export type RebillyTaxjar = Static<typeof RebillyTaxjarSchema>

export const RedemptionCancelSchema = Type.Intersect(
  [TimelineActionSchema, Type.Object({ redemptionId: Type.Optional(ResourceIdSchema) })],
  { ref: 'redemption-cancel', description: 'Cancel Redemption.' },
)

export type RedemptionCancel = Static<typeof RedemptionCancelSchema>

export const RedemptionsPerCustomerSchema = Type.Intersect(
  [
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    Type.Object({ quantity: Type.Integer({ description: 'Restriction value.' }) }),
  ],
  { ref: 'redemptions-per-customer', description: 'Quantity per Customer restrictions.' },
)

export type RedemptionsPerCustomer = Static<typeof RedemptionsPerCustomerSchema>

export const ResendEmailSchema = Type.Intersect(
  [TimelineActionSchema, Type.Object({ messageId: Type.Optional(ResourceIdSchema) })],
  { ref: 'resend-email', description: 'Resend Email action.' },
)

export type ResendEmail = Static<typeof ResendEmailSchema>

export const RestrictToInvoicesSchema = Type.Intersect(
  [
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    Type.Object({
      invoiceIds: Type.Array(Type.String(), {
        description: 'Invoice IDs coupon can be applied to.',
      }),
    }),
  ],
  { ref: 'restrict-to-invoices', description: 'restrict-to-invoices restrictions.' },
)

export type RestrictToInvoices = Static<typeof RestrictToInvoicesSchema>

export const RestrictToPlansSchema = Type.Intersect(
  [
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    Type.Object({
      planIds: Type.Array(Type.String(), { description: 'Plan IDs coupon can be applied to.' }),
    }),
  ],
  { ref: 'restrict-to-plans', description: 'restrict-to-plans restrictions.' },
)

export type RestrictToPlans = Static<typeof RestrictToPlansSchema>

export const RestrictToProductsSchema = Type.Intersect(
  [
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    Type.Object({
      productIds: Type.Array(Type.String(), {
        description: 'Product IDs coupon can be applied to.',
      }),
    }),
  ],
  { ref: 'restrict-to-products', description: 'restrict-to-products restrictions.' },
)

export type RestrictToProducts = Static<typeof RestrictToProductsSchema>

export const RestrictToSubscriptionsSchema = Type.Intersect(
  [
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    Type.Object({
      subscriptionIds: Type.Array(Type.String(), {
        description: 'Order IDs coupon can be applied to.',
      }),
    }),
  ],
  { ref: 'restrict-to-subscriptions', description: 'restrict-to-subscriptions restrictions.' },
)

export type RestrictToSubscriptions = Static<typeof RestrictToSubscriptionsSchema>

export const RulesetRestoreSchema = Type.Intersect(
  [
    TimelineActionSchema,
    Type.Object({
      version: Type.Optional(Type.Integer({ description: 'Rulset version to restore.' })),
    }),
  ],
  { ref: 'ruleset-restore', description: 'Restore ruleset version.' },
)

export type RulesetRestore = Static<typeof RulesetRestoreSchema>

export const StairstepSchema = Type.Intersect(
  [
    PlanPriceFormulaSchema,
    Type.Object({
      brackets: Type.Array(
        Type.Object({
          maxQuantity: Type.Optional(
            Type.Integer({
              description:
                "If the value is `null`, it's assumed to be infinite.  It starts at the end of the previous bracket.\nIf there is no previous bracket, it starts at 1.\n",
              examples: [1],
            }),
          ),
          price: Type.Optional(
            Type.Number({ description: 'If the price is 0, it is free.', examples: [99.95] }),
          ),
        }),
        {
          minItems: 1,
          description:
            'The price brackets, along with the price formula,\nis used to calculate the amount to charge for the product on this plan on the invoice.\n\nThe "stairstep" example:\n\nPrice total | Max quantity | Description\n------------|--------------|------------\n$5          | 1            | 1\n$13         | 5            | 2 to 5\n$30         | null         | 6 or more\n\nIf someone bought 1 apple, it would be $5.\n\nIf someone bought 2 apples, it would be $13. For 2 to 5 apples, the price is $13 in any case.\n',
        },
      ),
    }),
  ],
  { ref: 'stairstep' },
)

export type Stairstep = Static<typeof StairstepSchema>

export const ThreeColumnsSchema = Type.Intersect(
  [
    TimelineTableSchema,
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Object(
            {
              attribute: Type.Optional(Type.String()),
              newValue: Type.Optional(Type.String()),
              previousValue: Type.Optional(Type.String()),
            },
            {
              examples: [
                { attribute: 'Descriptor', newValue: 'new-test.com', previousValue: 'test.com' },
              ],
            },
          ),
          { description: 'Table data. Each array element represents a table row.' },
        ),
      ),
    }),
  ],
  { ref: 'three-columns' },
)

export type ThreeColumns = Static<typeof ThreeColumnsSchema>

export const TieredSchema = Type.Intersect(
  [
    PlanPriceFormulaSchema,
    Type.Object({
      brackets: Type.Array(
        Type.Object({
          maxQuantity: Type.Optional(
            Type.Integer({
              description:
                "If the value is `null`, it's assumed to be infinite.  It starts at the end of the previous bracket.\nIf there is no previous bracket, it starts at 1.\n",
              examples: [1],
            }),
          ),
          price: Type.Optional(
            Type.Number({ description: 'If the price is 0, it is free.', examples: [99.95] }),
          ),
        }),
        {
          minItems: 1,
          description:
            'The price brackets, along with the price formula,\nis used to calculate the amount to charge for the product on this plan on the invoice.\n\nThe "tiered" example:\n\nPrice per apple | Max quantity | Description\n----------------|--------------|------------\n$5              | 1            | 1\n$4              | 5            | 2 to 5\n$3              | null         | 6 or more\n\nIf someone bought 1 apple, it would be $5.\n\nIf someone bought 2 apples, it would be $9. $5 per apple for the first apple, then $4 per apple for the 2nd to 5th apple.\n',
        },
      ),
    }),
  ],
  { ref: 'tiered' },
)

export type Tiered = Static<typeof TieredSchema>

export const TotalRedemptionsSchema = Type.Intersect(
  [
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    Type.Object({ quantity: Type.Integer({ description: 'Total redemptions quantity.' }) }),
  ],
  { ref: 'total-redemptions', description: 'total-redemptions restrictions.' },
)

export type TotalRedemptions = Static<typeof TotalRedemptionsSchema>

export const TwoColumnsSchema = Type.Intersect(
  [
    TimelineTableSchema,
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Object(
            { attribute: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
            { examples: [{ attribute: 'Who', value: 'John Doe' }] },
          ),
          { description: 'Table data. Each array element represents a table row.' },
        ),
      ),
    }),
  ],
  { ref: 'two-columns' },
)

export type TwoColumns = Static<typeof TwoColumnsSchema>

export const VegaaHSchema = Type.Intersect(
  [
    GatewayAccountSchema,
    Type.Object({
      credentials: Type.Object({
        password: Type.String({ description: 'vegaaH Gateway password.' }),
        terminalId: Type.String({ description: 'vegaaH Gateway terminal ID.' }),
      }),
    }),
  ],
  { ref: 'vegaaH', description: 'vegaaH Gateway config.' },
)

export type VegaaH = Static<typeof VegaaHSchema>

export const VolumeSchema = Type.Intersect(
  [
    PlanPriceFormulaSchema,
    Type.Object({
      brackets: Type.Array(
        Type.Object({
          maxQuantity: Type.Optional(
            Type.Integer({
              description:
                "If the value is `null`, it's assumed to be infinite.  It starts at the end of the previous bracket.\nIf there is no previous bracket, it starts at 1.\n",
              examples: [1],
            }),
          ),
          price: Type.Optional(
            Type.Number({ description: 'If the price is 0, it is free.', examples: [99.95] }),
          ),
        }),
        {
          minItems: 1,
          description:
            'The price brackets, along with the price formula,\nis used to calculate the amount to charge for the product on this plan on the invoice.\n\nThe "volume" example:\n\nPrice per apple | Max quantity | Description\n----------------|--------------|------------\n$5              | 1            | 1\n$4              | 5            | 2 to 5\n$3              | null         | 6 or more\n\nIf someone bought 1 apple, it would be $5.\n\nIf someone bought 2 apples, it would be $8. For 2 to 5 apples, the price is $4 per apple.\n',
        },
      ),
    }),
  ],
  { ref: 'volume' },
)

export type Volume = Static<typeof VolumeSchema>

export const CollectionExpandParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CollectionFieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CollectionFilterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CollectionLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 0,
          () => 'must be >= 0',
        ),
        (value) => Number(value) <= 1000,
        () => 'must be <= 1000',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const CollectionOffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const CollectionQueryParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CollectionSortParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const CustomFieldResourceParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('customers'),
      Type.Literal('payment-instruments'),
      Type.Literal('subscriptions'),
      Type.Literal('transactions'),
      Type.Literal('websites'),
      Type.Literal('products'),
      Type.Literal('plans'),
      Type.Literal('bump-offers'),
    ]),
  ),
)
export const CustomerIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 })),
)
export const ImageSizeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ pattern: '^[1-9]{1}[0-9]{1,3}x[1-9]{1}[0-9]{1,3}$', examples: ['700x700'] }),
  ),
)
export const MediaTypeJsonPdfParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('application/json'), Type.Literal('application/pdf')], {
        default: 'application/json',
      }),
    ),
  ),
)
export const OrganizationIdParamsSchema = resolver(toStandardSchemaV1(ResourceIdSchema))
export const ResourceIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 })),
)
export const SubscriptionExpandParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TagParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[@~\\-\\.\\w\\s]+$' })),
)

export const LocationHeaderSchema = resolver(toStandardSchemaV1(Type.String()))
export const PaginationLimitHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))
export const PaginationOffsetHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))
export const PaginationTotalHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))
export const RateLimitLimitHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))
export const RateLimitRemainingHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))
export const RateLimitResetHeaderSchema = resolver(toStandardSchemaV1(Type.String()))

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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(AttachmentSchema)) } },
  description: 'Attachment resource.',
  required: true,
}
export const BlocklistRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(BlocklistSchema)) } },
  description: 'Blocklist resource.',
  required: true,
}
export const CouponRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(CouponSchema)) } },
  description: 'Coupon resource.',
  required: true,
}
export const CredentialRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(CredentialSchema)) } },
  description: 'Credential resource.',
  required: true,
}
export const CustomerRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(CustomerSchema)) } },
  description: 'Customer resource.',
  required: true,
}
export const Customer2RequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            _embedded: Type.Optional(Type.Object({ customer: Type.Optional(CustomerSchema) })),
            _links: Type.Optional(
              Type.Array(Type.Union([CustomerLinkSchema]), {
                minItems: 1,
                description: 'The links related to resource.',
              }),
            ),
            customerId: Type.Optional(Type.String({ description: 'The customer ID.' })),
            eventType: Type.Optional(GlobalWebhookEventTypeSchema),
          }),
        ),
      ),
    },
  },
  description: 'Customer webhook request body resource.',
}
export const DisputeRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(DisputeSchema)) } },
  description: 'Dispute resource.',
  required: true,
}
export const Dispute2RequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            _embedded: Type.Optional(Type.Object({ dispute: Type.Optional(DisputeSchema) })),
            _links: Type.Optional(
              Type.Array(Type.Union([DisputeLinkSchema]), {
                minItems: 1,
                description: 'The links related to resource.',
              }),
            ),
            disputeId: Type.Optional(Type.String({ description: 'The dispute ID.' })),
            eventType: Type.Optional(GlobalWebhookEventTypeSchema),
          }),
        ),
      ),
    },
  },
  description: 'Dispute webhook request body resource.',
}
export const ExperianCheckPerformedRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            _embedded: Type.Optional(
              Type.Object(
                { customer: Type.Optional(CustomerSchema) },
                { description: 'Customer object.' },
              ),
            ),
            _links: Type.Optional(
              Type.Array(Type.Union([CustomerLinkSchema]), {
                minItems: 1,
                description: 'The links related to resource.',
              }),
            ),
            customerId: Type.Optional(
              Type.String({ description: 'The ID of the checked customer.' }),
            ),
            errorCode: Type.Optional(
              Type.String({
                description: 'Error code produced by the Experian system.',
                examples: ['001'],
              }),
            ),
            errorMessage: Type.Optional(
              Type.String({
                description: 'Error message produced by the Experian system.',
                examples: ['Authentication Error: Bad Username or Password'],
              }),
            ),
            eventType: Type.Optional(GlobalWebhookEventTypeSchema),
            outcome: Type.Optional(
              Type.Union([Type.Literal(-1), Type.Literal(0), Type.Literal(1)], {
                description:
                  'The check decision where `1` - record matches, `0` - no matches found, `-1` - record mismatches.',
                examples: [1],
              }),
            ),
            reason: Type.Optional(
              Type.String({
                description: 'The text representation of the outcome.',
                examples: [
                  'Individual has a 90 percent or greater match to forename surname premise postcode with ID verified and DOB',
                ],
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Experian check performed webhook request body resource.',
}
export const GatewayAccountRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            _embedded: Type.Optional(
              Type.Object({ gatewayAccount: Type.Optional(GatewayAccountSchema) }),
            ),
            _links: Type.Optional(
              Type.Array(Type.Union([GatewayAccountLinkSchema]), {
                minItems: 1,
                description: 'The links related to resource.',
              }),
            ),
            eventType: Type.Optional(GlobalWebhookEventTypeSchema),
            gatewayAccountId: Type.Optional(
              Type.String({ description: 'The gateway account ID.' }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Gateway account limit was reached body resource.',
}
export const GatewayAccountAndGatewayAccountLimitRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            _embedded: Type.Optional(
              Type.Object({
                gatewayAccount: Type.Optional(GatewayAccountSchema),
                gatewayAccountLimit: Type.Optional(GatewayAccountLimitSchema),
              }),
            ),
            _links: Type.Optional(
              Type.Array(Type.Union([GatewayAccountLinkSchema, GatewayAccountLimitLinkSchema]), {
                minItems: 2,
                description: 'The links related to resource.',
              }),
            ),
            eventType: Type.Optional(GlobalWebhookEventTypeSchema),
            gatewayAccountId: Type.Optional(
              Type.String({ description: 'The gateway account ID.' }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Gateway account limit was reached body resource.',
}
export const InvoiceRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
  description: 'Invoice resource.',
  required: true,
}
export const Invoice2RequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            _embedded: Type.Optional(Type.Object({ invoice: Type.Optional(InvoiceSchema) })),
            _links: Type.Optional(
              Type.Array(Type.Union([InvoiceLinkSchema]), {
                minItems: 1,
                description: 'The links related to resource.',
              }),
            ),
            eventType: Type.Optional(GlobalWebhookEventTypeSchema),
            invoiceId: Type.Optional(Type.String({ description: 'The invoice ID.' })),
          }),
        ),
      ),
    },
  },
  description: 'Invoice webhook request body resource.',
}
export const InvoiceAndSubscriptionRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            _embedded: Type.Optional(
              Type.Object({
                invoice: Type.Optional(InvoiceSchema),
                subscription: Type.Optional(SubscriptionSchema),
              }),
            ),
            _links: Type.Optional(
              Type.Array(Type.Union([SubscriptionLinkSchema, InvoiceLinkSchema]), {
                minItems: 2,
                description: 'The links related to resource.',
              }),
            ),
            eventType: Type.Optional(GlobalWebhookEventTypeSchema),
            invoiceId: Type.Optional(Type.String({ description: 'The invoice ID.' })),
            subscriptionId: Type.Optional(Type.String({ description: 'The order ID.' })),
          }),
        ),
      ),
    },
  },
  description: 'Invoice and Order webhook request body resource.',
}
export const InvoiceAndTransactionRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            _embedded: Type.Optional(
              Type.Object({
                invoice: Type.Optional(InvoiceSchema),
                transaction: Type.Optional(TransactionSchema),
              }),
            ),
            _links: Type.Optional(
              Type.Array(Type.Union([TransactionLinkSchema, InvoiceLinkSchema]), {
                minItems: 2,
                description: 'The links related to resource.',
              }),
            ),
            eventType: Type.Optional(GlobalWebhookEventTypeSchema),
            invoiceId: Type.Optional(Type.String({ description: 'The invoice ID.' })),
            transactionId: Type.Optional(Type.String({ description: 'The transaction ID.' })),
          }),
        ),
      ),
    },
  },
  description: 'Invoice and Transaction webhook request body resource.',
}
export const KycDocumentRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            _embedded: Type.Optional(
              Type.Object({
                customer: Type.Optional(CustomerSchema),
                kycDocument: Type.Optional(KycDocument2Schema),
              }),
            ),
            _links: Type.Optional(
              Type.Array(Type.Union([CustomerLinkSchema, FileLinkSchema, KycDocumentLinkSchema]), {
                minItems: 3,
                description: 'The links related to resource.',
              }),
            ),
            customerId: Type.Optional(Type.String({ description: 'The customer ID.' })),
            eventType: Type.Optional(GlobalWebhookEventTypeSchema),
            fileId: Type.Optional(Type.String({ description: 'The file ID.' })),
            kycDocumentId: Type.Optional(Type.String({ description: 'The KYC document ID.' })),
          }),
        ),
      ),
    },
  },
  description: 'KYC document webhook request body resource.',
}
export const MergedCustomerRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            _embedded: Type.Optional(
              Type.Object(
                { targetCustomer: Type.Optional(CustomerSchema) },
                { description: 'Customer object.' },
              ),
            ),
            _links: Type.Optional(
              Type.Array(Type.Union([CustomerLinkSchema]), {
                minItems: 1,
                description: 'The links related to resource.',
              }),
            ),
            duplicatedCustomer: Type.Optional(CustomerSchema),
            eventType: Type.Optional(GlobalWebhookEventTypeSchema),
            targetCustomerId: Type.Optional(
              Type.String({ description: 'The ID of the customer containing the merged data.' }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Merged customer webhook request body resource.',
}
export const PatchKycRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            Type.Object({ customerId: Type.Optional(Type.Any({ readOnly: true })) }),
            KycRequestSchema,
          ]),
        ),
      ),
    },
  },
}
export const PatchPaymentInstrumentRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Union([
            PaymentInstrumentUpdateTokenSchema,
            PaymentCardUpdatePlainSchema,
            BankAccountUpdatePlainSchema,
          ]),
        ),
      ),
    },
  },
  description: 'PaymentInstrument resource.',
  required: true,
}
export const PatchTransactionRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ customFields: Type.Optional(ResourceCustomFieldsSchema) }),
        ),
      ),
    },
  },
  description: 'Use the patch transaction request to modify custom fields.',
  required: true,
}
export const PaymentCardRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            _embedded: Type.Optional(
              Type.Object({ paymentCard: Type.Optional(PaymentCardSchema) }),
            ),
            _links: Type.Optional(
              Type.Array(Type.Union([PaymentCardLinkSchema]), {
                minItems: 1,
                description: 'The links related to resource.',
              }),
            ),
            eventType: Type.Optional(GlobalWebhookEventTypeSchema),
            paymentCardId: Type.Optional(Type.String({ description: 'The payment card ID.' })),
          }),
        ),
      ),
    },
  },
  description: 'Payment card webhook request body resource.',
}
export const PayoutRequestRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PayoutRequestSchema)) } },
  description: 'Transaction resource.',
  required: true,
}
export const PlanRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlanSchema)) } },
  description: 'Plan resource.',
  required: true,
}
export const PostPaymentInstrumentRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Union([
            PaymentInstrumentCreateTokenSchema,
            PaymentCardCreatePlainSchema,
            BankAccountCreatePlainSchema,
            PayPalAccountSchema,
          ]),
        ),
      ),
    },
  },
  description: 'PaymentInstrument resource.',
  required: true,
}
export const ProductRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProductSchema)) } },
  description: 'Product resource.',
  required: true,
}
export const SubscriptionRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionSchema)) } },
  description: 'Order resource.',
  required: true,
}
export const Subscription2RequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            _embedded: Type.Optional(
              Type.Object({ subscription: Type.Optional(SubscriptionSchema) }),
            ),
            _links: Type.Optional(
              Type.Array(Type.Union([SubscriptionLinkSchema]), {
                minItems: 1,
                description: 'The links related to resource.',
              }),
            ),
            eventType: Type.Optional(GlobalWebhookEventTypeSchema),
            subscriptionId: Type.Optional(Type.String({ description: 'The order ID.' })),
          }),
        ),
      ),
    },
  },
  description: 'Order webhook request body resource.',
}
export const SubscriptionCancellationRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionCancellationSchema)) },
  },
  description: 'Cancellation resource.',
  required: true,
}
export const TagRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)) } },
  description: 'Tag resource.',
  required: true,
}
export const TransactionRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            _embedded: Type.Optional(
              Type.Object({ transaction: Type.Optional(TransactionSchema) }),
            ),
            _links: Type.Optional(
              Type.Array(Type.Union([TransactionLinkSchema]), {
                minItems: 1,
                description: 'The links related to resource.',
              }),
            ),
            eventType: Type.Optional(GlobalWebhookEventTypeSchema),
            transactionId: Type.Optional(Type.String({ description: 'The transaction ID.' })),
          }),
        ),
      ),
    },
  },
  description: 'Transaction webhook request body resource.',
}
export const TransactionRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(TransactionRequestSchema)) },
  },
  description: 'Transaction resource.',
  required: true,
}

export const ConflictResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Conflict.',
}
export const CustomerResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(CustomerSchema)) } },
  description: 'Customer.',
  headers: {
    'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
    'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
    'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
  },
}
export const ForbiddenResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Access forbidden.',
}
export const FoundResponse = {
  description: 'Resource was moved.',
  headers: { Location: { schema: resolver(toStandardSchemaV1(Type.String())) } },
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Resource was not found.',
}
export const UnauthorizedResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Unauthorized access, invalid credentials was used.',
}
export const ValidationErrorResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvalidErrorSchema)) } },
  description: 'Invalid data was sent.',
}
