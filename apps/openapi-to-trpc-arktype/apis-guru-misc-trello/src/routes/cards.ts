import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cardsRouter = t.router({
  postCards: t.procedure
    .input(
      type({
        key: 'string',
        token: 'string',
        'closed?': type('string').describe(' true or false'),
        'desc?': type('string').describe('a string with a length from 0 to 16384'),
        'due?': type('string').describe('A date, or null'),
        'fileSource?': type('string').describe('A file'),
        'idAttachmentCover?': type('string').describe(
          'Id of the image attachment of this card to use as its cover, or null for no cover',
        ),
        'idBoard?': type('string').describe('id of the board the card should be moved to'),
        'idCardSource?': type('string').describe('The id of the card to copy into a new card.'),
        'idLabels?': type('string').describe(
          'A comma-separated list of objectIds, 24-character hex strings',
        ),
        'idList?': type('string').describe('id of the list that the card should be added to'),
        'idMembers?': type('string').describe(
          'A comma-separated list of objectIds, 24-character hex strings',
        ),
        'keepFromSource?': type('string').describe(
          'Properties of the card to copy over from the source.',
        ),
        'labels?': type('string').describe(
          'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
        ),
        'name?': type('string').describe(
          'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
        ),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
        'subscribed?': type('string').describe(' true or false'),
        'urlSource?': type('string').describe('A URL starting with http:// or https:// or null'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCard: t.procedure
    .input(
      type({
        idCard: 'string',
        'actions?': 'string',
        'actions_entities?': 'string',
        'actions_display?': 'string',
        'actions_limit?': 'string',
        'action_fields?': 'string',
        'action_memberCreator_fields?': 'string',
        'attachments?': 'string',
        'attachment_fields?': 'string',
        'members?': 'string',
        'member_fields?': 'string',
        'membersVoted?': 'string',
        'memberVoted_fields?': 'string',
        'checkItemStates?': 'string',
        'checkItemState_fields?': 'string',
        'checklists?': 'string',
        'checklist_fields?': 'string',
        'board?': 'string',
        'board_fields?': 'string',
        'list?': 'string',
        'list_fields?': 'string',
        'stickers?': 'string',
        'sticker_fields?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCard: t.procedure
    .input(
      type({
        idCard: 'string',
        key: 'string',
        token: 'string',
        'closed?': type('string').describe(' true or false'),
        'desc?': type('string').describe('a string with a length from 0 to 16384'),
        'due?': type('string').describe('A date, or null'),
        'fileSource?': type('string').describe('A file'),
        'idAttachmentCover?': type('string').describe(
          'Id of the image attachment of this card to use as its cover, or null for no cover',
        ),
        'idBoard?': type('string').describe('id of the board the card should be moved to'),
        'idCardSource?': type('string').describe('The id of the card to copy into a new card.'),
        'idLabels?': type('string').describe(
          'A comma-separated list of objectIds, 24-character hex strings',
        ),
        'idList?': type('string').describe('id of the list that the card should be added to'),
        'idMembers?': type('string').describe(
          'A comma-separated list of objectIds, 24-character hex strings',
        ),
        'keepFromSource?': type('string').describe(
          'Properties of the card to copy over from the source.',
        ),
        'labels?': type('string').describe(
          'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
        ),
        'name?': type('string').describe(
          'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
        ),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
        'subscribed?': type('string').describe(' true or false'),
        'urlSource?': type('string').describe('A URL starting with http:// or https:// or null'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCard: t.procedure
    .input(type({ idCard: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardActions: t.procedure
    .input(
      type({
        idCard: 'string',
        'entities?': 'string',
        'display?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        'limit?': 'string',
        'format?': 'string',
        'since?': 'string',
        'before?': 'string',
        'page?': 'string',
        'idModels?': 'string',
        'member?': 'string',
        'member_fields?': 'string',
        'memberCreator?': 'string',
        'memberCreator_fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardActionsComments: t.procedure
    .input(
      type({
        idCard: 'string',
        key: 'string',
        token: 'string',
        'text?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardActionsIdActionComments: t.procedure
    .input(
      type({
        idCard: 'string',
        idAction: 'string',
        key: 'string',
        token: 'string',
        'text?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardActionsIdActionComments: t.procedure
    .input(type({ idCard: 'string', idAction: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardAttachments: t.procedure
    .input(
      type({
        idCard: 'string',
        'fields?': 'string',
        'filter?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardAttachments: t.procedure
    .input(
      type({
        idCard: 'string',
        key: 'string',
        token: 'string',
        'file?': type('string').describe('A file'),
        'mimeType?': type('string').describe('a string with a length from 0 to 256'),
        'name?': type('string').describe('a string with a length from 0 to 256'),
        'url?': type('string').describe('A URL starting with http:// or https:// or null'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardAttachmentsIdAttachment: t.procedure
    .input(
      type({
        idCard: 'string',
        idAttachment: 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardAttachmentsIdAttachment: t.procedure
    .input(type({ idCard: 'string', idAttachment: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardBoard: t.procedure
    .input(type({ idCard: 'string', 'fields?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardBoardField: t.procedure
    .input(type({ idCard: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardCheckItemStates: t.procedure
    .input(type({ idCard: 'string', 'fields?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardChecklistIdChecklistCurrentCheckItemIdCheckItem: t.procedure
    .input(
      type({
        idCard: 'string',
        idChecklistCurrent: 'string',
        idCheckItem: 'string',
        key: 'string',
        token: 'string',
        'idChecklist?': type('string').describe('An id, or null'),
        'name?': type('string').describe('a string with a length from 1 to 16384'),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
        'state?': type('string').describe('One of: complete, false, incomplete or true'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardChecklistIdChecklistCheckItem: t.procedure
    .input(
      type({
        idCard: 'string',
        idChecklist: 'string',
        key: 'string',
        token: 'string',
        'name?': type('string').describe('a string with a length from 1 to 16384'),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardChecklistIdChecklistCheckItemIdCheckItem: t.procedure
    .input(
      type({
        idCard: 'string',
        idChecklist: 'string',
        idCheckItem: 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardChecklistIdChecklistCheckItemIdCheckItemConvertToCard: t.procedure
    .input(
      type({
        idCard: 'string',
        idChecklist: 'string',
        idCheckItem: 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemName: t.procedure
    .input(
      type({
        idCard: 'string',
        idChecklist: 'string',
        idCheckItem: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemPos: t.procedure
    .input(
      type({
        idCard: 'string',
        idChecklist: 'string',
        idCheckItem: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('A position. top , bottom , or a positive number.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemState: t.procedure
    .input(
      type({
        idCard: 'string',
        idChecklist: 'string',
        idCheckItem: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('One of: complete, false, incomplete or true'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardChecklists: t.procedure
    .input(
      type({
        idCard: 'string',
        'cards?': 'string',
        'card_fields?': 'string',
        'checkItems?': 'string',
        'checkItem_fields?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardChecklists: t.procedure
    .input(
      type({
        idCard: 'string',
        key: 'string',
        token: 'string',
        'idChecklistSource?': type('string').describe(
          'The id of the source checklist to copy into a new checklist.',
        ),
        'name?': type('string').describe('a string with a length from 0 to 16384'),
        'value?': type('string').describe(
          'The id of the checklist to add to the card, or null to create a new one.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardChecklistsIdChecklist: t.procedure
    .input(type({ idCard: 'string', idChecklist: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardClosed: t.procedure
    .input(
      type({
        idCard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardDesc: t.procedure
    .input(
      type({
        idCard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('a string with a length from 0 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardDue: t.procedure
    .input(
      type({
        idCard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('A date, or null'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardIdAttachmentCover: t.procedure
    .input(
      type({
        idCard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(
          'Id of the image attachment of this card to use as its cover, or null for no cover',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardIdBoard: t.procedure
    .input(
      type({
        idCard: 'string',
        key: 'string',
        token: 'string',
        'idList?': type('string').describe(
          'id of the list that the card should be moved to on the new board',
        ),
        'value?': type('string').describe('id of the board the card should be moved to'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardIdLabels: t.procedure
    .input(
      type({
        idCard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('The id of the label to add'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardIdLabelsIdLabel: t.procedure
    .input(type({ idCard: 'string', idLabel: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardIdList: t.procedure
    .input(
      type({
        idCard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('id of the list the card should be moved to'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardIdMembers: t.procedure
    .input(
      type({
        idCard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('The id of the member to add to the card'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardIdMembers: t.procedure
    .input(
      type({
        idCard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('The id of the member to add to the card'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardIdMembersIdMember: t.procedure
    .input(type({ idCard: 'string', idMember: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardLabels: t.procedure
    .input(
      type({
        idCard: 'string',
        key: 'string',
        token: 'string',
        'color?': type('string').describe('A valid label color or null'),
        'name?': type('string').describe('a string with a length from 0 to 16384'),
        'value?': type('string').describe(
          'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardLabels: t.procedure
    .input(
      type({
        idCard: 'string',
        key: 'string',
        token: 'string',
        'color?': type('string').describe('A valid label color or null'),
        'name?': type('string').describe('a string with a length from 0 to 16384'),
        'value?': type('string').describe(
          'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardLabelsColor: t.procedure
    .input(type({ idCard: 'string', color: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardList: t.procedure
    .input(type({ idCard: 'string', 'fields?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardListField: t.procedure
    .input(type({ idCard: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardMarkAssociatedNotificationsRead: t.procedure
    .input(type({ idCard: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardMembers: t.procedure
    .input(type({ idCard: 'string', 'fields?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardMembersVoted: t.procedure
    .input(type({ idCard: 'string', 'fields?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardMembersVoted: t.procedure
    .input(
      type({
        idCard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('The id of the member to vote &#39;yes&#39; on the card'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardMembersVotedIdMember: t.procedure
    .input(type({ idCard: 'string', idMember: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardName: t.procedure
    .input(
      type({
        idCard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardPos: t.procedure
    .input(
      type({
        idCard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('A position. top , bottom , or a positive number.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardStickers: t.procedure
    .input(type({ idCard: 'string', 'fields?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdCardStickers: t.procedure
    .input(
      type({
        idCard: 'string',
        key: 'string',
        token: 'string',
        'image?': type('string').describe('a string with a length from 0 to 16384'),
        'left?': type('string').describe('undefined'),
        'rotate?': type('string').describe('undefined'),
        'top?': type('string').describe('undefined'),
        'zIndex?': type('string').describe('Valid Z values for stickers, must be an integer'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardStickersIdSticker: t.procedure
    .input(
      type({
        idCard: 'string',
        idSticker: 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardStickersIdSticker: t.procedure
    .input(
      type({
        idCard: 'string',
        idSticker: 'string',
        key: 'string',
        token: 'string',
        'image?': type('string').describe('a string with a length from 0 to 16384'),
        'left?': type('string').describe('undefined'),
        'rotate?': type('string').describe('undefined'),
        'top?': type('string').describe('undefined'),
        'zIndex?': type('string').describe('Valid Z values for stickers, must be an integer'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCardStickersIdSticker: t.procedure
    .input(type({ idCard: 'string', idSticker: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardSubscribed: t.procedure
    .input(
      type({
        idCard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCardField: t.procedure
    .input(type({ idCard: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
