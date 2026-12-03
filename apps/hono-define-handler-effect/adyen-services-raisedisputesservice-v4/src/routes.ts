import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AmountSchema = Schema.Struct({
  currency: Schema.String.annotate({
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
  }),
  value: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
})

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const AttachDocumentResponseSchema = Schema.Struct({
  attachmentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the attachment.',
      readOnly: true,
    }),
  ),
})

export type AttachDocumentResponse = Schema.Schema.Type<typeof AttachDocumentResponseSchema>

export const AttachmentTypeSchema = Schema.Literals(['receipt', 'correspondence', 'other'])

export type AttachmentType = Schema.Schema.Type<typeof AttachmentTypeSchema>

export const CertificationGuaranteedReservationSchema = Schema.Literals(['GR', 'RC', 'AR'])

export type CertificationGuaranteedReservation = Schema.Schema.Type<
  typeof CertificationGuaranteedReservationSchema
>

export const ProductTypeSchema = Schema.Literals(['goods', 'services'])

export type ProductType = Schema.Schema.Type<typeof ProductTypeSchema>

export const MerchantRefuseAdviseSchema = Schema.Literals(['MRRA', 'MRRM', 'MICNRM'])

export type MerchantRefuseAdvise = Schema.Schema.Type<typeof MerchantRefuseAdviseSchema>

export const ReturnMethodSchema = Schema.Literals([
  'faceToFace',
  'fedEx',
  'dhl',
  'ups',
  'postalService',
  'other',
])

export type ReturnMethod = Schema.Schema.Type<typeof ReturnMethodSchema>

export const ServiceTypeSchema = Schema.Literals(['timeshare', 'guaranteedReservation', 'other'])

export type ServiceType = Schema.Schema.Type<typeof ServiceTypeSchema>

export const CancellingEntitySchema = Schema.Literals(['merchant', 'cardholder'])

export type CancellingEntity = Schema.Schema.Type<typeof CancellingEntitySchema>

