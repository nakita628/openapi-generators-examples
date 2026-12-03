import { t } from 'elysia'

export const ActionsSchema = t.Object({
  text: t.Optional(t.String({ description: 'a string with a length from 1 to 16384' })),
})

export const ActionsCommentsSchema = t.Object({
  text: t.Optional(t.String({ description: 'a string with a length from 1 to 16384' })),
})

export const ActionsTextSchema = t.Object({
  value: t.Optional(t.String({ description: 'a string with a length from 1 to 16384' })),
})

export const BoardsSchema = t.Object({
  closed: t.Optional(t.String({ description: ' true or false' })),
  desc: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
  idBoardSource: t.Optional(
    t.String({ description: 'The id of the board to copy into the new board' }),
  ),
  idOrganization: t.Optional(
    t.String({ description: 'The id or name of the organization to add the board to.' }),
  ),
  keepFromSource: t.Optional(t.String({ description: 'Components of the source board to copy.' })),
  'labelNames/blue': t.Optional(
    t.String({ description: 'a string with a length from 0 to 16384' }),
  ),
  'labelNames/green': t.Optional(
    t.String({ description: 'a string with a length from 0 to 16384' }),
  ),
  'labelNames/orange': t.Optional(
    t.String({ description: 'a string with a length from 0 to 16384' }),
  ),
  'labelNames/purple': t.Optional(
    t.String({ description: 'a string with a length from 0 to 16384' }),
  ),
  'labelNames/red': t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
  'labelNames/yellow': t.Optional(
    t.String({ description: 'a string with a length from 0 to 16384' }),
  ),
  name: t.Optional(t.String({ description: 'a string with a length from 1 to 16384' })),
  powerUps: t.Optional(
    t.String({
      description: 'all or a comma-separated list of: calendar, cardAging, recap or voting',
    }),
  ),
  'prefs/background': t.Optional(
    t.String({ description: 'A standard background name, or the id of a custom background' }),
  ),
  'prefs/calendarFeedEnabled': t.Optional(t.String({ description: ' true or false' })),
  'prefs/cardAging': t.Optional(t.String({ description: 'One of: pirate or regular' })),
  'prefs/cardCovers': t.Optional(t.String({ description: ' true or false' })),
  'prefs/comments': t.Optional(
    t.String({ description: 'One of: disabled, members, observers, org or public' }),
  ),
  'prefs/invitations': t.Optional(t.String({ description: 'One of: admins or members' })),
  'prefs/permissionLevel': t.Optional(t.String({ description: 'One of: org, private or public' })),
  'prefs/selfJoin': t.Optional(t.String({ description: ' true or false' })),
  'prefs/voting': t.Optional(
    t.String({ description: 'One of: disabled, members, observers, org or public' }),
  ),
  prefs_background: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
  prefs_cardAging: t.Optional(t.String({ description: 'One of: pirate or regular' })),
  prefs_cardCovers: t.Optional(t.String({ description: ' true or false' })),
  prefs_comments: t.Optional(
    t.String({ description: 'One of: disabled, members, observers, org or public' }),
  ),
  prefs_invitations: t.Optional(t.String({ description: 'One of: admins or members' })),
  prefs_permissionLevel: t.Optional(t.String({ description: 'One of: org, private or public' })),
  prefs_selfJoin: t.Optional(t.String({ description: ' true or false' })),
  prefs_voting: t.Optional(
    t.String({ description: 'One of: disabled, members, observers, org or public' }),
  ),
  subscribed: t.Optional(t.String({ description: ' true or false' })),
})

export const BoardsChecklistsSchema = t.Object({
  name: t.Optional(t.String({ description: 'a string with a length from 1 to 16384' })),
})

export const BoardsClosedSchema = t.Object({
  value: t.Optional(t.String({ description: ' true or false' })),
})

export const BoardsDescSchema = t.Object({
  value: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
})

export const BoardsIdOrganizationSchema = t.Object({
  value: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
})

export const BoardsLabelsSchema = t.Object({
  color: t.Optional(t.String({ description: 'A valid label color or null' })),
  name: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
})

export const BoardsListsSchema = t.Object({
  name: t.Optional(t.String({ description: 'a string with a length from 1 to 16384' })),
  pos: t.Optional(t.String({ description: 'A position. top , bottom , or a positive number.' })),
})

