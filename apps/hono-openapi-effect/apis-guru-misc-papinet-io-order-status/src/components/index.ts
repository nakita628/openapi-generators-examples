import { Effect, Schema } from 'effect'

export const OrderHeaderSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  numberOfLineItems: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  orderNumber: Schema.String,
  orderStatus: Schema.Literals(['Active', 'Cancelled', 'Completed']),
}).annotate({ identifier: 'OrderHeader' })

export type OrderHeader = Schema.Schema.Type<typeof OrderHeaderSchema>

export const PaginationLinksSchema = Schema.Struct({
  first: Schema.optionalKey(Schema.Struct({ href: Schema.optionalKey(Schema.String) })),
  last: Schema.optionalKey(Schema.Struct({ href: Schema.optionalKey(Schema.String) })),
  next: Schema.Struct({ href: Schema.optionalKey(Schema.String) }),
  prev: Schema.optionalKey(Schema.Struct({ href: Schema.optionalKey(Schema.String) })),
}).annotate({ identifier: 'PaginationLinks' })

export type PaginationLinks = Schema.Schema.Type<typeof PaginationLinksSchema>

export const OrderLineItemSchema = Schema.Struct({
  changeable: Schema.optionalKey(Schema.Boolean),
  id: Schema.String.check(Schema.isUUID()),
  orderLineItemNumber: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
  orderLineItemStatus: Schema.Literals([
    'Cancelled',
    'Completed',
    'Confirmed',
    'Pending',
    'ProductionCompleted',
    'ShipmentCompleted',
  ]),
  quantities: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        quantityContext: Schema.optionalKey(
          Schema.Literals(['Confirmed', 'Invoiced', 'Ordered', 'Produced', 'Shipped']),
        ),
        quantityType: Schema.optionalKey(
          Schema.Literals([
            'Area',
            'Count',
            'GrossWeight',
            'Length',
            'NetNetWeight',
            'NetWeight',
            'NominalWeight',
            'TareWeight',
          ]),
        ),
        quantityUOM: Schema.optionalKey(
          Schema.Literals([
            'Bale',
            'Box',
            'Centimeter',
            'Decimeter',
            'Foot',
            'Gram',
            'HundredPounds',
            'Inch',
            'Kilogram',
            'Kilometer',
            'Meter',
            'MetricTon',
            'Millimeter',
            'Package',
            'PalletUnit',
            'Piece',
            'Pound',
            'PulpUnit',
            'Ream',
            'Reel',
            'Sheet',
            'ShortTon',
            'Skid',
            'SquareDecimeter',
            'SquareFoot',
            'SquareInch',
            'SquareMeter',
            'ThousandPieces',
            'ThousandSquareCentimeters',
            'ThousandSquareFeet',
            'ThousandSquareInches',
            'Yard',
          ]),
        ),
        quantityValue: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
}).annotate({ identifier: 'OrderLineItem' })

export type OrderLineItem = Schema.Schema.Type<typeof OrderLineItemSchema>

export const OrderSchema = (() => {
  const M0 = OrderHeaderSchema
  const M1 = Schema.Struct({
    links: Schema.optionalKey(PaginationLinksSchema),
    orderLineItems: Schema.optionalKey(Schema.Array(OrderLineItemSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Order' })

export type Order = Schema.Schema.Type<typeof OrderSchema>

export const GetOrderSchema = OrderSchema

export type GetOrder = Schema.Schema.Type<typeof GetOrderSchema>

export const ListOfOrdersSchema = Schema.Struct({
  links: Schema.optionalKey(PaginationLinksSchema),
  orders: Schema.optionalKey(Schema.Array(OrderHeaderSchema)),
}).annotate({ identifier: 'ListOfOrders' })

export type ListOfOrders = Schema.Schema.Type<typeof ListOfOrdersSchema>