export const CancelledInfoSchema = Schema.Struct({
  attemptedToReturn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the cardholder attempted to return the merchandise but was unable to.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReturn` is **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).',
    }),
  ),
  certificationGuaranteedReservation: Schema.optionalKey(
    CertificationGuaranteedReservationSchema.annotate({
      description:
        'The certification code for the guaranteed reservation.\n\nRequired if the value of `serviceType` is **guaranteedReservation** (a guaranteed reservation).\n\nPossible values:\n\n * **GR**: The cardholder properly cancelled the guaranteed reservation.\n\n * **RC**: The cardholder attempted to cancel within 24 hours of delivery of the reservation confirmation.\n\n * **AR**: The merchant billed a "no-show transaction" for more than one day\'s accommodation or rental.',
    }),
  ),
  dateOfAttemptedReturn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the goods they purchased.\n\nRequired if the value of `attemptedToReturn` is **true**.',
    }),
  ),
  dateOfCancellation: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, when the purchase was cancelled.\n\nRequired if the value of `certificationGuaranteedReservation` is **GR** or **RC**, or if the value of `didCardholderCancelBeforeShipment` is **true**.',
    }),
  ),
  dateOfReturn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, that the cardholder shipped or handed back the merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
    }),
  ),
  dateOfService: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, that the service was scheduled to take place.\n\nRequired if the value of `serviceType` is **other** (any other type of service) or **guaranteedReservation** (a guaranteed reservation).',
    }),
  ),
  dateReturnReceived: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, that the merchant received the returned merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
    }),
  ),
  descriptionOfIssue: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2500, {
        expected: 'a string of at most 2500 characters',
      }),
    ).annotate({
      description:
        'Your description of the issue for raising a dispute of `type` **cancelled**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they are cancelling the purchase.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).\n\n * If the cardholder attempted to return the goods in a way other than through direct return shipment or face-to-face return at a merchant, how they attempted to return the goods.\n\nNot required if the value of `goodsOrServices` is **services**, the value of `serviceType` is **timeshare** or **guaranteedReservation**, and the value of `didCardholderCancelBeforeShipment` is **false**.',
    }),
  ),
  didCardholderCancelBeforeShipment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the cardholder cancelled the purchase before the goods were shipped.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to cancel the goods or services.',
    }),
  ),
  didCardholderReceiveGoods: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the cardholder received the merchandise.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `goodsOrServices` is **goods**.',
    }),
  ),
  didCardholderReturn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the cardholder returned the merchandise to the merchant.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **true**.',
    }),
  ),
  goodsOrServices: ProductTypeSchema.annotate({
    description:
      'The type of purchase being disputed.\n\nPossible values: **goods**, **services**.',
  }),
  lastExpectedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, that the merchant promised delivery.\n\nRequired if the value of `goodsOrServices` is **goods**.',
    }),
  ),
  merchantRefuseAdvise: Schema.optionalKey(
    MerchantRefuseAdviseSchema.annotate({
      description:
        'The reason the merchant gave for refusing the return.\n\nRequired if the value of `attemptedToReturn` is **true**.\n\nPossible values:\n\n * **MRRA**: The merchant refused to provide return authorization.\n\n * **MRRM**: The merchant refused to accept returned merchandise.\n\n * **MICNRM**: The merchant informed cardholder not to return the merchandise.',
    }),
  ),
  returnMethod: Schema.optionalKey(
    ReturnMethodSchema.annotate({
      description:
        'The method used to return the merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.\n\nPossible values: **faceToFace**, **fedEx**, **dhl**, **ups**, **postalService**, **other**.\n\nIf the value of this parameter is **other**, or if the cardholder attempted a return but did not complete it, provide information in `descriptionOfIssue` about how the cardholder attempted to return the goods or services.',
    }),
  ),
  serviceType: Schema.optionalKey(
    ServiceTypeSchema.annotate({
      description:
        'The type of service purchased.\n\nRequired if the value of `goodsOrServices` is **services**.\n\nPossible values:\n\n * **timeshare**: A reservation for a timeshare.\n\n * **guaranteedReservation**: A guaranteed reservation (for example, a hotel or a car rental booking).\n\n * **other**: Any other type of service.',
    }),
  ),
  shippingTrackingNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description: 'The tracking number for the shipment used to return the merchandise.',
    }),
  ),
  timeshareDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, associated with the timeshare purchase.\n\nRequired if the value of `serviceType` is **timeshare**.',
    }),
  ),
  wasCancellationPolicyProvided: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the merchant provided the cardholder with a cancellation policy.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **false**, the value of `didCardholderCancelBeforeShipment` is **true**, or the value of `serviceType` is **guaranteedReservation**.',
    }),
  ),
  whoCancelled: Schema.optionalKey(
    CancellingEntitySchema.annotate({
      description:
        'The party that initiated the cancellation of the purchase.\n\nRequired if the value of `serviceType` is **timeshare** (a timeshare) or **other** (any other type of service), or if the value of `didCardholderReceiveGoods` is **false**.\n\nPossible values: **merchant**, **cardholder**.',
    }),
  ),
})

export type CancelledInfo = Schema.Schema.Type<typeof CancelledInfoSchema>

export const CancelledInfoUpdateSchema = Schema.Struct({
  attemptedToReturn: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates if the cardholder attempted to return the merchandise but was unable to.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReturn` is **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).',
    }),
  ),
  certificationGuaranteedReservation: Schema.optionalKey(
    Schema.Union([CertificationGuaranteedReservationSchema, Schema.Null]).annotate({
      description:
        'The certification code for the guaranteed reservation.\n\nRequired if the value of `serviceType` is **guaranteedReservation** (a guaranteed reservation).\n\nPossible values:\n\n * **GR**: The cardholder properly cancelled the guaranteed reservation.\n\n * **RC**: The cardholder attempted to cancel within 24 hours of delivery of the reservation confirmation.\n\n * **AR**: The merchant billed a "no-show transaction" for more than one day\'s accommodation or rental.',
    }),
  ),
  dateOfAttemptedReturn: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the goods they purchased.\n\nRequired if the value of `attemptedToReturn` is **true**.',
    }),
  ),
  dateOfCancellation: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, when the purchase was cancelled.\n\nRequired if the value of `certificationGuaranteedReservation` is **GR** or **RC**, or if the value of `didCardholderCancelBeforeShipment` is **true**.',
    }),
  ),
  dateOfReturn: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, that the cardholder shipped or handed back the merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
    }),
  ),
  dateOfService: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, that the service was scheduled to take place.\n\nRequired if the value of `serviceType` is **other** (any other type of service) or **guaranteedReservation** (a guaranteed reservation).',
    }),
  ),
  dateReturnReceived: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, that the merchant received the returned merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.',
    }),
  ),
  descriptionOfIssue: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2500, {
          expected: 'a string of at most 2500 characters',
        }),
      ),
    ).annotate({
      description:
        'Your description of the issue for raising a dispute of `type` **cancelled**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they are cancelling the purchase.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods, and what they did with the goods (for example, destroyed them).\n\n * If the cardholder attempted to return the goods in a way other than through direct return shipment or face-to-face return at a merchant, how they attempted to return the goods.\n\nNot required if the value of `goodsOrServices` is **services**, the value of `serviceType` is **timeshare** or **guaranteedReservation**, and the value of `didCardholderCancelBeforeShipment` is **false**.',
    }),
  ),
  didCardholderCancelBeforeShipment: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates if the cardholder cancelled the purchase before the goods were shipped.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to cancel the goods or services.',
    }),
  ),
  didCardholderReceiveGoods: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates if the cardholder received the merchandise.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `goodsOrServices` is **goods**.',
    }),
  ),
  didCardholderReturn: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates if the cardholder returned the merchandise to the merchant.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **true**.',
    }),
  ),
  goodsOrServices: Schema.optionalKey(
    ProductTypeSchema.annotate({
      description:
        'The type of purchase being disputed.\n\nPossible values: **goods**, **services**.',
    }),
  ),
  lastExpectedDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, that the merchant promised delivery.\n\nRequired if the value of `goodsOrServices` is **goods**.',
    }),
  ),
  merchantRefuseAdvise: Schema.optionalKey(
    Schema.Union([MerchantRefuseAdviseSchema, Schema.Null]).annotate({
      description:
        'The reason the merchant gave for refusing the return.\n\nRequired if the value of `attemptedToReturn` is **true**.\n\nPossible values:\n\n * **MRRA**: The merchant refused to provide return authorization.\n\n * **MRRM**: The merchant refused to accept returned merchandise.\n\n * **MICNRM**: The merchant informed cardholder not to return the merchandise.',
    }),
  ),
  returnMethod: Schema.optionalKey(
    Schema.Union([ReturnMethodSchema, Schema.Null]).annotate({
      description:
        'The method used to return the merchandise.\n\nRequired if the value of `didCardholderReturn` is **true**.\n\nPossible values: **faceToFace**, **fedEx**, **dhl**, **ups**, **postalService**, **other**.\n\nIf the value of this parameter is **other**, or if the cardholder attempted a return but did not complete it, provide information in `descriptionOfIssue` about how the cardholder attempted to return the goods or services.',
    }),
  ),
  serviceType: Schema.optionalKey(
    Schema.Union([ServiceTypeSchema, Schema.Null]).annotate({
      description:
        'The type of service purchased.\n\nRequired if the value of `goodsOrServices` is **services**.\n\nPossible values:\n\n * **timeshare**: A reservation for a timeshare.\n\n * **guaranteedReservation**: A guaranteed reservation (for example, a hotel or a car rental booking).\n\n * **other**: Any other type of service.',
    }),
  ),
  shippingTrackingNumber: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description: 'The tracking number for the shipment used to return the merchandise.',
    }),
  ),
  timeshareDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, associated with the timeshare purchase.\n\nRequired if the value of `serviceType` is **timeshare**.',
    }),
  ),
  wasCancellationPolicyProvided: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates if the merchant provided the cardholder with a cancellation policy.\n\nPossible values: **true**, **false**.\n\nRequired if the value of `didCardholderReceiveGoods` is **false**, the value of `didCardholderCancelBeforeShipment` is **true**, or the value of `serviceType` is **guaranteedReservation**.',
    }),
  ),
  whoCancelled: Schema.optionalKey(
    Schema.Union([CancellingEntitySchema, Schema.Null]).annotate({
      description:
        'The party that initiated the cancellation of the purchase.\n\nRequired if the value of `serviceType` is **timeshare** (a timeshare) or **other** (any other type of service), or if the value of `didCardholderReceiveGoods` is **false**.\n\nPossible values: **merchant**, **cardholder**.',
    }),
  ),
})