export const BoardsMembersSchema = t.Object({
  email: t.Optional(t.String({ description: 'An email address' })),
  fullName: t.Optional(
    t.String({
      description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
    }),
  ),
  type: t.Optional(t.String({ description: 'One of: admin, normal or observer' })),
})

export const BoardsMembershipsSchema = t.Object({
  member_fields: t.Optional(
    t.String({
      description:
        'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
    }),
  ),
  type: t.Optional(t.String({ description: 'One of: admin, normal or observer' })),
})

export const BoardsNameSchema = t.Object({
  value: t.Optional(t.String({ description: 'a string with a length from 1 to 16384' })),
})

export const BoardsPowerUpsSchema = t.Object({
  value: t.Optional(t.String({ description: 'One of: calendar, cardAging, recap or voting' })),
})

export const BoardsSubscribedSchema = t.Object({
  value: t.Optional(t.String({ description: ' true or false' })),
})

export const CardsSchema = t.Object({
  closed: t.Optional(t.String({ description: ' true or false' })),
  desc: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
  due: t.Optional(t.String({ description: 'A date, or null' })),
  fileSource: t.Optional(t.String({ description: 'A file' })),
  idAttachmentCover: t.Optional(
    t.String({
      description:
        'Id of the image attachment of this card to use as its cover, or null for no cover',
    }),
  ),
  idBoard: t.Optional(t.String({ description: 'id of the board the card should be moved to' })),
  idCardSource: t.Optional(
    t.String({ description: 'The id of the card to copy into a new card.' }),
  ),
  idLabels: t.Optional(
    t.String({ description: 'A comma-separated list of objectIds, 24-character hex strings' }),
  ),
  idList: t.Optional(t.String({ description: 'id of the list that the card should be added to' })),
  idMembers: t.Optional(
    t.String({ description: 'A comma-separated list of objectIds, 24-character hex strings' }),
  ),
  keepFromSource: t.Optional(
    t.String({ description: 'Properties of the card to copy over from the source.' }),
  ),
  labels: t.Optional(
    t.String({
      description: 'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
    }),
  ),
  pos: t.Optional(t.String({ description: 'A position. top , bottom , or a positive number.' })),
  subscribed: t.Optional(t.String({ description: ' true or false' })),
  urlSource: t.Optional(
    t.String({ description: 'A URL starting with http:// or https:// or null' }),
  ),
})

export const CardsActionsCommentsSchema = t.Object({
  text: t.Optional(t.String({ description: 'a string with a length from 1 to 16384' })),
})

export const CardsAttachmentsSchema = t.Object({
  file: t.Optional(t.String({ description: 'A file' })),
  mimeType: t.Optional(t.String({ description: 'a string with a length from 0 to 256' })),
  name: t.Optional(t.String({ description: 'a string with a length from 0 to 256' })),
  url: t.Optional(t.String({ description: 'A URL starting with http:// or https:// or null' })),
})

export const CardsChecklistCheckItemSchema = t.Object({
  name: t.Optional(t.String({ description: 'a string with a length from 1 to 16384' })),
  pos: t.Optional(t.String({ description: 'A position. top , bottom , or a positive number.' })),
})

export const CardsChecklistCheckItemNameSchema = t.Object({
  value: t.Optional(t.String({ description: 'a string with a length from 1 to 16384' })),
})

export const CardsChecklistCheckItemPosSchema = t.Object({
  value: t.Optional(t.String({ description: 'A position. top , bottom , or a positive number.' })),
})

export const CardsChecklistCheckItemStateSchema = t.Object({
  value: t.Optional(t.String({ description: 'One of: complete, false, incomplete or true' })),
})

export const CardsChecklistIdChecklistCurrentCheckItemSchema = t.Object({
  idChecklist: t.Optional(t.String({ description: 'An id, or null' })),
  name: t.Optional(t.String({ description: 'a string with a length from 1 to 16384' })),
  pos: t.Optional(t.String({ description: 'A position. top , bottom , or a positive number.' })),
  state: t.Optional(t.String({ description: 'One of: complete, false, incomplete or true' })),
})

export const CardsChecklistsSchema = t.Object({
  idChecklistSource: t.Optional(
    t.String({ description: 'The id of the source checklist to copy into a new checklist.' }),
  ),
  name: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
  value: t.Optional(
    t.String({
      description: 'The id of the checklist to add to the card, or null to create a new one.',
    }),
  ),
})

export const CardsClosedSchema = t.Object({
  value: t.Optional(t.String({ description: ' true or false' })),
})

