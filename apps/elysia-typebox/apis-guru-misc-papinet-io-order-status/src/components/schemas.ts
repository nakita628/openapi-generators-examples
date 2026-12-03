import { t } from 'elysia'

export const OrderHeaderSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  numberOfLineItems: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  orderNumber: t.String(),
  orderStatus: t.UnionEnum(['Active', 'Cancelled', 'Completed'], { default: undefined }),
})

export const PaginationLinksSchema = t.Object({
  first: t.Optional(t.Object({ href: t.Optional(t.String()) })),
  last: t.Optional(t.Object({ href: t.Optional(t.String()) })),
  next: t.Object({ href: t.Optional(t.String()) }),
  prev: t.Optional(t.Object({ href: t.Optional(t.String()) })),
})

export const OrderLineItemSchema = t.Object({
  changeable: t.Optional(t.Boolean()),
  id: t.String({ format: 'uuid' }),
  orderLineItemNumber: t.Number({ minimum: 0 }),
  orderLineItemStatus: t.UnionEnum(
    ['Cancelled', 'Completed', 'Confirmed', 'Pending', 'ProductionCompleted', 'ShipmentCompleted'],
    { default: undefined },
  ),
  quantities: t.Optional(
    t.Array(
      t.Object({
        quantityContext: t.Optional(
          t.UnionEnum(['Confirmed', 'Invoiced', 'Ordered', 'Produced', 'Shipped'], {
            default: undefined,
          }),
        ),
        quantityType: t.Optional(
          t.UnionEnum(
            [
              'Area',
              'Count',
              'GrossWeight',
              'Length',
              'NetNetWeight',
              'NetWeight',
              'NominalWeight',
              'TareWeight',
            ],
            { default: undefined },
          ),
        ),
        quantityUOM: t.Optional(
          t.UnionEnum(
            [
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
            ],
            { default: undefined },
          ),
        ),
        quantityValue: t.Optional(t.Number()),
      }),
    ),
  ),
})

export const OrderSchema = t.Intersect([
  OrderHeaderSchema,
  t.Object({
    links: t.Optional(PaginationLinksSchema),
    orderLineItems: t.Optional(t.Array(OrderLineItemSchema)),
  }),
])

export const GetOrderSchema = OrderSchema

export const ListOfOrdersSchema = t.Object({
  links: t.Optional(PaginationLinksSchema),
  orders: t.Optional(t.Array(OrderHeaderSchema)),
})