export type CancelledInfoUpdate = Schema.Schema.Type<typeof CancelledInfoUpdateSchema>

export const InvalidFieldSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Description of the validation error.' }),
  name: Schema.String.annotate({ description: 'The field that has an invalid value.' }),
  value: Schema.String.annotate({ description: 'The invalid value.' }),
})

export type InvalidField = Schema.Schema.Type<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
  ),
  errorCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique business error code.' }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URI that identifies the specific occurrence of the problem if applicable.',
    }),
  ),
  invalidFields: Schema.optionalKey(
    Schema.Array(InvalidFieldSchema).annotate({
      description: 'Array of fields with validation errors when applicable.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique reference for the request.' }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP status code.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short, human-readable summary of the problem type.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
    }),
  ),
}).annotate({
  description: 'Standardized error response following RFC-7807 format',
  jsonSchemaExternalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
})

export type DefaultErrorResponseEntity = Schema.Schema.Type<typeof DefaultErrorResponseEntitySchema>

export const DisputeAttachmentSchema = Schema.Struct({
  attachmentType: AttachmentTypeSchema.annotate({
    description:
      'The type of information contained in the attachment: **receipt**, **correspondence**, **other**.',
  }),
  content: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'The content of the image. An attachment must be base64-encoded data. Make sure that all base64-encoded data strings are generated without line breaks or "wrapping". For example, do not use `Base64.NO_WRAP` in Java, or its equivalent in other languages. Newline characters at the end of the base64-encoded data string will also result in a malformed input error.',
  }),
  fileName: Schema.String.check(
    Schema.isPattern(/([^\s]+(\.(?i)(jpeg|tiff|pdf))$)/),
    Schema.makeFilter((input) => [...input].length >= 4, {
      expected: 'a string of at least 4 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 17, {
      expected: 'a string of at most 17 characters',
    }),
  ).annotate({
    description:
      'The name of the attachment, including its filename extension. Supported filename extensions: **jpeg**, **pdf**, **tiff**.',
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the attachment.',
      readOnly: true,
    }),
  ),
})

export type DisputeAttachment = Schema.Schema.Type<typeof DisputeAttachmentSchema>

export const DisputeDueToSchema = Schema.Literals(['notAsDescribed', 'defectiveMerchandise'])

export type DisputeDueTo = Schema.Schema.Type<typeof DisputeDueToSchema>

export const DuplicateInfoSchema = Schema.Struct({
  duplicateTransactionId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'The transaction id associated with the duplicate charge for which you are disputing. The disputed transaction must be in the same amount as the duplicate transaction.',
  }),
  sameCard: Schema.Boolean.annotate({
    description:
      'The duplicate charge was made on the same card. Possible values: **true**, **false**.',
  }),
  sameIssuer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The issuer associated with each charge is the same. Possible values: **true**, **false**.',
    }),
  ),
})

export type DuplicateInfo = Schema.Schema.Type<typeof DuplicateInfoSchema>

export const FraudInfoSchema = Schema.Struct({
  cardDoesNotBelongToCardholder: Schema.Boolean.annotate({
    description:
      "The card is no longer in the cardholder's possession. Set to **true** if the card is lost or stolen.",
  }),
  cardWasCounterfeited: Schema.Boolean.annotate({ description: 'The card was counterfeited.' }),
  descriptionOfIssue: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2500, {
      expected: 'a string of at most 2500 characters',
    }),
  ).annotate({
    description: 'Your description of the issue for raising a dispute of `type` **fraud**.',
  }),
  reportOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set to **true** to report fraud to Adyen with no further action, such as a request for a chargeback or fee reversal. The default value is **false**.',
    }),
  ),
})