export const CardsDescSchema = t.Object({
  value: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
})

export const CardsDueSchema = t.Object({
  value: t.Optional(t.String({ description: 'A date, or null' })),
})

export const CardsIdAttachmentCoverSchema = t.Object({
  value: t.Optional(
    t.String({
      description:
        'Id of the image attachment of this card to use as its cover, or null for no cover',
    }),
  ),
})

export const CardsIdBoardSchema = t.Object({
  idList: t.Optional(
    t.String({ description: 'id of the list that the card should be moved to on the new board' }),
  ),
  value: t.Optional(t.String({ description: 'id of the board the card should be moved to' })),
})

export const CardsIdLabelsSchema = t.Object({
  value: t.Optional(t.String({ description: 'The id of the label to add' })),
})

export const CardsIdListSchema = t.Object({
  value: t.Optional(t.String({ description: 'id of the list the card should be moved to' })),
})

export const CardsIdMembersSchema = t.Object({
  value: t.Optional(t.String({ description: 'The id of the member to add to the card' })),
})

export const CardsLabelsSchema = t.Object({
  color: t.Optional(t.String({ description: 'A valid label color or null' })),
  name: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
  value: t.Optional(
    t.String({
      description: 'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
    }),
  ),
})

export const CardsMembersVotedSchema = t.Object({
  value: t.Optional(
    t.String({ description: 'The id of the member to vote &#39;yes&#39; on the card' }),
  ),
})

export const CardsNameSchema = t.Object({
  value: t.Optional(t.String({ description: 'a string with a length from 1 to 16384' })),
})

export const CardsPosSchema = t.Object({
  value: t.Optional(t.String({ description: 'A position. top , bottom , or a positive number.' })),
})

export const CardsStickersSchema = t.Object({
  image: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
  left: t.Optional(t.String({ description: 'undefined' })),
  rotate: t.Optional(t.String({ description: 'undefined' })),
  top: t.Optional(t.String({ description: 'undefined' })),
  zIndex: t.Optional(t.String({ description: 'Valid Z values for stickers, must be an integer' })),
})

export const CardsSubscribedSchema = t.Object({
  value: t.Optional(t.String({ description: ' true or false' })),
})

export const ChecklistsSchema = t.Object({
  idBoard: t.Optional(
    t.String({ description: 'id of the board that the checklist should be added to' }),
  ),
  idCard: t.Optional(
    t.String({ description: 'id of the card that the checklist should be added to' }),
  ),
  idChecklistSource: t.Optional(
    t.String({ description: 'The id of the source checklist to copy into a new checklist.' }),
  ),
  name: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
  pos: t.Optional(t.String({ description: 'A position. top , bottom , or a positive number.' })),
})

export const ChecklistsCheckItemsSchema = t.Object({
  checked: t.Optional(t.String({ description: ' true or false' })),
  name: t.Optional(t.String({ description: 'a string with a length from 1 to 16384' })),
  pos: t.Optional(t.String({ description: 'A position. top , bottom , or a positive number.' })),
})

export const ChecklistsIdCardSchema = t.Object({
  value: t.Optional(t.String({ description: 'The id of the card that the checklist is on' })),
})

export const ChecklistsNameSchema = t.Object({
  value: t.Optional(t.String({ description: 'a string with a length from 1 to 16384' })),
})

export const ChecklistsPosSchema = t.Object({
  value: t.Optional(t.String({ description: 'A position. top , bottom , or a positive number.' })),
})

export const LabelNamesBlueSchema = t.Object({
  value: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
})

export const LabelNamesGreenSchema = t.Object({
  value: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
})

export const LabelNamesOrangeSchema = t.Object({
  value: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
})

export const LabelNamesPurpleSchema = t.Object({
  value: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
})

export const LabelNamesRedSchema = t.Object({
  value: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
})

export const LabelNamesYellowSchema = t.Object({
  value: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
})

export const LabelsSchema = t.Object({
  color: t.Optional(t.String({ description: 'A valid label color or null' })),
  idBoard: t.Optional(t.String({ description: 'An id' })),
  name: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
})

export const LabelsColorSchema = t.Object({
  value: t.Optional(t.String({ description: 'A valid label color or null' })),
})

export const LabelsNameSchema = t.Object({
  value: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
})

