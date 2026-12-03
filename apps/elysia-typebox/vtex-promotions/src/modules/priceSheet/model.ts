import { t, type UnwrapSchema } from 'elysia'
import { SavepriceRequestSchema } from '../../components/schemas'

export const PriceSheetModel = {
  SavepriceQuery: t.Object({ an: t.String({ example: '{{accountName}}' }) }),
  SavepriceHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SavepriceBody: t.Array(SavepriceRequestSchema, { description: '' }),
  GetallpagedParams: t.Object({ page: t.String(), pageSize: t.String() }),
  GetallpagedQuery: t.Object({ an: t.String({ example: '{{accountName}}' }) }),
  GetallpagedHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  PricebycontextQuery: t.Object({ an: t.String({ example: '{{accountName}}' }) }),
  PricebycontextHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  PricebyskuIdParams: t.Object({ skuId: t.String() }),
  PricebyskuIdQuery: t.Object({ an: t.String({ example: '{{accountName}}' }) }),
  PricebyskuIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  DeletebyskuIdParams: t.Object({ skuId: t.String() }),
  DeletebyskuIdQuery: t.Object({ an: t.String({ example: '{{accountName}}' }) }),
  DeletebyskuIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  PricebyskuIdandtradePolicyParams: t.Object({ skuId: t.String(), tradePolicy: t.String() }),
  PricebyskuIdandtradePolicyQuery: t.Object({ an: t.String({ example: '{{accountName}}' }) }),
  PricebyskuIdandtradePolicyHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
} as const

export type PriceSheetModel = {
  [k in keyof typeof PriceSheetModel]: UnwrapSchema<(typeof PriceSheetModel)[k]>
}