export type FraudInfo = Schema.Schema.Type<typeof FraudInfoSchema>

export const NotAsDescribedMerchantRefuseAdviseSchema = Schema.Literals([
  'MRRA',
  'MRRM',
  'MICNRM',
  'MNLER',
  'MNPCIR',
])

export type NotAsDescribedMerchantRefuseAdvise = Schema.Schema.Type<
  typeof NotAsDescribedMerchantRefuseAdviseSchema
>

export const NotAsDescribedInfoSchema = Schema.Struct({
  attemptedToReturn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the cardholder attempted to return the merchandise, but was unsuccessful. Required if the value of `didCardholderReturn` is **false**.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the merchandise and what happened to the merchandise when the return was unsuccessful.',
    }),
  ),
  dateAttemptedToReturn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the merchandise. Required if the value of `attemptedToReturn` is **true**.',
    }),
  ),
  dateOfCancellation: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, when the goods or services were cancelled by the cardholder. Required if the value of `whoCancelled` is **cardholder**.',
    }),
  ),
  dateOfFirstNegotiations: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, that negotiations with the merchant began. Required if the value of `evidenceOfNegotiationsWithMerchant` is **true**.',
    }),
  ),
  dateOfReturn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, when the cardholder shipped or handed back the merchandise to the merchant. Required if the value of `didCardholderReturn` is **true**.',
    }),
  ),
  dateReturnReceived: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, when the merchant received the returned merchandise. Required if the value of `didCardholderReturn` is **true**.',
    }),
  ),
  descriptionOfIssue: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2500, {
      expected: 'a string of at most 2500 characters',
    }),
  ).annotate({
    description:
      'Your description of the issue for raising a dispute of `type` **notAsDescribed**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they did not fit the description of what they thought they purchased.\n\n * If the cardholder cancelled services that they purchased: A description of how the services were cancelled.\n\n * If the cardholder attempted to negotiate a resolution: A description of the negotiations that took place with the merchant.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods and what they did with the goods (for example, destroyed them).',
  }),
  didAttemptToResolve: Schema.Boolean.annotate({
    description:
      'Indicates if the cardholder attempted to resolve the issue directly with the merchant before raising the dispute.\n\nPossible values: **true**, **false**.',
  }),
  didCardholderReturn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the cardholder returned the merchandise to the merchant. Required if the value of `goodsOrServices` is **goods**, or if the value of `disputeDueTo` is **defectiveMerchandise**.\n\nPossible values: **true**, **false**.',
    }),
  ),
  didMerchantAcceptCancellation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the merchant accepted the cancellation. Required if the cardholder cancelled the service within 15 days of the current date.\n\nPossible values: **true**, **false**.',
    }),
  ),
  disputeDueTo: DisputeDueToSchema.annotate({
    description:
      'Indicates the kind of dispute being raised by the cardholder.\n\nPossible values: **notAsDescribed**, **defectiveMerchandise**.',
  }),
  evidenceOfNegotiationsWithMerchant: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the cardholder attempted to negotiate a resolution with the merchant before raising the dispute. Required if more than 120 days have passed since both the `lastExpectedDate` and the transaction processing date.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about the negotiations that took place with the merchant.',
    }),
  ),
  goodsOrServices: Schema.optionalKey(
    ProductTypeSchema.annotate({
      description:
        'The type of purchase being disputed. Required if the value of `disputeDueTo` is **notAsDescribed**.\n\nPossible values: **goods**, **services**.',
    }),
  ),
  isNonFiatOrNft: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the transaction is non-fiat or non-fungible token (NFT) related. Required if the value of `goodsOrServices` is **services**.\n\nPossible values: **true**, **false**.',
    }),
  ),
  lastExpectedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, that the merchant promised delivery of the goods or services.',
    }),
  ),
  reasonMerchantRefused: Schema.optionalKey(
    NotAsDescribedMerchantRefuseAdviseSchema.annotate({
      description:
        'The reason the merchant gave for refusing the return. Required if the value of `attemptedToReturn` is **true**.\n\nPossible values:\n\n * **MRRA**: The merchant refused to provide return authorization.\n\n * **MRRM**: The merchant refused to accept the returned merchandise.\n\n * **MICNRM**: The merchant told the cardholder not to return the merchandise.\n\n * **MNLER**: The merchant no longer exists or is not responding.\n\n * **MNPCIR**: The merchant did not provide clear instructions on how to return the merchandise.',
    }),
  ),
  resolutionProhibitedByLaw: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if local law prohibits the cardholder from attempting to resolve the issue with the merchant. Required if the value of `didAttemptToResolve` is **false**. If this value is also **false**, the dispute cannot proceed.\n\nPossible values: **true**, **false**.',
    }),
  ),
  returnMethod: Schema.optionalKey(
    ReturnMethodSchema.annotate({
      description:
        'The method used to return the merchandise. Required if the value of `didCardholderReturn` is **true**.\n\nPossible values: **faceToFace**, **fedEx**, **dhl**, **ups**, **postalService**, **other**.\n\nIf the value of this parameter is **other**, provide information in `descriptionOfIssue` about how the merchandise was returned.',
    }),
  ),
  shippingTrackingNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description: 'The tracking number for the shipment used to return the merchandise.',
    }),
  ),
  whoCancelled: Schema.optionalKey(
    CancellingEntitySchema.annotate({
      description:
        'The party that initiated cancellation of the service. Required if the value of `goodsOrServices` is **services**.\n\nPossible values: **merchant**, **cardholder**.\n\nIf the value of this parameter is **cardholder**, provide information in `descriptionOfIssue` about how the service was cancelled.',
    }),
  ),
})

