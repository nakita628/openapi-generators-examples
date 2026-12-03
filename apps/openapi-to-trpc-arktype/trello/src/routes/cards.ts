import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActionSchema,
  AttachmentFieldsSchema,
  AttachmentSchema,
  CardFieldsSchema,
  CardSchema,
  CheckItemSchema,
  CustomFieldItemsSchema,
  PosStringOrNumberSchema,
  TrelloIDSchema,
} from '../components'

const t = initTRPC.create()

export const cardsRouter = t.router({
  postCards: t.procedure
    .input(
      type({
        'name?': 'string',
        'desc?': 'string',
        'pos?': type("'top' | 'bottom'").or(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38).atLeast(0),
        ),
        'due?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'start?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'dueComplete?': 'boolean',
        idList: TrelloIDSchema,
        'idMembers?': type(TrelloIDSchema).array(),
        'idLabels?': type(TrelloIDSchema).array(),
        'urlSource?': 'string.url',
        'fileSource?': 'File',
        'mimeType?': 'string',
        'idCardSource?': TrelloIDSchema,
        'keepFromSource?':
          "'all' | 'attachments' | 'checklists' | 'comments' | 'customFields' | 'due' | 'start' | 'labels' | 'members' | 'start' | 'stickers'",
        'address?': 'string',
        'locationName?': 'string',
        'coordinates?': 'string',
        'cardRole?': "'separator' | 'board' | 'mirror' | 'link' | null",
      }),
    )
    .output(CardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsId: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'fields?': 'string',
        'actions?': 'string',
        'attachments?': "'cover' | boolean",
        'attachment_fields?': 'string',
        'members?': 'boolean',
        'member_fields?': 'string',
        'membersVoted?': 'boolean',
        'memberVoted_fields?': 'string',
        'checkItemStates?': 'boolean',
        'checklists?': 'string',
        'checklist_fields?': 'string',
        'board?': 'boolean',
        'board_fields?': 'string',
        'list?': 'boolean',
        'pluginData?': 'boolean',
        'stickers?': 'boolean',
        'sticker_fields?': 'string',
        'customFieldItems?': 'boolean',
      }),
    )
    .output(CardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsId: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'name?': 'string',
        'desc?': 'string',
        'closed?': 'boolean',
        'idMembers?': TrelloIDSchema,
        'idAttachmentCover?': TrelloIDSchema,
        'idList?': TrelloIDSchema,
        'idLabels?': TrelloIDSchema,
        'idBoard?': TrelloIDSchema,
        'pos?': type("'top' | 'bottom'").or(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        ),
        'due?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'start?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'dueComplete?': 'boolean',
        'subscribed?': 'boolean',
        'address?': 'string',
        'locationName?': 'string',
        'coordinates?': 'string',
        'cover?': type({
          'value?': type({
            'color?': type(
              "'pink' | 'yellow' | 'lime' | 'blue' | 'black' | 'orange' | 'red' | 'purple' | 'sky' | 'green'",
            ).describe(
              'One of: `pink, yellow, lime, blue, black, orange, red, purple, sky, green`',
            ),
            'brightness?': type("'dark' | 'light'").describe(
              'Determines whether the text on the cover should be dark or light. Setting it to `light` will make the text on the card cover dark. And vice versa, setting it to dark will make the text on the card cover light',
            ),
            'url?': type('string.url').describe(
              'Used if making an image the cover. Only Unsplash URLs (https://images.unsplash.com/) work.',
            ),
          }).describe(
            "An object containing information regarding the card's cover \n `brightness` can be sent alongside any of the other parameters, but all of the other parameters are mutually exclusive; you can not have the cover be a color and an `idAttachment` at the same time.",
          ),
        }),
      }),
    )
    .output(CardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsId: t.procedure.input(type({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCardsIdField: t.procedure
    .input(type({ id: TrelloIDSchema, field: CardFieldsSchema }))
    .output(CardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdActions: t.procedure
    .input(type({ id: TrelloIDSchema, 'filter?': 'string', 'page?': 'number <= 19' }))
    .output(type(ActionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdAttachments: t.procedure
    .input(type({ id: TrelloIDSchema, 'fields?': 'string', 'filter?': 'string' }))
    .output(type(AttachmentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdAttachments: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'name?': 'string',
        'file?': 'File',
        'mimeType?': 'string',
        'url?': 'string',
        'setCover?': 'boolean',
      }),
    )
    .output(type(AttachmentSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdAttachmentsIdAttachment: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        idAttachment: TrelloIDSchema,
        'fields?': type(AttachmentFieldsSchema).array(),
      }),
    )
    .output(type(AttachmentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdAttachmentsIdAttachment: t.procedure
    .input(type({ id: TrelloIDSchema, idAttachment: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdBoard: t.procedure
    .input(type({ id: TrelloIDSchema, 'fields?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCheckItemStates: t.procedure
    .input(type({ id: TrelloIDSchema, 'fields?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdChecklists: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'checkItems?': "'all' | 'none'",
        'checkItem_fields?':
          "'name' | 'nameData' | 'pos' | 'state' | 'type' | 'due' | 'dueReminder' | 'idMember'",
        'filter?': "'all' | 'none'",
        'fields?': "'all' | 'name' | 'nameData' | 'pos' | 'state' | 'type'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdChecklists: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'name?': 'string',
        'idChecklistSource?': TrelloIDSchema,
        'pos?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCheckItemIdCheckItem: t.procedure
    .input(type({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema, 'fields?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCheckItemIdCheckItem: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        'name?': 'string',
        'state?': "'complete' | 'incomplete'",
        'idChecklist?': TrelloIDSchema,
        'pos?': PosStringOrNumberSchema,
        'due?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'dueReminder?': 'number | null',
        'idMember?': TrelloIDSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdCheckItemIdCheckItem: t.procedure
    .input(type({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdList: t.procedure.input(type({ id: TrelloIDSchema, 'fields?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCardsIdMembers: t.procedure
    .input(type({ id: TrelloIDSchema, 'fields?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdMembersVoted: t.procedure
    .input(type({ id: TrelloIDSchema, 'fields?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdMembersVoted: t.procedure
    .input(type({ id: TrelloIDSchema, value: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdPluginData: t.procedure.input(type({ id: TrelloIDSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCardsIdStickers: t.procedure
    .input(type({ id: TrelloIDSchema, 'fields?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdStickers: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        image: 'string',
        top: type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(-60)
          .atMost(100),
        left: type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(-60)
          .atMost(100),
        zIndex: 'number.integer',
        'rotate?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(0)
          .atMost(360),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdStickersIdSticker: t.procedure
    .input(type({ id: TrelloIDSchema, idSticker: TrelloIDSchema, 'fields?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdStickersIdSticker: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        idSticker: TrelloIDSchema,
        top: type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(-60)
          .atMost(100),
        left: type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(-60)
          .atMost(100),
        zIndex: 'number.integer',
        'rotate?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(0)
          .atMost(360),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdStickersIdSticker: t.procedure
    .input(type({ id: TrelloIDSchema, idSticker: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdActionsIdActionComments: t.procedure
    .input(type({ id: TrelloIDSchema, idAction: TrelloIDSchema, text: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdActionsIdActionComments: t.procedure
    .input(type({ id: TrelloIDSchema, idAction: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardCustomFieldIdCustomFieldItem: t.procedure
    .input(
      type({
        idCard: TrelloIDSchema,
        idCustomField: TrelloIDSchema,
        body: type(
          type({
            'value?': type({
              'text?': 'string',
              'checked?': 'boolean',
              'date?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'number?': 'string',
            }).describe(
              "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined.",
            ),
          }),
        ).or(
          type({
            'idValue?': TrelloIDSchema.describe(
              'The ID of the option for the list type Custom Field',
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardCustomFields: t.procedure
    .input(
      type({
        'customFieldItems?': type(
          type({
            'idCustomField?': type('unknown').describe('The ID of the Custom Field'),
            'value?': type({
              'text?': 'string',
              'checked?': 'boolean',
              'date?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'number?': 'string',
            }).describe(
              "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined. This is optional if Custom Field is list type.",
            ),
            'idValue?': type('unknown').describe(
              'The ID of the option for the list type Custom Field. This is optional if Custom Field is not list type.',
            ),
          }),
        )
          .array()
          .describe(
            'An array of objects containing the custom field ID, key and value, and ID of list type option.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsIdCustomFieldItems: t.procedure
    .input(type({ id: TrelloIDSchema }))
    .output(type(CustomFieldItemsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdActionsComments: t.procedure
    .input(type({ id: TrelloIDSchema, text: 'string' }))
    .output(ActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdIdLabels: t.procedure
    .input(type({ id: TrelloIDSchema, 'value?': TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdIdMembers: t.procedure
    .input(type({ id: TrelloIDSchema, 'value?': TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdLabels: t.procedure
    .input(type({ id: TrelloIDSchema, color: 'string', 'name?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsIdMarkAssociatedNotificationsRead: t.procedure
    .input(type({ id: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdIdLabelsIdLabel: t.procedure
    .input(type({ id: TrelloIDSchema, idLabel: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdIdMembersIdMember: t.procedure
    .input(type({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdMembersVotedIdMember: t.procedure
    .input(type({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItem: t.procedure
    .input(
      type({
        idCard: TrelloIDSchema,
        idCheckItem: TrelloIDSchema,
        'pos?': PosStringOrNumberSchema,
        idChecklist: TrelloIDSchema,
      }),
    )
    .output(CheckItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsIdChecklistsIdChecklist: t.procedure
    .input(type({ id: TrelloIDSchema, idChecklist: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
