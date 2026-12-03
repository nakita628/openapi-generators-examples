import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const OrderHeaderSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  numberOfLineItems: v.pipe(v.number(), v.integer(), v.minValue(0)),
  orderNumber: v.string(),
  orderStatus: v.picklist(['Active', 'Cancelled', 'Completed']),
})

export type OrderHeader = v.InferOutput<typeof OrderHeaderSchema>

export const PaginationLinksSchema = v.object({
  first: v.optional(v.partial(v.object({ href: v.string() }))),
  last: v.optional(v.partial(v.object({ href: v.string() }))),
  next: v.partial(v.object({ href: v.string() })),
  prev: v.optional(v.partial(v.object({ href: v.string() }))),
})

export type PaginationLinks = v.InferOutput<typeof PaginationLinksSchema>

export const OrderLineItemSchema = v.object({
  changeable: v.optional(v.boolean()),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  orderLineItemNumber: v.pipe(v.number(), v.minValue(0)),
  orderLineItemStatus: v.picklist([
    'Cancelled',
    'Completed',
    'Confirmed',
    'Pending',
    'ProductionCompleted',
    'ShipmentCompleted',
  ]),
  quantities: v.optional(
    v.array(
      v.partial(
        v.object({
          quantityContext: v.picklist(['Confirmed', 'Invoiced', 'Ordered', 'Produced', 'Shipped']),
          quantityType: v.picklist([
            'Area',
            'Count',
            'GrossWeight',
            'Length',
            'NetNetWeight',
            'NetWeight',
            'NominalWeight',
            'TareWeight',
          ]),
          quantityUOM: v.picklist([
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
          quantityValue: v.number(),
        }),
      ),
    ),
  ),
})

export type OrderLineItem = v.InferOutput<typeof OrderLineItemSchema>

export const OrderSchema = v.intersect([
  OrderHeaderSchema,
  v.partial(
    v.object({ links: PaginationLinksSchema, orderLineItems: v.array(OrderLineItemSchema) }),
  ),
])

export type Order = v.InferOutput<typeof OrderSchema>

export const GetOrderSchema = OrderSchema

export type GetOrder = v.InferOutput<typeof GetOrderSchema>

export const ListOfOrdersSchema = v.partial(
  v.object({ links: PaginationLinksSchema, orders: v.array(OrderHeaderSchema) }),
)

export type ListOfOrders = v.InferOutput<typeof ListOfOrdersSchema>

export const getOrdersHandler = defineHandler({
  query: v.partial(
    v.object({
      orderStatus: v.picklist(['Active', 'Cancelled', 'Completed']),
      offset: v.string(),
      limit: v.string(),
    }),
  ),
  response: ListOfOrdersSchema,
})

export const getOrdersOrderIdHandler = defineHandler({
  param: v.object({
    orderId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OrderSchema,
})