export type NotAsDescribedInfo = Schema.Schema.Type<typeof NotAsDescribedInfoSchema>

export const NotDeliveredInfoSchema = Schema.Struct({
  agreedDeliveryLocation: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'The delivery location specified by the cardholder. Required if **deliveredToWrongLocation** is **true**.',
    }),
  ),
  dateOfCancellation: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date the undelivered goods or services were cancelled in YYYY-MM-DD format.',
    }),
  ),
  deliveredToWrongLocation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates goods were delivered to the wrong location.\n\nPossible values: **true**, **false**.',
    }),
  ),
  descriptionOfIssue: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2500, {
      expected: 'a string of at most 2500 characters',
    }),
  ).annotate({
    description: 'Your description of the issue for raising a dispute of `type` **notDelivered**.',
  }),
  didCardholderReturn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the cardholder returned the goods to the merchant. Required if **isDeliveryLate** is **true**.\n\nPossible values: **true**, **false**.',
    }),
  ),
  isDeliveryLate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the goods or services were delivered late. Required if **whatWasNotDelivered** is **goods**.\n\nPossible values: **true**, **false**.',
    }),
  ),
  isMerchantBankrupt: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the transaction was processed by a bankrupt merchant.\n\nPossible values: **true**, **false**.',
    }),
  ),
  isNonFiatOrNft: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the transaction is non-fiat or non-fungible token (NFT) related.\n\nPossible values: **true**, **false**.',
    }),
  ),
  lastExpectedDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description:
      'The date the undelivered goods or services were expected to be delivered in YYYY-MM-DD format.',
  }),
  whatWasNotDelivered: ProductTypeSchema.annotate({
    description:
      'The type of product that you expected to receive.\n\nPossible values: **goods**, **services**.',
  }),
  whoCancelled: Schema.optionalKey(
    CancellingEntitySchema.annotate({
      description:
        'The party that initiated the cancellation of the transaction.\n\nPossible values: **merchant**, **cardholder**.',
    }),
  ),
})

export type NotDeliveredInfo = Schema.Schema.Type<typeof NotDeliveredInfoSchema>

export const SubTypeSchema = Schema.Literals([
  'atmDispute',
  'cancelledGoodsServices',
  'cancelledRecurring',
  'creditNotProcessed',
  'counterfeit',
  'notAsDescribed',
])

export type SubType = Schema.Schema.Type<typeof SubTypeSchema>

export const OtherInfoSchema = Schema.Struct({
  descriptionOfIssue: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2500, {
      expected: 'a string of at most 2500 characters',
    }),
  ).annotate({
    description: 'Your description of the issue for raising a dispute of `type` **other**.',
  }),
  subType: SubTypeSchema.annotate({
    description:
      'The specific category of **other** dispute that you are raising.\n\nPossible values: **atmDispute**, **cancelledGoodsServices**, **cancelledRecurring**, **counterfeit**, **creditNotProcessed**, **notAsDescribed**.',
  }),
  whatWasPurchased: ProductTypeSchema.annotate({
    description:
      'The type of product that you purchased.\n\nPossible values: **goods**, **services**.',
  }),
})

export type OtherInfo = Schema.Schema.Type<typeof OtherInfoSchema>

export const DisputeStatusSchema = Schema.Literals([
  'draft',
  'submitted',
  'chargeback',
  'secondPresentment',
  'won',
  'closed',
])

export type DisputeStatus = Schema.Schema.Type<typeof DisputeStatusSchema>

export const DisputeTypeSchema = Schema.String

export type DisputeType = Schema.Schema.Type<typeof DisputeTypeSchema>

export const DisputeRequestSchema = Schema.Struct({
  cancelledInfo: Schema.optionalKey(
    CancelledInfoSchema.annotate({
      description:
        'Additional information for raising a dispute of `type` **cancelled**. Required for disputes of `type` **cancelled**.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Your description for the dispute.' }),
  ),
  disputedAmount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount for which you dispute the transaction. The disputed amount cannot be greater than the transaction amount. If you do not provide an amount, the entire transaction amount will be disputed.',
    }),
  ),
  duplicateInfo: Schema.optionalKey(
    DuplicateInfoSchema.annotate({
      description:
        'Additional information for raising a dispute of `type` **duplicate**. Required for disputes of `type` **duplicate**.',
    }),
  ),
  fraudInfo: Schema.optionalKey(
    FraudInfoSchema.annotate({
      description:
        'Additional information for raising a dispute of `type` **fraud**. Required for disputes of `type` **fraud**.',
    }),
  ),
  notAsDescribedInfo: Schema.optionalKey(
    NotAsDescribedInfoSchema.annotate({
      description:
        'Additional information for raising a dispute of `type` **notAsDescribed**. Required for disputes of `type` **notAsDescribed**.',
    }),
  ),
  notDeliveredInfo: Schema.optionalKey(
    NotDeliveredInfoSchema.annotate({
      description:
        'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
    }),
  ),
  otherInfo: Schema.optionalKey(
    OtherInfoSchema.annotate({
      description:
        'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
    }),
  ),
  status: Schema.optionalKey(
    DisputeStatusSchema.annotate({
      description:
        'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
    }),
  ),
  transactionId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'The unique reference of the transaction for which you are raising the dispute.',
  }),
  type: DisputeTypeSchema.annotate({
    description:
      'The type of the dispute.\n\nPossible values: **cancelled**, **duplicate**, **fraud**, **notAsDescribed**, **notDelivered**, **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
  }),
})

