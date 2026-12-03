import { t, type UnwrapSchema } from 'elysia'

export const QuoteVersionsModel = {
  findQuoteVersionParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  approveQuoteVersionParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  voidQuoteVersionParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
  cloneQuoteVersionParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
  }),
} as const

export type QuoteVersionsModel = {
  [k in keyof typeof QuoteVersionsModel]: UnwrapSchema<(typeof QuoteVersionsModel)[k]>
}