export const ListsSchema = t.Object({
  closed: t.Optional(t.String({ description: ' true or false' })),
  idBoard: t.Optional(
    t.String({ description: 'id of the board that the list should be added to' }),
  ),
  idListSource: t.Optional(
    t.String({ description: 'The id of the list to copy into a new list.' }),
  ),
  name: t.Optional(t.String({ description: 'a string with a length from 1 to 16384' })),
  pos: t.Optional(t.String({ description: 'A position. top , bottom , or a positive number.' })),
  subscribed: t.Optional(t.String({ description: ' true or false' })),
})

export const ListsCardsSchema = t.Object({
  desc: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
  due: t.Optional(t.String({ description: 'A date, or null' })),
  idMembers: t.Optional(
    t.String({ description: 'A comma-separated list of objectIds, 24-character hex strings' }),
  ),
  labels: t.Optional(
    t.String({
      description: 'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
    }),
  ),
  name: t.Optional(t.String({ description: 'a string with a length from 1 to 16384' })),
})

export const ListsClosedSchema = t.Object({
  value: t.Optional(t.String({ description: ' true or false' })),
})

export const ListsIdBoardSchema = t.Object({
  pos: t.Optional(t.String({ description: 'position of the list on the new board' })),
  value: t.Optional(t.String({ description: 'id of the board the list should be moved to' })),
})

export const ListsMoveAllCardsSchema = t.Object({
  idBoard: t.Optional(
    t.String({ description: 'id of the board that the cards should be moved to' }),
  ),
})

export const ListsNameSchema = t.Object({
  value: t.Optional(t.String({ description: 'a string with a length from 1 to 16384' })),
})

export const ListsPosSchema = t.Object({
  value: t.Optional(t.String({ description: 'A position. top , bottom , or a positive number.' })),
})

export const ListsSubscribedSchema = t.Object({
  value: t.Optional(t.String({ description: ' true or false' })),
})

export const MembersSchema = t.Object({
  avatarSource: t.Optional(t.String({ description: 'One of: gravatar, none or upload' })),
  bio: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
  fullName: t.Optional(
    t.String({
      description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
    }),
  ),
  initials: t.Optional(
    t.String({
      description: 'A string with a length from 1 to 4.  Cannot begin or end with a space',
    }),
  ),
  'prefs/colorBlind': t.Optional(t.String({ description: ' true or false' })),
  'prefs/locale': t.Optional(t.String({ description: 'a string with a length from 0 to 255' })),
  'prefs/minutesBetweenSummaries': t.Optional(t.String({ description: '-1 (disabled), 1 or 60' })),
  username: t.Optional(
    t.String({
      description:
        'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
    }),
  ),
})

export const MembersAvatarSchema = t.Object({
  file: t.Optional(t.String({ description: 'A file' })),
})

export const MembersAvatarSourceSchema = t.Object({
  value: t.Optional(t.String({ description: 'One of: gravatar, none or upload' })),
})

export const MembersBioSchema = t.Object({
  value: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
})

export const MembersBoardBackgroundsSchema = t.Object({
  brightness: t.Optional(t.String({ description: 'One of: dark, light or unknown' })),
  file: t.Optional(t.String({ description: 'A file' })),
  tile: t.Optional(t.String({ description: ' true or false' })),
})

export const MembersBoardStarsSchema = t.Object({
  idBoard: t.Optional(t.String({ description: 'The id of the board to star' })),
  pos: t.Optional(t.String({ description: 'A position. top , bottom , or a positive number.' })),
})

export const MembersBoardStarsIdBoardSchema = t.Object({
  value: t.Optional(t.String({ description: 'An id' })),
})

export const MembersBoardStarsPosSchema = t.Object({
  value: t.Optional(t.String({ description: 'A position. top , bottom , or a positive number.' })),
})

export const MembersCustomBoardBackgroundsSchema = t.Object({
  brightness: t.Optional(t.String({ description: 'One of: dark, light or unknown' })),
  file: t.Optional(t.String({ description: 'A file' })),
  tile: t.Optional(t.String({ description: ' true or false' })),
})

export const MembersCustomEmojiSchema = t.Object({
  file: t.Optional(t.String({ description: 'A file' })),
  name: t.Optional(t.String({ description: 'a string with a length from 2 to 64' })),
})

export const MembersCustomStickersSchema = t.Object({
  file: t.Optional(t.String({ description: 'A file' })),
})

export const MembersFullNameSchema = t.Object({
  value: t.Optional(
    t.String({
      description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
    }),
  ),
})