export type DisputeRequest = Schema.Schema.Type<typeof DisputeRequestSchema>

export const DisputeResponseSchema = Schema.Struct({
  arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique Acquirer Reference Number (arn) generated by the card scheme for each capture. You can use the `arn` to trace the transaction through its lifecycle.',
      readOnly: true,
    }),
  ),
  cancelledInfo: Schema.optionalKey(
    CancelledInfoSchema.annotate({
      description:
        'Additional information for raising a dispute of `type` **cancelled**. Required for disputes of `type` **cancelled**.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Your description for the dispute.' }),
  ),
  disputedAmount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount for which you dispute the transaction. The disputed amount cannot be greater than the transaction amount. If you do not provide an amount, the entire transaction amount will be disputed.',
    }),
  ),
  duplicateInfo: Schema.optionalKey(
    DuplicateInfoSchema.annotate({
      description:
        'Additional information for raising a dispute of `type` **duplicate**. Required for disputes of `type` **duplicate**.',
    }),
  ),
  fraudInfo: Schema.optionalKey(
    FraudInfoSchema.annotate({
      description:
        'Additional information for raising a dispute of `type` **fraud**. Required for disputes of `type` **fraud**.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the raised dispute.',
      readOnly: true,
    }),
  ),
  notAsDescribedInfo: Schema.optionalKey(
    NotAsDescribedInfoSchema.annotate({
      description:
        'Additional information for raising a dispute of `type` **notAsDescribed**. Required for disputes of `type` **notAsDescribed**.',
    }),
  ),
  notDeliveredInfo: Schema.optionalKey(
    NotDeliveredInfoSchema.annotate({
      description:
        'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
    }),
  ),
  otherInfo: Schema.optionalKey(
    OtherInfoSchema.annotate({
      description:
        'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
    }),
  ),
  status: Schema.optionalKey(
    DisputeStatusSchema.annotate({
      description:
        'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
    }),
  ),
  transactionId: Schema.String.annotate({
    description: 'The unique reference of the transaction for which you are raising the dispute.',
  }),
  type: DisputeTypeSchema.annotate({
    description:
      'The type of the dispute.\n\nPossible values: **cancelled**, **duplicate**, **fraud**, **notAsDescribed**, **notDelivered**, **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
  }),
})

export type DisputeResponse = Schema.Schema.Type<typeof DisputeResponseSchema>

