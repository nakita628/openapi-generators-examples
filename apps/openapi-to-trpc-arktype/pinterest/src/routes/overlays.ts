import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OverlayCreateSchema, OverlayImagesRequestUpdateSchema, OverlaySchema } from '../components'

const t = initTRPC.create()

export const overlaysRouter = t.router({
  getOverlays: t.procedure
    .input(
      type({ 'bookmark?': 'string', 'page_size?': 'number.integer >= 1 & number.integer <= 250' }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(OverlaySchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOverlays: t.procedure
    .input(OverlayCreateSchema)
    .output(OverlaySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOverlaysId: t.procedure
    .input(type({ id: type('string').and(/^\d+$/) }))
    .output(OverlaySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOverlaysId: t.procedure
    .input(type({ id: type('string').and(/^\d+$/) }))
    .output(OverlaySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOverlaysId: t.procedure
    .input(
      type({
        id: type('string').and(/^\d+$/),
        'end_time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'End time of the overlay as a Unix timestamp. In requests, use seconds since epoch. Responses return milliseconds since epoch. Must be greater than start_time when set.',
          ),
        'images_input?': OverlayImagesRequestUpdateSchema.describe(
          'Overlay images input for create/update requests. Accepts either base64-encoded image data or image URLs with aspect ratios.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Name of the overlay. Max length 100 characters.'),
        'start_time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Start time of the overlay as a Unix timestamp. In requests, use seconds since epoch. Responses return milliseconds since epoch.',
          ),
        'user_overlay_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Merchant-provided overlay ID for external reference. Max length 50 characters when provided.',
          ),
      }),
    )
    .output(OverlaySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