export const MembersInitialsSchema = t.Object({
  value: t.Optional(
    t.String({
      description: 'A string with a length from 1 to 4.  Cannot begin or end with a space',
    }),
  ),
})

export const MembersOneTimeMessagesDismissedSchema = t.Object({
  value: t.Optional(t.String({ description: 'Type of message dismissed' })),
})

export const MembersSavedSearchesSchema = t.Object({
  name: t.Optional(
    t.String({ description: 'A non-empty string with at least one non-space character' }),
  ),
  pos: t.Optional(t.String({ description: 'A position. top , bottom , or a positive number.' })),
  query: t.Optional(t.String({ description: 'a string with a length from 1 to 16384' })),
})

export const MembersSavedSearchesNameSchema = t.Object({
  value: t.Optional(
    t.String({ description: 'A non-empty string with at least one non-space character' }),
  ),
})

export const MembersSavedSearchesPosSchema = t.Object({
  value: t.Optional(t.String({ description: 'A position. top , bottom , or a positive number.' })),
})

export const MembersSavedSearchesQuerySchema = t.Object({
  value: t.Optional(t.String({ description: 'a string with a length from 1 to 16384' })),
})

export const MembersUsernameSchema = t.Object({
  value: t.Optional(
    t.String({
      description:
        'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
    }),
  ),
})

export const MyPrefsEmailPositionSchema = t.Object({
  value: t.Optional(t.String({ description: 'One of: bottom or top' })),
})

export const MyPrefsIdEmailListSchema = t.Object({
  value: t.Optional(t.String({ description: 'An id' })),
})

export const MyPrefsShowListGuideSchema = t.Object({
  value: t.Optional(t.String({ description: ' true or false' })),
})

export const MyPrefsShowSidebarSchema = t.Object({
  value: t.Optional(t.String({ description: ' true or false' })),
})

export const MyPrefsShowSidebarActivitySchema = t.Object({
  value: t.Optional(t.String({ description: ' true or false' })),
})

export const MyPrefsShowSidebarBoardActionsSchema = t.Object({
  value: t.Optional(t.String({ description: ' true or false' })),
})

export const MyPrefsShowSidebarMembersSchema = t.Object({
  value: t.Optional(t.String({ description: ' true or false' })),
})

export const NotificationsSchema = t.Object({
  unread: t.Optional(t.String({ description: ' true or false' })),
})

export const NotificationsUnreadSchema = t.Object({
  value: t.Optional(t.String({ description: ' true or false' })),
})

export const OrganizationsSchema = t.Object({
  desc: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
  displayName: t.Optional(
    t.String({
      description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
    }),
  ),
  name: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
  'prefs/associatedDomain': t.Optional(
    t.String({ description: 'The google apps domain to link this org to.' }),
  ),
  'prefs/boardVisibilityRestrict/org': t.Optional(
    t.String({ description: 'One of: admin, none or org' }),
  ),
  'prefs/boardVisibilityRestrict/private': t.Optional(
    t.String({ description: 'One of: admin, none or org' }),
  ),
  'prefs/boardVisibilityRestrict/public': t.Optional(
    t.String({ description: 'One of: admin, none or org' }),
  ),
  'prefs/externalMembersDisabled': t.Optional(t.String({ description: ' true or false' })),
  'prefs/googleAppsVersion': t.Optional(t.String({ description: 'a number from 1 to 2' })),
  'prefs/orgInviteRestrict': t.Optional(
    t.String({ description: 'An email address with optional expansion tokens' }),
  ),
  'prefs/permissionLevel': t.Optional(t.String({ description: 'One of: private or public' })),
  website: t.Optional(t.String({ description: 'A URL starting with http:// or https:// or null' })),
})

export const OrganizationsDescSchema = t.Object({
  value: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
})

export const OrganizationsDisplayNameSchema = t.Object({
  value: t.Optional(
    t.String({
      description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
    }),
  ),
})

export const OrganizationsLogoSchema = t.Object({
  file: t.Optional(t.String({ description: 'A file' })),
})

export const OrganizationsMembersSchema = t.Object({
  email: t.Optional(t.String({ description: 'An email address' })),
  fullName: t.Optional(
    t.String({
      description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
    }),
  ),
  type: t.Optional(t.String({ description: 'One of: admin, normal or observer' })),
})

export const OrganizationsMembersDeactivatedSchema = t.Object({
  value: t.Optional(t.String({ description: ' true or false' })),
})

