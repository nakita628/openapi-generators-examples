import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const qrRouter = t.router({
  getQr: t.procedure
    .input(
      type({
        'text?': 'string',
        'width?': 'number.integer',
        'height?': 'number.integer',
        'format?': 'string',
        'margin?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQr: t.procedure
    .input(
      type({
        'format?': type('string').describe(
          "The output format of the QR code, e.g., 'png' or 'svg'.",
        ),
        'height?': type('number.integer').describe('The height of the QR code in pixels.'),
        'margin?': type('number.integer').describe('The margin around the QR code in pixels.'),
        'text?': type('string').describe('The text to be encoded in the QR code.'),
        'width?': type('number.integer').describe('The width of the QR code in pixels.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
