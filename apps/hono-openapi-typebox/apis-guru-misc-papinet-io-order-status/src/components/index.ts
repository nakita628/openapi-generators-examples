import { Type, type Static } from 'typebox'

export const OrderHeaderSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    numberOfLineItems: Type.Integer({ minimum: 0 }),
    orderNumber: Type.String(),
    orderStatus: Type.Union([
      Type.Literal('Active'),
      Type.Literal('Cancelled'),
      Type.Literal('Completed'),
    ]),
  },
  { ref: 'OrderHeader' },
)

export type OrderHeader = Static<typeof OrderHeaderSchema>

export const PaginationLinksSchema = Type.Object(
  {
    first: Type.Optional(Type.Object({ href: Type.Optional(Type.String()) })),
    last: Type.Optional(Type.Object({ href: Type.Optional(Type.String()) })),
    next: Type.Object({ href: Type.Optional(Type.String()) }),
    prev: Type.Optional(Type.Object({ href: Type.Optional(Type.String()) })),
  },
  { ref: 'PaginationLinks' },
)

export type PaginationLinks = Static<typeof PaginationLinksSchema>

export const OrderLineItemSchema = Type.Object(
  {
    changeable: Type.Optional(Type.Boolean()),
    id: Type.String({ format: 'uuid' }),
    orderLineItemNumber: Type.Number({ minimum: 0 }),
    orderLineItemStatus: Type.Union([
      Type.Literal('Cancelled'),
      Type.Literal('Completed'),
      Type.Literal('Confirmed'),
      Type.Literal('Pending'),
      Type.Literal('ProductionCompleted'),
      Type.Literal('ShipmentCompleted'),
    ]),
    quantities: Type.Optional(
      Type.Array(
        Type.Object({
          quantityContext: Type.Optional(
            Type.Union([
              Type.Literal('Confirmed'),
              Type.Literal('Invoiced'),
              Type.Literal('Ordered'),
              Type.Literal('Produced'),
              Type.Literal('Shipped'),
            ]),
          ),
          quantityType: Type.Optional(
            Type.Union([
              Type.Literal('Area'),
              Type.Literal('Count'),
              Type.Literal('GrossWeight'),
              Type.Literal('Length'),
              Type.Literal('NetNetWeight'),
              Type.Literal('NetWeight'),
              Type.Literal('NominalWeight'),
              Type.Literal('TareWeight'),
            ]),
          ),
          quantityUOM: Type.Optional(
            Type.Union([
              Type.Literal('Bale'),
              Type.Literal('Box'),
              Type.Literal('Centimeter'),
              Type.Literal('Decimeter'),
              Type.Literal('Foot'),
              Type.Literal('Gram'),
              Type.Literal('HundredPounds'),
              Type.Literal('Inch'),
              Type.Literal('Kilogram'),
              Type.Literal('Kilometer'),
              Type.Literal('Meter'),
              Type.Literal('MetricTon'),
              Type.Literal('Millimeter'),
              Type.Literal('Package'),
              Type.Literal('PalletUnit'),
              Type.Literal('Piece'),
              Type.Literal('Pound'),
              Type.Literal('PulpUnit'),
              Type.Literal('Ream'),
              Type.Literal('Reel'),
              Type.Literal('Sheet'),
              Type.Literal('ShortTon'),
              Type.Literal('Skid'),
              Type.Literal('SquareDecimeter'),
              Type.Literal('SquareFoot'),
              Type.Literal('SquareInch'),
              Type.Literal('SquareMeter'),
              Type.Literal('ThousandPieces'),
              Type.Literal('ThousandSquareCentimeters'),
              Type.Literal('ThousandSquareFeet'),
              Type.Literal('ThousandSquareInches'),
              Type.Literal('Yard'),
            ]),
          ),
          quantityValue: Type.Optional(Type.Number()),
        }),
      ),
    ),
  },
  { ref: 'OrderLineItem' },
)

export type OrderLineItem = Static<typeof OrderLineItemSchema>

export const OrderSchema = Type.Intersect(
  [
    OrderHeaderSchema,
    Type.Object({
      links: Type.Optional(PaginationLinksSchema),
      orderLineItems: Type.Optional(Type.Array(OrderLineItemSchema)),
    }),
  ],
  { ref: 'Order' },
)

export type Order = Static<typeof OrderSchema>

export const GetOrderSchema = OrderSchema

export type GetOrder = Static<typeof GetOrderSchema>

export const ListOfOrdersSchema = Type.Object(
  {
    links: Type.Optional(PaginationLinksSchema),
    orders: Type.Optional(Type.Array(OrderHeaderSchema)),
  },
  { ref: 'ListOfOrders' },
)

export type ListOfOrders = Static<typeof ListOfOrdersSchema>