export const NotAsDescribedInfoUpdateSchema = Schema.Struct({
  attemptedToReturn: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates if the cardholder attempted to return the merchandise, but was unsuccessful. Required if the value of `didCardholderReturn` is **false**.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about how the cardholder attempted to return the merchandise and what happened to the merchandise when the return was unsuccessful.',
    }),
  ),
  dateAttemptedToReturn: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, when the cardholder attempted to return the merchandise. Required if the value of `attemptedToReturn` is **true**.',
    }),
  ),
  dateOfCancellation: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, when the goods or services were cancelled by the cardholder. Required if the value of `whoCancelled` is **cardholder**.',
    }),
  ),
  dateOfFirstNegotiations: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, that negotiations with the merchant began. Required if the value of `evidenceOfNegotiationsWithMerchant` is **true**.',
    }),
  ),
  dateOfReturn: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, when the cardholder shipped or handed back the merchandise to the merchant. Required if the value of `didCardholderReturn` is **true**.',
    }),
  ),
  dateReturnReceived: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, when the merchant received the returned merchandise. Required if the value of `didCardholderReturn` is **true**.',
    }),
  ),
  descriptionOfIssue: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2500, {
        expected: 'a string of at most 2500 characters',
      }),
    ).annotate({
      description:
        'Your description of the issue for raising a dispute of `type` **notAsDescribed**. Make sure the cardholder provides information that covers the following:\n\n * A description of the goods or services purchased, and why they did not fit the description of what they thought they purchased.\n\n * If the cardholder cancelled services that they purchased: A description of how the services were cancelled.\n\n * If the cardholder attempted to negotiate a resolution: A description of the negotiations that took place with the merchant.\n\n * If the goods or services were cancelled before shipment: A description of how the cardholder attempted to cancel the goods or services.\n\n * If the cardholder attempted to return the goods: A description of how the cardholder attempted to return the goods and what they did with the goods (for example, destroyed them).',
    }),
  ),
  didAttemptToResolve: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the cardholder attempted to resolve the issue directly with the merchant before raising the dispute.\n\nPossible values: **true**, **false**.',
    }),
  ),
  didCardholderReturn: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates if the cardholder returned the merchandise to the merchant. Required if the value of `goodsOrServices` is **goods**, or if the value of `disputeDueTo` is **defectiveMerchandise**.\n\nPossible values: **true**, **false**.',
    }),
  ),
  didMerchantAcceptCancellation: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates if the merchant accepted the cancellation. Required if the cardholder cancelled the service within 15 days of the current date.\n\nPossible values: **true**, **false**.',
    }),
  ),
  disputeDueTo: Schema.optionalKey(
    DisputeDueToSchema.annotate({
      description:
        'Indicates the kind of dispute being raised by the cardholder.\n\nPossible values: **notAsDescribed**, **defectiveMerchandise**.',
    }),
  ),
  evidenceOfNegotiationsWithMerchant: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates if the cardholder attempted to negotiate a resolution with the merchant before raising the dispute. Required if more than 120 days have passed since both the `lastExpectedDate` and the transaction processing date.\n\nPossible values: **true**, **false**.\n\nIf the value of this parameter is **true**, provide information in `descriptionOfIssue` about the negotiations that took place with the merchant.',
    }),
  ),
  goodsOrServices: Schema.optionalKey(
    Schema.Union([ProductTypeSchema, Schema.Null]).annotate({
      description:
        'The type of purchase being disputed. Required if the value of `disputeDueTo` is **notAsDescribed**.\n\nPossible values: **goods**, **services**.',
    }),
  ),
  isNonFiatOrNft: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates if the transaction is non-fiat or non-fungible token (NFT) related. Required if the value of `goodsOrServices` is **services**.\n\nPossible values: **true**, **false**.',
    }),
  ),
  lastExpectedDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The date, in **YYYY-MM-DD** format, that the merchant promised delivery of the goods or services.',
    }),
  ),
  reasonMerchantRefused: Schema.optionalKey(
    Schema.Union([NotAsDescribedMerchantRefuseAdviseSchema, Schema.Null]).annotate({
      description:
        'The reason the merchant gave for refusing the return. Required if the value of `attemptedToReturn` is **true**.\n\nPossible values:\n\n * **MRRA**: The merchant refused to provide return authorization.\n\n * **MRRM**: The merchant refused to accept the returned merchandise.\n\n * **MICNRM**: The merchant told the cardholder not to return the merchandise.\n\n * **MNLER**: The merchant no longer exists or is not responding.\n\n * **MNPCIR**: The merchant did not provide clear instructions on how to return the merchandise.',
    }),
  ),
  resolutionProhibitedByLaw: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates if local law prohibits the cardholder from attempting to resolve the issue with the merchant. Required if the value of `didAttemptToResolve` is **false**. If this value is also **false**, the dispute cannot proceed.\n\nPossible values: **true**, **false**.',
    }),
  ),
  returnMethod: Schema.optionalKey(
    Schema.Union([ReturnMethodSchema, Schema.Null]).annotate({
      description:
        'The method used to return the merchandise. Required if the value of `didCardholderReturn` is **true**.\n\nPossible values: **faceToFace**, **fedEx**, **dhl**, **ups**, **postalService**, **other**.\n\nIf the value of this parameter is **other**, provide information in `descriptionOfIssue` about how the merchandise was returned.',
    }),
  ),
  shippingTrackingNumber: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description: 'The tracking number for the shipment used to return the merchandise.',
    }),
  ),
  whoCancelled: Schema.optionalKey(
    Schema.Union([CancellingEntitySchema, Schema.Null]).annotate({
      description:
        'The party that initiated cancellation of the service. Required if the value of `goodsOrServices` is **services**.\n\nPossible values: **merchant**, **cardholder**.\n\nIf the value of this parameter is **cardholder**, provide information in `descriptionOfIssue` about how the service was cancelled.',
    }),
  ),
})

export type NotAsDescribedInfoUpdate = Schema.Schema.Type<typeof NotAsDescribedInfoUpdateSchema>

export const PatchableDuplicateInfoSchema = Schema.Struct({
  duplicateTransactionId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        'The transaction id associated with the duplicate charge for which you are disputing. The disputed transaction must be in the same amount as the duplicate transaction.',
    }),
  ),
  sameCard: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The duplicate charge was made on the same card. Possible values: **true**, **false**.',
    }),
  ),
  sameIssuer: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'The issuer associated with each charge is the same. Possible values: **true**, **false**.',
    }),
  ),
})

export type PatchableDuplicateInfo = Schema.Schema.Type<typeof PatchableDuplicateInfoSchema>

export const PatchableFraudInfoSchema = Schema.Struct({
  cardDoesNotBelongToCardholder: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The card is no longer in the cardholder's possession. Set to **true** if the card is lost or stolen.",
    }),
  ),
  cardWasCounterfeited: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The card was counterfeited.' }),
  ),
  descriptionOfIssue: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2500, {
        expected: 'a string of at most 2500 characters',
      }),
    ).annotate({
      description: 'Your description of the issue for raising a dispute of `type` **fraud**.',
    }),
  ),
  reportOnly: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Set to **true** to report fraud to Adyen with no further action, such as a request for a chargeback or fee reversal. The default value is **false**.',
    }),
  ),
})

export type PatchableFraudInfo = Schema.Schema.Type<typeof PatchableFraudInfoSchema>

