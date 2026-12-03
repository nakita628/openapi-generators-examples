import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BoardPrivacyFilterSchema,
  BoardPrivacySchema,
  BoardSchema,
  BoardSectionSchema,
  BoardUpdatePrivacySchema,
  BoardWithUpdatePrivacySchema,
  CreativeTypeSchema,
  PinReadSchema,
} from '../components'

const t = initTRPC.create()

export const boardsRouter = t.router({
  getBoards: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'privacy?': BoardPrivacyFilterSchema,
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(BoardSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoards: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'description?': 'string | null',
        'is_ads_only?': type('boolean').describe(
          'If set to `true`, the board will be ad-only and can store ad-only Pins.',
        ),
        name: type('string').describe(
          '    Name of the board.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the board name automatically becomes "Ad-only Pins".',
        ),
        'privacy?': BoardPrivacySchema.describe(
          '    Privacy setting for a board. Learn more about [secret](https://help.pinterest.com/en/article/secret-boards)\n    boards and [protected](https://help.pinterest.com/en/business/article/protected-boards) boards.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the `privacy` settng automatically becomes `PROTECTED`. ',
        ),
      }),
    )
    .output(BoardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsBoardId: t.procedure
    .input(
      type({
        board_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(BoardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsBoardId: t.procedure
    .input(
      type({
        board_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(BoardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBoardsBoardId: t.procedure
    .input(
      type({
        board_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'description?': 'string | null',
        'name?': type('string').describe(
          '    Name of the board.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the board name automatically becomes "Ad-only Pins".',
        ),
        'privacy?': BoardUpdatePrivacySchema,
      }),
    )
    .output(BoardWithUpdatePrivacySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsBoardIdPins: t.procedure
    .input(
      type({
        board_id: type('string').and(/^\d+$/),
        'creative_types?': type(CreativeTypeSchema).array(),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'pin_metrics?': 'boolean',
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(PinReadSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsBoardIdSections: t.procedure
    .input(
      type({
        board_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(BoardSectionSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsBoardIdSections: t.procedure
    .input(
      type({
        board_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'id?': 'string',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
      }),
    )
    .output(BoardSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsBoardIdSectionsSectionId: t.procedure
    .input(
      type({
        board_id: type('string').and(/^\d+$/),
        section_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(BoardSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBoardsBoardIdSectionsSectionId: t.procedure
    .input(
      type({
        board_id: type('string').and(/^\d+$/),
        section_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'id?': 'string',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
      }),
    )
    .output(BoardSectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsBoardIdSectionsSectionIdPins: t.procedure
    .input(
      type({
        board_id: type('string').and(/^\d+$/),
        section_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(PinReadSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