export const OrganizationsMembershipsSchema = t.Object({
  member_fields: t.Optional(
    t.String({
      description:
        'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
    }),
  ),
  type: t.Optional(t.String({ description: 'One of: admin, normal or observer' })),
})

export const OrganizationsNameSchema = t.Object({
  value: t.Optional(
    t.String({
      description:
        'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
    }),
  ),
})

export const OrganizationsWebsiteSchema = t.Object({
  value: t.Optional(t.String({ description: 'A URL starting with http:// or https:// or null' })),
})

export const PrefsAssociatedDomainSchema = t.Object({
  value: t.Optional(t.String({ description: 'The google apps domain to link this org to.' })),
})

export const PrefsBackgroundSchema = t.Object({
  value: t.Optional(
    t.String({ description: 'A standard background name, or the id of a custom background' }),
  ),
})

export const PrefsBoardVisibilityRestrictSchema = t.Object({
  value: t.Optional(t.String({ description: 'One of: admin, none or org' })),
})

export const PrefsCalendarFeedEnabledSchema = t.Object({
  value: t.Optional(t.String({ description: ' true or false' })),
})

export const PrefsCardAgingSchema = t.Object({
  value: t.Optional(t.String({ description: 'One of: pirate or regular' })),
})

export const PrefsCardCoversSchema = t.Object({
  value: t.Optional(t.String({ description: ' true or false' })),
})

export const PrefsColorBlindSchema = t.Object({
  value: t.Optional(t.String({ description: ' true or false' })),
})

export const PrefsCommentsSchema = t.Object({
  value: t.Optional(
    t.String({ description: 'One of: disabled, members, observers, org or public' }),
  ),
})

export const PrefsExternalMembersDisabledSchema = t.Object({
  value: t.Optional(t.String({ description: ' true or false' })),
})

export const PrefsGoogleAppsVersionSchema = t.Object({
  value: t.Optional(t.String({ description: 'a number from 1 to 2' })),
})

export const PrefsInvitationsSchema = t.Object({
  value: t.Optional(t.String({ description: 'One of: admins or members' })),
})

export const PrefsLocaleSchema = t.Object({
  value: t.Optional(t.String({ description: 'a string with a length from 0 to 255' })),
})

export const PrefsMinutesBetweenSummariesSchema = t.Object({
  value: t.Optional(t.String({ description: '-1 (disabled), 1 or 60' })),
})

export const PrefsOrgInviteRestrictSchema = t.Object({
  value: t.Optional(t.String({ description: 'An email address with optional expansion tokens' })),
})

export const PrefsPermissionLevelSchema = t.Object({
  value: t.Optional(t.String({ description: 'One of: private or public' })),
})

export const PrefsSelfJoinSchema = t.Object({
  value: t.Optional(t.String({ description: ' true or false' })),
})

export const PrefsVotingSchema = t.Object({
  value: t.Optional(
    t.String({ description: 'One of: disabled, members, observers, org or public' }),
  ),
})

export const SessionsSchema = t.Object({
  idBoard: t.Optional(
    t.String({
      description:
        'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
    }),
  ),
  status: t.Optional(t.String({ description: 'One of: active, disconnected or idle' })),
})

export const SessionsStatusSchema = t.Object({
  value: t.Optional(t.String({ description: 'One of: active, disconnected or idle' })),
})

export const TokensWebhooksSchema = t.Object({
  callbackURL: t.Optional(
    t.String({ description: 'A valid URL that is reachable with a HEAD request' }),
  ),
  description: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
  idModel: t.Optional(t.String({ description: 'id of the model to be monitored' })),
})

export const WebhooksSchema = t.Object({
  active: t.Optional(t.String({ description: ' true or false' })),
  callbackURL: t.Optional(
    t.String({ description: 'A valid URL that is reachable with a HEAD request' }),
  ),
  description: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
  idModel: t.Optional(t.String({ description: 'id of the model that should be hooked' })),
})

export const WebhooksActiveSchema = t.Object({
  value: t.Optional(t.String({ description: ' true or false' })),
})

export const WebhooksCallbackURLSchema = t.Object({
  value: t.Optional(t.String({ description: 'A valid URL that is reachable with a HEAD request' })),
})

export const WebhooksDescriptionSchema = t.Object({
  value: t.Optional(t.String({ description: 'a string with a length from 0 to 16384' })),
})

export const WebhooksIdModelSchema = t.Object({
  value: t.Optional(t.String({ description: 'id of the model to be monitored' })),
})