export const PatchableNotDeliveredInfoSchema = Schema.Struct({
  agreedDeliveryLocation: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ),
    ).annotate({
      description:
        'The delivery location specified by the cardholder. Required if **deliveredToWrongLocation** is **true**.',
    }),
  ),
  dateOfCancellation: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The date the undelivered goods or services were cancelled in YYYY-MM-DD format.',
    }),
  ),
  deliveredToWrongLocation: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates goods were delivered to the wrong location.\n\nPossible values: **true**, **false**.',
    }),
  ),
  descriptionOfIssue: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2500, {
        expected: 'a string of at most 2500 characters',
      }),
    ).annotate({
      description:
        'Your description of the issue for raising a dispute of `type` **notDelivered**.',
    }),
  ),
  didCardholderReturn: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates if the cardholder returned the goods to the merchant. Required if **isDeliveryLate** is **true**.\n\nPossible values: **true**, **false**.',
    }),
  ),
  isDeliveryLate: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates if the goods or services were delivered late. Required if **whatWasNotDelivered** is **goods**.\n\nPossible values: **true**, **false**.',
    }),
  ),
  isMerchantBankrupt: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates if the transaction was processed by a bankrupt merchant.\n\nPossible values: **true**, **false**.',
    }),
  ),
  isNonFiatOrNft: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates if the transaction is non-fiat or non-fungible token (NFT) related.\n\nPossible values: **true**, **false**.',
    }),
  ),
  lastExpectedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date the undelivered goods or services were expected to be delivered in YYYY-MM-DD format.',
    }),
  ),
  whatWasNotDelivered: Schema.optionalKey(
    ProductTypeSchema.annotate({
      description:
        'The type of product that you expected to receive.\n\nPossible values: **goods**, **services**.',
    }),
  ),
  whoCancelled: Schema.optionalKey(
    Schema.Union([CancellingEntitySchema, Schema.Null]).annotate({
      description:
        'The party that initiated the cancellation of the transaction.\n\nPossible values: **merchant**, **cardholder**.',
    }),
  ),
})

export type PatchableNotDeliveredInfo = Schema.Schema.Type<typeof PatchableNotDeliveredInfoSchema>

export const PatchableOtherInfoSchema = Schema.Struct({
  descriptionOfIssue: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2500, {
        expected: 'a string of at most 2500 characters',
      }),
    ).annotate({
      description: 'Your description of the issue for raising a dispute of `type` **other**.',
    }),
  ),
  subType: Schema.optionalKey(
    SubTypeSchema.annotate({
      description:
        'The specific category of **other** dispute that you are raising.\n\nPossible values: **atmDispute**, **cancelledGoodsServices**, **cancelledRecurring**, **counterfeit**, **creditNotProcessed**, **notAsDescribed**.',
    }),
  ),
  whatWasPurchased: Schema.optionalKey(
    ProductTypeSchema.annotate({
      description:
        'The type of product that you purchased.\n\nPossible values: **goods**, **services**.',
    }),
  ),
})

export type PatchableOtherInfo = Schema.Schema.Type<typeof PatchableOtherInfoSchema>

export const PatchableDisputeRequestSchema = Schema.Struct({
  cancelledInfo: Schema.optionalKey(
    Schema.Union([CancelledInfoUpdateSchema, Schema.Null]).annotate({
      description:
        'Additional information for raising a dispute of `type` **cancelled**. Required for disputes of `type` **cancelled**.',
    }),
  ),
  duplicateInfo: Schema.optionalKey(
    Schema.Union([PatchableDuplicateInfoSchema, Schema.Null]).annotate({
      description:
        'Additional information for raising a dispute of `type` **duplicate**. Required for disputes of `type` **duplicate**.',
    }),
  ),
  fraudInfo: Schema.optionalKey(
    Schema.Union([PatchableFraudInfoSchema, Schema.Null]).annotate({
      description:
        'Additional information for raising a dispute of `type` **fraud**. Required for disputes of `type` **fraud**.',
    }),
  ),
  notAsDescribedInfo: Schema.optionalKey(
    Schema.Union([NotAsDescribedInfoUpdateSchema, Schema.Null]).annotate({
      description:
        'Additional information for raising a dispute of `type` **notAsDescribed**. Required for disputes of `type` **notAsDescribed**.',
    }),
  ),
  notDeliveredInfo: Schema.optionalKey(
    Schema.Union([PatchableNotDeliveredInfoSchema, Schema.Null]).annotate({
      description:
        'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
    }),
  ),
  otherInfo: Schema.optionalKey(
    Schema.Union([PatchableOtherInfoSchema, Schema.Null]).annotate({
      description:
        'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Union([DisputeStatusSchema, Schema.Null]).annotate({
      description:
        'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
    }),
  ),
})

export type PatchableDisputeRequest = Schema.Schema.Type<typeof PatchableDisputeRequestSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const getDisputesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String),
      paymentInstrument: Schema.optionalKey(Schema.String),
      createdSince: Schema.optionalKey(Schema.String),
      createdUntil: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Array(DisputeResponseSchema))),
})

export const postDisputesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DisputeRequestSchema),
  response: Schema.toStandardSchemaV1(DisputeResponseSchema),
})

export const getDisputesDisputeIdAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ disputeId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(DisputeAttachmentSchema)),
})

export const postDisputesDisputeIdAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ disputeId: Schema.String })),
  json: Schema.toStandardSchemaV1(DisputeAttachmentSchema),
  response: Schema.toStandardSchemaV1(AttachDocumentResponseSchema),
})

export const getDisputesDisputeIdAttachmentsAttachmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ disputeId: Schema.String, attachmentId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DisputeAttachmentSchema),
})

export const deleteDisputesDisputeIdAttachmentsAttachmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ disputeId: Schema.String, attachmentId: Schema.String }),
  ),
})

export const getDisputesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(DisputeResponseSchema),
})

export const patchDisputesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(PatchableDisputeRequestSchema),
  response: Schema.toStandardSchemaV1(DisputeResponseSchema),
})
