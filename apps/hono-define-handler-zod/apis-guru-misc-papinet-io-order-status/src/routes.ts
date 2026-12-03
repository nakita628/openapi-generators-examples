import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const OrderHeaderSchema = z.object({
  id: z.uuid(),
  numberOfLineItems: z.int().min(0),
  orderNumber: z.string(),
  orderStatus: z.enum(['Active', 'Cancelled', 'Completed']),
})

export type OrderHeader = z.infer<typeof OrderHeaderSchema>

export const PaginationLinksSchema = z.object({
  first: z.object({ href: z.string().exactOptional() }).exactOptional(),
  last: z.object({ href: z.string().exactOptional() }).exactOptional(),
  next: z.object({ href: z.string().exactOptional() }),
  prev: z.object({ href: z.string().exactOptional() }).exactOptional(),
})

export type PaginationLinks = z.infer<typeof PaginationLinksSchema>

export const OrderLineItemSchema = z.object({
  changeable: z.boolean().exactOptional(),
  id: z.uuid(),
  orderLineItemNumber: z.number().min(0),
  orderLineItemStatus: z.enum([
    'Cancelled',
    'Completed',
    'Confirmed',
    'Pending',
    'ProductionCompleted',
    'ShipmentCompleted',
  ]),
  quantities: z
    .array(
      z.object({
        quantityContext: z
          .enum(['Confirmed', 'Invoiced', 'Ordered', 'Produced', 'Shipped'])
          .exactOptional(),
        quantityType: z
          .enum([
            'Area',
            'Count',
            'GrossWeight',
            'Length',
            'NetNetWeight',
            'NetWeight',
            'NominalWeight',
            'TareWeight',
          ])
          .exactOptional(),
        quantityUOM: z
          .enum([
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
          ])
          .exactOptional(),
        quantityValue: z.number().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type OrderLineItem = z.infer<typeof OrderLineItemSchema>

export const OrderSchema = z.intersection(
  OrderHeaderSchema,
  z.object({
    links: PaginationLinksSchema.exactOptional(),
    orderLineItems: z.array(OrderLineItemSchema).exactOptional(),
  }),
)

export type Order = z.infer<typeof OrderSchema>

export const GetOrderSchema = OrderSchema

export type GetOrder = z.infer<typeof GetOrderSchema>

export const ListOfOrdersSchema = z.object({
  links: PaginationLinksSchema.exactOptional(),
  orders: z.array(OrderHeaderSchema).exactOptional(),
})

export type ListOfOrders = z.infer<typeof ListOfOrdersSchema>

export const getOrdersHandler = defineHandler({
  query: z.object({
    orderStatus: z.enum(['Active', 'Cancelled', 'Completed']).exactOptional(),
    offset: z.string().exactOptional(),
    limit: z.string().exactOptional(),
  }),
  response: ListOfOrdersSchema,
})

export const getOrdersOrderIdHandler = defineHandler({
  param: z.object({ orderId: z.uuid() }),
  response: OrderSchema,
})
