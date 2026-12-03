import { t, type UnwrapSchema } from 'elysia'
import { BoardSchema, BoardSectionSchema, PinReadSchema } from '../../components/schemas'

export const BoardsModel = {
  boardsListQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
    privacy: t.Optional(
      t.UnionEnum(['ALL', 'PUBLIC', 'PROTECTED', 'SECRET', 'PUBLIC_AND_SECRET'], {
        default: undefined,
      }),
    ),
    bookmark: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 25 })),
  }),
  boardsListResponse200: t.Object({
    bookmark: t.Optional(t.Union([t.String(), t.Null()])),
    items: t.Array(BoardSchema),
  }),
  boardsCreateQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
  boardsGetParams: t.Object({ board_id: t.String({ pattern: '^\\d+$' }) }),
  boardsGetQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
  boardsDeleteParams: t.Object({ board_id: t.String({ pattern: '^\\d+$' }) }),
  boardsDeleteQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
  boardsUpdateParams: t.Object({ board_id: t.String({ pattern: '^\\d+$' }) }),
  boardsUpdateQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
  boardsListPinsParams: t.Object({ board_id: t.String({ pattern: '^\\d+$' }) }),
  boardsListPinsQuery: t.Object({
    creative_types: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'REGULAR',
            'VIDEO',
            'SHOPPING',
            'CAROUSEL',
            'MAX_VIDEO',
            'SHOP_THE_PIN',
            'COLLECTION',
            'IDEA',
            'SHOWCASE',
            'QUIZ',
            'COLLAGE',
            'MAX_WIDTH_REGULAR_COLLECTION',
            'MAX_WIDTH_VIDEO_COLLECTION',
            'APP',
            'CTV_VIDEO',
            'SEARCH_TEXT_AD',
          ],
          {
            title: 'CreativeType enum used ads',
            description:
              'Ad creative type enum.\n**Note:** SHOP_THE_PIN has been deprecated. Please use COLLECTION instead.',
            default: undefined,
          },
        ),
      ),
    ),
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
    pin_metrics: t.Optional(t.Boolean({ default: false })),
    bookmark: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 25 })),
  }),
  boardsListPinsResponse200: t.Object({
    bookmark: t.Optional(t.Union([t.String(), t.Null()])),
    items: t.Array(PinReadSchema),
  }),
  boardSectionsListParams: t.Object({ board_id: t.String({ pattern: '^\\d+$' }) }),
  boardSectionsListQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
    bookmark: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 25 })),
  }),
  boardSectionsListResponse200: t.Object({
    bookmark: t.Optional(t.Union([t.String(), t.Null()])),
    items: t.Array(BoardSectionSchema),
  }),
  boardSectionsCreateParams: t.Object({ board_id: t.String({ pattern: '^\\d+$' }) }),
  boardSectionsCreateQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
  boardSectionsDeleteParams: t.Object({
    board_id: t.String({ pattern: '^\\d+$' }),
    section_id: t.String({ pattern: '^\\d+$' }),
  }),
  boardSectionsDeleteQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
  boardSectionsUpdateParams: t.Object({
    board_id: t.String({ pattern: '^\\d+$' }),
    section_id: t.String({ pattern: '^\\d+$' }),
  }),
  boardSectionsUpdateQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
  boardSectionsListPinsParams: t.Object({
    board_id: t.String({ pattern: '^\\d+$' }),
    section_id: t.String({ pattern: '^\\d+$' }),
  }),
  boardSectionsListPinsQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
    bookmark: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 25 })),
  }),
  boardSectionsListPinsResponse200: t.Object({
    bookmark: t.Optional(t.Union([t.String(), t.Null()])),
    items: t.Array(PinReadSchema),
  }),
} as const

export type BoardsModel = { [k in keyof typeof BoardsModel]: UnwrapSchema<(typeof BoardsModel)[k]> }
