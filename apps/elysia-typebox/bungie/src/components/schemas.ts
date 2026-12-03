import { t } from 'elysia'

export const ApplicationsApplicationScopesSchema = t.UnionEnum(
  [1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096, 8192, 16384],
  { default: undefined },
)

export const ApplicationsDatapointSchema = t.Object({
  time: t.Optional(t.Date({ description: 'Timestamp for the related count.' })),
  count: t.Optional(
    t.Union([
      t.Number({ format: 'double', description: 'Count associated with timestamp' }),
      t.Null(),
    ]),
  ),
})

export const ApplicationsSeriesSchema = t.Object({
  datapoints: t.Optional(
    t.Array(ApplicationsDatapointSchema, {
      description: 'Collection of samples with time and value.',
    }),
  ),
  target: t.Optional(t.String({ description: 'Target to which to datapoints apply.' })),
})

export const ApplicationsApiUsageSchema = t.Object({
  apiCalls: t.Optional(
    t.Array(ApplicationsSeriesSchema, {
      description: 'Counts for on API calls made for the time range.',
    }),
  ),
  throttledRequests: t.Optional(
    t.Array(ApplicationsSeriesSchema, {
      description:
        'Instances of blocked requests or requests that crossed the warn threshold during the time range.',
    }),
  ),
})

export const UserUserInfoCardSchema = t.Object(
  {
    supplementalDisplayName: t.Optional(
      t.String({
        description:
          'A platform specific additional display name - ex: psn Real Name, bnet Unique Name, etc.',
      }),
    ),
    iconPath: t.Optional(t.String({ description: 'URL the Icon if available.' })),
    crossSaveOverride: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If there is a cross save override in effect, this value will tell you the type that is overridding this one.',
      }),
    ),
    applicableMembershipTypes: t.Optional(
      t.Array(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        }),
        {
          description:
            'The list of Membership Types indicating the platforms on which this Membership can be used.\r\n Not in Cross Save = its original membership type. Cross Save Primary = Any membership types it is overridding, and its original membership type Cross Save Overridden = Empty list',
        },
      ),
    ),
    isPublic: t.Optional(t.Boolean({ description: 'If True, this is a public user membership.' })),
    membershipType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Type of the membership. Not necessarily the native type.',
      }),
    ),
    membershipId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Membership ID as they user is known in the Accounts service',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Display Name the player has chosen for themselves. The display name is optional when the data type is used as input to a platform API.',
      }),
    ),
    bungieGlobalDisplayName: t.Optional(
      t.String({ description: 'The bungie global display name, if set.' }),
    ),
    bungieGlobalDisplayNameCode: t.Optional(
      t.Union([
        t.Integer({
          format: 'int16',
          maximum: 9007199254740991,
          description: 'The bungie global display name code, if set.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'This contract supplies basic information commonly used to display a minimal amount of information about a user. Take care to not add more properties here unless the property applies in all (or at least the majority) of the situations where UserInfoCard is used. Avoid adding game specific or platform specific details here. In cases where UserInfoCard is a subset of the data needed in a contract, use UserInfoCard as a property of other contracts.',
  },
)

export const ApplicationsApplicationDeveloperSchema = t.Object({
  role: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  apiEulaVersion: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  user: t.Optional(UserUserInfoCardSchema),
})

export const ApplicationsApplicationSchema = t.Object({
  applicationType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  applicationId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Unique ID assigned to the application',
    }),
  ),
  name: t.Optional(t.String({ description: 'Name of the application' })),
  redirectUrl: t.Optional(
    t.String({ description: "URL used to pass the user's authorization code to the application" }),
  ),
  link: t.Optional(
    t.String({
      description: 'Link to website for the application where a user can learn more about the app.',
    }),
  ),
  scope: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Permissions the application needs to work',
    }),
  ),
  origin: t.Optional(
    t.String({
      description: 'Value of the Origin header sent in requests generated by this application.',
    }),
  ),
  status: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Current status of the application.',
    }),
  ),
  creationDate: t.Optional(
    t.Date({ description: 'Date the application was first added to our database.' }),
  ),
  statusChanged: t.Optional(t.Date({ description: 'Date the application status last changed.' })),
  firstPublished: t.Optional(
    t.Date({
      description: "Date the first time the application status entered the 'Public' status.",
    }),
  ),
  team: t.Optional(
    t.Array(ApplicationsApplicationDeveloperSchema, {
      description:
        'List of team members who manage this application on Bungie.net. Will always consist of at least the application owner.',
    }),
  ),
  overrideAuthorizeViewName: t.Optional(
    t.String({ description: 'An optional override for the Authorize view name.' }),
  ),
})

export const ApplicationsOAuthApplicationTypeSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const ApplicationsApplicationStatusSchema = t.UnionEnum([0, 1, 2, 3, 4], {
  default: undefined,
})

export const ApplicationsDeveloperRoleSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const UserUserMembershipSchema = t.Object(
  {
    membershipType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Type of the membership. Not necessarily the native type.',
      }),
    ),
    membershipId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Membership ID as they user is known in the Accounts service',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Display Name the player has chosen for themselves. The display name is optional when the data type is used as input to a platform API.',
      }),
    ),
    bungieGlobalDisplayName: t.Optional(
      t.String({ description: 'The bungie global display name, if set.' }),
    ),
    bungieGlobalDisplayNameCode: t.Optional(
      t.Union([
        t.Integer({
          format: 'int16',
          maximum: 9007199254740991,
          description: 'The bungie global display name code, if set.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Very basic info about a user as returned by the Account server.' },
)

export const BungieMembershipTypeSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 10, 20, 254, -1], {
  description:
    'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
  default: undefined,
})

export const UserCrossSaveUserMembershipSchema = t.Object(
  {
    crossSaveOverride: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If there is a cross save override in effect, this value will tell you the type that is overridding this one.',
      }),
    ),
    applicableMembershipTypes: t.Optional(
      t.Array(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        }),
        {
          description:
            'The list of Membership Types indicating the platforms on which this Membership can be used.\r\n Not in Cross Save = its original membership type. Cross Save Primary = Any membership types it is overridding, and its original membership type Cross Save Overridden = Empty list',
        },
      ),
    ),
    isPublic: t.Optional(t.Boolean({ description: 'If True, this is a public user membership.' })),
    membershipType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Type of the membership. Not necessarily the native type.',
      }),
    ),
    membershipId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Membership ID as they user is known in the Accounts service',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Display Name the player has chosen for themselves. The display name is optional when the data type is used as input to a platform API.',
      }),
    ),
    bungieGlobalDisplayName: t.Optional(
      t.String({ description: 'The bungie global display name, if set.' }),
    ),
    bungieGlobalDisplayNameCode: t.Optional(
      t.Union([
        t.Integer({
          format: 'int16',
          maximum: 9007199254740991,
          description: 'The bungie global display name code, if set.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Very basic info about a user as returned by the Account server, but including CrossSave information. Do NOT use as a request contract.',
  },
)

export const IgnoresIgnoreResponseSchema = t.Object({
  isIgnored: t.Optional(t.Boolean()),
  ignoreFlags: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const UserUserToUserContextSchema = t.Object({
  isFollowing: t.Optional(t.Boolean()),
  ignoreStatus: t.Optional(IgnoresIgnoreResponseSchema),
  globalIgnoreEndDate: t.Optional(t.Union([t.Date(), t.Null()])),
})

export const UserGeneralUserSchema = t.Object({
  membershipId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  uniqueName: t.Optional(t.String()),
  normalizedName: t.Optional(t.String()),
  displayName: t.Optional(t.String()),
  profilePicture: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  profileTheme: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  userTitle: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  successMessageFlags: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  isDeleted: t.Optional(t.Boolean()),
  about: t.Optional(t.String()),
  firstAccess: t.Optional(t.Union([t.Date(), t.Null()])),
  lastUpdate: t.Optional(t.Union([t.Date(), t.Null()])),
  legacyPortalUID: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  context: t.Optional(UserUserToUserContextSchema),
  psnDisplayName: t.Optional(t.String()),
  xboxDisplayName: t.Optional(t.String()),
  fbDisplayName: t.Optional(t.String()),
  showActivity: t.Optional(t.Union([t.Boolean(), t.Null()])),
  locale: t.Optional(t.String()),
  localeInheritDefault: t.Optional(t.Boolean()),
  lastBanReportId: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  showGroupMessaging: t.Optional(t.Boolean()),
  profilePicturePath: t.Optional(t.String()),
  profilePictureWidePath: t.Optional(t.String()),
  profileThemeName: t.Optional(t.String()),
  userTitleDisplay: t.Optional(t.String()),
  statusText: t.Optional(t.String()),
  statusDate: t.Optional(t.Date()),
  profileBanExpire: t.Optional(t.Union([t.Date(), t.Null()])),
  blizzardDisplayName: t.Optional(t.String()),
  steamDisplayName: t.Optional(t.String()),
  stadiaDisplayName: t.Optional(t.String()),
  twitchDisplayName: t.Optional(t.String()),
  cachedBungieGlobalDisplayName: t.Optional(t.String()),
  cachedBungieGlobalDisplayNameCode: t.Optional(
    t.Union([t.Integer({ format: 'int16', maximum: 9007199254740991 }), t.Null()]),
  ),
  egsDisplayName: t.Optional(t.String()),
})

export const IgnoresIgnoreStatusSchema = t.UnionEnum([0, 1, 2, 4, 8, 16, 32], {
  default: undefined,
})

export const BungieCredentialTypeSchema = t.UnionEnum(
  [0, 1, 2, 3, 4, 5, 8, 9, 10, 12, 14, 16, 18, 20],
  {
    description:
      'The types of credentials the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.CredentialType.',
    default: undefined,
  },
)

export const UserModelsGetCredentialTypesForAccountResponseSchema = t.Object({
  credentialType: t.Optional(t.Integer({ format: 'byte', maximum: 9007199254740991 })),
  credentialDisplayName: t.Optional(t.String()),
  isPublic: t.Optional(t.Boolean()),
  credentialAsString: t.Optional(t.String()),
})

export const ConfigUserThemeSchema = t.Object({
  userThemeId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  userThemeName: t.Optional(t.String()),
  userThemeDescription: t.Optional(t.String()),
})

export const GroupsV2GroupUserInfoCardSchema = t.Object({
  LastSeenDisplayName: t.Optional(
    t.String({
      description:
        'This will be the display name the clan server last saw the user as. If the account is an active cross save override, this will be the display name to use. Otherwise, this will match the displayName property.',
    }),
  ),
  LastSeenDisplayNameType: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The platform of the LastSeenDisplayName',
    }),
  ),
  supplementalDisplayName: t.Optional(
    t.String({
      description:
        'A platform specific additional display name - ex: psn Real Name, bnet Unique Name, etc.',
    }),
  ),
  iconPath: t.Optional(t.String({ description: 'URL the Icon if available.' })),
  crossSaveOverride: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'If there is a cross save override in effect, this value will tell you the type that is overridding this one.',
    }),
  ),
  applicableMembershipTypes: t.Optional(
    t.Array(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
      }),
      {
        description:
          'The list of Membership Types indicating the platforms on which this Membership can be used.\r\n Not in Cross Save = its original membership type. Cross Save Primary = Any membership types it is overridding, and its original membership type Cross Save Overridden = Empty list',
      },
    ),
  ),
  isPublic: t.Optional(t.Boolean({ description: 'If True, this is a public user membership.' })),
  membershipType: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Type of the membership. Not necessarily the native type.',
    }),
  ),
  membershipId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Membership ID as they user is known in the Accounts service',
    }),
  ),
  displayName: t.Optional(
    t.String({
      description:
        'Display Name the player has chosen for themselves. The display name is optional when the data type is used as input to a platform API.',
    }),
  ),
  bungieGlobalDisplayName: t.Optional(
    t.String({ description: 'The bungie global display name, if set.' }),
  ),
  bungieGlobalDisplayNameCode: t.Optional(
    t.Union([
      t.Integer({
        format: 'int16',
        maximum: 9007199254740991,
        description: 'The bungie global display name code, if set.',
      }),
      t.Null(),
    ]),
  ),
})

export const UserUserMembershipDataSchema = t.Object({
  destinyMemberships: t.Optional(
    t.Array(GroupsV2GroupUserInfoCardSchema, {
      description:
        'this allows you to see destiny memberships that are visible and linked to this account (regardless of whether or not they have characters on the world server)',
    }),
  ),
  primaryMembershipId: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'If this property is populated, it will have the membership ID of the account considered to be "primary" in this user\'s cross save relationship.\r\n If null, this user has no cross save relationship, nor primary account.',
      }),
      t.Null(),
    ]),
  ),
  marathonMembershipId: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'If this property is populated, it will have the membershipId for the Marathon Membership on this user\'s account\r\n If null, this user has no Marathon (i.e. "GoliathGame") membership.',
      }),
      t.Null(),
    ]),
  ),
  bungieNetUser: t.Optional(UserGeneralUserSchema),
})

export const UserHardLinkedUserMembershipSchema = t.Object({
  membershipType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  membershipId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  CrossSaveOverriddenType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  CrossSaveOverriddenMembershipId: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
})

export const UserUserSearchResponseDetailSchema = t.Object({
  bungieGlobalDisplayName: t.Optional(t.String()),
  bungieGlobalDisplayNameCode: t.Optional(
    t.Union([t.Integer({ format: 'int16', maximum: 9007199254740991 }), t.Null()]),
  ),
  bungieNetMembershipId: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  destinyMemberships: t.Optional(t.Array(UserUserInfoCardSchema)),
})

export const UserUserSearchResponseSchema = t.Object({
  searchResults: t.Optional(t.Array(UserUserSearchResponseDetailSchema)),
  page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  hasMore: t.Optional(t.Boolean()),
})

export const UserUserSearchPrefixRequestSchema = t.Object({
  displayNamePrefix: t.Optional(t.String()),
})

export const ContentModelsContentTypeDefaultValueSchema = t.Object({
  whenClause: t.Optional(t.String()),
  whenValue: t.Optional(t.String()),
  defaultValue: t.Optional(t.String()),
})

export const ContentModelsContentTypePropertySchema = t.Recursive((Self) =>
  t.Object({
    name: t.Optional(t.String()),
    rootPropertyName: t.Optional(t.String()),
    readableName: t.Optional(t.String()),
    value: t.Optional(t.String()),
    propertyDescription: t.Optional(t.String()),
    localizable: t.Optional(t.Boolean()),
    fallback: t.Optional(t.Boolean()),
    enabled: t.Optional(t.Boolean()),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    visible: t.Optional(t.Boolean()),
    isTitle: t.Optional(t.Boolean()),
    required: t.Optional(t.Boolean()),
    maxLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxByteLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxFileSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    regexp: t.Optional(t.String()),
    validateAs: t.Optional(t.String()),
    rssAttribute: t.Optional(t.String()),
    visibleDependency: t.Optional(t.String()),
    visibleOn: t.Optional(t.String()),
    datatype: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    attributes: t.Optional(t.Record(t.String(), t.String())),
    childProperties: t.Optional(t.Array(Self)),
    contentTypeAllowed: t.Optional(t.String()),
    bindToProperty: t.Optional(t.String()),
    boundRegex: t.Optional(t.String()),
    representationSelection: t.Optional(t.Record(t.String(), t.String())),
    defaultValues: t.Optional(t.Array(ContentModelsContentTypeDefaultValueSchema)),
    isExternalAllowed: t.Optional(t.Boolean()),
    propertySection: t.Optional(t.String()),
    weight: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    entitytype: t.Optional(t.String()),
    isCombo: t.Optional(t.Boolean()),
    suppressProperty: t.Optional(t.Boolean()),
    legalContentTypes: t.Optional(t.Array(t.String())),
    representationValidationString: t.Optional(t.String()),
    minWidth: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    maxWidth: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    minHeight: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxHeight: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    isVideo: t.Optional(t.Boolean()),
    isImage: t.Optional(t.Boolean()),
  }),
)

export const ContentModelsTagMetadataItemSchema = t.Object({
  description: t.Optional(t.String()),
  tagText: t.Optional(t.String()),
  groups: t.Optional(t.Array(t.String())),
  isDefault: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
})

export const ContentModelsTagMetadataDefinitionSchema = t.Object({
  description: t.Optional(t.String()),
  order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  items: t.Optional(t.Array(ContentModelsTagMetadataItemSchema)),
  datatype: t.Optional(t.String()),
  name: t.Optional(t.String()),
  isRequired: t.Optional(t.Boolean()),
})

export const ContentModelsContentPreviewSchema = t.Object({
  name: t.Optional(t.String()),
  path: t.Optional(t.String()),
  itemInSet: t.Optional(t.Boolean()),
  setTag: t.Optional(t.String()),
  setNesting: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  useSetId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ContentModelsContentTypePropertySectionSchema = t.Object({
  name: t.Optional(t.String()),
  readableName: t.Optional(t.String()),
  collapsed: t.Optional(t.Boolean()),
})

export const ContentModelsContentTypeDescriptionSchema = t.Object({
  cType: t.Optional(t.String()),
  name: t.Optional(t.String()),
  contentDescription: t.Optional(t.String()),
  previewImage: t.Optional(t.String()),
  priority: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  reminder: t.Optional(t.String()),
  properties: t.Optional(t.Array(ContentModelsContentTypePropertySchema)),
  tagMetadata: t.Optional(t.Array(ContentModelsTagMetadataDefinitionSchema)),
  tagMetadataItems: t.Optional(t.Record(t.String(), ContentModelsTagMetadataItemSchema)),
  usageExamples: t.Optional(t.Array(t.String())),
  showInContentEditor: t.Optional(t.Boolean()),
  typeOf: t.Optional(t.String()),
  bindIdentifierToProperty: t.Optional(t.String()),
  boundRegex: t.Optional(t.String()),
  forceIdentifierBinding: t.Optional(t.Boolean()),
  allowComments: t.Optional(t.Boolean()),
  autoEnglishPropertyFallback: t.Optional(t.Boolean()),
  bulkUploadable: t.Optional(t.Boolean()),
  previews: t.Optional(t.Array(ContentModelsContentPreviewSchema)),
  suppressCmsPath: t.Optional(t.Boolean()),
  propertySections: t.Optional(t.Array(ContentModelsContentTypePropertySectionSchema)),
})

export const ContentModelsContentPropertyDataTypeEnumSchema = t.UnionEnum(
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
  { default: undefined },
)

export const ContentContentRepresentationSchema = t.Object({
  name: t.Optional(t.String()),
  path: t.Optional(t.String()),
  validationString: t.Optional(t.String()),
})

export const ContentCommentSummarySchema = t.Object({
  topicId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  commentCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const ContentContentItemPublicContractSchema = t.Object({
  contentId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  cType: t.Optional(t.String()),
  cmsPath: t.Optional(t.String()),
  creationDate: t.Optional(t.Date()),
  modifyDate: t.Optional(t.Date()),
  allowComments: t.Optional(t.Boolean()),
  hasAgeGate: t.Optional(t.Boolean()),
  minimumAge: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ratingImagePath: t.Optional(t.String()),
  author: t.Optional(UserGeneralUserSchema),
  autoEnglishPropertyFallback: t.Optional(t.Boolean()),
  properties: t.Optional(
    t.Record(t.String(), t.Object({}), {
      description:
        'Firehose content is really a collection of metadata and "properties", which are the potentially-but-not-strictly localizable data that comprises the meat of whatever content is being shown.\r\nAs Cole Porter would have crooned, "Anything Goes" with Firehose properties. They are most often strings, but they can theoretically be anything. They are JSON encoded, and could be JSON structures, simple strings, numbers etc... The Content Type of the item (cType) will describe the properties, and thus how they ought to be deserialized.',
    }),
  ),
  representations: t.Optional(t.Array(ContentContentRepresentationSchema)),
  tags: t.Optional(t.Array(t.String(), { description: 'NOTE: Tags will always be lower case.' })),
  commentSummary: t.Optional(ContentCommentSummarySchema),
})

export const QueriesPagedQuerySchema = t.Object({
  itemsPerPage: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  currentPage: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  requestContinuationToken: t.Optional(t.String()),
})

export const QueriesSearchResultSchema = t.Object({
  totalResults: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  hasMore: t.Optional(t.Boolean()),
  query: t.Optional(QueriesPagedQuerySchema),
  replacementContinuationToken: t.Optional(t.String()),
  useTotalResults: t.Optional(
    t.Boolean({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    }),
  ),
})

export const SearchResultOfContentItemPublicContractSchema = t.Object({
  results: t.Optional(t.Array(ContentContentItemPublicContractSchema)),
  totalResults: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  hasMore: t.Optional(t.Boolean()),
  query: t.Optional(QueriesPagedQuerySchema),
  replacementContinuationToken: t.Optional(t.String()),
  useTotalResults: t.Optional(
    t.Boolean({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    }),
  ),
})

export const ContentNewsArticleRssItemSchema = t.Object({
  Title: t.Optional(t.String()),
  Link: t.Optional(t.String()),
  PubDate: t.Optional(t.Date()),
  UniqueIdentifier: t.Optional(t.String()),
  Description: t.Optional(t.String()),
  HtmlContent: t.Optional(t.String()),
  ImagePath: t.Optional(t.String()),
  OptionalMobileImagePath: t.Optional(t.String()),
})

export const ContentNewsArticleRssResponseSchema = t.Object({
  CurrentPaginationToken: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  NextPaginationToken: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  ResultCountThisPage: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  NewsArticles: t.Optional(t.Array(ContentNewsArticleRssItemSchema)),
  CategoryFilter: t.Optional(t.String()),
  PagerAction: t.Optional(t.String()),
})

export const ForumForumTopicsCategoryFiltersEnumSchema = t.UnionEnum(
  [0, 1, 2, 4, 8, 16, 32, 64, 128],
  { default: undefined },
)

export const ForumForumTopicsQuickDateEnumSchema = t.UnionEnum([0, 1, 2, 3, 4], {
  default: undefined,
})

export const ForumForumTopicsSortEnumSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
  default: undefined,
})

export const ForumPostResponseSchema = t.Object({
  lastReplyTimestamp: t.Optional(t.Date()),
  IsPinned: t.Optional(t.Boolean()),
  urlMediaType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  thumbnail: t.Optional(t.String()),
  popularity: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  isActive: t.Optional(t.Boolean()),
  isAnnouncement: t.Optional(t.Boolean()),
  userRating: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  userHasRated: t.Optional(t.Boolean()),
  userHasMutedPost: t.Optional(t.Boolean()),
  latestReplyPostId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  latestReplyAuthorId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ignoreStatus: t.Optional(IgnoresIgnoreResponseSchema),
  locale: t.Optional(t.String()),
})

export const ForumForumMediaTypeSchema = t.UnionEnum([0, 1, 2, 3], { default: undefined })

export const ForumForumPostPopularitySchema = t.UnionEnum([0, 1, 2, 3, 4, 5], {
  default: undefined,
})

export const ForumsForumPostCategoryEnumsSchema = t.UnionEnum(
  [0, 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024],
  { default: undefined },
)

export const ForumsForumFlagsEnumSchema = t.UnionEnum([0, 1, 2, 4, 8, 16, 32, 64, 128], {
  default: undefined,
})

export const SearchResultOfPostResponseSchema = t.Object({
  results: t.Optional(t.Array(ForumPostResponseSchema)),
  totalResults: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  hasMore: t.Optional(t.Boolean()),
  query: t.Optional(QueriesPagedQuerySchema),
  replacementContinuationToken: t.Optional(t.String()),
  useTotalResults: t.Optional(
    t.Boolean({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    }),
  ),
})

export const GroupsV2GroupFeaturesSchema = t.Object({
  maximumMembers: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  maximumMembershipsOfGroupType: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Maximum number of groups of this type a typical membership may join. For example, a user may join about 50 General groups with their Bungie.net account. They may join one clan per Destiny membership.',
    }),
  ),
  capabilities: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  membershipTypes: t.Optional(
    t.Array(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
      }),
    ),
  ),
  invitePermissionOverride: t.Optional(
    t.Boolean({
      description:
        "Minimum Member Level allowed to invite new members to group\r\nAlways Allowed: Founder, Acting Founder\r\nTrue means admins have this power, false means they don't\r\nDefault is false for clans, true for groups.",
    }),
  ),
  updateCulturePermissionOverride: t.Optional(
    t.Boolean({
      description:
        "Minimum Member Level allowed to update group culture\r\nAlways Allowed: Founder, Acting Founder\r\nTrue means admins have this power, false means they don't\r\nDefault is false for clans, true for groups.",
    }),
  ),
  hostGuidedGamePermissionOverride: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Minimum Member Level allowed to host guided games\r\nAlways Allowed: Founder, Acting Founder, Admin\r\nAllowed Overrides: None, Member, Beginner\r\nDefault is Member for clans, None for groups, although this means nothing for groups.',
    }),
  ),
  updateBannerPermissionOverride: t.Optional(
    t.Boolean({
      description:
        "Minimum Member Level allowed to update banner\r\nAlways Allowed: Founder, Acting Founder\r\nTrue means admins have this power, false means they don't\r\nDefault is false for clans, true for groups.",
    }),
  ),
  joinLevel: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Level to join a member at when accepting an invite, application, or joining an open clan\r\nDefault is Beginner.',
    }),
  ),
})

export const DestinyDestinyProgressionResetEntrySchema = t.Object(
  {
    season: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    resets: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  {
    description:
      'Represents a season and the number of resets you had in that season.\r\n We do not necessarily - even for progressions with resets - track it over all seasons. So be careful and check the season numbers being returned.',
  },
)

export const DestinyDestinyStatSchema = t.Object(
  {
    statHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier for the Stat. Use it to look up the DestinyStatDefinition for static data about the stat.',
      }),
    ),
    value: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The current value of the Stat.',
      }),
    ),
  },
  {
    description:
      'Represents a stat on an item *or* Character (NOT a Historical Stat, but a physical attribute stat like Attack, Defense etc...)',
  },
)

export const DestinyDestinyProgressionRewardItemSocketOverrideStateSchema = t.Object(
  {
    rewardItemStats: t.Optional(
      t.Record(t.String(), DestinyDestinyStatSchema, {
        description:
          'Information about the computed stats from socket and plug overrides for this progression, if there is any data for it.',
      }),
    ),
    itemState: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Information about the item state, specifically deepsight if there is any data for it',
      }),
    ),
  },
  {
    description:
      'Represents the stats and item state if applicable for progression reward items with socket overrides',
  },
)

export const DestinyDestinyProgressionSchema = t.Object(
  {
    progressionHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier of the Progression in question. Use it to look up the DestinyProgressionDefinition in static data.',
      }),
    ),
    dailyProgress: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The amount of progress earned today for this progression.',
      }),
    ),
    dailyLimit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'If this progression has a daily limit, this is that limit.',
      }),
    ),
    weeklyProgress: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The amount of progress earned toward this progression in the current week.',
      }),
    ),
    weeklyLimit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'If this progression has a weekly limit, this is that limit.',
      }),
    ),
    currentProgress: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'This is the total amount of progress obtained overall for this progression (for instance, the total amount of Character Level experience earned)',
      }),
    ),
    level: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'This is the level of the progression (for instance, the Character Level).',
      }),
    ),
    levelCap: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'This is the maximum possible level you can achieve for this progression (for example, the maximum character level obtainable)',
      }),
    ),
    stepIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Progressions define their levels in "steps". Since the last step may be repeatable, the user may be at a higher level than the actual Step achieved in the progression. Not necessarily useful, but potentially interesting for those cruising the API. Relate this to the "steps" property of the DestinyProgression to see which step the user is on, if you care about that. (Note that this is Content Version dependent since it refers to indexes.)',
      }),
    ),
    progressToNextLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The amount of progression (i.e. "Experience") needed to reach the next level of this Progression. Jeez, progression is such an overloaded word.',
      }),
    ),
    nextLevelAt: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total amount of progression (i.e. "Experience") needed in order to reach the next level.',
      }),
    ),
    currentResetCount: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            "The number of resets of this progression you've executed this season, if applicable to this progression.",
        }),
        t.Null(),
      ]),
    ),
    seasonResets: t.Optional(
      t.Array(DestinyDestinyProgressionResetEntrySchema, {
        description:
          'Information about historical resets of this progression, if there is any data for it.',
      }),
    ),
    rewardItemStates: t.Optional(
      t.Array(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Represents the different states a progression reward item can be in.',
        }),
        {
          description:
            'Information about historical rewards for this progression, if there is any data for it.',
        },
      ),
    ),
    rewardItemSocketOverrideStates: t.Optional(
      t.Record(t.String(), DestinyDestinyProgressionRewardItemSocketOverrideStateSchema, {
        description:
          'Information about items stats and states that have socket overrides, if there is any data for it.',
      }),
    ),
  },
  {
    description:
      'Information about a current character\'s status with a Progression. A progression is a value that can increase with activity and has levels. Think Character Level and Reputation Levels. Combine this "live" data with the related DestinyProgressionDefinition for a full picture of the Progression.',
  },
)

export const GroupsV2ClanBannerSchema = t.Object({
  decalId: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  decalColorId: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  decalBackgroundColorId: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  gonfalonId: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  gonfalonColorId: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  gonfalonDetailId: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  gonfalonDetailColorId: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
})

export const GroupsV2GroupV2ClanInfoAndInvestmentSchema = t.Object(
  {
    d2ClanProgressions: t.Optional(t.Record(t.String(), DestinyDestinyProgressionSchema)),
    clanCallsign: t.Optional(t.String()),
    clanBannerData: t.Optional(GroupsV2ClanBannerSchema),
  },
  { description: 'The same as GroupV2ClanInfo, but includes any investment data.' },
)

export const GroupsV2GroupV2Schema = t.Object({
  groupId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  groupType: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  membershipIdCreated: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  creationDate: t.Optional(t.Date()),
  modificationDate: t.Optional(t.Date()),
  about: t.Optional(t.String()),
  tags: t.Optional(t.Array(t.String())),
  memberCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  isPublic: t.Optional(t.Boolean()),
  isPublicTopicAdminOnly: t.Optional(t.Boolean()),
  motto: t.Optional(t.String()),
  allowChat: t.Optional(t.Boolean()),
  isDefaultPostPublic: t.Optional(t.Boolean()),
  chatSecurity: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  locale: t.Optional(t.String()),
  avatarImageIndex: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  homepage: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  membershipOption: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  defaultPublicity: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  theme: t.Optional(t.String()),
  bannerPath: t.Optional(t.String()),
  avatarPath: t.Optional(t.String()),
  conversationId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  enableInvitationMessagingForAdmins: t.Optional(t.Boolean()),
  banExpireDate: t.Optional(t.Union([t.Date(), t.Null()])),
  features: t.Optional(GroupsV2GroupFeaturesSchema),
  remoteGroupId: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  clanInfo: t.Optional(GroupsV2GroupV2ClanInfoAndInvestmentSchema),
})

export const GroupsV2GroupMemberSchema = t.Object({
  memberType: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  isOnline: t.Optional(t.Boolean()),
  lastOnlineStatusChange: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  groupId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  destinyUserInfo: t.Optional(GroupsV2GroupUserInfoCardSchema),
  bungieNetUserInfo: t.Optional(UserUserInfoCardSchema),
  joinDate: t.Optional(t.Date()),
})

export const GroupsV2GroupPotentialMemberSchema = t.Object({
  potentialStatus: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  groupId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  destinyUserInfo: t.Optional(GroupsV2GroupUserInfoCardSchema),
  bungieNetUserInfo: t.Optional(UserUserInfoCardSchema),
  joinDate: t.Optional(t.Date()),
})

export const GroupsV2GroupResponseSchema = t.Object({
  detail: t.Optional(GroupsV2GroupV2Schema),
  founder: t.Optional(GroupsV2GroupMemberSchema),
  alliedIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  parentGroup: t.Optional(GroupsV2GroupV2Schema),
  allianceStatus: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  groupJoinInviteCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  currentUserMembershipsInactiveForDestiny: t.Optional(
    t.Boolean({
      description:
        'A convenience property that indicates if every membership you (the current user) have that is a part of this group are part of an account that is considered inactive - for example, overridden accounts in Cross Save.',
    }),
  ),
  currentUserMemberMap: t.Optional(
    t.Record(t.String(), GroupsV2GroupMemberSchema, {
      description:
        'This property will be populated if the authenticated user is a member of the group. Note that because of account linking, a user can sometimes be part of a clan more than once. As such, this returns the highest member type available.',
    }),
  ),
  currentUserPotentialMemberMap: t.Optional(
    t.Record(t.String(), GroupsV2GroupPotentialMemberSchema, {
      description:
        'This property will be populated if the authenticated user is an applicant or has an outstanding invitation to join. Note that because of account linking, a user can sometimes be part of a clan more than once.',
    }),
  ),
})

export const TagsModelsContractsTagResponseSchema = t.Object({
  tagText: t.Optional(t.String()),
  ignoreStatus: t.Optional(IgnoresIgnoreResponseSchema),
})

export const ForumPollResultSchema = t.Object({
  answerText: t.Optional(t.String()),
  answerSlot: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  lastVoteDate: t.Optional(t.Date()),
  votes: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  requestingUserVoted: t.Optional(t.Boolean()),
})

export const ForumPollResponseSchema = t.Object({
  topicId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  results: t.Optional(t.Array(ForumPollResultSchema)),
  totalVotes: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ForumForumRecruitmentDetailSchema = t.Object({
  topicId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  microphoneRequired: t.Optional(t.Boolean()),
  intensity: t.Optional(t.Integer({ format: 'byte', maximum: 9007199254740991 })),
  tone: t.Optional(t.Integer({ format: 'byte', maximum: 9007199254740991 })),
  approved: t.Optional(t.Boolean()),
  conversationId: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  playerSlotsTotal: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  playerSlotsRemaining: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  Fireteam: t.Optional(t.Array(UserGeneralUserSchema)),
  kickedPlayerIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
})

export const ForumPostSearchResponseSchema = t.Object({
  relatedPosts: t.Optional(t.Array(ForumPostResponseSchema)),
  authors: t.Optional(t.Array(UserGeneralUserSchema)),
  groups: t.Optional(t.Array(GroupsV2GroupResponseSchema)),
  searchedTags: t.Optional(t.Array(TagsModelsContractsTagResponseSchema)),
  polls: t.Optional(t.Array(ForumPollResponseSchema)),
  recruitmentDetails: t.Optional(t.Array(ForumForumRecruitmentDetailSchema)),
  availablePages: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  results: t.Optional(t.Array(ForumPostResponseSchema)),
  totalResults: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  hasMore: t.Optional(t.Boolean()),
  query: t.Optional(QueriesPagedQuerySchema),
  replacementContinuationToken: t.Optional(t.String()),
  useTotalResults: t.Optional(
    t.Boolean({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    }),
  ),
})

export const GroupsV2GroupTypeSchema = t.UnionEnum([0, 1], { default: undefined })

export const GroupsV2ChatSecuritySettingSchema = t.UnionEnum([0, 1], { default: undefined })

export const GroupsV2GroupHomepageSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const GroupsV2MembershipOptionSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const GroupsV2GroupPostPublicitySchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const GroupsV2CapabilitiesSchema = t.UnionEnum([0, 1, 2, 4, 8, 16, 32, 64], {
  default: undefined,
})

export const BungieMembershipType2Schema = t.Array(
  t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
  }),
)

export const GroupsV2HostGuidedGamesPermissionLevelSchema = t.UnionEnum([0, 1, 2], {
  description:
    'Used for setting the guided game permission level override (admins and founders can always host guided games).',
  default: undefined,
})

export const GroupsV2RuntimeGroupMemberTypeSchema = t.UnionEnum([0, 1, 2, 3, 4, 5], {
  description:
    'The member levels used by all V2 Groups API. Individual group types use their own mappings in their native storage (general uses BnetDbGroupMemberType and D2 clans use ClanMemberLevel), but they are all translated to this in the runtime api. These runtime values should NEVER be stored anywhere, so the values can be changed as necessary.',
  default: undefined,
})

export const GroupsV2GroupV2ClanInfoSchema = t.Object(
  { clanCallsign: t.Optional(t.String()), clanBannerData: t.Optional(GroupsV2ClanBannerSchema) },
  {
    description:
      'This contract contains clan-specific group information. It does not include any investment data.',
  },
)

export const DestinyDestinyProgressionRewardItemStateSchema = t.UnionEnum([0, 1, 2, 4, 8], {
  description: 'Represents the different states a progression reward item can be in.',
  default: undefined,
})

export const DestinyDefinitionsDestinyDefinitionSchema = t.Object(
  {
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  { description: 'Provides common properties for destiny definitions.' },
)

export const DestinyDefinitionsCommonDestinyIconSequenceDefinitionSchema = t.Object({
  frames: t.Optional(t.Array(t.String())),
})

export const DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema = t.Object(
  {
    description: t.Optional(t.String()),
    name: t.Optional(t.String()),
    icon: t.Optional(
      t.String({
        description:
          'Note that "icon" is sometimes misleading, and should be interpreted in the context of the entity. For instance, in Destiny 1 the DestinyRecordBookDefinition\'s icon was a big picture of a book.\r\nBut usually, it will be a small square image that you can use as... well, an icon.\r\nThey are currently represented as 96px x 96px images.',
      }),
    ),
    iconHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    iconSequences: t.Optional(t.Array(DestinyDefinitionsCommonDestinyIconSequenceDefinitionSchema)),
    highResIcon: t.Optional(
      t.String({
        description:
          "If this item has a high-res icon (at least for now, many things won't), then the path to that icon will be here.",
      }),
    ),
    hasIcon: t.Optional(t.Boolean()),
  },
  {
    description:
      'Many Destiny*Definition contracts - the "first order" entities of Destiny that have their own tables in the Manifest Database - also have displayable information. This is the base class for that display information.',
  },
)

export const DestinyDefinitionsDestinyStatDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    aggregationType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Stats can exist on a character or an item, and they may potentially be aggregated in different ways. The DestinyStatAggregationType enum value indicates the way that this stat is being aggregated.',
      }),
    ),
    hasComputedBlock: t.Optional(
      t.Boolean({
        description:
          'True if the stat is computed rather than being delivered as a raw value on items.\r\nFor instance, the Light stat in Destiny 1 was a computed stat.',
      }),
    ),
    statCategory: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The category of the stat, according to the game.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'This represents a stat that\'s applied to a character or an item (such as a weapon, piece of armor, or a vehicle).\r\nAn example of a stat might be Attack Power on a weapon.\r\nStats go through a complex set of transformations before they end up being shown to the user as a number or a progress bar, and those transformations are fundamentally intertwined with the concept of a "Stat Group" (DestinyStatGroupDefinition). Items have both Stats and a reference to a Stat Group, and it is the Stat Group that takes the raw stat information and gives it both rendering metadata (such as whether to show it as a number or a progress bar) and the final transformation data (interpolation tables to turn the raw investment stat into a display stat). Please see DestinyStatGroupDefinition for more information on that transformational process.\r\nStats are segregated from Stat Groups because different items and types of items can refer to the same stat, but have different "scales" for the stat while still having the same underlying value. For example, both a Shotgun and an Auto Rifle may have a "raw" impact stat of 50, but the Auto Rifle\'s Stat Group will scale that 50 down so that, when it is displayed, it is a smaller value relative to the shotgun. (this is a totally made up example, don\'t assume shotguns have naturally higher impact than auto rifles because of this)\r\nA final caveat is that some stats, even after this "final" transformation, go through yet another set of transformations directly in the game as a result of dynamic, stateful scripts that get run. BNet has no access to these scripts, nor any way to know which scripts get executed. As a result, the stats for an item that you see in-game - particularly for stats that are often impacted by Perks, like Magazine Size - can change dramatically from what we return on Bungie.Net. This is a known issue with no fix coming down the pipeline. Take these stats with a grain of salt.\r\nStats actually go through four transformations, for those interested:\r\n1) "Sandbox" stat, the "most raw" form. These are pretty much useless without transformations applied, and thus are not currently returned in the API. If you really want these, we can provide them. Maybe someone could do something cool with it?\r\n2) "Investment" stat (the stat\'s value after DestinyStatDefinition\'s interpolation tables and aggregation logic is applied to the "Sandbox" stat value)\r\n3) "Display" stat (the stat\'s base UI-visible value after DestinyStatGroupDefinition\'s interpolation tables are applied to the Investment Stat value. For most stats, this is what is displayed.)\r\n4) Underlying in-game stat (the stat\'s actual value according to the game, after the game runs dynamic scripts based on the game and character\'s state. This is the final transformation that BNet does not have access to. For most stats, this is not actually displayed to the user, with the exception of Magazine Size which is then piped back to the UI for display in-game, but not to BNet.)',
  },
)

export const DestinyDefinitionsInventoryDestinyIconDefinitionSchema = t.Object(
  {
    foreground: t.Optional(t.String()),
    background: t.Optional(t.String()),
    secondaryBackground: t.Optional(t.String()),
    specialBackground: t.Optional(t.String()),
    highResForeground: t.Optional(t.String()),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  { description: 'Lists of icons that can be used for a variety of purposes' },
)

export const DestinyDestinyStatAggregationTypeSchema = t.UnionEnum([0, 1, 2], {
  description:
    "When a Stat (DestinyStatDefinition) is aggregated, this is the rules used for determining the level and formula used for aggregation.\r\n* CharacterAverage = apply a weighted average using the related DestinyStatGroupDefinition on the DestinyInventoryItemDefinition across the character's equipped items. See both of those definitions for details. * Character = don't aggregate: the stat should be located and used directly on the character. * Item = don't aggregate: the stat should be located and used directly on the item.",
  default: undefined,
})

export const DestinyDestinyStatCategorySchema = t.UnionEnum([0, 1, 2, 3], {
  description: 'At last, stats have categories. Use this for whatever purpose you might wish.',
  default: undefined,
})

export const DestinyItemStateSchema = t.UnionEnum([0, 1, 2, 4, 8, 16, 32], {
  description:
    'A flags enumeration/bitmask where each bit represents a different possible state that the item can be in that may effect how the item is displayed to the user and what actions can be performed against it.',
  default: undefined,
})

export const DestinyDefinitionsDestinyProgressionDisplayPropertiesDefinitionSchema = t.Object({
  displayUnitsName: t.Optional(
    t.String({
      description:
        'When progressions show your "experience" gained, that bar has units (i.e. "Experience", "Bad Dudes Snuffed Out", whatever). This is the localized string for that unit of measurement.',
    }),
  ),
  description: t.Optional(t.String()),
  name: t.Optional(t.String()),
  icon: t.Optional(
    t.String({
      description:
        'Note that "icon" is sometimes misleading, and should be interpreted in the context of the entity. For instance, in Destiny 1 the DestinyRecordBookDefinition\'s icon was a big picture of a book.\r\nBut usually, it will be a small square image that you can use as... well, an icon.\r\nThey are currently represented as 96px x 96px images.',
    }),
  ),
  iconHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  iconSequences: t.Optional(t.Array(DestinyDefinitionsCommonDestinyIconSequenceDefinitionSchema)),
  highResIcon: t.Optional(
    t.String({
      description:
        "If this item has a high-res icon (at least for now, many things won't), then the path to that icon will be here.",
    }),
  ),
  hasIcon: t.Optional(t.Boolean()),
})

export const DestinyDestinyItemQuantitySchema = t.Object(
  {
    itemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The hash identifier for the item in question. Use it to look up the item's DestinyInventoryItemDefinition.",
      }),
    ),
    itemInstanceId: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            "If this quantity is referring to a specific instance of an item, this will have the item's instance ID. Normally, this will be null.",
        }),
        t.Null(),
      ]),
    ),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The amount of the item needed/available depending on the context of where DestinyItemQuantity is being used.',
      }),
    ),
    hasConditionalVisibility: t.Optional(
      t.Boolean({
        description:
          'Indicates that this item quantity may be conditionally shown or hidden, based on various sources of state. For example: server flags, account state, or character progress.',
      }),
    ),
  },
  {
    description:
      "Used in a number of Destiny contracts to return data about an item stack and its quantity. Can optionally return an itemInstanceId if the item is instanced - in which case, the quantity returned will be 1. If it's not... uh, let me know okay? Thanks.",
  },
)

export const DestinyDefinitionsDestinyProgressionStepDefinitionSchema = t.Object(
  {
    stepName: t.Optional(
      t.String({
        description:
          'Very rarely, Progressions will have localized text describing the Level of the progression. This will be that localized text, if it exists. Otherwise, the standard appears to be to simply show the level numerically.',
      }),
    ),
    displayEffectType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'This appears to be, when you "level up", whether a visual effect will display and on what entity. See DestinyProgressionStepDisplayEffect for slightly more info.',
      }),
    ),
    progressTotal: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total amount of progression points/"experience" you will need to initially reach this step. If this is the last step and the progression is repeating indefinitely (DestinyProgressionDefinition.repeatLastStep), this will also be the progress needed to level it up further by repeating this step again.',
      }),
    ),
    rewardItems: t.Optional(
      t.Array(DestinyDestinyItemQuantitySchema, {
        description: 'A listing of items rewarded as a result of reaching this level.',
      }),
    ),
    icon: t.Optional(
      t.String({
        description:
          'If this progression step has a specific icon related to it, this is the icon to show.',
      }),
    ),
  },
  {
    description:
      'This defines a single Step in a progression (which roughly equates to a level. See DestinyProgressionDefinition for caveats).',
  },
)

export const DestinyMiscDestinyColorSchema = t.Object(
  {
    red: t.Optional(t.String({ format: 'byte' })),
    green: t.Optional(t.String({ format: 'byte' })),
    blue: t.Optional(t.String({ format: 'byte' })),
    alpha: t.Optional(t.String({ format: 'byte' })),
  },
  {
    description:
      'Represents a color whose RGBA values are all represented as values between 0 and 255.',
  },
)

export const DestinyDefinitionsDestinyProgressionSocketPlugOverrideSchema = t.Object(
  {
    socketTypeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    overrideSingleItemHash: t.Optional(
      t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
    ),
  },
  {
    description:
      'The information for how progression item definitions should override a given socket with custom plug data.',
  },
)

export const DestinyDefinitionsDestinyProgressionRewardItemQuantitySchema = t.Object({
  rewardItemIndex: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  rewardedAtProgressionLevel: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  acquisitionBehavior: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  uiDisplayStyle: t.Optional(t.String()),
  claimUnlockDisplayStrings: t.Optional(t.Array(t.String())),
  socketOverrides: t.Optional(
    t.Array(DestinyDefinitionsDestinyProgressionSocketPlugOverrideSchema),
  ),
  itemHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        "The hash identifier for the item in question. Use it to look up the item's DestinyInventoryItemDefinition.",
    }),
  ),
  itemInstanceId: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "If this quantity is referring to a specific instance of an item, this will have the item's instance ID. Normally, this will be null.",
      }),
      t.Null(),
    ]),
  ),
  quantity: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The amount of the item needed/available depending on the context of where DestinyItemQuantity is being used.',
    }),
  ),
  hasConditionalVisibility: t.Optional(
    t.Boolean({
      description:
        'Indicates that this item quantity may be conditionally shown or hidden, based on various sources of state. For example: server flags, account state, or character progress.',
    }),
  ),
})

export const DestinyDefinitionsDestinyProgressionDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(
      DestinyDefinitionsDestinyProgressionDisplayPropertiesDefinitionSchema,
    ),
    scope: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The "Scope" of the progression indicates the source of the progression\'s live data.\r\nSee the DestinyProgressionScope enum for more info: but essentially, a Progression can either be backed by a stored value, or it can be a calculated derivative of other values.',
      }),
    ),
    repeatLastStep: t.Optional(
      t.Boolean({
        description: "If this is True, then the progression doesn't have a maximum level.",
      }),
    ),
    source: t.Optional(
      t.String({
        description:
          "If there's a description of how to earn this progression in the local config, this will be that localized description.",
      }),
    ),
    steps: t.Optional(
      t.Array(DestinyDefinitionsDestinyProgressionStepDefinitionSchema, {
        description:
          'Progressions are divided into Steps, which roughly equate to "Levels" in the traditional sense of a Progression. Notably, the last step can be repeated indefinitely if repeatLastStep is true, meaning that the calculation for your level is not as simple as comparing your current progress to the max progress of the steps. \r\nThese and more calculations are done for you if you grab live character progression data, such as in the DestinyCharacterProgressionComponent.',
      }),
    ),
    visible: t.Optional(
      t.Boolean({
        description:
          "If true, the Progression is something worth showing to users.\r\nIf false, BNet isn't going to show it. But that doesn't mean you can't. We're all friends here.",
      }),
    ),
    factionHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "If the value exists, this is the hash identifier for the Faction that owns this Progression.\r\nThis is purely for convenience, if you're looking at a progression and want to know if and who it's related to in terms of Faction Reputation.",
        }),
        t.Null(),
      ]),
    ),
    color: t.Optional(DestinyMiscDestinyColorSchema),
    rankIcon: t.Optional(
      t.String({
        description:
          "For progressions that have it, this is the rank icon we use in the Companion, displayed above the progressions' rank value.",
      }),
    ),
    rewardItems: t.Optional(t.Array(DestinyDefinitionsDestinyProgressionRewardItemQuantitySchema)),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'A "Progression" in Destiny is best explained by an example.\r\nA Character\'s "Level" is a progression: it has Experience that can be earned, levels that can be gained, and is evaluated and displayed at various points in the game. A Character\'s "Faction Reputation" is also a progression for much the same reason.\r\nProgression is used by a variety of systems, and the definition of a Progression will generally only be useful if combining with live data (such as a character\'s DestinyCharacterProgressionComponent.progressions property, which holds that character\'s live Progression states).\r\nFundamentally, a Progression measures your "Level" by evaluating the thresholds in its Steps (one step per level, except for the last step which can be repeated indefinitely for "Levels" that have no ceiling) against the total earned "progression points"/experience. (for simplicity purposes, we will henceforth refer to earned progression points as experience, though it need not be a mechanic that in any way resembles Experience in a traditional sense).\r\nEarned experience is calculated in a variety of ways, determined by the Progression\'s scope. These go from looking up a stored value to performing exceedingly obtuse calculations. This is why we provide live data in DestinyCharacterProgressionComponent.progressions, so you don\'t have to worry about those.',
  },
)

export const DestinyDestinyProgressionScopeSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 8], {
  description:
    'There are many Progressions in Destiny (think Character Level, or Reputation). These are the various "Scopes" of Progressions, which affect many things: * Where/if they are stored * How they are calculated * Where they can be used in other game logic',
  default: undefined,
})

export const DestinyDestinyProgressionStepDisplayEffectSchema = t.UnionEnum([0, 1, 2], {
  description:
    'If progression is earned, this determines whether the progression shows visual effects on the character or its item - or neither.',
  default: undefined,
})

export const DestinyDefinitionsDestinyItemTooltipNotificationSchema = t.Object({
  displayString: t.Optional(t.String()),
  displayStyle: t.Optional(t.String()),
})

export const DestinyDefinitionsDestinyItemActionRequiredItemDefinitionSchema = t.Object(
  {
    count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The minimum quantity of the item you have to have.',
      }),
    ),
    itemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier of the item you need to have. Use it to look up the DestinyInventoryItemDefinition for more info.',
      }),
    ),
    deleteOnAction: t.Optional(
      t.Boolean({
        description:
          "If true, the item/quantity will be deleted from your inventory when the action is performed. Otherwise, you'll retain these required items after the action is complete.",
      }),
    ),
  },
  {
    description:
      "The definition of an item and quantity required in a character's inventory in order to perform an action.",
  },
)

export const DestinyDefinitionsDestinyProgressionRewardDefinitionSchema = t.Object(
  {
    progressionMappingHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier of the DestinyProgressionMappingDefinition that contains the progressions for which experience should be applied.',
      }),
    ),
    amount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The amount of experience to give to each of the mapped progressions.',
      }),
    ),
    applyThrottles: t.Optional(
      t.Boolean({
        description:
          "If true, the game's internal mechanisms to throttle progression should be applied.",
      }),
    ),
  },
  {
    description:
      'Inventory Items can reward progression when actions are performed on them. A common example of this in Destiny 1 was Bounties, which would reward Experience on your Character and the like when you completed the bounty.\r\nNote that this maps to a DestinyProgressionMappingDefinition, and *not* a DestinyProgressionDefinition directly. This is apparently so that multiple progressions can be granted progression points/experience at the same time.',
  },
)

export const DestinyDefinitionsDestinyItemActionBlockDefinitionSchema = t.Object(
  {
    verbName: t.Optional(
      t.String({ description: 'Localized text for the verb of the action being performed.' }),
    ),
    verbDescription: t.Optional(
      t.String({ description: 'Localized text describing the action being performed.' }),
    ),
    isPositive: t.Optional(
      t.Boolean({
        description:
          "The content has this property, however it's not entirely clear how it is used.",
      }),
    ),
    overlayScreenName: t.Optional(
      t.String({
        description:
          "If the action has an overlay screen associated with it, this is the name of that screen. Unfortunately, we cannot return the screen's data itself.",
      }),
    ),
    overlayIcon: t.Optional(
      t.String({
        description: 'The icon associated with the overlay screen for the action, if any.',
      }),
    ),
    requiredCooldownSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of seconds to delay before allowing this action to be performed again.',
      }),
    ),
    requiredItems: t.Optional(
      t.Array(DestinyDefinitionsDestinyItemActionRequiredItemDefinitionSchema, {
        description:
          'If the action requires other items to exist or be destroyed, this is the list of those items and requirements.',
      }),
    ),
    progressionRewards: t.Optional(
      t.Array(DestinyDefinitionsDestinyProgressionRewardDefinitionSchema, {
        description:
          'If performing this action earns you Progression, this is the list of progressions and values granted for those progressions by performing this action.',
      }),
    ),
    actionTypeLabel: t.Optional(
      t.String({ description: 'The internal identifier for the action.' }),
    ),
    requiredLocation: t.Optional(
      t.String({
        description:
          'Theoretically, an item could have a localized string for a hint about the location in which the action should be performed. In practice, no items yet have this property.',
      }),
    ),
    requiredCooldownHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The identifier hash for the Cooldown associated with this action. We have not pulled this data yet for you to have more data to use for cooldowns.',
      }),
    ),
    deleteOnAction: t.Optional(
      t.Boolean({ description: 'If true, the item is deleted when the action completes.' }),
    ),
    consumeEntireStack: t.Optional(
      t.Boolean({ description: 'If true, the entire stack is deleted when the action completes.' }),
    ),
    useOnAcquire: t.Optional(
      t.Boolean({
        description:
          'If true, this action will be performed as soon as you earn this item. Some rewards work this way, providing you a single item to pick up from a reward-granting vendor in-game and then immediately consuming itself to provide you multiple items.',
      }),
    ),
  },
  {
    description:
      'If an item can have an action performed on it (like "Dismantle"), it will be defined here if you care.',
  },
)

export const DestinyDefinitionsDestinyItemCraftingBlockBonusPlugDefinitionSchema = t.Object({
  socketTypeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  plugItemHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
})

export const DestinyDefinitionsDestinyItemCraftingBlockDefinitionSchema = t.Object(
  {
    outputItemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "A reference to the item definition that is created when crafting with this 'recipe' item.",
      }),
    ),
    requiredSocketTypeHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'A list of socket type hashes that describes which sockets are required for crafting with this recipe.',
      }),
    ),
    failedRequirementStrings: t.Optional(t.Array(t.String())),
    baseMaterialRequirements: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'A reference to the base material requirements for crafting with this recipe.',
        }),
        t.Null(),
      ]),
    ),
    bonusPlugs: t.Optional(
      t.Array(DestinyDefinitionsDestinyItemCraftingBlockBonusPlugDefinitionSchema, {
        description:
          "A list of 'bonus' socket plugs that may be available if certain requirements are met.",
      }),
    ),
  },
  {
    description:
      'If an item can have an action performed on it (like "Dismantle"), it will be defined here if you care.',
  },
)

export const DestinyDefinitionsDestinyItemInventoryBlockDefinitionSchema = t.Object(
  {
    stackUniqueLabel: t.Optional(
      t.String({
        description:
          "If this string is populated, you can't have more than one stack with this label in a given inventory. Note that this is different from the equipping block's unique label, which is used for equipping uniqueness.",
      }),
    ),
    maxStackSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum quantity of this item that can exist in a stack.',
      }),
    ),
    bucketTypeHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier for the DestinyInventoryBucketDefinition to which this item belongs. I should have named this "bucketHash", but too many things refer to it now. Sigh.',
      }),
    ),
    recoveryBucketTypeHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'If the item is picked up by the lost loot queue, this is the hash identifier for the DestinyInventoryBucketDefinition into which it will be placed. Again, I should have named this recoveryBucketHash instead.',
      }),
    ),
    tierTypeHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The hash identifier for the Tier Type of the item, use to look up its DestinyItemTierTypeDefinition if you need to show localized data for the item's tier.",
      }),
    ),
    isInstanceItem: t.Optional(
      t.Boolean({
        description:
          'If TRUE, this item is instanced. Otherwise, it is a generic item that merely has a quantity in a stack (like Glimmer).',
      }),
    ),
    tierTypeName: t.Optional(
      t.String({
        description:
          "The localized name of the tier type, which is a useful shortcut so you don't have to look up the definition every time. However, it's mostly a holdover from days before we had a DestinyItemTierTypeDefinition to refer to.",
      }),
    ),
    tierType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The enumeration matching the tier type of the item to known values, again for convenience sake.',
      }),
    ),
    expirationTooltip: t.Optional(
      t.String({ description: 'The tooltip message to show, if any, when the item expires.' }),
    ),
    expiredInActivityMessage: t.Optional(
      t.String({
        description:
          'If the item expires while playing in an activity, we show a different message.',
      }),
    ),
    expiredInOrbitMessage: t.Optional(
      t.String({
        description:
          'If the item expires in orbit, we show a... more different message. ("Consummate V\'s, consummate!")',
      }),
    ),
    suppressExpirationWhenObjectivesComplete: t.Optional(t.Boolean()),
    recipeItemHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "A reference to the associated crafting 'recipe' item definition, if this item can be crafted.",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      "If the item can exist in an inventory - the overwhelming majority of them can and do - then this is the basic properties regarding the item's relationship with the inventory.",
  },
)

export const DestinyDefinitionsDestinyItemSetBlockEntryDefinitionSchema = t.Object(
  {
    trackingValue: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Used for tracking which step a user reached. These values will be populated in the user's internal state, which we expose externally as a more usable DestinyQuestStatus object. If this item has been obtained, this value will be set in trackingUnlockValueHash.",
      }),
    ),
    itemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'This is the hash identifier for a DestinyInventoryItemDefinition representing this quest step.',
      }),
    ),
  },
  {
    description:
      'Defines a particular entry in an ItemSet (AKA a particular Quest Step in a Quest)',
  },
)

export const DestinyDefinitionsDestinyItemSetBlockDefinitionSchema = t.Object(
  {
    itemList: t.Optional(
      t.Array(DestinyDefinitionsDestinyItemSetBlockEntryDefinitionSchema, {
        description:
          'A collection of hashes of set items, for items such as Quest Metadata items that possess this data.',
      }),
    ),
    requireOrderedSetItemAdd: t.Optional(
      t.Boolean({
        description:
          'If true, items in the set can only be added in increasing order, and adding an item will remove any previous item. For Quests, this is by necessity true. Only one quest step is present at a time, and previous steps are removed as you advance in the quest.',
      }),
    ),
    setIsFeatured: t.Optional(
      t.Boolean({ description: 'If true, the UI should treat this quest as "featured"' }),
    ),
    setType: t.Optional(
      t.String({
        description:
          'A string identifier we can use to attempt to identify the category of the Quest.',
      }),
    ),
    questLineName: t.Optional(
      t.String({ description: 'The name of the quest line that this quest step is a part of.' }),
    ),
    questLineDescription: t.Optional(
      t.String({
        description: 'The description of the quest line that this quest step is a part of.',
      }),
    ),
    questStepSummary: t.Optional(
      t.String({ description: 'An additional summary of this step in the quest line.' }),
    ),
  },
  {
    description:
      'Primarily for Quests, this is the definition of properties related to the item if it is a quest and its various quest steps.',
  },
)

export const DestinyDefinitionsDestinyInventoryItemStatDefinitionSchema = t.Object(
  {
    statHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The hash for the DestinyStatDefinition representing this stat.',
      }),
    ),
    value: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'This value represents the stat value assuming the minimum possible roll but accounting for any mandatory bonuses that should be applied to the stat on item creation.\r\nIn Destiny 1, this was different from the "minimum" value because there were certain conditions where an item could be theoretically lower level/value than the initial roll. \r\nIn Destiny 2, this is not possible unless Talent Grids begin to be used again for these purposes or some other system change occurs... thus in practice, value and minimum should be the same in Destiny 2. Good riddance.',
      }),
    ),
    minimum: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The minimum possible value for this stat that we think the item can roll.',
      }),
    ),
    maximum: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The maximum possible value for this stat that we think the item can roll.\r\nWARNING: In Destiny 1, this field was calculated using the potential stat rolls on the item's talent grid. In Destiny 2, items no longer have meaningful talent grids and instead have sockets: but the calculation of this field was never altered to adapt to this change. As such, this field should be considered deprecated until we can address this oversight.",
      }),
    ),
    displayMaximum: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            "The maximum possible value for the stat as shown in the UI, if it is being shown somewhere that reveals maximum in the UI (such as a bar chart-style view).\r\nThis is pulled directly from the item's DestinyStatGroupDefinition, and placed here for convenience.\r\nIf not returned, there is no maximum to use (and thus the stat should not be shown in a way that assumes there is a limit to the stat)",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      "Defines a specific stat value on an item, and the minimum/maximum range that we could compute for the item based on our heuristics for how the item might be generated.\r\nNot guaranteed to match real-world instances of the item, but should hopefully at least be close. If it's not close, let us know on the Bungie API forums.",
  },
)

export const DestinyDefinitionsDestinyItemStatBlockDefinitionSchema = t.Object(
  {
    disablePrimaryStatDisplay: t.Optional(
      t.Boolean({
        description:
          'If true, the game won\'t show the "primary" stat on this item when you inspect it.\r\nNOTE: This is being manually mapped, because I happen to want it in a block that isn\'t going to directly create this derivative block.',
      }),
    ),
    statGroupHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "If the item's stats are meant to be modified by a DestinyStatGroupDefinition, this will be the identifier for that definition.\r\nIf you are using live data or precomputed stats data on the DestinyInventoryItemDefinition.stats.stats property, you don't have to worry about statGroupHash and how it alters stats: the already altered stats are provided to you. But if you want to see how the sausage gets made, or perform computations yourself, this is valuable information.",
        }),
        t.Null(),
      ]),
    ),
    stats: t.Optional(
      t.Record(t.String(), DestinyDefinitionsDestinyInventoryItemStatDefinitionSchema, {
        description:
          "If you are looking for precomputed values for the stats on a weapon, this is where they are stored. Technically these are the \"Display\" stat values. Please see DestinyStatsDefinition for what Display Stat Values means, it's a very long story... but essentially these are the closest values BNet can get to the item stats that you see in-game.\r\nThese stats are keyed by the DestinyStatDefinition's hash identifier for the stat that's found on the item.",
      }),
    ),
    hasDisplayableStats: t.Optional(
      t.Boolean({
        description:
          'A quick and lazy way to determine whether any stat other than the "primary" stat is actually visible on the item. Items often have stats that we return in case people find them useful, but they\'re not part of the "Stat Group" and thus we wouldn\'t display them in our UI. If this is False, then we\'re not going to display any of these stats other than the primary one.',
      }),
    ),
    primaryBaseStatHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'This stat is determined to be the "primary" stat, and can be looked up in the stats or any other stat collection related to the item.\r\nUse this hash to look up the stat\'s value using DestinyInventoryItemDefinition.stats.stats, and the renderable data for the primary stat in the related DestinyStatDefinition.',
      }),
    ),
  },
  {
    description:
      "Information about the item's calculated stats, with as much data as we can find for the stats without having an actual instance of the item.\r\nNote that this means the entire concept of providing these stats is fundamentally insufficient: we cannot predict with 100% accuracy the conditions under which an item can spawn, so we use various heuristics to attempt to simulate the conditions as accurately as possible. Actual stats for items in-game can and will vary, but these should at least be useful base points for comparison and display.\r\nIt is also worth noting that some stats, like Magazine size, have further calculations performed on them by scripts in-game and on the game servers that BNet does not have access to. We cannot know how those stats are further transformed, and thus some stats will be inaccurate even on instances of items in BNet vs. how they appear in-game. This is a known limitation of our item statistics, without any planned fix.",
  },
)

export const DestinyDefinitionsDestinyEquippingBlockDefinitionSchema = t.Object(
  {
    gearsetItemHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If the item is part of a gearset, this is a reference to that gearset item.',
        }),
        t.Null(),
      ]),
    ),
    uniqueLabel: t.Optional(
      t.String({
        description:
          "If defined, this is the label used to check if the item has other items of matching types already equipped. \r\nFor instance, when you aren't allowed to equip more than one Exotic Weapon, that's because all exotic weapons have identical uniqueLabels and the game checks the to-be-equipped item's uniqueLabel vs. all other already equipped items (other than the item in the slot that's about to be occupied).",
      }),
    ),
    uniqueLabelHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The hash of that unique label. Does not point to a specific definition.',
      }),
    ),
    equipmentSlotTypeHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'An equipped item *must* be equipped in an Equipment Slot. This is the hash identifier of the DestinyEquipmentSlotDefinition into which it must be equipped.',
      }),
    ),
    attributes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'These are custom attributes on the equippability of the item.\r\nFor now, this can only be "equip on acquire", which would mean that the item will be automatically equipped as soon as you pick it up.',
      }),
    ),
    ammoType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Ammo type used by a weapon is no longer determined by the bucket in which it is contained. If the item has an ammo type - i.e. if it is a weapon - this will be the type of ammunition expected.',
      }),
    ),
    displayStrings: t.Optional(
      t.Array(t.String(), {
        description:
          'These are strings that represent the possible Game/Account/Character state failure conditions that can occur when trying to equip the item. They match up one-to-one with requiredUnlockExpressions.',
      }),
    ),
    equipableItemSetHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If this item is part of an item set with bonus perks, this will the hash of that set.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Items that can be equipped define this block. It contains information we need to understand how and when the item can be equipped.',
  },
)

export const DestinyDyeReferenceSchema = t.Object({
  channelHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  dyeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
})

export const DestinyDefinitionsDestinyGearArtArrangementReferenceSchema = t.Object({
  classHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  artArrangementHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
})

export const DestinyDefinitionsDestinyItemTranslationBlockDefinitionSchema = t.Object(
  {
    weaponPatternIdentifier: t.Optional(t.String()),
    weaponPatternHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    defaultDyes: t.Optional(t.Array(DestinyDyeReferenceSchema)),
    lockedDyes: t.Optional(t.Array(DestinyDyeReferenceSchema)),
    customDyes: t.Optional(t.Array(DestinyDyeReferenceSchema)),
    arrangements: t.Optional(t.Array(DestinyDefinitionsDestinyGearArtArrangementReferenceSchema)),
    hasGeometry: t.Optional(t.Boolean()),
  },
  { description: 'This Block defines the rendering data associated with the item, if any.' },
)

export const DestinyDefinitionsItemsDestinyDerivedItemDefinitionSchema = t.Object(
  {
    itemHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "The hash for the DestinyInventoryItemDefinition of this derived item, if there is one. Sometimes we are given this information as a manual override, in which case there won't be an actual DestinyInventoryItemDefinition for what we display, but you can still show the strings from this object itself.",
        }),
        t.Null(),
      ]),
    ),
    itemName: t.Optional(t.String({ description: 'The name of the derived item.' })),
    itemDetail: t.Optional(
      t.String({
        description: 'Additional details about the derived item, in addition to the description.',
      }),
    ),
    itemDescription: t.Optional(t.String({ description: 'A brief description of the item.' })),
    iconPath: t.Optional(t.String({ description: 'An icon for the item.' })),
    vendorItemIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If the item was derived from a "Preview Vendor", this will be an index into the DestinyVendorDefinition\'s itemList property. Otherwise, -1.',
      }),
    ),
  },
  {
    description:
      'This is a reference to, and summary data for, a specific item that you can get as a result of Using or Acquiring some other Item (For example, this could be summary information for an Emote that you can get by opening an an Eververse Box) See DestinyDerivedItemCategoryDefinition for more information.',
  },
)

export const DestinyDefinitionsItemsDestinyDerivedItemCategoryDefinitionSchema = t.Object(
  {
    categoryDescription: t.Optional(
      t.String({
        description:
          "The localized string for the category title. This will be something describing the items you can get as a group, or your likelihood/the quantity you'll get.",
      }),
    ),
    items: t.Optional(
      t.Array(DestinyDefinitionsItemsDestinyDerivedItemDefinitionSchema, {
        description:
          "This is the list of all of the items for this category and the basic properties we'll know about them.",
      }),
    ),
  },
  {
    description:
      'A shortcut for the fact that some items have a "Preview Vendor" - See DestinyInventoryItemDefinition.preview.previewVendorHash - that is intended to be used to show what items you can get as a result of acquiring or using this item.\r\nA common example of this in Destiny 1 was Eververse "Boxes," which could have many possible items. This "Preview Vendor" is not a vendor you can actually see in the game, but it defines categories and sale items for all of the possible items you could get from the Box so that the game can show them to you. We summarize that info here so that you don\'t have to do that Vendor lookup and aggregation manually.',
  },
)

export const DestinyDefinitionsDestinyItemPreviewBlockDefinitionSchema = t.Object(
  {
    screenStyle: t.Optional(
      t.String({
        description:
          "A string that the game UI uses as a hint for which detail screen to show for the item. You, too, can leverage this for your own custom screen detail views. Note, however, that these are arbitrarily defined by designers: there's no guarantees of a fixed, known number of these - so fall back to something reasonable if you don't recognize it.",
      }),
    ),
    previewVendorHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'If the preview data is derived from a fake "Preview" Vendor, this will be the hash identifier for the DestinyVendorDefinition of that fake vendor.',
      }),
    ),
    artifactHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If this item should show you Artifact information when you preview it, this is the hash identifier of the DestinyArtifactDefinition for the artifact whose data should be shown.',
        }),
        t.Null(),
      ]),
    ),
    previewActionString: t.Optional(
      t.String({
        description:
          'If the preview has an associated action (like "Open"), this will be the localized string for that action.',
      }),
    ),
    derivedItemCategories: t.Optional(
      t.Array(DestinyDefinitionsItemsDestinyDerivedItemCategoryDefinitionSchema, {
        description:
          'This is a list of the items being previewed, categorized in the same way as they are in the preview UI.',
      }),
    ),
  },
  {
    description:
      "Items like Sacks or Boxes can have items that it shows in-game when you view details that represent the items you can obtain if you use or acquire the item.\r\nThis defines those categories, and gives some insights into that data's source.",
  },
)

export const DestinyDefinitionsDestinyItemVersionDefinitionSchema = t.Object(
  {
    powerCapHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'A reference to the power cap for this item version.',
      }),
    ),
  },
  { description: 'The version definition currently just holds a reference to the power cap.' },
)

export const DestinyDefinitionsDestinyItemQualityBlockDefinitionSchema = t.Object(
  {
    itemLevels: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'The "base" defined level of an item. This is a list because, in theory, each Expansion could define its own base level for an item.\r\nIn practice, not only was that never done in Destiny 1, but now this isn\'t even populated at all. When it\'s not populated, the level at which it spawns has to be inferred by Reward information, of which BNet receives an imperfect view and will only be reliable on instanced data as a result.',
      }),
    ),
    qualityLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "qualityLevel is used in combination with the item's level to calculate stats like Attack and Defense. It plays a role in that calculation, but not nearly as large as itemLevel does.",
      }),
    ),
    infusionCategoryName: t.Optional(
      t.String({
        description:
          'The string identifier for this item\'s "infusability", if any. \r\nItems that match the same infusionCategoryName are allowed to infuse with each other.\r\nDEPRECATED: Items can now have multiple infusion categories. Please use infusionCategoryHashes instead.',
      }),
    ),
    infusionCategoryHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier for the infusion. It does not map to a Definition entity.\r\nDEPRECATED: Items can now have multiple infusion categories. Please use infusionCategoryHashes instead.',
      }),
    ),
    infusionCategoryHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          "If any one of these hashes matches any value in another item's infusionCategoryHashes, the two can infuse with each other.",
      }),
    ),
    progressionLevelRequirementHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'An item can refer to pre-set level requirements. They are defined in DestinyProgressionLevelRequirementDefinition, and you can use this hash to find the appropriate definition.',
      }),
    ),
    currentVersion: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The latest version available for this item.',
      }),
    ),
    versions: t.Optional(
      t.Array(DestinyDefinitionsDestinyItemVersionDefinitionSchema, {
        description: 'The list of versions available for this item.',
      }),
    ),
    displayVersionWatermarkIcons: t.Optional(
      t.Array(t.String(), {
        description: 'Icon overlays to denote the item version and power cap status.',
      }),
    ),
  },
  {
    description:
      'An item\'s "Quality" determines its calculated stats. The Level at which the item spawns is combined with its "qualityLevel" along with some additional calculations to determine the value of those stats.\r\nIn Destiny 2, most items don\'t have default item levels and quality, making this property less useful: these apparently are almost always determined by the complex mechanisms of the Reward system rather than statically. They are still provided here in case they are still useful for people. This also contains some information about Infusion.',
  },
)

export const DestinyDefinitionsDestinyItemValueBlockDefinitionSchema = t.Object(
  {
    itemValue: t.Optional(
      t.Array(DestinyDestinyItemQuantitySchema, {
        description: 'References to the items that make up this item\'s "value", and the quantity.',
      }),
    ),
    valueDescription: t.Optional(
      t.String({
        description:
          "If there's a localized text description of the value provided, this will be said description.",
      }),
    ),
  },
  {
    description:
      'This defines an item\'s "Value". Unfortunately, this appears to be used in different ways depending on the way that the item itself is used.\r\nFor items being sold at a Vendor, this is the default "sale price" of the item. These days, the vendor itself almost always sets the price, but it still possible for the price to fall back to this value. For quests, it is a preview of rewards you can gain by completing the quest. For dummy items, if the itemValue refers to an Emblem, it is the emblem that should be shown as the reward. (jeez louise)\r\nIt will likely be used in a number of other ways in the future, it appears to be a bucket where they put arbitrary items and quantities into the item.',
  },
)

export const DestinyDefinitionsSourcesDestinyItemSourceDefinitionSchema = t.Object(
  {
    level: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The level at which the item spawns. Essentially the Primary Key for this source data: there will be multiple of these source entries per item that has source data, grouped by the level at which the item spawns.',
      }),
    ),
    minQuality: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The minimum Quality at which the item spawns for this level. Examine DestinyInventoryItemDefinition for more information about what Quality means. Just don't ask Phaedrus about it, he'll never stop talking and you'll have to write a book about it.",
      }),
    ),
    maxQuality: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum quality at which the item spawns for this level.',
      }),
    ),
    minLevelRequired: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The minimum Character Level required for equipping the item when the item spawns at the item level defined on this DestinyItemSourceDefinition, as far as we saw in our processing.',
      }),
    ),
    maxLevelRequired: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum Character Level required for equipping the item when the item spawns at the item level defined on this DestinyItemSourceDefinition, as far as we saw in our processing.',
      }),
    ),
    computedStats: t.Optional(
      t.Record(t.String(), DestinyDefinitionsDestinyInventoryItemStatDefinitionSchema, {
        description: 'The stats computed for this level/quality range.',
      }),
    ),
    sourceHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'The DestinyRewardSourceDefinitions found that can spawn the item at this level.',
      }),
    ),
  },
  {
    description:
      'Properties of a DestinyInventoryItemDefinition that store all of the information we were able to discern about how the item spawns, and where you can find the item.\r\nItems will have many of these sources, one per level at which it spawns, to try and give more granular data about where items spawn for specific level ranges.',
  },
)

export const DestinyDefinitionsDestinyItemVendorSourceReferenceSchema = t.Object(
  {
    vendorHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The identifier for the vendor that may sell this item.',
      }),
    ),
    vendorItemIndexes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'The Vendor sale item indexes that represent the sale information for this item. The same vendor may sell an item in multiple "ways", hence why this is a list. (for instance, a weapon may be "sold" as a reward in a quest, for Glimmer, and for Masterwork Cores: each of those ways would be represented by a different vendor sale item with a different index)',
      }),
    ),
  },
  {
    description:
      'Represents that a vendor could sell this item, and provides a quick link to that vendor and sale item.\r\n Note that we do not and cannot make a guarantee that the vendor will ever *actually* sell this item, only that the Vendor has a definition that indicates it *could* be sold.\r\n Note also that a vendor may sell the same item in multiple "ways", which means there may be multiple vendorItemIndexes for a single Vendor hash.',
  },
)

export const DestinyDefinitionsDestinyItemSourceBlockDefinitionSchema = t.Object(
  {
    sourceHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'The list of hash identifiers for Reward Sources that hint where the item can be found (DestinyRewardSourceDefinition).',
      }),
    ),
    sources: t.Optional(
      t.Array(DestinyDefinitionsSourcesDestinyItemSourceDefinitionSchema, {
        description:
          'A collection of details about the stats that were computed for the ways we found that the item could be spawned.',
      }),
    ),
    exclusive: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If we found that this item is exclusive to a specific platform, this will be set to the BungieMembershipType enumeration that matches that platform.',
      }),
    ),
    vendorSources: t.Optional(
      t.Array(DestinyDefinitionsDestinyItemVendorSourceReferenceSchema, {
        description: 'A denormalized reference back to vendors that potentially sell this item.',
      }),
    ),
  },
  { description: 'Data about an item\'s "sources": ways that the item can be obtained.' },
)

export const DestinyDefinitionsDestinyObjectiveDisplayPropertiesSchema = t.Object({
  activityHash: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The activity associated with this objective in the context of this item, if any.',
      }),
      t.Null(),
    ]),
  ),
  displayOnItemPreviewScreen: t.Optional(
    t.Boolean({ description: 'If true, the game shows this objective on item preview screens.' }),
  ),
})

export const DestinyDefinitionsDestinyItemObjectiveBlockDefinitionSchema = t.Object(
  {
    objectiveHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'The hashes to Objectives (DestinyObjectiveDefinition) that are part of this Quest Step, in the order that they should be rendered.',
      }),
    ),
    displayActivityHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'For every entry in objectiveHashes, there is a corresponding entry in this array at the same index. If the objective is meant to be associated with a specific DestinyActivityDefinition, there will be a valid hash at that index. Otherwise, it will be invalid (0).\r\nRendered somewhat obsolete by perObjectiveDisplayProperties, which currently has much the same information but may end up with more info in the future.',
      }),
    ),
    requireFullObjectiveCompletion: t.Optional(
      t.Boolean({
        description:
          'If True, all objectives must be completed for the step to be completed. If False, any one objective can be completed for the step to be completed.',
      }),
    ),
    questlineItemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash for the DestinyInventoryItemDefinition representing the Quest to which this Quest Step belongs.',
      }),
    ),
    narrative: t.Optional(
      t.String({
        description: 'The localized string for narrative text related to this quest step, if any.',
      }),
    ),
    objectiveVerbName: t.Optional(
      t.String({
        description:
          'The localized string describing an action to be performed associated with the objectives, if any.',
      }),
    ),
    questTypeIdentifier: t.Optional(
      t.String({
        description:
          'The identifier for the type of quest being performed, if any. Not associated with any fixed definition, yet.',
      }),
    ),
    questTypeHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'A hashed value for the questTypeIdentifier, because apparently I like to be redundant.',
      }),
    ),
    perObjectiveDisplayProperties: t.Optional(
      t.Array(DestinyDefinitionsDestinyObjectiveDisplayPropertiesSchema, {
        description:
          'One entry per Objective on the item, it will have related display information.',
      }),
    ),
    displayAsStatTracker: t.Optional(t.Boolean()),
  },
  {
    description:
      'An item can have objectives on it. In practice, these are the exclusive purview of "Quest Step" items: DestinyInventoryItemDefinitions that represent a specific step in a Quest.\r\nQuest steps have 1:M objectives that we end up processing and returning in live data as DestinyQuestStatus data, and other useful information.',
  },
)

export const DestinyDefinitionsDestinyItemMetricBlockDefinitionSchema = t.Object(
  {
    availableMetricCategoryNodeHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          "Hash identifiers for any DestinyPresentationNodeDefinition entry that can be used to list available metrics. Any metric listed directly below these nodes, or in any of these nodes' children will be made available for selection.",
      }),
    ),
  },
  { description: 'The metrics available for display and selection on an item.' },
)

export const DestinyDefinitionsItemsDestinyPlugRuleDefinitionSchema = t.Object(
  {
    failureMessage: t.Optional(
      t.String({ description: 'The localized string to show if this rule fails.' }),
    ),
  },
  {
    description:
      'Dictates a rule around whether the plug is enabled or insertable.\r\nIn practice, the live Destiny data will refer to these entries by index. You can then look up that index in the appropriate property (enabledRules or insertionRules) to get the localized string for the failure message if it failed.',
  },
)

export const DestinyDefinitionsItemsDestinyParentItemOverrideSchema = t.Object({
  additionalEquipRequirementsDisplayStrings: t.Optional(t.Array(t.String())),
  pipIcon: t.Optional(t.String()),
})

export const DestinyDefinitionsItemsDestinyEnergyCapacityEntrySchema = t.Object(
  {
    capacityValue: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'How much energy capacity this plug provides.',
      }),
    ),
    energyTypeHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'Energy provided by a plug is always of a specific type - this is the hash identifier for the energy type for which it provides Capacity.',
      }),
    ),
    energyType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The Energy Type for this energy capacity, in enum form for easy use.',
      }),
    ),
  },
  {
    description:
      'Items can have Energy Capacity, and plugs can provide that capacity such as on a piece of Armor in Armor 2.0. This is how much "Energy" can be spent on activating plugs for this item.',
  },
)

export const DestinyDefinitionsItemsDestinyEnergyCostEntrySchema = t.Object(
  {
    energyCost: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The Energy cost for inserting this plug.',
      }),
    ),
    energyTypeHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The type of energy that this plug costs, as a reference to the DestinyEnergyTypeDefinition of the energy type.',
      }),
    ),
    energyType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The type of energy that this plug costs, in enum form.',
      }),
    ),
  },
  {
    description:
      'Some plugs cost Energy, which is a stat on the item that can be increased by other plugs (that, at least in Armor 2.0, have a "masterworks-like" mechanic for upgrading). If a plug has costs, the details of that cost are defined here.',
  },
)

export const DestinyDefinitionsItemsDestinyItemPlugDefinitionSchema = t.Object(
  {
    insertionRules: t.Optional(
      t.Array(DestinyDefinitionsItemsDestinyPlugRuleDefinitionSchema, {
        description:
          "The rules around when this plug can be inserted into a socket, aside from the socket's individual restrictions.\r\nThe live data DestinyItemPlugComponent.insertFailIndexes will be an index into this array, so you can pull out the failure strings appropriate for the user.",
      }),
    ),
    plugCategoryIdentifier: t.Optional(
      t.String({
        description:
          "The string identifier for the plug's category. Use the socket's DestinySocketTypeDefinition.plugWhitelist to determine whether this plug can be inserted into the socket.",
      }),
    ),
    plugCategoryHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash for the plugCategoryIdentifier. You can use this instead if you wish: I put both in the definition for debugging purposes.',
      }),
    ),
    onActionRecreateSelf: t.Optional(
      t.Boolean({
        description:
          'If you successfully socket the item, this will determine whether or not you get "refunded" on the plug.',
      }),
    ),
    insertionMaterialRequirementHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'If inserting this plug requires materials, this is the hash identifier for looking up the DestinyMaterialRequirementSetDefinition for those requirements.',
      }),
    ),
    previewItemOverrideHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "In the game, if you're inspecting a plug item directly, this will be the item shown with the plug attached. Look up the DestinyInventoryItemDefinition for this hash for the item.",
      }),
    ),
    enabledMaterialRequirementHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "It's not enough for the plug to be inserted. It has to be enabled as well. For it to be enabled, it may require materials. This is the hash identifier for the DestinyMaterialRequirementSetDefinition for those requirements, if there is one.",
      }),
    ),
    enabledRules: t.Optional(
      t.Array(DestinyDefinitionsItemsDestinyPlugRuleDefinitionSchema, {
        description:
          'The rules around whether the plug, once inserted, is enabled and providing its benefits.\r\nThe live data DestinyItemPlugComponent.enableFailIndexes will be an index into this array, so you can pull out the failure strings appropriate for the user.',
      }),
    ),
    uiPlugLabel: t.Optional(
      t.String({
        description:
          "Plugs can have arbitrary, UI-defined identifiers that the UI designers use to determine the style applied to plugs. Unfortunately, we have neither a definitive list of these labels nor advance warning of when new labels might be applied or how that relates to how they get rendered. If you want to, you can refer to known labels to change your own styles: but know that new ones can be created arbitrarily, and we have no way of associating the labels with any specific UI style guidance... you'll have to piece that together on your end. Or do what we do, and just show plugs more generically, without specialized styles.",
      }),
    ),
    plugStyle: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    plugAvailability: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Indicates the rules about when this plug can be used. See the PlugAvailabilityMode enumeration for more information!',
      }),
    ),
    alternateUiPlugLabel: t.Optional(
      t.String({
        description:
          'If the plug meets certain state requirements, it may have an alternative label applied to it. This is the alternative label that will be applied in such a situation.',
      }),
    ),
    alternatePlugStyle: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The alternate plug of the plug: only applies when the item is in states that only the server can know about and control, unfortunately. See AlternateUiPlugLabel for the related label info.',
      }),
    ),
    isDummyPlug: t.Optional(
      t.Boolean({
        description:
          "If TRUE, this plug is used for UI display purposes only, and doesn't have any interesting effects of its own.",
      }),
    ),
    parentItemOverride: t.Optional(DestinyDefinitionsItemsDestinyParentItemOverrideSchema),
    energyCapacity: t.Optional(DestinyDefinitionsItemsDestinyEnergyCapacityEntrySchema),
    energyCost: t.Optional(DestinyDefinitionsItemsDestinyEnergyCostEntrySchema),
  },
  {
    description:
      "If an item is a Plug, its DestinyInventoryItemDefinition.plug property will be populated with an instance of one of these bad boys.\r\nThis gives information about when it can be inserted, what the plug's category is (and thus whether it is compatible with a socket... see DestinySocketTypeDefinition for information about Plug Categories and socket compatibility), whether it is enabled and other Plug info.",
  },
)

export const DestinyDefinitionsDestinyItemGearsetBlockDefinitionSchema = t.Object(
  {
    trackingValueMax: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum possible number of items that can be collected.',
      }),
    ),
    itemList: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'The list of hashes for items in the gearset. Use them to look up DestinyInventoryItemDefinition entries for the items in the set.',
      }),
    ),
  },
  {
    description:
      'If an item has a related gearset, this is the list of items in that set, and an unlock expression that evaluates to a number representing the progress toward gearset completion (a very rare use for unlock expressions!)',
  },
)

export const DestinyDefinitionsDestinyItemSackBlockDefinitionSchema = t.Object(
  {
    detailAction: t.Optional(
      t.String({
        description:
          'A description of what will happen when you open the sack. As far as I can tell, this is blank currently. Unknown whether it will eventually be populated with useful info.',
      }),
    ),
    openAction: t.Optional(
      t.String({
        description: 'The localized name of the action being performed when you open the sack.',
      }),
    ),
    selectItemCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    vendorSackType: t.Optional(t.String()),
    openOnAcquire: t.Optional(t.Boolean()),
  },
  {
    description:
      'Some items are "sacks" - they can be "opened" to produce other items. This is information related to its sack status, mostly UI strings. Engrams are an example of items that are considered to be "Sacks".',
  },
)

export const DestinyDefinitionsDestinyItemSocketEntryPlugItemDefinitionSchema = t.Object(
  {
    plugItemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier of a DestinyInventoryItemDefinition representing the plug that can be inserted.',
      }),
    ),
  },
  { description: 'The definition of a known, reusable plug that can be applied to a socket.' },
)

export const DestinyDefinitionsDestinyItemSocketEntryDefinitionSchema = t.Object(
  {
    socketTypeHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'All sockets have a type, and this is the hash identifier for this particular type. Use it to look up the DestinySocketTypeDefinition: read there for more information on how socket types affect the behavior of the socket.',
      }),
    ),
    singleInitialItemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'If a valid hash, this is the hash identifier for the DestinyInventoryItemDefinition representing the Plug that will be initially inserted into the item on item creation. Otherwise, this Socket will either start without a plug inserted, or will have one randomly inserted.',
      }),
    ),
    reusablePlugItems: t.Optional(
      t.Array(DestinyDefinitionsDestinyItemSocketEntryPlugItemDefinitionSchema, {
        description:
          'This is a list of pre-determined plugs that can *always* be plugged into this socket, without the character having the plug in their inventory.\r\nIf this list is populated, you will not be allowed to plug an arbitrary item in the socket: you will only be able to choose from one of these reusable plugs.',
      }),
    ),
    preventInitializationOnVendorPurchase: t.Optional(
      t.Boolean({
        description:
          'If this is true, then the socket will not be initialized with a plug if the item is purchased from a Vendor.\r\nRemember that Vendors are much more than conceptual vendors: they include "Collection Kiosks" and other entities. See DestinyVendorDefinition for more information.',
      }),
    ),
    hidePerksInItemTooltip: t.Optional(
      t.Boolean({
        description:
          "If this is true, the perks provided by this socket shouldn't be shown in the item's tooltip. This might be useful if it's providing a hidden bonus, or if the bonus is less important than other benefits on the item.",
      }),
    ),
    plugSources: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Indicates where you should go to get plugs for this socket. This will affect how you populate your UI, as well as what plugs are valid for this socket. It's an alternative to having to check for the existence of certain properties (reusablePlugItems for example) to infer where plugs should come from.",
      }),
    ),
    reusablePlugSetHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "If this socket's plugs come from a reusable DestinyPlugSetDefinition, this is the identifier for that set. We added this concept to reduce some major duplication that's going to come from sockets as replacements for what was once implemented as large sets of items and kiosks (like Emotes).\r\n As of Shadowkeep, these will come up much more frequently and be driven by game content rather than custom curation.",
        }),
        t.Null(),
      ]),
    ),
    randomizedPlugSetHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'This field replaces "randomizedPlugItems" as of Shadowkeep launch. If a socket has randomized plugs, this is a pointer to the set of plugs that could be used, as defined in DestinyPlugSetDefinition.\r\n If null, the item has no randomized plugs.',
        }),
        t.Null(),
      ]),
    ),
    defaultVisible: t.Optional(
      t.Boolean({
        description:
          'If true, then this socket is visible in the item\'s "default" state. If you have an instance, you should always check the runtime state, as that can override this visibility setting: but if you\'re looking at the item on a conceptual level, this property can be useful for hiding data such as legacy sockets - which remain defined on items for infrastructure purposes, but can be confusing for users to see.',
      }),
    ),
  },
  {
    description:
      'The definition information for a specific socket on an item. This will determine how the socket behaves in-game.',
  },
)

export const DestinyDefinitionsDestinyItemIntrinsicSocketEntryDefinitionSchema = t.Object(
  {
    plugItemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'Indicates the plug that is intrinsically inserted into this socket.',
      }),
    ),
    socketTypeHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'Indicates the type of this intrinsic socket.',
      }),
    ),
    defaultVisible: t.Optional(
      t.Boolean({
        description:
          'If true, then this socket is visible in the item\'s "default" state. If you have an instance, you should always check the runtime state, as that can override this visibility setting: but if you\'re looking at the item on a conceptual level, this property can be useful for hiding data such as legacy sockets - which remain defined on items for infrastructure purposes, but can be confusing for users to see.',
      }),
    ),
  },
  {
    description:
      'Represents a socket that has a plug associated with it intrinsically. This is useful for situations where the weapon needs to have a visual plug/Mod on it, but that plug/Mod should never change.',
  },
)

export const DestinyDefinitionsDestinyItemSocketCategoryDefinitionSchema = t.Object(
  {
    socketCategoryHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash for the Socket Category: a quick way to go get the header display information for the category. Use it to look up DestinySocketCategoryDefinition info.',
      }),
    ),
    socketIndexes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Use these indexes to look up the sockets in the "sockets.socketEntries" property on the item definition. These are the indexes under the category, in game-rendered order.',
      }),
    ),
  },
  {
    description:
      'Sockets are grouped into categories in the UI. These define which category and which sockets are under that category.',
  },
)

export const DestinyDefinitionsDestinyItemSocketBlockDefinitionSchema = t.Object(
  {
    detail: t.Optional(
      t.String({
        description:
          'This was supposed to be a string that would give per-item details about sockets. In practice, it turns out that all this ever has is the localized word "details". ... that\'s lame, but perhaps it will become something cool in the future.',
      }),
    ),
    socketEntries: t.Optional(
      t.Array(DestinyDefinitionsDestinyItemSocketEntryDefinitionSchema, {
        description:
          'Each non-intrinsic (or mutable) socket on an item is defined here. Check inside for more info.',
      }),
    ),
    intrinsicSockets: t.Optional(
      t.Array(DestinyDefinitionsDestinyItemIntrinsicSocketEntryDefinitionSchema, {
        description:
          'Each intrinsic (or immutable/permanent) socket on an item is defined here, along with the plug that is permanently affixed to the socket.',
      }),
    ),
    socketCategories: t.Optional(
      t.Array(DestinyDefinitionsDestinyItemSocketCategoryDefinitionSchema, {
        description:
          'A convenience property, that refers to the sockets in the "sockets" property, pre-grouped by category and ordered in the manner that they should be grouped in the UI. You could form this yourself with the existing data, but why would you want to? Enjoy life man.',
      }),
    ),
  },
  { description: 'If defined, the item has at least one socket.' },
)

export const DestinyDefinitionsDestinyItemSummaryBlockDefinitionSchema = t.Object(
  {
    sortPriority: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Apparently when rendering an item in a reward, this should be used as a sort priority. We're not doing it presently.",
      }),
    ),
  },
  {
    description:
      "This appears to be information used when rendering rewards. We don't currently use it on BNet.",
  },
)

export const DestinyDefinitionsDestinyItemTalentGridBlockDefinitionSchema = t.Object(
  {
    talentGridHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier of the DestinyTalentGridDefinition attached to this item.',
      }),
    ),
    itemDetailString: t.Optional(
      t.String({
        description:
          'This is meant to be a subtitle for looking at the talent grid. In practice, somewhat frustratingly, this always merely says the localized word for "Details". Great. Maybe it\'ll have more if talent grids ever get used for more than builds and subclasses again.',
      }),
    ),
    buildName: t.Optional(
      t.String({
        description:
          'A shortcut string identifier for the "build" in question, if this talent grid has an associated build. Doesn\'t map to anything we can expose at the moment.',
      }),
    ),
    hudDamageType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If the talent grid implies a damage type, this is the enum value for that damage type.',
      }),
    ),
    hudIcon: t.Optional(
      t.String({
        description:
          "If the talent grid has a special icon that's shown in the game UI (like builds, funny that), this is the identifier for that icon. Sadly, we don't actually get that icon right now. I'll be looking to replace this with a path to the actual icon itself.",
      }),
    ),
  },
  {
    description:
      'This defines information that can only come from a talent grid on an item. Items mostly have negligible talent grid data these days, but instanced items still retain grids as a source for some of this common information.\r\nBuilds/Subclasses are the only items left that still have talent grids with meaningful Nodes.',
  },
)

export const DestinyDefinitionsDestinyItemInvestmentStatDefinitionSchema = t.Object(
  {
    statTypeHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The hash identifier for the DestinyStatDefinition defining this stat.',
      }),
    ),
    value: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The raw "Investment" value for the stat, before transformations are performed to turn this raw stat into stats that are displayed in the game UI.',
      }),
    ),
    isConditionallyActive: t.Optional(
      t.Boolean({
        description:
          'If this is true, the stat will only be applied on the item in certain game state conditions, and we can\'t know statically whether or not this stat will be applied. Check the "live" API data instead for whether this value is being applied on a specific instance of the item in question, and you can use this to decide whether you want to show the stat on the generic view of the item, or whether you want to show some kind of caveat or warning about the stat value being conditional on game state.',
      }),
    ),
  },
  {
    description:
      'Represents a "raw" investment stat, before calculated stats are calculated and before any DestinyStatGroupDefinition is applied to transform the stat into something closer to what you see in-game.\r\nBecause these won\'t match what you see in-game, consider carefully whether you really want to use these stats. I have left them in case someone can do something useful or interesting with the pre-processed statistics.',
  },
)

export const DestinyDefinitionsDestinyItemPerkEntryDefinitionSchema = t.Object(
  {
    requirementDisplayString: t.Optional(
      t.String({
        description:
          "If this perk is not active, this is the string to show for why it's not providing its benefits.",
      }),
    ),
    perkHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'A hash identifier for the DestinySandboxPerkDefinition being provided on the item.',
      }),
    ),
    perkVisibility: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Indicates whether this perk should be shown, or if it should be shown disabled.',
      }),
    ),
  },
  { description: 'An intrinsic perk on an item, and the requirements for it to be activated.' },
)

export const DestinyDefinitionsAnimationsDestinyAnimationReferenceSchema = t.Object({
  animName: t.Optional(t.String()),
  animIdentifier: t.Optional(t.String()),
  path: t.Optional(t.String()),
})

export const LinksHyperlinkReferenceSchema = t.Object({
  title: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const DestinyDefinitionsDestinyInventoryItemDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    tooltipNotifications: t.Optional(
      t.Array(DestinyDefinitionsDestinyItemTooltipNotificationSchema, {
        description:
          'Tooltips that only come up conditionally for the item. Check the live data DestinyItemComponent.tooltipNotificationIndexes property for which of these should be shown at runtime.',
      }),
    ),
    collectibleHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If this item has a collectible related to it, this is the hash identifier of that collectible entry.',
        }),
        t.Null(),
      ]),
    ),
    iconWatermark: t.Optional(
      t.String({
        description:
          "If available, this is the original 'active' release watermark overlay for the icon. If the item has different versions, this can be overridden by the 'display version watermark icon' from the 'quality' block. Alternatively, if there is no watermark for the version, and the item version has a power cap below the current season power cap, this can be overridden by the iconWatermarkShelved property.",
      }),
    ),
    iconWatermarkShelved: t.Optional(
      t.String({
        description:
          "If available, this is the 'shelved' release watermark overlay for the icon. If the item version has a power cap below the current season power cap, it can be treated as 'shelved', and should be shown with this 'shelved' watermark overlay.",
      }),
    ),
    iconWatermarkFeatured: t.Optional(
      t.String({
        description:
          'This is the active watermark for the item if it is currently Featured in-game. Clients should use the isFeaturedItem boolean to decide whether or not to show this as opposed to iconWatermark.',
      }),
    ),
    secondaryIcon: t.Optional(
      t.String({
        description:
          'A secondary icon associated with the item. Currently this is used in very context specific applications, such as Emblem Nameplates.',
      }),
    ),
    secondaryOverlay: t.Optional(
      t.String({
        description:
          'Pulled from the secondary icon, this is the "secondary background" of the secondary icon. Confusing? Sure, that\'s why I call it "overlay" here: because as far as it\'s been used thus far, it has been for an optional overlay image. We\'ll see if that holds up, but at least for now it explains what this image is a bit better.',
      }),
    ),
    secondarySpecial: t.Optional(
      t.String({
        description:
          'Pulled from the Secondary Icon, this is the "special" background for the item. For Emblems, this is the background image used on the Details view: but it need not be limited to that for other types of items.',
      }),
    ),
    backgroundColor: t.Optional(DestinyMiscDestinyColorSchema),
    isFeaturedItem: t.Optional(
      t.Boolean({
        description:
          'Whether or not this item is currently featured in the game, giving it a special watermark',
      }),
    ),
    isHolofoil: t.Optional(
      t.Boolean({
        description:
          'Whether or not this item is holofoil, which has special icon treatment and in-game appearance.',
      }),
    ),
    isAdept: t.Optional(
      t.Boolean({
        description: 'Whether or not this item is adept, which has increased stats and/or perks.',
      }),
    ),
    screenshot: t.Optional(
      t.String({
        description:
          'If we were able to acquire an in-game screenshot for the item, the path to that screenshot will be returned here. Note that not all items have screenshots: particularly not any non-equippable items.',
      }),
    ),
    itemTypeDisplayName: t.Optional(
      t.String({
        description:
          "The localized title/name of the item's type. This can be whatever the designers want, and has no guarantee of consistency between items.",
      }),
    ),
    flavorText: t.Optional(t.String()),
    uiItemDisplayStyle: t.Optional(
      t.String({
        description:
          "A string identifier that the game's UI uses to determine how the item should be rendered in inventory screens and the like. This could really be anything - at the moment, we don't have the time to really breakdown and maintain all the possible strings this could be, partly because new ones could be added ad hoc. But if you want to use it to dictate your own UI, or look for items with a certain display style, go for it!",
      }),
    ),
    itemTypeAndTierDisplayName: t.Optional(
      t.String({
        description:
          "It became a common enough pattern in our UI to show Item Type and Tier combined into a single localized string that I'm just going to go ahead and start pre-creating these for items.",
      }),
    ),
    displaySource: t.Optional(
      t.String({
        description:
          "In theory, it is a localized string telling you about how you can find the item. I really wish this was more consistent. Many times, it has nothing. Sometimes, it's instead a more narrative-forward description of the item. Which is cool, and I wish all properties had that data, but it should really be its own property.",
      }),
    ),
    tooltipStyle: t.Optional(
      t.String({
        description:
          "An identifier that the game UI uses to determine what type of tooltip to show for the item. These have no corresponding definitions that BNet can link to: so it'll be up to you to interpret and display your UI differently according to these styles (or ignore it).",
      }),
    ),
    action: t.Optional(DestinyDefinitionsDestinyItemActionBlockDefinitionSchema),
    crafting: t.Optional(DestinyDefinitionsDestinyItemCraftingBlockDefinitionSchema),
    inventory: t.Optional(DestinyDefinitionsDestinyItemInventoryBlockDefinitionSchema),
    setData: t.Optional(DestinyDefinitionsDestinyItemSetBlockDefinitionSchema),
    stats: t.Optional(DestinyDefinitionsDestinyItemStatBlockDefinitionSchema),
    emblemObjectiveHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If the item is an emblem that has a special Objective attached to it - for instance, if the emblem tracks PVP Kills, or what-have-you. This is a bit different from, for example, the Vanguard Kill Tracker mod, which pipes data into the "art channel". When I get some time, I would like to standardize these so you can get at the values they expose without having to care about what they\'re being used for and how they are wired up, but for now here\'s the raw data.',
        }),
        t.Null(),
      ]),
    ),
    equippingBlock: t.Optional(DestinyDefinitionsDestinyEquippingBlockDefinitionSchema),
    translationBlock: t.Optional(DestinyDefinitionsDestinyItemTranslationBlockDefinitionSchema),
    preview: t.Optional(DestinyDefinitionsDestinyItemPreviewBlockDefinitionSchema),
    quality: t.Optional(DestinyDefinitionsDestinyItemQualityBlockDefinitionSchema),
    value: t.Optional(DestinyDefinitionsDestinyItemValueBlockDefinitionSchema),
    sourceData: t.Optional(DestinyDefinitionsDestinyItemSourceBlockDefinitionSchema),
    objectives: t.Optional(DestinyDefinitionsDestinyItemObjectiveBlockDefinitionSchema),
    metrics: t.Optional(DestinyDefinitionsDestinyItemMetricBlockDefinitionSchema),
    plug: t.Optional(DestinyDefinitionsItemsDestinyItemPlugDefinitionSchema),
    gearset: t.Optional(DestinyDefinitionsDestinyItemGearsetBlockDefinitionSchema),
    sack: t.Optional(DestinyDefinitionsDestinyItemSackBlockDefinitionSchema),
    sockets: t.Optional(DestinyDefinitionsDestinyItemSocketBlockDefinitionSchema),
    summary: t.Optional(DestinyDefinitionsDestinyItemSummaryBlockDefinitionSchema),
    talentGrid: t.Optional(DestinyDefinitionsDestinyItemTalentGridBlockDefinitionSchema),
    investmentStats: t.Optional(
      t.Array(DestinyDefinitionsDestinyItemInvestmentStatDefinitionSchema, {
        description:
          'If the item has stats, this block will be defined. It has the "raw" investment stats for the item. These investment stats don\'t take into account the ways that the items can spawn, nor do they take into account any Stat Group transformations. I have retained them for debugging purposes, but I do not know how useful people will find them.',
      }),
    ),
    perks: t.Optional(
      t.Array(DestinyDefinitionsDestinyItemPerkEntryDefinitionSchema, {
        description:
          'If the item has any *intrinsic* Perks (Perks that it will provide regardless of Sockets, Talent Grid, and other transitory state), they will be defined here.',
      }),
    ),
    loreHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If the item has any related Lore (DestinyLoreDefinition), this will be the hash identifier you can use to look up the lore definition.',
        }),
        t.Null(),
      ]),
    ),
    summaryItemHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'There are times when the game will show you a "summary/vague" version of an item - such as a description of its type represented as a DestinyInventoryItemDefinition - rather than display the item itself.\r\nThis happens sometimes when summarizing possible rewards in a tooltip. This is the item displayed instead, if it exists.',
        }),
        t.Null(),
      ]),
    ),
    animations: t.Optional(
      t.Array(DestinyDefinitionsAnimationsDestinyAnimationReferenceSchema, {
        description:
          'If any animations were extracted from game content for this item, these will be the definitions of those animations.',
      }),
    ),
    allowActions: t.Optional(
      t.Boolean({
        description:
          'BNet may forbid the execution of actions on this item via the API. If that is occurring, allowActions will be set to false.',
      }),
    ),
    links: t.Optional(
      t.Array(LinksHyperlinkReferenceSchema, {
        description:
          'If we added any help or informational URLs about this item, these will be those links.',
      }),
    ),
    doesPostmasterPullHaveSideEffects: t.Optional(
      t.Boolean({
        description:
          'The boolean will indicate to us (and you!) whether something *could* happen when you transfer this item from the Postmaster that might be considered a "destructive" action.\r\nIt is not feasible currently to tell you (or ourelves!) in a consistent way whether this *will* actually cause a destructive action, so we are playing it safe: if it has the potential to do so, we will not allow it to be transferred from the Postmaster by default. You will need to check for this flag before transferring an item from the Postmaster, or else you\'ll end up receiving an error.',
      }),
    ),
    nonTransferrable: t.Optional(
      t.Boolean({
        description:
          "The intrinsic transferability of an item.\r\nI hate that this boolean is negative - but there's a reason.\r\nJust because an item is intrinsically transferrable doesn't mean that it can be transferred, and we don't want to imply that this is the only source of that transferability.",
      }),
    ),
    itemCategoryHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'BNet attempts to make a more formal definition of item "Categories", as defined by DestinyItemCategoryDefinition. This is a list of all Categories that we were able to algorithmically determine that this item is a member of. (for instance, that it\'s a "Weapon", that it\'s an "Auto Rifle", etc...)\r\nThe algorithm for these is, unfortunately, volatile. If you believe you see a miscategorized item, please let us know on the Bungie API forums.',
      }),
    ),
    specialItemType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "In Destiny 1, we identified some items as having particular categories that we'd like to know about for various internal logic purposes. These are defined in SpecialItemType, and while these days the itemCategoryHashes are the preferred way of identifying types, we have retained this enum for its convenience.",
      }),
    ),
    itemType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'A value indicating the "base" the of the item. This enum is a useful but dramatic oversimplification of what it means for an item to have a "Type". Still, it\'s handy in many situations.\r\nitemCategoryHashes are the preferred way of identifying types, we have retained this enum for its convenience.',
      }),
    ),
    itemSubType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'A value indicating the "sub-type" of the item. For instance, where an item might have an itemType value "Weapon", this will be something more specific like "Auto Rifle".\r\nitemCategoryHashes are the preferred way of identifying types, we have retained this enum for its convenience.',
      }),
    ),
    classType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "We run a similarly weak-sauce algorithm to try and determine whether an item is restricted to a specific class. If we find it to be restricted in such a way, we set this classType property to match the class' enumeration value so that users can easily identify class restricted items.\r\nIf you see a mis-classed item, please inform the developers in the Bungie API forum.",
      }),
    ),
    breakerType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Some weapons and plugs can have a "Breaker Type": a special ability that works sort of like damage type vulnerabilities. This is (almost?) always set on items by plugs.',
      }),
    ),
    breakerTypeHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "Since we also have a breaker type definition, this is the hash for that breaker type for your convenience. Whether you use the enum or hash and look up the definition depends on what's cleanest for your code.",
        }),
        t.Null(),
      ]),
    ),
    equippable: t.Optional(
      t.Boolean({
        description:
          'If true, then you will be allowed to equip the item if you pass its other requirements.\r\nThis being false means that you cannot equip the item under any circumstances.',
      }),
    ),
    damageTypeHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'Theoretically, an item can have many possible damage types. In *practice*, this is not true, but just in case weapons start being made that have multiple (for instance, an item where a socket has reusable plugs for every possible damage type that you can choose from freely), this field will return all of the possible damage types that are available to the weapon by default.',
      }),
    ),
    damageTypes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'This is the list of all damage types that we know ahead of time the item can take on. Unfortunately, this does not preclude the possibility of something funky happening to give the item a damage type that cannot be predicted beforehand: for example, if some designer decides to create arbitrary non-reusable plugs that cause damage type to change.\r\nThis damage type prediction will only use the following to determine potential damage types:\r\n- Intrinsic perks\r\n- Talent Node perks\r\n- Known, reusable plugs for sockets',
      }),
    ),
    defaultDamageType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "If the item has a damage type that could be considered to be default, it will be populated here.\r\nFor various upsetting reasons, it's surprisingly cumbersome to figure this out. I hope you're happy.",
      }),
    ),
    defaultDamageTypeHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "Similar to defaultDamageType, but represented as the hash identifier for a DestinyDamageTypeDefinition.\r\nI will likely regret leaving in the enumeration versions of these properties, but for now they're very convenient.",
        }),
        t.Null(),
      ]),
    ),
    seasonHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If this item is related directly to a Season of Destiny, this is the hash identifier for that season.',
        }),
        t.Null(),
      ]),
    ),
    isWrapper: t.Optional(
      t.Boolean({
        description:
          'If true, this is a dummy vendor-wrapped item template. Items purchased from Eververse will be "wrapped" by one of these items so that we can safely provide refund capabilities before the item is "unwrapped".',
      }),
    ),
    traitIds: t.Optional(
      t.Array(t.String(), {
        description:
          "Traits are metadata tags applied to this item. For example: armor slot, weapon type, foundry, faction, etc. These IDs come from the game and don't map to any content, but should still be useful.",
      }),
    ),
    traitHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'These are the corresponding trait definition hashes for the entries in traitIds.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'So much of what you see in Destiny is actually an Item used in a new and creative way. This is the definition for Items in Destiny, which started off as just entities that could exist in your Inventory but ended up being the backing data for so much more: quests, reward previews, slots, and subclasses.\r\nIn practice, you will want to associate this data with "live" item data from a Bungie.Net Platform call: these definitions describe the item in generic, non-instanced terms: but an actual instance of an item can vary widely from these generic definitions.',
  },
)

export const DestinyDefinitionsDestinyProgressionMappingDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    displayUnits: t.Optional(
      t.String({
        description:
          "The localized unit of measurement for progression across the progressions defined in this mapping. Unfortunately, this is very infrequently defined. Defer to the individual progressions' display units.",
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'Aggregations of multiple progressions.\r\nThese are used to apply rewards to multiple progressions at once. They can sometimes have human readable data as well, but only extremely sporadically.',
  },
)

export const DestinyDefinitionsSocketsDestinyInsertPlugActionDefinitionSchema = t.Object(
  {
    actionExecuteSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'How long it takes for the Plugging of the item to be completed once it is initiated, if you care.',
      }),
    ),
    actionType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The type of action being performed when you act on this Socket Type. The most common value is "insert plug", but there are others as well (for instance, a "Masterwork" socket may allow for Re-initialization, and an Infusion socket allows for items to be consumed to upgrade the item)',
      }),
    ),
  },
  {
    description:
      'Data related to what happens while a plug is being inserted, mostly for UI purposes.',
  },
)

export const DestinyDefinitionsSocketsDestinyPlugWhitelistEntryDefinitionSchema = t.Object(
  {
    categoryHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The hash identifier of the Plug Category to compare against the plug item's plug.plugCategoryHash.\r\nNote that this does NOT relate to any Definition in itself, it is only used for comparison purposes.",
      }),
    ),
    categoryIdentifier: t.Optional(
      t.String({
        description:
          'The string identifier for the category, which is here mostly for debug purposes.',
      }),
    ),
    reinitializationPossiblePlugHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'The list of all plug items (DestinyInventoryItemDefinition) that the socket may randomly be populated with when reinitialized.\r\nWhich ones you should actually show are determined by the plug being inserted into the socket, and the socket’s type.\r\nWhen you inspect the plug that could go into a Masterwork Socket, look up the socket type of the socket being inspected and find the DestinySocketTypeDefinition.\r\nThen, look at the Plugs that can fit in that socket. Find the Whitelist in the DestinySocketTypeDefinition that matches the plug item’s categoryhash.\r\nThat whitelist entry will potentially have a new “reinitializationPossiblePlugHashes” property.If it does, that means we know what it will roll if you try to insert this plug into this socket.',
      }),
    ),
  },
  {
    description:
      'Defines a plug "Category" that is allowed to be plugged into a socket of this type.\r\nThis should be compared against a given plug item\'s DestinyInventoryItemDefinition.plug.plugCategoryHash, which indicates the plug item\'s category.',
  },
)

export const DestinyDefinitionsSocketsDestinySocketTypeScalarMaterialRequirementEntrySchema =
  t.Object({
    currencyItemHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    scalarValue: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  })

export const DestinyDefinitionsSocketsDestinySocketTypeDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    insertAction: t.Optional(DestinyDefinitionsSocketsDestinyInsertPlugActionDefinitionSchema),
    plugWhitelist: t.Optional(
      t.Array(DestinyDefinitionsSocketsDestinyPlugWhitelistEntryDefinitionSchema, {
        description:
          "A list of Plug \"Categories\" that are allowed to be plugged into sockets of this type.\r\nThese should be compared against a given plug item's DestinyInventoryItemDefinition.plug.plugCategoryHash, which indicates the plug item's category.\r\nIf the plug's category matches any whitelisted plug, or if the whitelist is empty, it is allowed to be inserted.",
      }),
    ),
    socketCategoryHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    visibility: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Sometimes a socket isn't visible. These are some of the conditions under which sockets of this type are not visible. Unfortunately, the truth of visibility is much, much more complex. Best to rely on the live data for whether the socket is visible and enabled.",
      }),
    ),
    alwaysRandomizeSockets: t.Optional(t.Boolean()),
    isPreviewEnabled: t.Optional(t.Boolean()),
    hideDuplicateReusablePlugs: t.Optional(t.Boolean()),
    overridesUiAppearance: t.Optional(
      t.Boolean({
        description:
          "This property indicates if the socket type determines whether Emblem icons and nameplates should be overridden by the inserted plug item's icon and nameplate.",
      }),
    ),
    avoidDuplicatesOnInitialization: t.Optional(t.Boolean()),
    currencyScalars: t.Optional(
      t.Array(DestinyDefinitionsSocketsDestinySocketTypeScalarMaterialRequirementEntrySchema),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'All Sockets have a "Type": a set of common properties that determine when the socket allows Plugs to be inserted, what Categories of Plugs can be inserted, and whether the socket is even visible at all given the current game/character/account state.\r\nSee DestinyInventoryItemDefinition for more information about Socketed items and Plugs.',
  },
)

export const DestinySocketTypeActionTypeSchema = t.UnionEnum([0, 1, 2], {
  description: 'Indicates the type of actions that can be performed',
  default: undefined,
})

export const DestinyDestinySocketVisibilitySchema = t.UnionEnum([0, 1, 2, 3], {
  default: undefined,
})

export const DestinyDefinitionsSocketsDestinySocketCategoryDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    uiCategoryStyle: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "A string hinting to the game's UI system about how the sockets in this category should be displayed.\r\nBNet doesn't use it: it's up to you to find valid values and make your own special UI if you want to honor this category style.",
      }),
    ),
    categoryStyle: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Same as uiCategoryStyle, but in a more usable enumeration form.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      "Sockets on an item are organized into Categories visually.\r\nYou can find references to the socket category defined on an item's DestinyInventoryItemDefinition.sockets.socketCategories property.\r\nThis has the display information for rendering the categories' header, and a hint for how the UI should handle showing this category.\r\nThe shitty thing about this, however, is that the socket categories' UI style can be overridden by the item's UI style. For instance, the Socket Category used by Emote Sockets says it's \"consumable,\" but that's a lie: they're all reusable, and overridden by the detail UI pages in ways that we can't easily account for in the API.\r\nAs a result, I will try to compile these rules into the individual sockets on items, and provide the best hint possible there through the plugSources property. In the future, I may attempt to use this information in conjunction with the item to provide a more usable UI hint on the socket layer, but for now improving the consistency of plugSources is the best I have time to provide. (See https://github.com/Bungie-net/api/issues/522 for more info)",
  },
)

export const DestinyDestinySocketCategoryStyleSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 8], {
  description:
    'Represents the possible and known UI styles used by the game for rendering Socket Categories.',
  default: undefined,
})

export const DestinyDefinitionsDestinyMaterialRequirementSchema = t.Object(
  {
    itemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The hash identifier of the material required. Use it to look up the material's DestinyInventoryItemDefinition.",
      }),
    ),
    deleteOnAction: t.Optional(
      t.Boolean({
        description:
          "If True, the material will be removed from the character's inventory when the action is performed.",
      }),
    ),
    count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The amount of the material required.',
      }),
    ),
    countIsConstant: t.Optional(
      t.Boolean({
        description:
          'If true, the material requirement count value is constant. Since The Witch Queen expansion, some material requirement counts can be dynamic and will need to be returned with an API call.',
      }),
    ),
    omitFromRequirements: t.Optional(
      t.Boolean({
        description:
          "If True, this requirement is \"silent\": don't bother showing it in a material requirements display. I mean, I'm not your mom: I'm not going to tell you you *can't* show it. But we won't show it in our UI.",
      }),
    ),
    hasVirtualStackSize: t.Optional(
      t.Boolean({
        description:
          'If true, this material requirement references a virtual item stack size value. You can get that value from a corresponding DestinyMaterialRequirementSetState.',
      }),
    ),
  },
  {
    description:
      "Many actions relating to items require you to expend materials: - Activating a talent node - Inserting a plug into a socket The items will refer to material requirements by a materialRequirementsHash in these cases, and this is the definition for those requirements in terms of the item required, how much of it is required and other interesting info. This is one of the rare/strange times where a single contract class is used both in definitions *and* in live data response contracts. I'm not sure yet whether I regret that.",
  },
)

export const DestinyDefinitionsDestinyMaterialRequirementSetDefinitionSchema = t.Object(
  {
    materials: t.Optional(
      t.Array(DestinyDefinitionsDestinyMaterialRequirementSchema, {
        description: 'The list of all materials that are required.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'Represent a set of material requirements: Items that either need to be owned or need to be consumed in order to perform an action.\r\nA variety of other entities refer to these as gatekeepers and payments for actions that can be performed in game.',
  },
)

export const DestinyTierTypeSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6], { default: undefined })

export const DestinyDefinitionsDestinyInventoryBucketDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    scope: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Where the bucket is found. 0 = Character, 1 = Account',
      }),
    ),
    category: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An enum value for what items can be found in the bucket. See the BucketCategory enum for more details.',
      }),
    ),
    bucketOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Use this property to provide a quick-and-dirty recommended ordering for buckets in the UI. Most UIs will likely want to forsake this for something more custom and manual.',
      }),
    ),
    itemCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum # of item "slots" in a bucket. A slot is a given combination of item + quantity.\r\nFor instance, a Weapon will always take up a single slot, and always have a quantity of 1. But a material could take up only a single slot with hundreds of quantity.',
      }),
    ),
    location: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Sometimes, inventory buckets represent conceptual "locations" in the game that might not be expected. This value indicates the conceptual location of the bucket, regardless of where it is actually contained on the character/account. \r\nSee ItemLocation for details. \r\nNote that location includes the Vault and the Postmaster (both of whom being just inventory buckets with additional actions that can be performed on them through a Vendor)',
      }),
    ),
    hasTransferDestination: t.Optional(
      t.Boolean({
        description:
          "If TRUE, there is at least one Vendor that can transfer items to/from this bucket. See the DestinyVendorDefinition's acceptedItems property for more information on how transferring works.",
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          'If True, this bucket is enabled. Disabled buckets may include buckets that were included for test purposes, or that were going to be used but then were abandoned but never removed from content *cough*.',
      }),
    ),
    fifo: t.Optional(
      t.Boolean({
        description:
          "if a FIFO bucket fills up, it will delete the oldest item from said bucket when a new item tries to be added to it. If this is FALSE, the bucket will not allow new items to be placed in it until room is made by the user manually deleting items from it. You can see an example of this with the Postmaster's bucket.",
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'An Inventory (be it Character or Profile level) is comprised of many Buckets. An example of a bucket is "Primary Weapons", where all of the primary weapons on a character are gathered together into a single visual element in the UI: a subset of the inventory that has a limited number of slots, and in this case also has an associated Equipment Slot for equipping an item in the bucket.\r\nItem definitions declare what their "default" bucket is (DestinyInventoryItemDefinition.inventory.bucketTypeHash), and Item instances will tell you which bucket they are currently residing in (DestinyItemComponent.bucketHash). You can use this information along with the DestinyInventoryBucketDefinition to show these items grouped by bucket.\r\nYou cannot transfer an item to a bucket that is not its Default without going through a Vendor\'s "accepted items" (DestinyVendorDefinition.acceptedItems). This is how transfer functionality like the Vault is implemented, as a feature of a Vendor. See the vendor\'s acceptedItems property for more details.',
  },
)

export const DestinyBucketScopeSchema = t.UnionEnum([0, 1], { default: undefined })

export const DestinyBucketCategorySchema = t.UnionEnum([0, 1, 2, 3, 4], { default: undefined })

export const DestinyItemLocationSchema = t.UnionEnum([0, 1, 2, 3, 4], { default: undefined })

export const DestinyDefinitionsItemsDestinyItemTierTypeInfusionBlockSchema = t.Object({
  baseQualityTransferRatio: t.Optional(
    t.Number({
      format: 'float',
      description:
        'The default portion of quality that will transfer from the infuser to the infusee item. (InfuserQuality - InfuseeQuality) * baseQualityTransferRatio = base quality transferred.',
    }),
  ),
  minimumQualityIncrement: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "As long as InfuserQuality > InfuseeQuality, the amount of quality bestowed is guaranteed to be at least this value, even if the transferRatio would dictate that it should be less. The total amount of quality that ends up in the Infusee cannot exceed the Infuser's quality however (for instance, if you infuse a 300 item with a 301 item and the minimum quality increment is 10, the infused item will not end up with 310 quality)",
    }),
  ),
})

export const DestinyDefinitionsItemsDestinyItemTierTypeDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    infusionProcess: t.Optional(DestinyDefinitionsItemsDestinyItemTierTypeInfusionBlockSchema),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'Defines the tier type of an item. Mostly this provides human readable properties for types like Common, Rare, etc...\r\nIt also provides some base data for infusion that could be useful.',
  },
)

export const InterpolationInterpolationPointSchema = t.Object({
  value: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  weight: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const DestinyDefinitionsDestinyStatDisplayDefinitionSchema = t.Object(
  {
    statHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The hash identifier for the stat being transformed into a Display stat.\r\nUse it to look up the DestinyStatDefinition, or key into a DestinyInventoryItemDefinition's stats property.",
      }),
    ),
    maximumValue: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Regardless of the output of interpolation, this is the maximum possible value that the stat can be. It should also be used as the upper bound for displaying the stat as a progress bar (the minimum always being 0)',
      }),
    ),
    displayAsNumeric: t.Optional(
      t.Boolean({
        description:
          "If this is true, the stat should be displayed as a number. Otherwise, display it as a progress bar. Or, you know, do whatever you want. There's no displayAsNumeric police.",
      }),
    ),
    displayInterpolation: t.Optional(
      t.Array(InterpolationInterpolationPointSchema, {
        description:
          'The interpolation table representing how the Investment Stat is transformed into a Display Stat. \r\nSee DestinyStatDefinition for a description of the stages of stat transformation.',
      }),
    ),
  },
  {
    description:
      'Describes the way that an Item Stat (see DestinyStatDefinition) is transformed using the DestinyStatGroupDefinition related to that item. See both of the aforementioned definitions for more information about the stages of stat transformation.\r\nThis represents the transformation of a stat into a "Display" stat (the closest value that BNet can get to the in-game display value of the stat)',
  },
)

export const DestinyDefinitionsDestinyStatOverrideDefinitionSchema = t.Object(
  {
    statHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier of the stat whose display properties are being overridden.',
      }),
    ),
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
  },
  {
    description:
      "Stat Groups (DestinyStatGroupDefinition) has the ability to override the localized text associated with stats that are to be shown on the items with which they are associated.\r\nThis defines a specific overridden stat. You could theoretically check these before rendering your stat UI, and for each stat that has an override show these displayProperties instead of those on the DestinyStatDefinition.\r\nOr you could be like us, and skip that for now because the game has yet to actually use this feature. But know that it's here, waiting for a resilliant young designer to take up the mantle and make us all look foolish by showing the wrong name for stats.\r\nNote that, if this gets used, the override will apply only to items using the overriding Stat Group. Other items will still show the default stat's name/description.",
  },
)

export const DestinyDefinitionsDestinyStatGroupDefinitionSchema = t.Object(
  {
    maximumValue: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The maximum possible value that any stat in this group can be transformed into.\r\nThis is used by stats that *don't* have scaledStats entries below, but that still need to be displayed as a progress bar, in which case this is used as the upper bound for said progress bar. (the lower bound is always 0)",
      }),
    ),
    uiPosition: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "This apparently indicates the position of the stats in the UI? I've returned it in case anyone can use it, but it's not of any use to us on BNet. Something's being lost in translation with this value.",
      }),
    ),
    scaledStats: t.Optional(
      t.Array(DestinyDefinitionsDestinyStatDisplayDefinitionSchema, {
        description:
          'Any stat that requires scaling to be transformed from an "Investment" stat to a "Display" stat will have an entry in this list. For more information on what those types of stats mean and the transformation process, see DestinyStatDefinition.\r\nIn retrospect, I wouldn\'t mind if this was a dictionary keyed by the stat hash instead. But I\'m going to leave it be because [[After Apple Picking]].',
      }),
    ),
    overrides: t.Optional(
      t.Record(t.String(), DestinyDefinitionsDestinyStatOverrideDefinitionSchema, {
        description:
          "The game has the ability to override, based on the stat group, what the localized text is that is displayed for Stats being shown on the item.\r\nMercifully, no Stat Groups use this feature currently. If they start using them, we'll all need to start using them (and those of you who are more prudent than I am can go ahead and start pre-checking for this.)",
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'When an inventory item (DestinyInventoryItemDefinition) has Stats (such as Attack Power), the item will refer to a Stat Group. This definition enumerates the properties used to transform the item\'s "Investment" stats into "Display" stats.\r\nSee DestinyStatDefinition\'s documentation for information about the transformation of Stats, and the meaning of an Investment vs. a Display stat.\r\nIf you don\'t want to do these calculations on your own, fear not: pulling live data from the BNet endpoints will return display stat values pre-computed and ready for you to use. I highly recommend this approach, saves a lot of time and also accounts for certain stat modifiers that can\'t easily be accounted for without live data (such as stat modifiers on Talent Grids and Socket Plugs)',
  },
)

export const DestinyEquippingItemBlockAttributesSchema = t.UnionEnum([0, 1], { default: undefined })

export const DestinyDestinyAmmunitionTypeSchema = t.UnionEnum([0, 1, 2, 3, 4], {
  default: undefined,
})

export const DestinyDefinitionsDestinyArtDyeReferenceSchema = t.Object({
  artDyeChannelHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
})

export const DestinyDefinitionsDestinyEquipmentSlotDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    equipmentCategoryHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "These technically point to \"Equipment Category Definitions\". But don't get excited. There's nothing of significant value in those definitions, so I didn't bother to expose them. You can use the hash here to group equipment slots by common functionality, which serves the same purpose as if we had the Equipment Category definitions exposed.",
      }),
    ),
    bucketTypeHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The inventory bucket that owns this equipment slot.',
      }),
    ),
    applyCustomArtDyes: t.Optional(
      t.Boolean({
        description:
          'If True, equipped items should have their custom art dyes applied when rendering the item. Otherwise, custom art dyes on an item should be ignored if the item is equipped in this slot.',
      }),
    ),
    artDyeChannels: t.Optional(
      t.Array(DestinyDefinitionsDestinyArtDyeReferenceSchema, {
        description: 'The Art Dye Channels that apply to this equipment slot.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'Characters can not only have Inventory buckets (containers of items that are generally matched by their type or functionality), they can also have Equipment Slots.\r\nThe Equipment Slot is an indicator that the related bucket can have instanced items equipped on the character. For instance, the Primary Weapon bucket has an Equipment Slot that determines whether you can equip primary weapons, and holds the association between its slot and the inventory bucket from which it can have items equipped.\r\nAn Equipment Slot must have a related Inventory Bucket, but not all inventory buckets must have Equipment Slots.',
  },
)

export const DestinyDefinitionsItemsDestinyItemSetPerkDefinitionSchema = t.Object({
  requiredSetCount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of set pieces required to activate the perk.',
    }),
  ),
  sandboxPerkHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The perk this set confers.',
    }),
  ),
})

export const DestinyDefinitionsItemsDestinyEquipableItemSetDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    setItems: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description: 'The items that confer these perks.',
      }),
    ),
    setPerks: t.Optional(
      t.Array(DestinyDefinitionsItemsDestinyItemSetPerkDefinitionSchema, {
        description: 'The perks conferred by this set of armor pieces.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description: 'Perks that are active only when you have a certain number of set items equipped.',
  },
)

export const DestinyDefinitionsDestinySandboxPerkDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    perkIdentifier: t.Optional(t.String({ description: 'The string identifier for the perk.' })),
    isDisplayable: t.Optional(
      t.Boolean({
        description:
          "If true, you can actually show the perk in the UI. Otherwise, it doesn't have useful player-facing information.",
      }),
    ),
    damageType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If this perk grants a damage type to a weapon, the damage type will be defined here.\r\nUnless you have a compelling reason to use this enum value, use the damageTypeHash instead to look up the actual DestinyDamageTypeDefinition.',
      }),
    ),
    damageTypeHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'The hash identifier for looking up the DestinyDamageTypeDefinition, if this perk has a damage type.\r\nThis is preferred over using the damageType enumeration value, which has been left purely because it is occasionally convenient.',
        }),
        t.Null(),
      ]),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      "Perks are modifiers to a character or item that can be applied situationally.\r\n- Perks determine a weapon's damage type.\r\n- Perks put the Mods in Modifiers (they are literally the entity that bestows the Sandbox benefit for whatever fluff text about the modifier in the Socket, Plug or Talent Node)\r\n- Perks are applied for unique alterations of state in Objectives\r\nAnyways, I'm sure you can see why perks are so interesting.\r\nWhat Perks often don't have is human readable information, so we attempt to reverse engineer that by pulling that data from places that uniquely refer to these perks: namely, Talent Nodes and Plugs. That only gives us a subset of perks that are human readable, but those perks are the ones people generally care about anyways. The others are left as a mystery, their true purpose mostly unknown and undocumented.",
  },
)

export const DestinyDamageTypeSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], { default: undefined })

export const DestinyDefinitionsDestinyDamageTypeDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    transparentIconPath: t.Optional(
      t.String({ description: 'A variant of the icon that is transparent and colorless.' }),
    ),
    showIcon: t.Optional(
      t.Boolean({
        description:
          "If TRUE, the game shows this damage type's icon. Otherwise, it doesn't. Whether you show it or not is up to you.",
      }),
    ),
    enumValue: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "We have an enumeration for damage types for quick reference. This is the current definition's damage type enum value.",
      }),
    ),
    color: t.Optional(DestinyMiscDestinyColorSchema),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'All damage types that are possible in the game are defined here, along with localized info and icons as needed.',
  },
)

export const DestinyDefinitionsDestinyClassDefinitionSchema = t.Object(
  {
    classType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "In Destiny 1, we added a convenience Enumeration for referring to classes. We've kept it, though mostly for posterity. This is the enum value for this definition's class.",
      }),
    ),
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    genderedClassNames: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "A localized string referring to the singular form of the Class's name when referred to in gendered form. Keyed by the DestinyGender.",
      }),
    ),
    genderedClassNamesByGenderHash: t.Optional(t.Record(t.String(), t.String())),
    mentorVendorHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "Mentors don't really mean anything anymore. Don't expect this to be populated.",
        }),
        t.Null(),
      ]),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'Defines a Character Class in Destiny 2. These are types of characters you can play, like Titan, Warlock, and Hunter.',
  },
)

export const DestinyDestinyClassSchema = t.UnionEnum([0, 1, 2, 3], { default: undefined })

export const DestinyDestinyGenderSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const DestinyDefinitionsDestinyGenderDefinitionSchema = t.Object(
  {
    genderType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'This is a quick reference enumeration for all of the currently defined Genders. We use the enumeration for quicker lookups in related data, like DestinyClassDefinition.genderedClassNames.',
      }),
    ),
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      "Gender is a social construct, and as such we have definitions for Genders. Right now there happens to only be two, but we'll see what the future holds.",
  },
)

export const DestinyDefinitionsDestinyVendorRequirementDisplayEntryDefinitionSchema = t.Object(
  {
    icon: t.Optional(t.String()),
    name: t.Optional(t.String()),
    source: t.Optional(t.String()),
    type: t.Optional(t.String()),
  },
  {
    description:
      'The localized properties of the requirementsDisplay, allowing information about the requirement or item being featured to be seen.',
  },
)

export const DestinyDefinitionsDestinyVendorDisplayPropertiesDefinitionSchema = t.Object({
  largeIcon: t.Optional(
    t.String({
      description:
        'I regret calling this a "large icon". It\'s more like a medium-sized image with a picture of the vendor\'s mug on it, trying their best to look cool. Not what one would call an icon.',
    }),
  ),
  subtitle: t.Optional(t.String()),
  originalIcon: t.Optional(
    t.String({
      description:
        "If we replaced the icon with something more glitzy, this is the original icon that the vendor had according to the game's content. It may be more lame and/or have less razzle-dazzle. But who am I to tell you which icon to use.",
    }),
  ),
  requirementsDisplay: t.Optional(
    t.Array(DestinyDefinitionsDestinyVendorRequirementDisplayEntryDefinitionSchema, {
      description:
        'Vendors, in addition to expected display property data, may also show some "common requirements" as statically defined definition data. This might be when a vendor accepts a single type of currency, or when the currency is unique to the vendor and the designers wanted to show that currency when you interact with the vendor.',
    }),
  ),
  smallTransparentIcon: t.Optional(
    t.String({
      description: "This is the icon used in parts of the game UI such as the vendor's waypoint.",
    }),
  ),
  mapIcon: t.Optional(
    t.String({
      description:
        'This is the icon used in the map overview, when the vendor is located on the map.',
    }),
  ),
  largeTransparentIcon: t.Optional(
    t.String({
      description:
        'This is apparently the "Watermark". I am not certain offhand where this is actually used in the Game UI, but some people may find it useful.',
    }),
  ),
  description: t.Optional(t.String()),
  name: t.Optional(t.String()),
  icon: t.Optional(
    t.String({
      description:
        'Note that "icon" is sometimes misleading, and should be interpreted in the context of the entity. For instance, in Destiny 1 the DestinyRecordBookDefinition\'s icon was a big picture of a book.\r\nBut usually, it will be a small square image that you can use as... well, an icon.\r\nThey are currently represented as 96px x 96px images.',
    }),
  ),
  iconHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  iconSequences: t.Optional(t.Array(DestinyDefinitionsCommonDestinyIconSequenceDefinitionSchema)),
  highResIcon: t.Optional(
    t.String({
      description:
        "If this item has a high-res icon (at least for now, many things won't), then the path to that icon will be here.",
    }),
  ),
  hasIcon: t.Optional(t.Boolean()),
})

export const DatesDateRangeSchema = t.Object({
  start: t.Optional(t.Date()),
  end: t.Optional(t.Date()),
})

export const DestinyDefinitionsDestinyVendorActionDefinitionSchema = t.Object(
  {
    description: t.Optional(t.String()),
    executeSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    icon: t.Optional(t.String()),
    name: t.Optional(t.String()),
    verb: t.Optional(t.String()),
    isPositive: t.Optional(t.Boolean()),
    actionId: t.Optional(t.String()),
    actionHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    autoPerformAction: t.Optional(t.Boolean()),
  },
  {
    description:
      "If a vendor can ever end up performing actions, these are the properties that will be related to those actions. I'm not going to bother documenting this yet, as it is unused and unclear if it will ever be used... but in case it is ever populated and someone finds it useful, it is defined here.",
  },
)

export const DestinyDefinitionsDestinyVendorCategoryOverlayDefinitionSchema = t.Object(
  {
    choiceDescription: t.Optional(t.String()),
    description: t.Optional(t.String()),
    icon: t.Optional(t.String()),
    title: t.Optional(t.String()),
    currencyItemHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If this overlay has a currency item that it features, this is said featured item.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The details of an overlay prompt to show to a user. They are all fairly self-explanatory localized strings that can be shown.',
  },
)

export const DestinyDefinitionsDestinyVendorCategoryEntryDefinitionSchema = t.Object(
  {
    categoryIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The index of the category in the original category definitions for the vendor.',
      }),
    ),
    sortValue: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Used in sorting items in vendors... but there's a lot more to it. Just go with the order provided in the itemIndexes property on the DestinyVendorCategoryComponent instead, it should be more reliable than trying to recalculate it yourself.",
      }),
    ),
    categoryHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The hashed identifier for the category.',
      }),
    ),
    quantityAvailable: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The amount of items that will be available when this category is shown.',
      }),
    ),
    showUnavailableItems: t.Optional(
      t.Boolean({
        description:
          "If items aren't up for sale in this category, should we still show them (greyed out)?",
      }),
    ),
    hideIfNoCurrency: t.Optional(
      t.Boolean({
        description:
          "If you don't have the currency required to buy items from this category, should the items be hidden?",
      }),
    ),
    hideFromRegularPurchase: t.Optional(
      t.Boolean({ description: "True if this category doesn't allow purchases." }),
    ),
    buyStringOverride: t.Optional(
      t.String({
        description:
          "The localized string for making purchases from this category, if it is different from the vendor's string for purchasing.",
      }),
    ),
    disabledDescription: t.Optional(
      t.String({
        description: 'If the category is disabled, this is the localized description to show.',
      }),
    ),
    displayTitle: t.Optional(t.String({ description: 'The localized title of the category.' })),
    overlay: t.Optional(DestinyDefinitionsDestinyVendorCategoryOverlayDefinitionSchema),
    vendorItemIndexes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'A shortcut for the vendor item indexes sold under this category. Saves us from some expensive reorganization at runtime.',
      }),
    ),
    isPreview: t.Optional(
      t.Boolean({
        description:
          "Sometimes a category isn't actually used to sell items, but rather to preview them. This implies different UI (and manual placement of the category in the UI) in the game, and special treatment.",
      }),
    ),
    isDisplayOnly: t.Optional(
      t.Boolean({
        description:
          "If true, this category only displays items: you can't purchase anything in them.",
      }),
    ),
    resetIntervalMinutesOverride: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    resetOffsetMinutesOverride: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  {
    description:
      'This is the definition for a single Vendor Category, into which Sale Items are grouped.',
  },
)

export const DestinyDefinitionsDestinyDisplayCategoryDefinitionSchema = t.Object(
  {
    index: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    identifier: t.Optional(
      t.String({ description: 'A string identifier for the display category.' }),
    ),
    displayCategoryHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    displayInBanner: t.Optional(
      t.Boolean({
        description:
          'If true, this category should be displayed in the "Banner" section of the vendor\'s UI.',
      }),
    ),
    progressionHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "If it exists, this is the hash identifier of a DestinyProgressionDefinition that represents the progression to show on this display category.\r\nSpecific categories can now have thier own distinct progression, apparently. So that's cool.",
        }),
        t.Null(),
      ]),
    ),
    sortOrder: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If this category sorts items in a nonstandard way, this will be the way we sort.',
      }),
    ),
    displayStyleHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "An indicator of how the category will be displayed in the UI. It's up to you to do something cool or interesting in response to this, or just to treat it as a normal category.",
        }),
        t.Null(),
      ]),
    ),
    displayStyleIdentifier: t.Optional(
      t.String({
        description:
          "An indicator of how the category will be displayed in the UI. It's up to you to do something cool or interesting in response to this, or just to treat it as a normal category.",
      }),
    ),
  },
  {
    description:
      'Display Categories are different from "categories" in that these are specifically for visual grouping and display of categories in Vendor UI. The "categories" structure is for validation of the contained items, and can be categorized entirely separately from "Display Categories", there need be and often will be no meaningful relationship between the two.',
  },
)

export const DestinyDefinitionsDestinyVendorInteractionReplyDefinitionSchema = t.Object(
  {
    itemRewardsSelection: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The rewards granted upon responding to the vendor.',
      }),
    ),
    reply: t.Optional(t.String({ description: 'The localized text for the reply.' })),
    replyType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'An enum indicating the type of reply being made.',
      }),
    ),
  },
  {
    description:
      'When the interaction is replied to, Reward sites will fire and items potentially selected based on whether the given unlock expression is TRUE.\r\nYou can potentially choose one from multiple replies when replying to an interaction: this is how you get either/or rewards from vendors.',
  },
)

export const DestinyDefinitionsDestinyVendorInteractionSackEntryDefinitionSchema = t.Object(
  { sackType: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })) },
  {
    description:
      'Compare this sackType to the sack identifier in the DestinyInventoryItemDefinition.vendorSackType property of items. If they match, show this sack with this interaction.',
  },
)

export const DestinyDefinitionsDestinyVendorInteractionDefinitionSchema = t.Object(
  {
    interactionIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The position of this interaction in its parent array. Note that this is NOT content agnostic, and should not be used as such.',
      }),
    ),
    replies: t.Optional(
      t.Array(DestinyDefinitionsDestinyVendorInteractionReplyDefinitionSchema, {
        description: 'The potential replies that the user can make to the interaction.',
      }),
    ),
    vendorCategoryIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If >= 0, this is the category of sale items to show along with this interaction dialog.',
      }),
    ),
    questlineItemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "If this interaction dialog is about a quest, this is the questline related to the interaction. You can use this to show the quest overview, or even the character's status with the quest if you use it to find the character's current Quest Step by checking their inventory against this questlineItemHash's DestinyInventoryItemDefinition.setData.",
      }),
    ),
    sackInteractionList: t.Optional(
      t.Array(DestinyDefinitionsDestinyVendorInteractionSackEntryDefinitionSchema, {
        description:
          'If this interaction is meant to show you sacks, this is the list of types of sacks to be shown. If empty, the interaction is not meant to show sacks.',
      }),
    ),
    uiInteractionType: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "A UI hint for the behavior of the interaction screen. This is useful to determine what type of interaction is occurring, such as a prompt to receive a rank up reward or a prompt to choose a reward for completing a quest. The hash isn't as useful as the Enum in retrospect, well what can you do. Try using interactionType instead.",
      }),
    ),
    interactionType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The enumerated version of the possible UI hints for vendor interactions, which is a little easier to grok than the hash found in uiInteractionType.',
      }),
    ),
    rewardBlockLabel: t.Optional(
      t.String({
        description:
          'If this interaction is displaying rewards, this is the text to use for the header of the reward-displaying section of the interaction.',
      }),
    ),
    rewardVendorCategoryIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "If the vendor's reward list is sourced from one of his categories, this is the index into the category array of items to show.",
      }),
    ),
    flavorLineOne: t.Optional(
      t.String({ description: 'If the vendor interaction has flavor text, this is some of it.' }),
    ),
    flavorLineTwo: t.Optional(
      t.String({
        description: 'If the vendor interaction has flavor text, this is the rest of it.',
      }),
    ),
    headerDisplayProperties: t.Optional(
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema,
    ),
    instructions: t.Optional(
      t.String({
        description: 'The localized text telling the player what to do when they see this dialog.',
      }),
    ),
  },
  {
    description:
      'A Vendor Interaction is a dialog shown by the vendor other than sale items or transfer screens. The vendor is showing you something, and asking you to reply to it by choosing an option or reward.',
  },
)

export const DestinyDefinitionsDestinyVendorInventoryFlyoutBucketDefinitionSchema = t.Object(
  {
    collapsible: t.Optional(
      t.Boolean({
        description: 'If true, the inventory bucket should be able to be collapsed visually.',
      }),
    ),
    inventoryBucketHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The inventory bucket whose contents should be shown.',
      }),
    ),
    sortItemsBy: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The methodology to use for sorting items from the flyout.',
      }),
    ),
  },
  {
    description:
      'Information about a single inventory bucket in a vendor flyout UI and how it is shown.',
  },
)

export const DestinyDefinitionsDestinyVendorInventoryFlyoutDefinitionSchema = t.Object(
  {
    lockedDescription: t.Optional(
      t.String({ description: 'If the flyout is locked, this is the reason why.' }),
    ),
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    buckets: t.Optional(
      t.Array(DestinyDefinitionsDestinyVendorInventoryFlyoutBucketDefinitionSchema, {
        description: 'A list of inventory buckets and other metadata to show on the screen.',
      }),
    ),
    flyoutId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'An identifier for the flyout, in case anything else needs to refer to them.',
      }),
    ),
    suppressNewness: t.Optional(
      t.Boolean({
        description:
          'If this is true, don\'t show any of the glistening "this is a new item" UI elements, like we show on the inventory items themselves in in-game UI.',
      }),
    ),
    equipmentSlotHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "If this flyout is meant to show you the contents of the player's equipment slot, this is the slot to show.",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The definition for an "inventory flyout": a UI screen where we show you part of an otherwise hidden vendor inventory: like the Vault inventory buckets.',
  },
)

export const DestinyDefinitionsDestinyVendorItemQuantitySchema = t.Object(
  {
    itemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The hash identifier for the item in question. Use it to look up the item's DestinyInventoryItemDefinition.",
      }),
    ),
    itemInstanceId: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            "If this quantity is referring to a specific instance of an item, this will have the item's instance ID. Normally, this will be null.",
        }),
        t.Null(),
      ]),
    ),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The amount of the item needed/available depending on the context of where DestinyItemQuantity is being used.',
      }),
    ),
    hasConditionalVisibility: t.Optional(
      t.Boolean({
        description:
          'Indicates that this item quantity may be conditionally shown or hidden, based on various sources of state. For example: server flags, account state, or character progress.',
      }),
    ),
  },
  {
    description:
      "In addition to item quantity information for vendor prices, this also has any optional information that may exist about how the item's quantity can be modified. (unfortunately not information that is able to be read outside of the BNet servers, but it's there)",
  },
)

export const DestinyDefinitionsDestinyItemCreationEntryLevelDefinitionSchema = t.Object(
  { level: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })) },
  {
    description: 'An overly complicated wrapper for the item level at which the item should spawn.',
  },
)

export const DestinyDefinitionsDestinyVendorSaleItemActionBlockDefinitionSchema = t.Object(
  {
    executeSeconds: t.Optional(t.Number({ format: 'float' })),
    isPositive: t.Optional(t.Boolean()),
  },
  { description: 'Not terribly useful, some basic cooldown interaction info.' },
)

export const DestinyDefinitionsDestinyVendorItemSocketOverrideSchema = t.Object(
  {
    singleItemHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "If this is populated, the socket will be overridden with a specific plug.\r\nIf this isn't populated, it's being overridden by something more complicated that is only known by the Game Server and God, which means we can't tell you in advance what it'll be.",
        }),
        t.Null(),
      ]),
    ),
    randomizedOptionsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "If this is greater than -1, the number of randomized plugs on this socket will be set to this quantity instead of whatever it's set to by default.",
      }),
    ),
    socketTypeHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'This appears to be used to select which socket ultimately gets the override defined here.',
      }),
    ),
  },
  {
    description:
      'The information for how the vendor purchase should override a given socket with custom plug data.',
  },
)

export const DestinyDefinitionsDestinyVendorItemDefinitionSchema = t.Object(
  {
    vendorItemIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The index into the DestinyVendorDefinition.saleList. This is what we use to refer to items being sold throughout live and definition data.',
      }),
    ),
    itemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The hash identifier of the item being sold (DestinyInventoryItemDefinition).\r\nNote that a vendor can sell the same item in multiple ways, so don't assume that itemHash is a unique identifier for this entity.",
      }),
    ),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The amount you will recieve of the item described in itemHash if you make the purchase.',
      }),
    ),
    failureIndexes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'An list of indexes into the DestinyVendorDefinition.failureStrings array, indicating the possible failure strings that can be relevant for this item.',
      }),
    ),
    currencies: t.Optional(
      t.Array(DestinyDefinitionsDestinyVendorItemQuantitySchema, {
        description:
          'This is a pre-compiled aggregation of item value and priceOverrideList, so that we have one place to check for what the purchaser must pay for the item. Use this instead of trying to piece together the price separately.\r\nThe somewhat crappy part about this is that, now that item quantity overrides have dynamic modifiers, this will not necessarily be statically true. If you were using this instead of live data, switch to using live data.',
      }),
    ),
    refundPolicy: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If this item can be refunded, this is the policy for what will be refundd, how, and in what time period.',
      }),
    ),
    refundTimeLimit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The amount of time before refundability of the newly purchased item will expire.',
      }),
    ),
    creationLevels: t.Optional(
      t.Array(DestinyDefinitionsDestinyItemCreationEntryLevelDefinitionSchema, {
        description:
          "The Default level at which the item will spawn. Almost always driven by an adjusto these days. Ideally should be singular. It's a long story how this ended up as a list, but there is always either going to be 0:1 of these entities.",
      }),
    ),
    displayCategoryIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'This is an index specifically into the display category, as opposed to the server-side Categories (which do not need to match or pair with each other in any way: server side categories are really just structures for common validation. Display Category will let us more easily categorize items visually)',
      }),
    ),
    categoryIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The index into the DestinyVendorDefinition.categories array, so you can find the category associated with this item.',
      }),
    ),
    originalCategoryIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Same as above, but for the original category indexes.',
      }),
    ),
    minimumLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The minimum character level at which this item is available for sale.',
      }),
    ),
    maximumLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum character level at which this item is available for sale.',
      }),
    ),
    action: t.Optional(DestinyDefinitionsDestinyVendorSaleItemActionBlockDefinitionSchema),
    displayCategory: t.Optional(
      t.String({ description: 'The string identifier for the category selling this item.' }),
    ),
    inventoryBucketHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The inventory bucket into which this item will be placed upon purchase.',
      }),
    ),
    visibilityScope: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The most restrictive scope that determines whether the item is available in the Vendor's inventory. See DestinyGatingScope's documentation for more information.\r\nThis can be determined by Unlock gating, or by whether or not the item has purchase level requirements (minimumLevel and maximumLevel properties).",
      }),
    ),
    purchasableScope: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Similar to visibilityScope, it represents the most restrictive scope that determines whether the item can be purchased. It will at least be as restrictive as visibilityScope, but could be more restrictive if the item has additional purchase requirements beyond whether it is merely visible or not.\r\nSee DestinyGatingScope's documentation for more information.",
      }),
    ),
    exclusivity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If this item can only be purchased by a given platform, this indicates the platform to which it is restricted.',
      }),
    ),
    isOffer: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'If this sale can only be performed as the result of an offer check, this is true.',
        }),
        t.Null(),
      ]),
    ),
    isCrm: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'If this sale can only be performed as the result of receiving a CRM offer, this is true.',
        }),
        t.Null(),
      ]),
    ),
    sortValue: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '*if* the category this item is in supports non-default sorting, this value should represent the sorting value to use, pre-processed and ready to go.',
      }),
    ),
    expirationTooltip: t.Optional(
      t.String({
        description:
          'If this item can expire, this is the tooltip message to show with its expiration info.',
      }),
    ),
    redirectToSaleIndexes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'If this is populated, the purchase of this item should redirect to purchasing these other items instead.',
      }),
    ),
    socketOverrides: t.Optional(t.Array(DestinyDefinitionsDestinyVendorItemSocketOverrideSchema)),
    unpurchasable: t.Optional(
      t.Union([
        t.Boolean({
          description:
            "If true, this item is some sort of dummy sale item that cannot actually be purchased. It may be a display only item, or some fluff left by a content designer for testing purposes, or something that got disabled because it was a terrible idea. You get the picture. We won't know *why* it can't be purchased, only that it can't be. Sorry.\r\nThis is also only whether it's unpurchasable as a static property according to game content. There are other reasons why an item may or may not be purchasable at runtime, so even if this isn't set to True you should trust the runtime value for this sale item over the static definition if this is unset.",
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'This represents an item being sold by the vendor.' },
)

export const DestinyDefinitionsDestinyVendorServiceDefinitionSchema = t.Object(
  { name: t.Optional(t.String({ description: 'The localized name of a service provided.' })) },
  { description: 'When a vendor provides services, this is the localized name of those services.' },
)

export const DestinyDefinitionsDestinyVendorAcceptedItemDefinitionSchema = t.Object(
  {
    acceptedInventoryBucketHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The "source" bucket for a transfer. When a user wants to transfer an item, the appropriate DestinyVendorDefinition\'s acceptedItems property is evaluated, looking for an entry where acceptedInventoryBucketHash matches the bucket that the item being transferred is currently located. If it exists, the item will be transferred into whatever bucket is defined by destinationInventoryBucketHash.',
      }),
    ),
    destinationInventoryBucketHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'This is the bucket where the item being transferred will be put, given that it was being transferred *from* the bucket defined in acceptedInventoryBucketHash.',
      }),
    ),
  },
  {
    description:
      "If you ever wondered how the Vault works, here it is.\r\nThe Vault is merely a set of inventory buckets that exist on your Profile/Account level. When you transfer items in the Vault, the game is using the Vault Vendor's DestinyVendorAcceptedItemDefinitions to see where the appropriate destination bucket is for the source bucket from whence your item is moving. If it finds such an entry, it transfers the item to the other bucket.\r\nThe mechanics for Postmaster works similarly, which is also a vendor. All driven by Accepted Items.",
  },
)

export const DestinyDefinitionsVendorsDestinyVendorLocationDefinitionSchema = t.Object(
  {
    destinationHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier for a Destination at which this vendor may be located. Each destination where a Vendor may exist will only ever have a single entry.',
      }),
    ),
    backgroundImagePath: t.Optional(
      t.String({
        description:
          'The relative path to the background image representing this Vendor at this location, for use in a banner.',
      }),
    ),
  },
  {
    description:
      "These definitions represent vendors' locations and relevant display information at different times in the game.",
  },
)

export const DestinyDefinitionsDestinyVendorGroupReferenceSchema = t.Object({
  vendorGroupHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The DestinyVendorGroupDefinition to which this Vendor can belong.',
    }),
  ),
})

export const DestinyDefinitionsDestinyVendorDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsDestinyVendorDisplayPropertiesDefinitionSchema),
    vendorProgressionType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The type of reward progression that this vendor has. Default - The original rank progression from token redemption. Ritual - Progression from ranks in ritual content. For example: Crucible (Shaxx), Gambit (Drifter), and Battlegrounds (War Table).',
      }),
    ),
    buyString: t.Optional(
      t.String({
        description:
          'If the vendor has a custom localized string describing the "buy" action, that is returned here.',
      }),
    ),
    sellString: t.Optional(
      t.String({
        description:
          "Ditto for selling. Not that you can sell items to a vendor anymore. Will it come back? Who knows. The string's still there.",
      }),
    ),
    displayItemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'If the vendor has an item that should be displayed as the "featured" item, this is the hash identifier for that DestinyVendorItemDefinition.\r\nApparently this is usually a related currency, like a reputation token. But it need not be restricted to that.',
      }),
    ),
    inhibitBuying: t.Optional(
      t.Boolean({
        description: "If this is true, you aren't allowed to buy whatever the vendor is selling.",
      }),
    ),
    inhibitSelling: t.Optional(
      t.Boolean({
        description: "If this is true, you're not allowed to sell whatever the vendor is buying.",
      }),
    ),
    factionHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'If the Vendor has a faction, this hash will be valid and point to a DestinyFactionDefinition.\r\nThe game UI and BNet often mine the faction definition for additional elements and details to place on the screen, such as the faction\'s Progression status (aka "Reputation").',
      }),
    ),
    resetIntervalMinutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "A number used for calculating the frequency of a vendor's inventory resetting/refreshing.\r\nDon't worry about calculating this - we do it on the server side and send you the next refresh date with the live data.",
      }),
    ),
    resetOffsetMinutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Again, used for reset/refreshing of inventory. Don't worry too much about it. Unless you want to.",
      }),
    ),
    failureStrings: t.Optional(
      t.Array(t.String(), {
        description:
          "If an item can't be purchased from the vendor, there may be many \"custom\"/game state specific reasons why not.\r\nThis is a list of localized strings with messages for those custom failures. The live BNet data will return a failureIndexes property for items that can't be purchased: using those values to index into this array, you can show the user the appropriate failure message for the item that can't be bought.",
      }),
    ),
    unlockRanges: t.Optional(
      t.Array(DatesDateRangeSchema, {
        description:
          "If we were able to predict the dates when this Vendor will be visible/available, this will be the list of those date ranges. Sadly, we're not able to predict this very frequently, so this will often be useless data.",
      }),
    ),
    vendorIdentifier: t.Optional(
      t.String({
        description:
          "The internal identifier for the Vendor. A holdover from the old days of Vendors, but we don't have time to refactor it away.",
      }),
    ),
    vendorPortrait: t.Optional(
      t.String({ description: "A portrait of the Vendor's smiling mug. Or frothing tentacles." }),
    ),
    vendorBanner: t.Optional(
      t.String({ description: 'If the vendor has a custom banner image, that can be found here.' }),
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          "If a vendor is not enabled, we won't even save the vendor's definition, and we won't return any items or info about them. It's as if they don't exist.",
      }),
    ),
    visible: t.Optional(
      t.Boolean({
        description:
          "If a vendor is not visible, we still have and will give vendor definition info, but we won't use them for things like Advisors or UI.",
      }),
    ),
    vendorSubcategoryIdentifier: t.Optional(
      t.String({
        description:
          "The identifier of the VendorCategoryDefinition for this vendor's subcategory.",
      }),
    ),
    consolidateCategories: t.Optional(
      t.Boolean({
        description:
          'If TRUE, consolidate categories that only differ by trivial properties (such as having minor differences in name)',
      }),
    ),
    actions: t.Optional(
      t.Array(DestinyDefinitionsDestinyVendorActionDefinitionSchema, {
        description:
          'Describes "actions" that can be performed on a vendor. Currently, none of these exist. But theoretically a Vendor could let you interact with it by performing actions. We\'ll see what these end up looking like if they ever get used.',
      }),
    ),
    categories: t.Optional(
      t.Array(DestinyDefinitionsDestinyVendorCategoryEntryDefinitionSchema, {
        description:
          'These are the headers for sections of items that the vendor is selling. When you see items organized by category in the header, it is these categories that it is showing.\r\nWell, technically not *exactly* these. On BNet, it doesn\'t make sense to have categories be "paged" as we do in Destiny, so we run some heuristics to attempt to aggregate pages of categories together. \r\nThese are the categories post-concatenation, if the vendor had concatenation applied. If you want the pre-aggregated category data, use originalCategories.',
      }),
    ),
    originalCategories: t.Optional(
      t.Array(DestinyDefinitionsDestinyVendorCategoryEntryDefinitionSchema, {
        description:
          'See the categories property for a description of categories and why originalCategories exists.',
      }),
    ),
    displayCategories: t.Optional(
      t.Array(DestinyDefinitionsDestinyDisplayCategoryDefinitionSchema, {
        description:
          'Display Categories are different from "categories" in that these are specifically for visual grouping and display of categories in Vendor UI. \r\nThe "categories" structure is for validation of the contained items, and can be categorized entirely separately from "Display Categories", there need be and often will be no meaningful relationship between the two.',
      }),
    ),
    interactions: t.Optional(
      t.Array(DestinyDefinitionsDestinyVendorInteractionDefinitionSchema, {
        description:
          'In addition to selling items, vendors can have "interactions": UI where you "talk" with the vendor and they offer you a reward, some item, or merely acknowledge via dialog that you did something cool.',
      }),
    ),
    inventoryFlyouts: t.Optional(
      t.Array(DestinyDefinitionsDestinyVendorInventoryFlyoutDefinitionSchema, {
        description:
          'If the vendor shows you items from your own inventory - such as the Vault vendor does - this data describes the UI around showing those inventory buckets and which ones get shown.',
      }),
    ),
    itemList: t.Optional(
      t.Array(DestinyDefinitionsDestinyVendorItemDefinitionSchema, {
        description:
          'If the vendor sells items (or merely has a list of items to show like the "Sack" vendors do), this is the list of those items that the vendor can sell. From this list, only a subset will be available from the vendor at any given time, selected randomly and reset on the vendor\'s refresh interval.\r\nNote that a vendor can sell the same item multiple ways: for instance, nothing stops a vendor from selling you some specific weapon but using two different currencies, or the same weapon at multiple "item levels".',
      }),
    ),
    services: t.Optional(
      t.Array(DestinyDefinitionsDestinyVendorServiceDefinitionSchema, {
        description:
          "BNet doesn't use this data yet, but it appears to be an optional list of flavor text about services that the Vendor can provide.",
      }),
    ),
    acceptedItems: t.Optional(
      t.Array(DestinyDefinitionsDestinyVendorAcceptedItemDefinitionSchema, {
        description:
          'If the Vendor is actually a vehicle for the transferring of items (like the Vault and Postmaster vendors), this defines the list of source->destination buckets for transferring.',
      }),
    ),
    returnWithVendorRequest: t.Optional(
      t.Boolean({
        description:
          'As many of you know, Vendor data has historically been pretty brutal on the BNet servers. In an effort to reduce this workload, only Vendors with this flag set will be returned on Vendor requests. This allows us to filter out Vendors that don\'t dynamic data that\'s particularly useful: things like "Preview/Sack" vendors, for example, that you can usually suss out the details for using just the definitions themselves.',
      }),
    ),
    locations: t.Optional(
      t.Array(DestinyDefinitionsVendorsDestinyVendorLocationDefinitionSchema, {
        description:
          'A vendor can be at different places in the world depending on the game/character/account state. This is the list of possible locations for the vendor, along with conditions we use to determine which one is currently active.',
      }),
    ),
    groups: t.Optional(
      t.Array(DestinyDefinitionsDestinyVendorGroupReferenceSchema, {
        description:
          'A vendor can be a part of 0 or 1 "groups" at a time: a group being a collection of Vendors related by either location or function/purpose. It\'s used for our our Companion Vendor UI. Only one of these can be active for a Vendor at a time.',
      }),
    ),
    ignoreSaleItemHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          "Some items don't make sense to return in the API, for example because they represent an action to be performed rather than an item being sold. I'd rather we not do this, but at least in the short term this is a workable workaround.",
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      "These are the definitions for Vendors.\r\nIn Destiny, a Vendor can be a lot of things - some things that you wouldn't expect, and some things that you don't even see directly in the game. Vendors are the Dolly Levi of the Destiny universe.\r\n- Traditional Vendors as you see in game: people who you come up to and who give you quests, rewards, or who you can buy things from.\r\n- Kiosks/Collections, which are really just Vendors that don't charge currency (or charge some pittance of a currency) and whose gating for purchases revolves more around your character's state.\r\n- Previews for rewards or the contents of sacks. These are implemented as Vendors, where you can't actually purchase from them but the items that they have for sale and the categories of sale items reflect the rewards or contents of the sack. This is so that the game could reuse the existing Vendor display UI for rewards and save a bunch of wheel reinvention.\r\n- Item Transfer capabilities, like the Vault and Postmaster. Vendors can have \"acceptedItem\" buckets that determine the source and destination buckets for transfers. When you interact with such a vendor, these buckets are what gets shown in the UI instead of any items that the Vendor would have for sale. Yep, the Vault is a vendor.\r\nIt is pretty much guaranteed that they'll be used for even more features in the future. They have come to be seen more as generic categorized containers for items than \"vendors\" in a traditional sense, for better or worse.\r\nWhere possible and time allows, we'll attempt to split those out into their own more digestible derived \"Definitions\": but often time does not allow that, as you can see from the above ways that vendors are used which we never split off from Vendor Definitions externally.\r\nSince Vendors are so many things to so many parts of the game, the definition is understandably complex. You will want to combine this data with live Vendor information from the API when it is available.",
  },
)

export const DestinyDestinyVendorProgressionTypeSchema = t.UnionEnum([0, 1, 2], {
  description: 'Describes the type of progression that a vendor has.',
  default: undefined,
})

export const DestinyVendorDisplayCategorySortOrderSchema = t.UnionEnum([0, 1], {
  description: 'Display categories can have custom sort orders. These are the possible options.',
  default: undefined,
})

export const DestinyDestinyVendorInteractionRewardSelectionSchema = t.UnionEnum([0, 1, 2], {
  description:
    "When a Vendor Interaction provides rewards, they'll either let you choose one or let you have all of them. This determines which it will be.",
  default: undefined,
})

export const DestinyDestinyVendorReplyTypeSchema = t.UnionEnum([0, 1, 2], {
  description: 'This determines the type of reply that a Vendor will have during an Interaction.',
  default: undefined,
})

export const DestinyVendorInteractionTypeSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], {
  description: 'An enumeration of the known UI interactions for Vendors.',
  default: undefined,
})

export const DestinyDestinyItemSortTypeSchema = t.UnionEnum([0, 1, 2], {
  description: 'Determines how items are sorted in an inventory bucket.',
  default: undefined,
})

export const DestinyDestinyVendorItemRefundPolicySchema = t.UnionEnum([0, 1, 2], {
  description: 'The action that happens when the user attempts to refund an item.',
  default: undefined,
})

export const DestinyDestinyGatingScopeSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6], {
  description:
    "This enumeration represents the most restrictive type of gating that is being performed by an entity. This is useful as a shortcut to avoid a lot of lookups when determining whether the gating on an Entity applies to everyone equally, or to their specific Profile or Character states.\r\nNone = There is no gating on this item.\r\nGlobal = The gating on this item is based entirely on global game state. It will be gated the same for everyone.\r\nClan = The gating on this item is at the Clan level. For instance, if you're gated by Clan level this will be the case.\r\nProfile = The gating includes Profile-specific checks, but not on the Profile's characters. An example of this might be when you acquire an Emblem: the Emblem will be available in your Kiosk for all characters in your Profile from that point onward.\r\nCharacter = The gating includes Character-specific checks, including character level restrictions. An example of this might be an item that you can't purchase from a Vendor until you reach a specific Character Level.\r\nItem = The gating includes item-specific checks. For BNet, this generally implies that we'll show this data only on a character level or deeper.\r\nAssumedWorstCase = The unlocks and checks being used for this calculation are of an unknown type and are used for unknown purposes. For instance, if some great person decided that an unlock value should be globally scoped, but then the game changes it using character-specific data in a way that BNet doesn't know about. Because of the open-ended potential for this to occur, many unlock checks for \"globally\" scoped unlock data may be assumed as the worst case unless it has been specifically whitelisted as otherwise. That sucks, but them's the breaks.",
  default: undefined,
})

export const DestinyDefinitionsDestinyActivityGraphListEntryDefinitionSchema = t.Object(
  {
    activityGraphHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier of the DestinyActivityGraphDefinition that should be shown when opening the director.',
      }),
    ),
  },
  {
    description:
      'Destinations and Activities may have default Activity Graphs that should be shown when you bring up the Director and are playing in either.\r\nThis contract defines the graph referred to and the gating for when it is relevant.',
  },
)

export const DestinyDefinitionsDestinyDestinationBubbleSettingDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
  },
  {
    description:
      'Human readable data about the bubble. Combine with DestinyBubbleDefinition - see DestinyDestinationDefinition.bubbleSettings for more information.\r\nDEPRECATED - Just use bubbles.',
  },
)

export const DestinyDefinitionsDestinyBubbleDefinitionSchema = t.Object(
  {
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The identifier for the bubble: only guaranteed to be unique within the Destination.',
      }),
    ),
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
  },
  {
    description:
      'Basic identifying data about the bubble. Combine with DestinyDestinationBubbleSettingDefinition - see DestinyDestinationDefinition.bubbleSettings for more information.',
  },
)

export const DestinyDefinitionsDestinyDestinationDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    placeHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The place that "owns" this Destination. Use this hash to look up the DestinyPlaceDefinition.',
      }),
    ),
    defaultFreeroamActivityHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'If this Destination has a default Free-Roam activity, this is the hash for that Activity. Use it to look up the DestinyActivityDefintion.',
      }),
    ),
    activityGraphEntries: t.Optional(
      t.Array(DestinyDefinitionsDestinyActivityGraphListEntryDefinitionSchema, {
        description:
          'If the Destination has default Activity Graphs (i.e. "Map") that should be shown in the director, this is the list of those Graphs. At most, only one should be active at any given time for a Destination: these would represent, for example, different variants on a Map if the Destination is changing on a macro level based on game state.',
      }),
    ),
    bubbleSettings: t.Optional(
      t.Array(DestinyDefinitionsDestinyDestinationBubbleSettingDefinitionSchema, {
        description:
          "A Destination may have many \"Bubbles\" zones with human readable properties.\r\nWe don't get as much info as I'd like about them - I'd love to return info like where on the map they are located - but at least this gives you the name of those bubbles. bubbleSettings and bubbles both have the identical number of entries, and you should match up their indexes to provide matching bubble and bubbleSettings data.\r\nDEPRECATED - Just use bubbles, it now has this data.",
      }),
    ),
    bubbles: t.Optional(
      t.Array(DestinyDefinitionsDestinyBubbleDefinitionSchema, {
        description:
          'This provides the unique identifiers for every bubble in the destination (only guaranteed unique within the destination), and any intrinsic properties of the bubble.\r\nbubbleSettings and bubbles both have the identical number of entries, and you should match up their indexes to provide matching bubble and bubbleSettings data.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'On to one of the more confusing subjects of the API. What is a Destination, and what is the relationship between it, Activities, Locations, and Places?\r\nA "Destination" is a specific region/city/area of a larger "Place". For instance, a Place might be Earth where a Destination might be Bellevue, Washington. (Please, pick a more interesting destination if you come to visit Earth).',
  },
)

export const DestinyDefinitionsCommonDestinyPositionDefinitionSchema = t.Object({
  x: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  y: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  z: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const DestinyDefinitionsDirectorDestinyActivityGraphNodeFeaturingStateDefinitionSchema =
  t.Object(
    {
      highlightType: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The node can be highlighted in a variety of ways - the game iterates through these and finds the first FeaturingState that is valid at the present moment given the Game, Account, and Character state, and renders the node in that state. See the ActivityGraphNodeHighlightType enum for possible values.',
        }),
      ),
    },
    {
      description:
        'Nodes can have different visual states. This object represents a single visual state ("highlight type") that a node can be in, and the unlock expression condition to determine whether it should be set.',
    },
  )

export const DestinyDefinitionsDirectorDestinyActivityGraphNodeActivityDefinitionSchema = t.Object(
  {
    nodeActivityId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'An identifier for this node activity. It is only guaranteed to be unique within the Activity Graph.',
      }),
    ),
    activityHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The activity that will be activated if the user clicks on this node. Controls all activity-related information displayed on the node if it is active (the text shown in the tooltip etc)',
      }),
    ),
  },
  {
    description:
      'The actual activity to be redirected to when you click on the node. Note that a node can have many Activities attached to it: but only one will be active at any given time. The list of Node Activities will be traversed, and the first one found to be active will be displayed. This way, a node can layer multiple variants of an activity on top of each other. For instance, one node can control the weekly Crucible Playlist. There are multiple possible playlists, but only one is active for the week.',
  },
)

export const DestinyDefinitionsDirectorDestinyActivityGraphNodeStateEntrySchema = t.Object(
  { state: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })) },
  {
    description:
      "Represents a single state that a graph node might end up in. Depending on what's going on in the game, graph nodes could be shown in different ways or even excluded from view entirely.",
  },
)

export const DestinyDefinitionsDirectorDestinyActivityGraphNodeDefinitionSchema = t.Object(
  {
    nodeId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'An identifier for the Activity Graph Node, only guaranteed to be unique within its parent Activity Graph.',
      }),
    ),
    overrideDisplay: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    position: t.Optional(DestinyDefinitionsCommonDestinyPositionDefinitionSchema),
    featuringStates: t.Optional(
      t.Array(DestinyDefinitionsDirectorDestinyActivityGraphNodeFeaturingStateDefinitionSchema, {
        description:
          'The node may have various visual accents placed on it, or styles applied. These are the list of possible styles that the Node can have. The game iterates through each, looking for the first one that passes a check of the required game/character/account state in order to show that style, and then renders the node in that style.',
      }),
    ),
    activities: t.Optional(
      t.Array(DestinyDefinitionsDirectorDestinyActivityGraphNodeActivityDefinitionSchema, {
        description:
          'The node may have various possible activities that could be active for it, however only one may be active at a time. See the DestinyActivityGraphNodeActivityDefinition for details.',
      }),
    ),
    states: t.Optional(
      t.Array(DestinyDefinitionsDirectorDestinyActivityGraphNodeStateEntrySchema, {
        description:
          'Represents possible states that the graph node can be in. These are combined with some checking that happens in the game client and server to determine which state is actually active at any given time.',
      }),
    ),
  },
  {
    description:
      'This is the position and other data related to nodes in the activity graph that you can click to launch activities. An Activity Graph node will only have one active Activity at a time, which will determine the activity to be launched (and, unless overrideDisplay information is provided, will also determine the tooltip and other UI related to the node)',
  },
)

export const DestinyDefinitionsDirectorDestinyActivityGraphArtElementDefinitionSchema = t.Object(
  { position: t.Optional(DestinyDefinitionsCommonDestinyPositionDefinitionSchema) },
  {
    description:
      'These Art Elements are meant to represent one-off visual effects overlaid on the map. Currently, we do not have a pipeline to import the assets for these overlays, so this info exists as a placeholder for when such a pipeline exists (if it ever will)',
  },
)

export const DestinyDefinitionsDirectorDestinyActivityGraphConnectionDefinitionSchema = t.Object(
  {
    sourceNodeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    destNodeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  },
  {
    description:
      'Nodes on a graph can be visually connected: this appears to be the information about which nodes to link. It appears to lack more detailed information, such as the path for that linking.',
  },
)

export const DestinyDefinitionsDirectorDestinyActivityGraphDisplayObjectiveDefinitionSchema =
  t.Object(
    {
      id: t.Optional(
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            '$NOTE $amola 2017-01-19 This field is apparently something that CUI uses to manually wire up objectives to display info. I am unsure how it works.',
        }),
      ),
      objectiveHash: t.Optional(
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description: 'The objective being shown on the map.',
        }),
      ),
    },
    {
      description:
        'When a Graph needs to show active Objectives, this defines those objectives as well as an identifier.',
    },
  )

export const DestinyDefinitionsDirectorDestinyActivityGraphDisplayProgressionDefinitionSchema =
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
      progressionHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    },
    {
      description:
        'When a Graph needs to show active Progressions, this defines those objectives as well as an identifier.',
    },
  )

export const DestinyDefinitionsDirectorDestinyLinkedGraphEntryDefinitionSchema = t.Object({
  activityGraphHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
})

export const DestinyDefinitionsDirectorDestinyLinkedGraphDefinitionSchema = t.Object(
  {
    description: t.Optional(t.String()),
    name: t.Optional(t.String()),
    linkedGraphId: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    linkedGraphs: t.Optional(
      t.Array(DestinyDefinitionsDirectorDestinyLinkedGraphEntryDefinitionSchema),
    ),
    overview: t.Optional(t.String()),
  },
  {
    description:
      'This describes links between the current graph and others, as well as when that link is relevant.',
  },
)

export const DestinyDefinitionsDirectorDestinyActivityGraphDefinitionSchema = t.Object(
  {
    nodes: t.Optional(
      t.Array(DestinyDefinitionsDirectorDestinyActivityGraphNodeDefinitionSchema, {
        description:
          'These represent the visual "nodes" on the map\'s view. These are the activities you can click on in the map.',
      }),
    ),
    artElements: t.Optional(
      t.Array(DestinyDefinitionsDirectorDestinyActivityGraphArtElementDefinitionSchema, {
        description: 'Represents one-off/special UI elements that appear on the map.',
      }),
    ),
    connections: t.Optional(
      t.Array(DestinyDefinitionsDirectorDestinyActivityGraphConnectionDefinitionSchema, {
        description:
          "Represents connections between graph nodes. However, it lacks context that we'd need to make good use of it.",
      }),
    ),
    displayObjectives: t.Optional(
      t.Array(DestinyDefinitionsDirectorDestinyActivityGraphDisplayObjectiveDefinitionSchema, {
        description:
          'Objectives can display on maps, and this is supposedly metadata for that. I have not had the time to analyze the details of what is useful within however: we could be missing important data to make this work. Expect this property to be expanded on later if possible.',
      }),
    ),
    displayProgressions: t.Optional(
      t.Array(DestinyDefinitionsDirectorDestinyActivityGraphDisplayProgressionDefinitionSchema, {
        description:
          'Progressions can also display on maps, but similarly to displayObjectives we appear to lack some required information and context right now. We will have to look into it later and add more data if possible.',
      }),
    ),
    linkedGraphs: t.Optional(
      t.Array(DestinyDefinitionsDirectorDestinyLinkedGraphDefinitionSchema, {
        description: 'Represents links between this Activity Graph and other ones.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      "Represents a Map View in the director: be them overview views, destination views, or other.\r\nThey have nodes which map to activities, and other various visual elements that we (or others) may or may not be able to use.\r\nActivity graphs, most importantly, have nodes which can have activities in various states of playability.\r\nUnfortunately, activity graphs are combined at runtime with Game UI-only assets such as fragments of map images, various in-game special effects, decals etc... that we don't get in these definitions.\r\nIf we end up having time, we may end up trying to manually populate those here: but the last time we tried that, before the lead-up to D1, it proved to be unmaintainable as the game's content changed. So don't bet the farm on us providing that content in this definition.",
  },
)

export const DestinyActivityGraphNodeHighlightTypeSchema = t.UnionEnum([0, 1, 2, 3, 4], {
  description:
    "The various known UI styles in which an item can be highlighted. It'll be up to you to determine what you want to show based on this highlighting, BNet doesn't have any assets that correspond to these states. And yeah, RiseOfIron and Comet have their own special highlight states. Don't ask me, I can't imagine they're still used.",
  default: undefined,
})

export const DestinyDefinitionsDestinyActivityRewardDefinitionSchema = t.Object(
  {
    rewardText: t.Optional(t.String({ description: 'The header for the reward set, if any.' })),
    rewardItems: t.Optional(
      t.Array(DestinyDestinyItemQuantitySchema, {
        description:
          'The "Items provided" in the reward. This is almost always a pointer to a DestinyInventoryItemDefintion for an item that you can\'t actually earn in-game, but that has name/description/icon information for the vague concept of the rewards you will receive. This is because the actual reward generation is non-deterministic and extremely complicated, so the best the game can do is tell you what you\'ll get in vague terms. And so too shall we.\r\nInteresting trivia: you actually *do* earn these items when you complete the activity. They go into a single-slot bucket on your profile, which is how you see the pop-ups of these rewards when you complete an activity that match these "dummy" items. You can even see them if you look at the last one you earned in your profile-level inventory through the BNet API! Who said reading documentation is a waste of time?',
      }),
    ),
  },
  {
    description:
      'Activities can refer to one or more sets of tooltip-friendly reward data. These are the definitions for those tooltip friendly rewards.',
  },
)

export const DestinyDefinitionsDestinyActivityModifierReferenceDefinitionSchema = t.Object(
  {
    activityModifierHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier for the DestinyActivityModifierDefinition referenced by this activity.',
      }),
    ),
  },
  {
    description:
      'A reference to an Activity Modifier from another entity, such as an Activity (for now, just Activities).\r\nThis defines some',
  },
)

export const DestinyDefinitionsDestinyActivityChallengeDefinitionSchema = t.Object(
  {
    objectiveHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash for the Objective that matches this challenge. Use it to look up the DestinyObjectiveDefinition.',
      }),
    ),
    dummyRewards: t.Optional(
      t.Array(DestinyDestinyItemQuantitySchema, {
        description:
          'The rewards as they\'re represented in the UI. Note that they generally link to "dummy" items that give a summary of rewards rather than direct, real items themselves.\r\nIf the quantity is 0, don\'t show the quantity.',
      }),
    ),
  },
  { description: 'Represents a reference to a Challenge, which for now is just an Objective.' },
)

export const DestinyDefinitionsDestinyActivityUnlockStringDefinitionSchema = t.Object(
  {
    displayString: t.Optional(
      t.String({ description: 'The string to be displayed if the conditions are met.' }),
    ),
  },
  {
    description:
      'Represents a status string that could be conditionally displayed about an activity. Note that externally, you can only see the strings themselves. Internally we combine this information with server state to determine which strings should be shown.',
  },
)

export const DestinyDefinitionsDestinyActivityRequirementLabelSchema = t.Object({
  displayString: t.Optional(t.String()),
})

export const DestinyDefinitionsDestinyActivityRequirementsBlockSchema = t.Object({
  leaderRequirementLabels: t.Optional(
    t.Array(DestinyDefinitionsDestinyActivityRequirementLabelSchema, {
      description:
        'If being a fireteam Leader in this activity is gated, this is the gate being checked.',
    }),
  ),
  fireteamRequirementLabels: t.Optional(
    t.Array(DestinyDefinitionsDestinyActivityRequirementLabelSchema, {
      description:
        'If being a fireteam member in this activity is gated, this is the gate being checked.',
    }),
  ),
})

export const DestinyDefinitionsDestinyActivitySelectableSkullCollectionsSchema = t.Object({
  selectableSkullCollectionHash: t.Optional(
    t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
  ),
  minimumTierRank: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  maximumTierRank: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const DestinyDefinitionsDestinyActivityPlaylistItemDefinitionSchema = t.Object(
  {
    activityHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier of the Activity that can be played. Use it to look up the DestinyActivityDefinition.',
      }),
    ),
    directActivityModeHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If this playlist entry had an activity mode directly defined on it, this will be the hash of that mode.',
        }),
        t.Null(),
      ]),
    ),
    directActivityModeType: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'If the playlist entry had an activity mode directly defined on it, this will be the enum value of that mode.',
        }),
        t.Null(),
      ]),
    ),
    activityModeHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description: 'The hash identifiers for Activity Modes relevant to this entry.',
      }),
    ),
    activityModeTypes: t.Optional(
      t.Array(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
        }),
        {
          description:
            "The activity modes - if any - in enum form. Because we can't seem to escape the enums.",
        },
      ),
    ),
  },
  {
    description:
      'If the activity is a playlist, this is the definition for a specific entry in the playlist: a single possible combination of Activity and Activity Mode that can be chosen.',
  },
)

export const DestinyDefinitionsDestinyActivityMatchmakingBlockDefinitionSchema = t.Object(
  {
    isMatchmade: t.Optional(
      t.Boolean({
        description:
          'If TRUE, the activity is matchmade. Otherwise, it requires explicit forming of a party.',
      }),
    ),
    minParty: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The minimum # of people in the fireteam for the activity to launch.',
      }),
    ),
    maxParty: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum # of people allowed in a Fireteam.',
      }),
    ),
    maxPlayers: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum # of people allowed across all teams in the activity.',
      }),
    ),
    requiresGuardianOath: t.Optional(
      t.Boolean({
        description:
          'If true, you have to Solemnly Swear to be up to Nothing But Good(tm) to play.',
      }),
    ),
  },
  { description: 'Information about matchmaking and party size for the activity.' },
)

export const DestinyDefinitionsDestinyActivityGuidedBlockDefinitionSchema = t.Object(
  {
    guidedMaxLobbySize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum amount of people that can be in the waiting lobby.',
      }),
    ),
    guidedMinLobbySize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The minimum amount of people that can be in the waiting lobby.',
      }),
    ),
    guidedDisbandCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If -1, the guided group cannot be disbanded. Otherwise, take the total # of players in the activity and subtract this number: that is the total # of votes needed for the guided group to disband.',
      }),
    ),
  },
  { description: 'Guided Game information for this activity.' },
)

export const DestinyDefinitionsDestinyActivityLoadoutRequirementSchema = t.Object({
  equipmentSlotHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  allowedEquippedItemHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  ),
  allowedWeaponSubTypes: t.Optional(
    t.Array(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'This Enumeration further classifies items by more specific categorizations than DestinyItemType. The "Sub-Type" is where we classify and categorize items one step further in specificity: "Auto Rifle" instead of just "Weapon" for example, or "Vanguard Bounty" instead of merely "Bounty".\r\nThese sub-types are provided for historical compatibility with Destiny 1, but an ideal alternative is to use DestinyItemCategoryDefinitions and the DestinyItemDefinition.itemCategories property instead. Item Categories allow for arbitrary hierarchies of specificity, and for items to belong to multiple categories across multiple hierarchies simultaneously. For this enum, we pick a single type as a "best guess" fit.\r\nNOTE: This is not all of the item types available, and some of these are holdovers from Destiny 1 that may or may not still exist.',
      }),
    ),
  ),
})

export const DestinyDefinitionsDestinyActivityLoadoutRequirementSetSchema = t.Object({
  requirements: t.Optional(
    t.Array(DestinyDefinitionsDestinyActivityLoadoutRequirementSchema, {
      description:
        'The set of requirements that will be applied on the activity if this requirement set is active.',
    }),
  ),
})

export const DestinyDefinitionsDestinyActivityInsertionPointDefinitionSchema = t.Object(
  {
    phaseHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'A unique hash value representing the phase. This can be useful for, for example, comparing how different instances of Raids have phases in different orders!',
      }),
    ),
  },
  {
    description:
      "A point of entry into an activity, gated by an unlock flag and with some more-or-less useless (for our purposes) phase information. I'm including it in case we end up being able to bolt more useful information onto it in the future.\r\nUPDATE: Turns out this information isn't actually useless, and is in fact actually useful for people. Who would have thought? We still don't have localized info for it, but at least this will help people when they're looking at phase indexes in stats data, or when they want to know what phases have been completed on a weekly achievement.",
  },
)

export const DestinyConstantsDestinyEnvironmentLocationMappingSchema = t.Object({
  locationHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The location that is revealed on the director by this mapping.',
    }),
  ),
  activationSource: t.Optional(
    t.String({
      description:
        'A hint that the UI uses to figure out how this location is activated by the player.',
    }),
  ),
  itemHash: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "If this is populated, it is the item that you must possess for this location to be active because of this mapping. (theoretically, a location can have multiple mappings, and some might require an item while others don't)",
      }),
      t.Null(),
    ]),
  ),
  objectiveHash: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'If this is populated, this is an objective related to the location.',
      }),
      t.Null(),
    ]),
  ),
  activityHash: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "If this is populated, this is the activity you have to be playing in order to see this location appear because of this mapping. (theoretically, a location can have multiple mappings, and some might require you to be in a specific activity when others don't)",
      }),
      t.Null(),
    ]),
  ),
})

export const DestinyDefinitionsDestinyActivityCuratorBlockDefinitionSchema = t.Object({
  quickplaySortPriority: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Sort order',
    }),
  ),
  quickplaySortToFront: t.Optional(
    t.Boolean({
      description: 'Whether this activity should be sorted to the front of the Portal category',
    }),
  ),
})

export const DestinyDefinitionsDestinyActivityDurationEstimateSchema = t.Object({
  durationPipsFilledCount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of filled pips shown on the Portal tile',
    }),
  ),
  durationPipsTotalCount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The total number of pips shown on the Portal tile',
    }),
  ),
  durationEstimateText: t.Optional(
    t.String({
      description: 'The text string showing the estimated time to complete this activity',
    }),
  ),
})

export const DestinyDefinitionsDestinyActivityDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    originalDisplayProperties: t.Optional(
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema,
    ),
    selectionScreenDisplayProperties: t.Optional(
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema,
    ),
    releaseIcon: t.Optional(
      t.String({
        description:
          "If the activity has an icon associated with a specific release (such as a DLC), this is the path to that release's icon.",
      }),
    ),
    releaseTime: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If the activity will not be visible until a specific and known time, this will be the seconds since the Epoch when it will become visible.',
      }),
    ),
    activityLightLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The recommended light level for this activity.',
      }),
    ),
    destinationHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier for the Destination on which this Activity is played. Use it to look up the DestinyDestinationDefinition for human readable info about the destination. A Destination can be thought of as a more specific location than a "Place". For instance, if the "Place" is Earth, the "Destination" would be a specific city or region on Earth.',
      }),
    ),
    placeHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier for the "Place" on which this Activity is played. Use it to look up the DestinyPlaceDefinition for human readable info about the Place. A Place is the largest-scoped concept for location information. For instance, if the "Place" is Earth, the "Destination" would be a specific city or region on Earth.',
      }),
    ),
    activityTypeHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The hash identifier for the Activity Type of this Activity. You may use it to look up the DestinyActivityTypeDefinition for human readable info, but be forewarned: Playlists and many PVP Map Activities will map to generic Activity Types. You'll have to use your knowledge of the Activity Mode being played to get more specific information about what the user is playing.",
      }),
    ),
    tier: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The difficulty tier of the activity.',
      }),
    ),
    pgcrImage: t.Optional(
      t.String({
        description:
          'When Activities are completed, we generate a "Post-Game Carnage Report", or PGCR, with details about what happened in that activity (how many kills someone got, which team won, etc...) We use this image as the background when displaying PGCR information, and often use it when we refer to the Activity in general.',
      }),
    ),
    rewards: t.Optional(
      t.Array(DestinyDefinitionsDestinyActivityRewardDefinitionSchema, {
        description:
          "The expected possible rewards for the activity. These rewards may or may not be accessible for an individual player based on their character state, the account state, and even the game's state overall. But it is a useful reference for possible rewards you can earn in the activity. These match up to rewards displayed when you hover over the Activity in the in-game Director, and often refer to Placeholder or \"Dummy\" items: items that tell you what you can earn in vague terms rather than what you'll specifically be earning (partly because the game doesn't even know what you'll earn specifically until you roll for it at the end)",
      }),
    ),
    modifiers: t.Optional(
      t.Array(DestinyDefinitionsDestinyActivityModifierReferenceDefinitionSchema, {
        description:
          'Activities can have Modifiers, as defined in DestinyActivityModifierDefinition. These are references to the modifiers that *can* be applied to that activity, along with data that we use to determine if that modifier is actually active at any given point in time.',
      }),
    ),
    isPlaylist: t.Optional(
      t.Boolean({
        description:
          'If True, this Activity is actually a Playlist that refers to multiple possible specific Activities and Activity Modes. For instance, a Crucible Playlist may have references to multiple Activities (Maps) with multiple Activity Modes (specific PvP gameplay modes). If this is true, refer to the playlistItems property for the specific entries in the playlist.',
      }),
    ),
    challenges: t.Optional(
      t.Array(DestinyDefinitionsDestinyActivityChallengeDefinitionSchema, {
        description:
          'An activity can have many Challenges, of which any subset of them may be active for play at any given period of time. This gives the information about the challenges and data that we use to understand when they\'re active and what rewards they provide. Sadly, at the moment there\'s no central definition for challenges: much like "Skulls" were in Destiny 1, these are defined on individual activities and there can be many duplicates/near duplicates across the Destiny 2 ecosystem. I have it in mind to centralize these in a future revision of the API, but we are out of time.',
      }),
    ),
    optionalUnlockStrings: t.Optional(
      t.Array(DestinyDefinitionsDestinyActivityUnlockStringDefinitionSchema, {
        description:
          'If there are status strings related to the activity and based on internal state of the game, account, or character, then this will be the definition of those strings and the states needed in order for the strings to be shown.',
      }),
    ),
    activityFamilyHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    ),
    traitHashes: t.Optional(t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }))),
    requirements: t.Optional(DestinyDefinitionsDestinyActivityRequirementsBlockSchema),
    difficultyTierCollectionHash: t.Optional(
      t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
    ),
    selectableSkullCollectionHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    ),
    selectableSkullCollections: t.Optional(
      t.Array(DestinyDefinitionsDestinyActivitySelectableSkullCollectionsSchema),
    ),
    playlistItems: t.Optional(
      t.Array(DestinyDefinitionsDestinyActivityPlaylistItemDefinitionSchema, {
        description:
          'Represents all of the possible activities that could be played in the Playlist, along with information that we can use to determine if they are active at the present time.',
      }),
    ),
    activityGraphList: t.Optional(
      t.Array(DestinyDefinitionsDestinyActivityGraphListEntryDefinitionSchema, {
        description:
          'Unfortunately, in practice this is almost never populated. In theory, this is supposed to tell which Activity Graph to show if you bring up the director while in this activity.',
      }),
    ),
    matchmaking: t.Optional(DestinyDefinitionsDestinyActivityMatchmakingBlockDefinitionSchema),
    guidedGame: t.Optional(DestinyDefinitionsDestinyActivityGuidedBlockDefinitionSchema),
    directActivityModeHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If this activity had an activity mode directly defined on it, this will be the hash of that mode.',
        }),
        t.Null(),
      ]),
    ),
    directActivityModeType: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'If the activity had an activity mode directly defined on it, this will be the enum value of that mode.',
        }),
        t.Null(),
      ]),
    ),
    loadouts: t.Optional(
      t.Array(DestinyDefinitionsDestinyActivityLoadoutRequirementSetSchema, {
        description:
          'The set of all possible loadout requirements that could be active for this activity. Only one will be active at any given time, and you can discover which one through activity-associated data such as Milestones that have activity info on them.',
      }),
    ),
    activityModeHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'The hash identifiers for Activity Modes relevant to this activity.  Note that if this is a playlist, the specific playlist entry chosen will determine the actual activity modes that end up being relevant.',
      }),
    ),
    activityModeTypes: t.Optional(
      t.Array(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
        }),
        {
          description:
            "The activity modes - if any - in enum form. Because we can't seem to escape the enums.",
        },
      ),
    ),
    isPvP: t.Optional(
      t.Boolean({ description: 'If true, this activity is a PVP activity or playlist.' }),
    ),
    insertionPoints: t.Optional(
      t.Array(DestinyDefinitionsDestinyActivityInsertionPointDefinitionSchema, {
        description:
          'The list of phases or points of entry into an activity, along with information we can use to determine their gating and availability.',
      }),
    ),
    activityLocationMappings: t.Optional(
      t.Array(DestinyConstantsDestinyEnvironmentLocationMappingSchema, {
        description:
          'A list of location mappings that are affected by this activity. Pulled out of DestinyLocationDefinitions for our/your lookup convenience.',
      }),
    ),
    curatorBlockDefinition: t.Optional(
      DestinyDefinitionsDestinyActivityCuratorBlockDefinitionSchema,
    ),
    durationEstimate: t.Optional(DestinyDefinitionsDestinyActivityDurationEstimateSchema),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      "The static data about Activities in Destiny 2.\r\nNote that an Activity must be combined with an ActivityMode to know - from a Gameplay perspective - what the user is \"Playing\".\r\nIn most PvE activities, this is fairly straightforward. A Story Activity can only be played in the Story Activity Mode.\r\nHowever, in PvP activities, the Activity alone only tells you the map being played, or the Playlist that the user chose to enter. You'll need to know the Activity Mode they're playing to know that they're playing Mode X on Map Y.\r\nActivity Definitions tell a great deal of information about what *could* be relevant to a user: what rewards they can earn, what challenges could be performed, what modifiers could be applied. To figure out which of these properties is actually live, you'll need to combine the definition with \"Live\" data from one of the Destiny endpoints.\r\nActivities also have Activity Types, but unfortunately in Destiny 2 these are even less reliable of a source of information than they were in Destiny 1. I will be looking into ways to provide more reliable sources for type information as time goes on, but for now we're going to have to deal with the limitations. See DestinyActivityTypeDefinition for more information.",
  },
)

export const DestinyDefinitionsActivityModifiersDestinyActivityModifierDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    displayInNavMode: t.Optional(t.Boolean()),
    displayInActivitySelection: t.Optional(t.Boolean()),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'Modifiers - in Destiny 1, these were referred to as "Skulls" - are changes that can be applied to an Activity.',
  },
)

export const DestinyDefinitionsDestinyObjectivePerkEntryDefinitionSchema = t.Object(
  {
    perkHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier of the DestinySandboxPerkDefinition that will be applied to the character.',
      }),
    ),
    style: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "An enumeration indicating whether it will be applied as long as the Objective is active, when it's completed, or until it's completed.",
      }),
    ),
  },
  {
    description:
      'Defines the conditions under which an intrinsic perk is applied while participating in an Objective.\r\nThese perks will generally not be benefit-granting perks, but rather a perk that modifies gameplay in some interesting way.',
  },
)

export const DestinyDefinitionsDestinyObjectiveStatEntryDefinitionSchema = t.Object(
  {
    stat: t.Optional(DestinyDefinitionsDestinyItemInvestmentStatDefinitionSchema),
    style: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Whether it will be applied as long as the objective is active, when it's completed, or until it's completed.",
      }),
    ),
  },
  {
    description:
      'Defines the conditions under which stat modifications will be applied to a Character while participating in an objective.',
  },
)

export const DestinyDefinitionsDestinyObjectiveDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    completionValue: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The value that the unlock value defined in unlockValueHash must reach in order for the objective to be considered Completed. Used in calculating progress and completion status.',
      }),
    ),
    scope: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "A shortcut for determining the most restrictive gating that this Objective is set to use. This includes both the dynamic determination of progress and of completion values. See the DestinyGatingScope enum's documentation for more details.",
      }),
    ),
    locationHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'OPTIONAL: a hash identifier for the location at which this objective must be accomplished, if there is a location defined. Look up the DestinyLocationDefinition for this hash for that additional location info.',
      }),
    ),
    allowNegativeValue: t.Optional(
      t.Boolean({ description: 'If true, the value is allowed to go negative.' }),
    ),
    allowValueChangeWhenCompleted: t.Optional(
      t.Boolean({
        description:
          'If true, you can effectively "un-complete" this objective if you lose progress after crossing the completion threshold. \r\nIf False, once you complete the task it will remain completed forever by locking the value.',
      }),
    ),
    isCountingDownward: t.Optional(
      t.Boolean({
        description:
          'If true, completion means having an unlock value less than or equal to the completionValue.\r\nIf False, completion means having an unlock value greater than or equal to the completionValue.',
      }),
    ),
    valueStyle: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The UI style applied to the objective. It's an enum, take a look at DestinyUnlockValueUIStyle for details of the possible styles. Use this info as you wish to customize your UI.\r\nDEPRECATED: This is no longer populated by Destiny 2 game content. Please use inProgressValueStyle and completedValueStyle instead.",
      }),
    ),
    progressDescription: t.Optional(
      t.String({ description: 'Text to describe the progress bar.' }),
    ),
    perks: t.Optional(DestinyDefinitionsDestinyObjectivePerkEntryDefinitionSchema),
    stats: t.Optional(DestinyDefinitionsDestinyObjectiveStatEntryDefinitionSchema),
    minimumVisibilityThreshold: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "If nonzero, this is the minimum value at which the objective's progression should be shown. Otherwise, don't show it yet.",
      }),
    ),
    allowOvercompletion: t.Optional(
      t.Boolean({
        description:
          'If True, the progress will continue even beyond the point where the objective met its minimum completion requirements. Your UI will have to accommodate it.',
      }),
    ),
    showValueOnComplete: t.Optional(
      t.Boolean({
        description:
          "If True, you should continue showing the progression value in the UI after it's complete. I mean, we already do that in BNet anyways, but if you want to be better behaved than us you could honor this flag.",
      }),
    ),
    completedValueStyle: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The style to use when the objective is completed.',
      }),
    ),
    inProgressValueStyle: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The style to use when the objective is still in progress.',
      }),
    ),
    uiLabel: t.Optional(
      t.String({
        description:
          'Objectives can have arbitrary UI-defined identifiers that define the style applied to objectives. For convenience, known UI labels will be defined in the uiStyle enum value.',
      }),
    ),
    uiStyle: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If the objective has a known UI label value, this property will represent it.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'Defines an "Objective".\r\nAn objective is a specific task you should accomplish in the game. These are referred to by:\r\n- Quest Steps (which are DestinyInventoryItemDefinition entities with Objectives)\r\n- Challenges (which are Objectives defined on an DestinyActivityDefintion)\r\n- Milestones (which refer to Objectives that are defined on both Quest Steps and Activities)\r\n- Anything else that the designers decide to do later.\r\nObjectives have progress, a notion of having been Completed, human readable data describing the task to be accomplished, and a lot of optional tack-on data that can enhance the information provided about the task.',
  },
)

export const DestinyDestinyUnlockValueUIStyleSchema = t.UnionEnum(
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
  {
    description:
      "If you're showing an unlock value in the UI, this is the format in which it should be shown. You'll have to build your own algorithms on the client side to determine how best to render these options.",
    default: undefined,
  },
)

export const DestinyDestinyObjectiveGrantStyleSchema = t.UnionEnum([0, 1, 2], {
  description:
    'Some Objectives provide perks, generally as part of providing some kind of interesting modifier for a Challenge or Quest. This indicates when the Perk is granted.',
  default: undefined,
})

export const DestinyDestinyObjectiveUiStyleSchema = t.UnionEnum(
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  {
    description: 'If the objective has a known UI label, this enumeration will represent it.',
    default: undefined,
  },
)

export const DestinyDefinitionsDestinyLocationReleaseDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    smallTransparentIcon: t.Optional(t.String()),
    mapIcon: t.Optional(t.String()),
    largeTransparentIcon: t.Optional(t.String()),
    spawnPoint: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "If we had map information, this spawnPoint would be interesting. But sadly, we don't have that info.",
      }),
    ),
    destinationHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The Destination being pointed to by this location.',
      }),
    ),
    activityHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The Activity being pointed to by this location.',
      }),
    ),
    activityGraphHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The Activity Graph being pointed to by this location.',
      }),
    ),
    activityGraphNodeHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The Activity Graph Node being pointed to by this location. (Remember that Activity Graph Node hashes are only unique within an Activity Graph: so use the combination to find the node being spoken of)',
      }),
    ),
    activityBubbleName: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The Activity Bubble within the Destination. Look this up in the DestinyDestinationDefinition's bubbles and bubbleSettings properties.",
      }),
    ),
    activityPathBundle: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'If we had map information, this would tell us something cool about the path this location wants you to take. I wish we had map information.',
      }),
    ),
    activityPathDestination: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'If we had map information, this would tell us about path information related to destination on the map. Sad. Maybe you can do something cool with it. Go to town man.',
      }),
    ),
    navPointType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The type of Nav Point that this represents. See the enumeration for more info.',
      }),
    ),
    worldPosition: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Looks like it should be the position on the map, but sadly it does not look populated... yet?',
      }),
    ),
  },
  {
    description:
      'A specific "spot" referred to by a location. Only one of these can be active at a time for a given Location.',
  },
)

export const DestinyDefinitionsDestinyLocationDefinitionSchema = t.Object(
  {
    vendorHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'If the location has a Vendor on it, this is the hash identifier for that Vendor. Look them up with DestinyVendorDefinition.',
      }),
    ),
    locationReleases: t.Optional(
      t.Array(DestinyDefinitionsDestinyLocationReleaseDefinitionSchema, {
        description:
          "A Location may refer to different specific spots in the world based on the world's current state. This is a list of those potential spots, and the data we can use at runtime to determine which one of the spots is the currently valid one.",
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'A "Location" is a sort of shortcut for referring to a specific combination of Activity, Destination, Place, and even Bubble or NavPoint within a space.\r\nMost of this data isn\'t intrinsically useful to us, but Objectives refer to locations, and through that we can at least infer the Activity, Destination, and Place being referred to by the Objective.',
  },
)

export const DestinyDestinyActivityNavPointTypeSchema = t.UnionEnum(
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
  { default: undefined },
)

export const DestinyHistoricalStatsDefinitionsDestinyActivityModeTypeSchema = t.UnionEnum(
  [
    0, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20, 21, 22, 24, 25, 26, 27, 28, 29,
    30, 31, 32, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57,
    58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81,
    82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93,
  ],
  {
    description:
      "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
    default: undefined,
  },
)

export const DestinyDefinitionsDestinyActivityModeDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    pgcrImage: t.Optional(
      t.String({
        description:
          'If this activity mode has a related PGCR image, this will be the path to said image.',
      }),
    ),
    modeType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The Enumeration value for this Activity Mode. Pass this identifier into Stats endpoints to get aggregate stats for this mode.',
      }),
    ),
    activityModeCategory: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The type of play being performed in broad terms (PVP, PVE)',
      }),
    ),
    isTeamBased: t.Optional(
      t.Boolean({
        description:
          'If True, this mode has oppositional teams fighting against each other rather than "Free-For-All" or Co-operative modes of play.\r\nNote that Aggregate modes are never marked as team based, even if they happen to be team based at the moment. At any time, an aggregate whose subordinates are only team based could be changed so that one or more aren\'t team based, and then this boolean won\'t make much sense (the aggregation would become "sometimes team based"). Let\'s not deal with that right now.',
      }),
    ),
    isAggregateMode: t.Optional(
      t.Boolean({
        description:
          'If true, this mode is an aggregation of other, more specific modes rather than being a mode in itself. This includes modes that group Features/Events rather than Gameplay, such as Trials of The Nine: Trials of the Nine being an Event that is interesting to see aggregate data for, but when you play the activities within Trials of the Nine they are more specific activity modes such as Clash.',
      }),
    ),
    parentHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'The hash identifiers of the DestinyActivityModeDefinitions that represent all of the "parent" modes for this mode. For instance, the Nightfall Mode is also a member of AllStrikes and AllPvE.',
      }),
    ),
    friendlyName: t.Optional(
      t.String({
        description:
          "A Friendly identifier you can use for referring to this Activity Mode. We really only used this in our URLs, so... you know, take that for whatever it's worth.",
      }),
    ),
    activityModeMappings: t.Optional(
      t.Record(
        t.String(),
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
        }),
        {
          description:
            'If this exists, the mode has specific Activities (referred to by the Key) that should instead map to other Activity Modes when they are played. This was useful in D1 for Private Matches, where we wanted to have Private Matches as an activity mode while still referring to the specific mode being played.',
        },
      ),
    ),
    display: t.Optional(
      t.Boolean({
        description:
          "If FALSE, we want to ignore this type when we're showing activity modes in BNet UI. It will still be returned in case 3rd parties want to use it for any purpose.",
      }),
    ),
    order: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The relative ordering of activity modes.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'This definition represents an "Activity Mode" as it exists in the Historical Stats endpoints. An individual Activity Mode represents a collection of activities that are played in a certain way. For example, Nightfall Strikes are part of a "Nightfall" activity mode, and any activities played as the PVP mode "Clash" are part of the "Clash activity mode.\r\nActivity modes are nested under each other in a hierarchy, so that if you ask for - for example - "AllPvP", you will get any PVP activities that the user has played, regardless of what specific PVP mode was being played.',
  },
)

export const DestinyDestinyActivityModeCategorySchema = t.UnionEnum([0, 1, 2, 3], {
  description: 'Activity Modes are grouped into a few possible broad categories.',
  default: undefined,
})

export const DestinyDestinyItemSubTypeSchema = t.UnionEnum(
  [
    0, 1, 2, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28,
    29, 30, 31, 32, 33,
  ],
  {
    description:
      'This Enumeration further classifies items by more specific categorizations than DestinyItemType. The "Sub-Type" is where we classify and categorize items one step further in specificity: "Auto Rifle" instead of just "Weapon" for example, or "Vanguard Bounty" instead of merely "Bounty".\r\nThese sub-types are provided for historical compatibility with Destiny 1, but an ideal alternative is to use DestinyItemCategoryDefinitions and the DestinyItemDefinition.itemCategories property instead. Item Categories allow for arbitrary hierarchies of specificity, and for items to belong to multiple categories across multiple hierarchies simultaneously. For this enum, we pick a single type as a "best guess" fit.\r\nNOTE: This is not all of the item types available, and some of these are holdovers from Destiny 1 that may or may not still exist.',
    default: undefined,
  },
)

export const DestinyDefinitionsDestinyPlaceDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'Okay, so Activities (DestinyActivityDefinition) take place in Destinations (DestinyDestinationDefinition). Destinations are part of larger locations known as Places (you\'re reading its documentation right now).\r\nPlaces are more on the planetary scale, like "Earth" and "Your Mom."',
  },
)

export const DestinyDefinitionsDestinyActivityTypeDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'The definition for an Activity Type.\r\nIn Destiny 2, an Activity Type represents a conceptual categorization of Activities.\r\nThese are most commonly used in the game for the subtitle under Activities, but BNet uses them extensively to identify and group activities by their common properties.\r\nUnfortunately, there has been a movement away from providing the richer data in Destiny 2 that we used to get in Destiny 1 for Activity Types. For instance, Nightfalls are grouped under the same Activity Type as regular Strikes. \r\nFor this reason, BNet will eventually migrate toward Activity Modes as a better indicator of activity category. But for the time being, it is still referred to in many places across our codebase.',
  },
)

export const DestinyDefinitionsActivitiesDestinyActivityFamilyDefinitionSchema = t.Object({
  traits: t.Optional(t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }))),
  disabledSkullCategoryHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  ),
  disabledSkullSubcategoryHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  ),
  fixedSkullSubcategoryHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  ),
  hash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    }),
  ),
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the entity as it was found in the investment tables.',
    }),
  ),
  redacted: t.Optional(
    t.Boolean({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    }),
  ),
})

export const DestinyDefinitionsTraitsDestinyTraitDefinitionSchema = t.Object({
  displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
  displayHint: t.Optional(
    t.String({
      description:
        "An identifier for how this trait can be displayed. For example: a 'keyword' hint to show an explanation for certain related terms.",
    }),
  ),
  hash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    }),
  ),
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the entity as it was found in the investment tables.',
    }),
  ),
  redacted: t.Optional(
    t.Boolean({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    }),
  ),
})

export const DestinyDefinitionsActivitiesDestinyActivitySkullCategoryDefinitionSchema = t.Object({
  displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
  hash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    }),
  ),
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the entity as it was found in the investment tables.',
    }),
  ),
  redacted: t.Optional(
    t.Boolean({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    }),
  ),
})

export const DestinyDefinitionsActivitiesDestinyActivitySkullSubcategoryDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    parentSkullCategoryHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    availabilityTierRank: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    defaultSkullHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
)

export const DestinyDefinitionsActivitiesDestinyActivitySkullOptionSchema = t.Object({
  optionHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  stringValue: t.Optional(t.String()),
  boolValue: t.Optional(t.Boolean()),
  integerValue: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  floatValue: t.Optional(t.Number({ format: 'float' })),
  minDisplayDifficultyId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const DestinyDefinitionsActivitiesDestinyActivitySkullSchema = t.Object({
  hash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  skullIdentifierHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
  skullOptions: t.Optional(t.Array(DestinyDefinitionsActivitiesDestinyActivitySkullOptionSchema)),
  dynamicUse: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  modifierPowerContribution: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  modifierMultiplierContribution: t.Optional(t.Number({ format: 'float' })),
  skullExclusionGroupHash: t.Optional(
    t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
  ),
  hasUi: t.Optional(t.Boolean()),
  displayDescriptionOverrideForNavMode: t.Optional(t.String()),
  activityModifierDisplayCategory: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  activityModifierConnotation: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  displayInNavMode: t.Optional(t.Boolean()),
  displayInActivitySelection: t.Optional(t.Boolean()),
})

export const DestinyDefinitionsActivitiesDestinyActivityDifficultyTierSubcategoryOverrideSchema =
  t.Object({
    skullSubcategoryHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    refreshTimeMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    refreshTimeOffsetMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  })

export const DestinyDefinitionsActivitiesDestinyActivityDifficultyTierDefinitionSchema = t.Object({
  displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
  recommendedActivityLevelOffset: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  fixedActivitySkulls: t.Optional(t.Array(DestinyDefinitionsActivitiesDestinyActivitySkullSchema)),
  tierType: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  optionalRequiredTrait: t.Optional(
    t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
  ),
  activityLevel: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  tierRank: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  minimumFireteamLeaderPower: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  maximumFireteamLeaderPower: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  scoreTimeLimitMultiplier: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  selectableSkullCollectionHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  ),
  skullSubcategoryOverrides: t.Optional(
    t.Array(DestinyDefinitionsActivitiesDestinyActivityDifficultyTierSubcategoryOverrideSchema),
  ),
})

export const DestinyDefinitionsActivitiesDestinyActivityDifficultyTierCollectionDefinitionSchema =
  t.Object({
    difficultyTiers: t.Optional(
      t.Array(DestinyDefinitionsActivitiesDestinyActivityDifficultyTierDefinitionSchema),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  })

export const DestinyDestinyActivityDifficultyIdSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 8], {
  default: undefined,
})

export const DestinyDestinyActivitySkullDynamicUseSchema = t.UnionEnum([0, 1, 2, 3], {
  default: undefined,
})

export const DestinyDestinyActivityModifierDisplayCategorySchema = t.UnionEnum(
  [0, 1, 2, 3, 4, 5, 6, 7],
  { default: undefined },
)

export const DestinyDestinyActivityModifierConnotationSchema = t.UnionEnum(
  [0, 1, 2, 3, 4, 5, 6, 7],
  { default: undefined },
)

export const DestinyDefinitionsActivitiesDestinyActivitySelectableSkullExclusionGroupDefinitionSchema =
  t.Object({
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  })

export const DestinyDestinyActivityDifficultyTierTypeSchema = t.UnionEnum([0, 1, 2], {
  default: undefined,
})

export const DestinyDefinitionsActivitiesDestinyActivitySelectableSkullCollectionSelectionTypeSchema =
  t.Object({
    selectionCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    refreshTimeMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    refreshTimeOffsetMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  })

export const DestinyDefinitionsActivitiesDestinyActivitySelectableSkullSchema = t.Object({
  requiredTraitHash: t.Optional(
    t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
  ),
  requiredTraitExistence: t.Optional(t.Boolean()),
  isEmptySkull: t.Optional(t.Boolean()),
  loadoutRestrictionHash: t.Optional(
    t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
  ),
  activitySkull: t.Optional(DestinyDefinitionsActivitiesDestinyActivitySkullSchema),
})

export const DestinyDefinitionsActivitiesDestinyActivitySelectableSkullCollectionDefinitionSchema =
  t.Object({
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    skullSubcategoryHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    ),
    selectionType: t.Optional(
      DestinyDefinitionsActivitiesDestinyActivitySelectableSkullCollectionSelectionTypeSchema,
    ),
    selectableActivitySkulls: t.Optional(
      t.Array(DestinyDefinitionsActivitiesDestinyActivitySelectableSkullSchema),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  })

export const DestinyDefinitionsActivitiesDestinyActivityLoadoutRestrictionDefinitionSchema =
  t.Object({
    restrictedItemFilterHash: t.Optional(
      t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
    ),
    restrictedEquipmentSlotHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  })

export const DestinyDestinyGraphNodeStateSchema = t.UnionEnum([0, 1, 2, 3, 4], {
  description: 'Represents a potential state of an Activity Graph node.',
  default: undefined,
})

export const DestinyDefinitionsDestinyVendorGroupDefinitionSchema = t.Object(
  {
    order: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The recommended order in which to render the groups, Ascending order.',
      }),
    ),
    categoryName: t.Optional(t.String({ description: 'For now, a group just has a name.' })),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      "BNet attempts to group vendors into similar collections. These groups aren't technically game canonical, but they are helpful for filtering vendors or showing them organized into a clean view on a webpage or app.\r\nThese definitions represent the groups we've built. Unlike in Destiny 1, a Vendors' group may change dynamically as the game state changes: thus, you will want to check DestinyVendorComponent responses to find a vendor's currently active Group (if you care).\r\nUsing this will let you group your vendors in your UI in a similar manner to how we will do grouping in the Companion.",
  },
)

export const DestinyDefinitionsDestinyFactionVendorDefinitionSchema = t.Object(
  {
    vendorHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The faction vendor hash.',
      }),
    ),
    destinationHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier for a Destination at which this vendor may be located. Each destination where a Vendor may exist will only ever have a single entry.',
      }),
    ),
    backgroundImagePath: t.Optional(
      t.String({
        description:
          'The relative path to the background image representing this Vendor at this location, for use in a banner.',
      }),
    ),
  },
  {
    description:
      'These definitions represent faction vendors at different points in the game.\r\nA single faction may contain multiple vendors, or the same vendor available at two different locations.',
  },
)

export const DestinyDefinitionsDestinyFactionDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    progressionHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The hash identifier for the DestinyProgressionDefinition that indicates the character's relationship with this faction in terms of experience and levels.",
      }),
    ),
    tokenValues: t.Optional(
      t.Record(t.String(), t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description: 'The faction token item hashes, and their respective progression values.',
      }),
    ),
    rewardItemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The faction reward item hash, usually an engram.',
      }),
    ),
    rewardVendorHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The faction reward vendor hash, used for faction engram previews.',
      }),
    ),
    vendors: t.Optional(
      t.Array(DestinyDefinitionsDestinyFactionVendorDefinitionSchema, {
        description:
          'List of vendors that are associated with this faction. The last vendor that passes the unlock flag checks is the one that should be shown.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'These definitions represent Factions in the game. Factions have ended up unilaterally being related to Vendors that represent them, but that need not necessarily be the case.\r\nA Faction is really just an entity that has a related progression for which a character can gain experience. In Destiny 1, Dead Orbit was an example of a Faction: there happens to be a Vendor that represents Dead Orbit (and indeed, DestinyVendorDefinition.factionHash defines to this relationship), but Dead Orbit could theoretically exist without the Vendor that provides rewards.',
  },
)

export const DestinyDefinitionsDestinyArrangementRegionFilterDefinitionSchema = t.Object({
  artArrangementRegionHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  artArrangementRegionIndex: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  statHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  arrangementIndexByStatValue: t.Optional(
    t.Record(t.String(), t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
})

export const DestinyDefinitionsDestinySandboxPatternDefinitionSchema = t.Object({
  patternHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  patternGlobalTagIdHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  weaponContentGroupHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  weaponTranslationGroupHash: t.Optional(
    t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
  ),
  weaponTypeHash: t.Optional(
    t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
  ),
  weaponType: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  filters: t.Optional(t.Array(DestinyDefinitionsDestinyArrangementRegionFilterDefinitionSchema)),
  hash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    }),
  ),
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the entity as it was found in the investment tables.',
    }),
  ),
  redacted: t.Optional(
    t.Boolean({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    }),
  ),
})

export const DestinyDefinitionsArtifactsDestinyArtifactTierItemDefinitionSchema = t.Object({
  itemHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The identifier of the Plug Item unlocked by activating this item in the Artifact.',
    }),
  ),
})

export const DestinyDefinitionsArtifactsDestinyArtifactTierDefinitionSchema = t.Object({
  tierHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'An identifier, unique within the Artifact, for this specific tier.',
    }),
  ),
  displayTitle: t.Optional(
    t.String({ description: 'The human readable title of this tier, if any.' }),
  ),
  progressRequirementMessage: t.Optional(
    t.String({
      description:
        'A string representing the localized minimum requirement text for this Tier, if any.',
    }),
  ),
  items: t.Optional(
    t.Array(DestinyDefinitionsArtifactsDestinyArtifactTierItemDefinitionSchema, {
      description: 'The items that can be earned within this tier.',
    }),
  ),
  minimumUnlockPointsUsedRequirement: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The minimum number of "unlock points" that you must have used before you can unlock items from this tier.',
    }),
  ),
})

export const DestinyDefinitionsArtifactsDestinyArtifactDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    translationBlock: t.Optional(DestinyDefinitionsDestinyItemTranslationBlockDefinitionSchema),
    tiers: t.Optional(
      t.Array(DestinyDefinitionsArtifactsDestinyArtifactTierDefinitionSchema, {
        description:
          'Any Tier/Rank data related to this artifact, listed in display order.  Currently sourced from a Vendor, but this source is subject to change.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      "Represents known info about a Destiny Artifact.\r\nWe cannot guarantee that artifact definitions will be immutable between seasons - in fact, we've been told that they will be replaced between seasons. But this definition is built both to minimize the amount of lookups for related data that have to occur, and is built in hope that, if this plan changes, we will be able to accommodate it more easily.",
  },
)

export const DestinyDefinitionsPowerCapsDestinyPowerCapDefinitionSchema = t.Object(
  {
    powerCap: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The raw value for a power cap.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      "Defines a 'power cap' (limit) for gear items, based on the rarity tier and season of release.",
  },
)

export const InterpolationInterpolationPointFloatSchema = t.Object({
  value: t.Optional(t.Number({ format: 'float' })),
  weight: t.Optional(t.Number({ format: 'float' })),
})

export const DestinyDefinitionsProgressionDestinyProgressionLevelRequirementDefinitionSchema =
  t.Object(
    {
      requirementCurve: t.Optional(
        t.Array(InterpolationInterpolationPointFloatSchema, {
          description:
            "A curve of level requirements, weighted by the related progressions' level.\r\nInterpolate against this curve with the character's progression level to determine what the level requirement of the generated item that is using this data will be.",
        }),
      ),
      progressionHash: t.Optional(
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'The progression whose level should be used to determine the level requirement.\r\nLook up the DestinyProgressionDefinition with this hash for more information about the progression in question.',
        }),
      ),
      hash: t.Optional(
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
        }),
      ),
      index: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The index of the entity as it was found in the investment tables.',
        }),
      ),
      redacted: t.Optional(
        t.Boolean({
          description:
            'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
        }),
      ),
    },
    {
      description:
        "These are pre-constructed collections of data that can be used to determine the Level Requirement for an item given a Progression to be tested (such as the Character's level).\r\nFor instance, say a character receives a new Auto Rifle, and that Auto Rifle's DestinyInventoryItemDefinition.quality.progressionLevelRequirementHash property is pointing at one of these DestinyProgressionLevelRequirementDefinitions. Let's pretend also that the progressionHash it is pointing at is the Character Level progression. In that situation, the character's level will be used to interpolate a value in the requirementCurve property. The value picked up from that interpolation will be the required level for the item.",
    },
  )

export const DestinyDefinitionsDestinyRewardSourceDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    category: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Sources are grouped into categories: common ways that items are provided. I hope to see this expand in Destiny 2 once we have time to generate accurate reward source data.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'Represents a heuristically-determined "item source" according to Bungie.net. These item sources are non-canonical: we apply a combination of special configuration and often-fragile heuristics to attempt to discern whether an item should be part of a given "source," but we have known cases of false positives and negatives due to our imperfect heuristics.\r\nStill, they provide a decent approximation for people trying to figure out how an item can be obtained. DestinyInventoryItemDefinition refers to sources in the sourceDatas.sourceHashes property for all sources we determined the item could spawn from.\r\nAn example in Destiny 1 of a Source would be "Nightfall". If an item has the "Nightfall" source associated with it, it\'s extremely likely that you can earn that item while playing Nightfall, either during play or as an after-completion reward.',
  },
)

export const DestinyDefinitionsDestinyRewardSourceCategorySchema = t.UnionEnum([0, 1, 2, 3], {
  description:
    "BNet's custom categorization of reward sources. We took a look at the existing ways that items could be spawned, and tried to make high-level categorizations of them. This needs to be re-evaluated for Destiny 2.",
  default: undefined,
})

export const DestinyDefinitionsPresentationDestinyPresentationNodeBaseDefinitionSchema = t.Object(
  {
    presentationNodeType: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    traitIds: t.Optional(t.Array(t.String())),
    traitHashes: t.Optional(t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }))),
    parentNodeHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'A quick reference to presentation nodes that have this node as a child. Presentation nodes can be parented under multiple parents.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'This is the base class for all presentation system children. Presentation Nodes, Records, Collectibles, and Metrics.',
  },
)

export const DestinyDestinyPresentationNodeTypeSchema = t.UnionEnum([0, 1, 2, 3, 4, 5], {
  default: undefined,
})

export const DestinyDefinitionsPresentationDestinyScoredPresentationNodeBaseDefinitionSchema =
  t.Object({
    maxCategoryRecordScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    presentationNodeType: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    traitIds: t.Optional(t.Array(t.String())),
    traitHashes: t.Optional(t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }))),
    parentNodeHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'A quick reference to presentation nodes that have this node as a child. Presentation nodes can be parented under multiple parents.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  })

export const DestinyDefinitionsPresentationDestinyPresentationNodeChildEntrySchema = t.Object({
  presentationNodeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  nodeDisplayPriority: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Use this value to sort the presentation node children in ascending order.',
    }),
  ),
})

export const DestinyDefinitionsPresentationDestinyPresentationNodeCollectibleChildEntrySchema =
  t.Object({
    collectibleHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    nodeDisplayPriority: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'Use this value to sort the presentation node children in ascending order.',
      }),
    ),
  })

export const DestinyDefinitionsPresentationDestinyPresentationNodeRecordChildEntrySchema = t.Object(
  {
    recordHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    nodeDisplayPriority: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'Use this value to sort the presentation node children in ascending order.',
      }),
    ),
  },
)

export const DestinyDefinitionsPresentationDestinyPresentationNodeMetricChildEntrySchema = t.Object(
  {
    metricHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    nodeDisplayPriority: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'Use this value to sort the presentation node children in ascending order.',
      }),
    ),
  },
)

export const DestinyDefinitionsPresentationDestinyPresentationNodeCraftableChildEntrySchema =
  t.Object({
    craftableItemHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    nodeDisplayPriority: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'Use this value to sort the presentation node children in ascending order.',
      }),
    ),
  })

export const DestinyDefinitionsPresentationDestinyPresentationNodeChildrenBlockSchema = t.Object(
  {
    presentationNodes: t.Optional(
      t.Array(DestinyDefinitionsPresentationDestinyPresentationNodeChildEntrySchema),
    ),
    collectibles: t.Optional(
      t.Array(DestinyDefinitionsPresentationDestinyPresentationNodeCollectibleChildEntrySchema),
    ),
    records: t.Optional(
      t.Array(DestinyDefinitionsPresentationDestinyPresentationNodeRecordChildEntrySchema),
    ),
    metrics: t.Optional(
      t.Array(DestinyDefinitionsPresentationDestinyPresentationNodeMetricChildEntrySchema),
    ),
    craftables: t.Optional(
      t.Array(DestinyDefinitionsPresentationDestinyPresentationNodeCraftableChildEntrySchema),
    ),
  },
  {
    description:
      'As/if presentation nodes begin to host more entities as children, these lists will be added to. One list property exists per type of entity that can be treated as a child of this presentation node, and each holds the identifier of the entity and any associated information needed to display the UI for that entity (if anything)',
  },
)

export const DestinyDefinitionsPresentationDestinyPresentationNodeRequirementsBlockSchema =
  t.Object(
    {
      entitlementUnavailableMessage: t.Optional(
        t.String({
          description:
            "If this node is not accessible due to Entitlements (for instance, you don't own the required game expansion), this is the message to show.",
        }),
      ),
    },
    {
      description:
        "Presentation nodes can be restricted by various requirements. This defines the rules of those requirements, and the message(s) to be shown if these requirements aren't met.",
    },
  )

export const DestinyDefinitionsPresentationDestinyPresentationNodeDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    originalIcon: t.Optional(
      t.String({
        description: 'The original icon for this presentation node, before we futzed with it.',
      }),
    ),
    rootViewIcon: t.Optional(
      t.String({
        description:
          'Some presentation nodes are meant to be explicitly shown on the "root" or "entry" screens for the feature to which they are related. You should use this icon when showing them on such a view, if you have a similar "entry point" view in your UI. If you don\'t have a UI, then I guess it doesn\'t matter either way does it?',
      }),
    ),
    nodeType: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isSeasonal: t.Optional(
      t.Boolean({
        description:
          'Primarily for Guardian Ranks, this property if the contents of this node are tied to the current season. These nodes are shown with a different color for the in-game Guardian Ranks display.',
      }),
    ),
    scope: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Indicates whether this presentation node's state is determined on a per-character or on an account-wide basis.",
      }),
    ),
    objectiveHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If this presentation node shows a related objective (for instance, if it tracks the progress of its children), the objective being tracked is indicated here.',
        }),
        t.Null(),
      ]),
    ),
    completionRecordHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If this presentation node has an associated "Record" that you can accomplish for completing its children, this is the identifier of that Record.',
        }),
        t.Null(),
      ]),
    ),
    children: t.Optional(DestinyDefinitionsPresentationDestinyPresentationNodeChildrenBlockSchema),
    displayStyle: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "A hint for how to display this presentation node when it's shown in a list.",
      }),
    ),
    screenStyle: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "A hint for how to display this presentation node when it's shown in its own detail screen.",
      }),
    ),
    requirements: t.Optional(
      DestinyDefinitionsPresentationDestinyPresentationNodeRequirementsBlockSchema,
    ),
    disableChildSubscreenNavigation: t.Optional(
      t.Boolean({
        description:
          "If this presentation node has children, but the game doesn't let you inspect the details of those children, that is indicated here.",
      }),
    ),
    maxCategoryRecordScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    presentationNodeType: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    traitIds: t.Optional(t.Array(t.String())),
    traitHashes: t.Optional(t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }))),
    parentNodeHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'A quick reference to presentation nodes that have this node as a child. Presentation nodes can be parented under multiple parents.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'A PresentationNode is an entity that represents a logical grouping of other entities visually/organizationally.\r\nFor now, Presentation Nodes may contain the following... but it may be used for more in the future:\r\n- Collectibles - Records (Or, as the public will call them, "Triumphs." Don\'t ask me why we\'re overloading the term "Triumph", it still hurts me to think about it) - Metrics (aka Stat Trackers) - Other Presentation Nodes, allowing a tree of Presentation Nodes to be created\r\nPart of me wants to break these into conceptual definitions per entity being collected, but the possibility of these different types being mixed in the same UI and the possibility that it could actually be more useful to return the "bare metal" presentation node concept has resulted in me deciding against that for the time being.\r\nWe\'ll see if I come to regret this as well.',
  },
)

export const DestinyDestinyScopeSchema = t.UnionEnum([0, 1], {
  description:
    "There's a lot of places where we need to know scope on more than just a profile or character level. For everything else, there's this more generic sense of scope.",
  default: undefined,
})

export const DestinyDefinitionsPresentationDestinyPresentationNodeChildEntryBaseSchema = t.Object({
  nodeDisplayPriority: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Use this value to sort the presentation node children in ascending order.',
    }),
  ),
})

export const DestinyDefinitionsCollectiblesDestinyCollectibleAcquisitionBlockSchema = t.Object({
  acquireMaterialRequirementHash: t.Optional(
    t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
  ),
  acquireTimestampUnlockValueHash: t.Optional(
    t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
  ),
})

export const DestinyDefinitionsCollectiblesDestinyCollectibleStateBlockSchema = t.Object({
  obscuredOverrideItemHash: t.Optional(
    t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
  ),
  requirements: t.Optional(
    DestinyDefinitionsPresentationDestinyPresentationNodeRequirementsBlockSchema,
  ),
})

export const DestinyDefinitionsPresentationDestinyPresentationChildBlockSchema = t.Object({
  presentationNodeType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  parentPresentationNodeHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  ),
  displayStyle: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const DestinyDefinitionsCollectiblesDestinyCollectibleDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    scope: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Indicates whether the state of this Collectible is determined on a per-character or on an account-wide basis.',
      }),
    ),
    sourceString: t.Optional(
      t.String({
        description: 'A human readable string for a hint about how to acquire the item.',
      }),
    ),
    sourceHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "This is a hash identifier we are building on the BNet side in an attempt to let people group collectibles by similar sources.\r\nI can't promise that it's going to be 100% accurate, but if the designers were consistent in assigning the same source strings to items with the same sources, it *ought to* be. No promises though.\r\nThis hash also doesn't relate to an actual definition, just to note: we've got nothing useful other than the source string for this data.",
        }),
        t.Null(),
      ]),
    ),
    itemHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    acquisitionInfo: t.Optional(
      DestinyDefinitionsCollectiblesDestinyCollectibleAcquisitionBlockSchema,
    ),
    stateInfo: t.Optional(DestinyDefinitionsCollectiblesDestinyCollectibleStateBlockSchema),
    presentationInfo: t.Optional(DestinyDefinitionsPresentationDestinyPresentationChildBlockSchema),
    presentationNodeType: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    traitIds: t.Optional(t.Array(t.String())),
    traitHashes: t.Optional(t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }))),
    parentNodeHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'A quick reference to presentation nodes that have this node as a child. Presentation nodes can be parented under multiple parents.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  { description: 'Defines a' },
)

export const DestinyDefinitionsDestinyUnlockValueDefinitionSchema = t.Object(
  {
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'An Unlock Value is an internal integer value, stored on the server and used in a variety of ways, most frequently for the gating/requirement checks that the game performs across all of its main features. They can also be used as the storage data for mapped Progressions, Objectives, and other features that require storage of variable numeric values.',
  },
)

export const DestinyDestinyPresentationDisplayStyleSchema = t.UnionEnum(
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
  {
    description:
      'A hint for how the presentation node should be displayed when shown in a list. How you use this is your UI is up to you.',
    default: undefined,
  },
)

export const DestinyDefinitionsRecordsDestinyRecordTitleBlockSchema = t.Object({
  hasTitle: t.Optional(t.Boolean()),
  titlesByGender: t.Optional(t.Record(t.String(), t.String())),
  titlesByGenderHash: t.Optional(
    t.Record(t.String(), t.String(), {
      description: 'For those who prefer to use the definitions.',
    }),
  ),
  gildingTrackingRecordHash: t.Optional(
    t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
  ),
})

export const DestinyDefinitionsRecordsDestinyRecordCompletionBlockSchema = t.Object({
  partialCompletionObjectiveCountThreshold: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The number of objectives that must be completed before the objective is considered "complete"',
    }),
  ),
  ScoreValue: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  shouldFireToast: t.Optional(t.Boolean()),
  toastStyle: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const DestinyDefinitionsRecordsSchemaRecordStateBlockSchema = t.Object({
  featuredPriority: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  obscuredName: t.Optional(
    t.String({
      description:
        "A display name override to show when this record is 'obscured' instead of the default obscured display name.",
    }),
  ),
  obscuredDescription: t.Optional(
    t.String({
      description:
        "A display description override to show when this record is 'obscured' instead of the default obscured display description.",
    }),
  ),
})

export const DestinyDefinitionsRecordsDestinyRecordExpirationBlockSchema = t.Object(
  {
    hasExpiration: t.Optional(t.Boolean()),
    description: t.Optional(t.String()),
    icon: t.Optional(t.String()),
  },
  {
    description:
      'If this record has an expiration after which it cannot be earned, this is some information about that expiration.',
  },
)

export const DestinyDefinitionsRecordsDestinyRecordIntervalObjectiveSchema = t.Object({
  intervalObjectiveHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  intervalScoreValue: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const DestinyDefinitionsRecordsDestinyRecordIntervalRewardsSchema = t.Object({
  intervalRewardItems: t.Optional(t.Array(DestinyDestinyItemQuantitySchema)),
})

export const DestinyDefinitionsRecordsDestinyRecordIntervalBlockSchema = t.Object({
  intervalObjectives: t.Optional(
    t.Array(DestinyDefinitionsRecordsDestinyRecordIntervalObjectiveSchema),
  ),
  intervalRewards: t.Optional(t.Array(DestinyDefinitionsRecordsDestinyRecordIntervalRewardsSchema)),
  originalObjectiveArrayInsertionIndex: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const DestinyDefinitionsRecordsDestinyRecordDefinitionSchema = t.Object({
  displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
  scope: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "Indicates whether this Record's state is determined on a per-character or on an account-wide basis.",
    }),
  ),
  presentationInfo: t.Optional(DestinyDefinitionsPresentationDestinyPresentationChildBlockSchema),
  loreHash: t.Optional(
    t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
  ),
  objectiveHashes: t.Optional(t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }))),
  recordValueStyle: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  forTitleGilding: t.Optional(t.Boolean()),
  shouldShowLargeIcons: t.Optional(
    t.Boolean({ description: 'A hint to show a large icon for a reward' }),
  ),
  titleInfo: t.Optional(DestinyDefinitionsRecordsDestinyRecordTitleBlockSchema),
  completionInfo: t.Optional(DestinyDefinitionsRecordsDestinyRecordCompletionBlockSchema),
  stateInfo: t.Optional(DestinyDefinitionsRecordsSchemaRecordStateBlockSchema),
  requirements: t.Optional(
    DestinyDefinitionsPresentationDestinyPresentationNodeRequirementsBlockSchema,
  ),
  expirationInfo: t.Optional(DestinyDefinitionsRecordsDestinyRecordExpirationBlockSchema),
  intervalInfo: t.Optional(DestinyDefinitionsRecordsDestinyRecordIntervalBlockSchema),
  rewardItems: t.Optional(
    t.Array(DestinyDestinyItemQuantitySchema, {
      description:
        'If there is any publicly available information about rewards earned for achieving this record, this is the list of those items.\r\n However, note that some records intentionally have "hidden" rewards. These will not be returned in this list.',
    }),
  ),
  recordTypeName: t.Optional(
    t.String({
      description:
        'A display name for the type of record this is (Triumphs, Lore, Medals, Seasonal Challenge, etc.).',
    }),
  ),
  presentationNodeType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  traitIds: t.Optional(t.Array(t.String())),
  traitHashes: t.Optional(t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }))),
  parentNodeHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
      description:
        'A quick reference to presentation nodes that have this node as a child. Presentation nodes can be parented under multiple parents.',
    }),
  ),
  hash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    }),
  ),
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the entity as it was found in the investment tables.',
    }),
  ),
  redacted: t.Optional(
    t.Boolean({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    }),
  ),
})

export const DestinyDestinyRecordValueStyleSchema = t.UnionEnum([0, 1, 2, 3, 4], {
  default: undefined,
})

export const DestinyDestinyRecordToastStyleSchema = t.UnionEnum(
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
  { default: undefined },
)

export const DestinyDefinitionsLoreDestinyLoreDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    subtitle: t.Optional(t.String()),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'These are definitions for in-game "Lore," meant to be narrative enhancements of the game experience.\r\nDestinyInventoryItemDefinitions for interesting items point to these definitions, but nothing\'s stopping you from scraping all of these and doing something cool with them. If they end up having cool data.',
  },
)

export const DestinyDefinitionsMetricsDestinyMetricDefinitionSchema = t.Object({
  displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
  trackingObjectiveHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  lowerValueIsBetter: t.Optional(t.Boolean()),
  presentationNodeType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  traitIds: t.Optional(t.Array(t.String())),
  traitHashes: t.Optional(t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }))),
  parentNodeHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
      description:
        'A quick reference to presentation nodes that have this node as a child. Presentation nodes can be parented under multiple parents.',
    }),
  ),
  hash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    }),
  ),
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the entity as it was found in the investment tables.',
    }),
  ),
  redacted: t.Optional(
    t.Boolean({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    }),
  ),
})

export const DestinyDestinyPresentationScreenStyleSchema = t.UnionEnum([0, 1, 2], {
  description:
    'A hint for what screen should be shown when this presentation node is clicked into. How you use this is your UI is up to you.',
  default: undefined,
})

export const DestinyPlugUiStylesSchema = t.UnionEnum([0, 1], {
  description:
    'If the plug has a specific custom style, this enumeration will represent that style/those styles.',
  default: undefined,
})

export const DestinyPlugAvailabilityModeSchema = t.UnionEnum([0, 1, 2], {
  description:
    'This enum determines whether the plug is available to be inserted.\r\n- Normal means that all existing rules for plug insertion apply.\r\n- UnavailableIfSocketContainsMatchingPlugCategory means that the plug is only available if the socket does NOT match the plug category.\r\n- AvailableIfSocketContainsMatchingPlugCategory means that the plug is only available if the socket DOES match the plug category.\r\nFor category matching, use the plug\'s "plugCategoryIdentifier" property, comparing it to',
  default: undefined,
})

export const DestinyDestinyEnergyTypeSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6], {
  description:
    'Represents the socket energy types for Armor 2.0, Ghosts 2.0, and Stasis subclasses.',
  default: undefined,
})

export const DestinyDefinitionsEnergyTypesDestinyEnergyTypeDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    transparentIconPath: t.Optional(
      t.String({ description: 'A variant of the icon that is transparent and colorless.' }),
    ),
    showIcon: t.Optional(
      t.Boolean({
        description:
          "If TRUE, the game shows this Energy type's icon. Otherwise, it doesn't. Whether you show it or not is up to you.",
      }),
    ),
    enumValue: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "We have an enumeration for Energy types for quick reference. This is the current definition's Energy type enum value.",
      }),
    ),
    capacityStatHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If this Energy Type can be used for determining the Type of Energy that an item can consume, this is the hash for the DestinyInvestmentStatDefinition that represents the stat which holds the Capacity for that energy type. (Note that this is optional because "Any" is a valid cost, but not valid for Capacity - an Armor must have a specific Energy Type for determining the energy type that the Armor is restricted to use)',
        }),
        t.Null(),
      ]),
    ),
    costStatHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "If this Energy Type can be used as a cost to pay for socketing Armor 2.0 items, this is the hash for the DestinyInvestmentStatDefinition that stores the plug's raw cost.",
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'Represents types of Energy that can be used for costs and payments related to Armor 2.0 mods.',
  },
)

export const DestinySocketPlugSourcesSchema = t.UnionEnum([0, 1, 2, 4, 8], {
  description:
    'Indicates how a socket is populated, and where you should look for valid plug data.\r\n This is a flags enumeration/bitmask field, as you may have to look in multiple sources across multiple components for valid plugs.\r\n For instance, a socket could have plugs that are sourced from its own definition, as well as plugs that are sourced from Character-scoped AND profile-scoped Plug Sets. Only by combining plug data for every indicated source will you be able to know all of the plugs available for a socket.',
  default: undefined,
})

export const DestinyDefinitionsDestinyPlugItemCraftingUnlockRequirementSchema = t.Object({
  failureDescription: t.Optional(t.String()),
})

export const DestinyDefinitionsDestinyPlugItemCraftingRequirementsSchema = t.Object({
  unlockRequirements: t.Optional(
    t.Array(DestinyDefinitionsDestinyPlugItemCraftingUnlockRequirementSchema),
  ),
  requiredLevel: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "If the plug has a known level requirement, it'll be available here.",
      }),
      t.Null(),
    ]),
  ),
  materialRequirementHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  ),
})

export const DestinyDefinitionsDestinyItemSocketEntryPlugItemRandomizedDefinitionSchema = t.Object({
  craftingRequirements: t.Optional(DestinyDefinitionsDestinyPlugItemCraftingRequirementsSchema),
  currentlyCanRoll: t.Optional(
    t.Boolean({
      description:
        'Indicates if the plug can be rolled on the current version of the item. For example, older versions of weapons may have plug rolls that are no longer possible on the current versions.',
    }),
  ),
  plugItemHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The hash identifier of a DestinyInventoryItemDefinition representing the plug that can be inserted.',
    }),
  ),
})

export const DestinyDefinitionsSocketsDestinyPlugSetDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    reusablePlugItems: t.Optional(
      t.Array(DestinyDefinitionsDestinyItemSocketEntryPlugItemRandomizedDefinitionSchema, {
        description:
          'This is a list of pre-determined plugs that can be plugged into this socket, without the character having the plug in their inventory.\r\nIf this list is populated, you will not be allowed to plug an arbitrary item in the socket: you will only be able to choose from one of these reusable plugs.',
      }),
    ),
    isFakePlugSet: t.Optional(
      t.Boolean({
        description:
          'Mostly for our debugging or reporting bugs, BNet is making "fake" plug sets in a desperate effort to reduce socket sizes.\r\n If this is true, the plug set was generated by BNet: if it looks wrong, that\'s a good indicator that it\'s bungie.net that fucked this up.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'Sometimes, we have large sets of reusable plugs that are defined identically and thus can (and in some cases, are so large that they *must*) be shared across the places where they are used. These are the definitions for those reusable sets of plugs. \r\n See DestinyItemSocketEntryDefinition.plugSource and reusablePlugSetHash for the relationship between these reusable plug sets and the sockets that leverage them (for starters, Emotes).\r\n As of the release of Shadowkeep (Late 2019), these will begin to be sourced from game content directly - which means there will be many more of them, but it also means we may not get all data that we used to get for them.\r\n DisplayProperties, in particular, will no longer be guaranteed to contain valid information. We will make a best effort to guess what ought to be populated there where possible, but it will be invalid for many/most plug sets.',
  },
)

export const DestinyDefinitionsDestinyNodeActivationRequirementSchema = t.Object(
  {
    gridLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The Progression level on the Talent Grid required to activate this node.\r\nSee DestinyTalentGridDefinition.progressionHash for the related Progression, and read DestinyProgressionDefinition's documentation to learn more about Progressions.",
      }),
    ),
    materialRequirementHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          "The list of hash identifiers for material requirement sets: materials that are required for the node to be activated. See DestinyMaterialRequirementSetDefinition for more information about material requirements.\r\nIn this case, only a single DestinyMaterialRequirementSetDefinition will be chosen from this list, and we won't know which one will be chosen until an instance of the item is created.",
      }),
    ),
  },
  {
    description:
      "Talent nodes have requirements that must be met before they can be activated.\r\nThis describes the material costs, the Level of the Talent Grid's progression required, and other conditional information that limits whether a talent node can be activated.",
  },
)

export const DestinyDefinitionsDestinyTalentNodeStepGroupsSchema = t.Object(
  {
    weaponPerformance: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    impactEffects: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    guardianAttributes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    lightAbilities: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    damageTypes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  {
    description:
      'These properties are an attempt to categorize talent node steps by certain common properties. See the related enumerations for the type of properties being categorized.',
  },
)

export const DestinyDefinitionsDestinyNodeSocketReplaceResponseSchema = t.Object(
  {
    socketTypeHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The hash identifier of the socket type to find amidst the item's sockets (the item to which this talent grid is attached). See DestinyInventoryItemDefinition.sockets.socketEntries to find the socket type of sockets on the item in question.",
      }),
    ),
    plugItemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier of the plug item that will be inserted into the socket found.',
      }),
    ),
  },
  {
    description:
      'This is a bit of an odd duck. Apparently, if talent nodes steps have this data, the game will go through on step activation and alter the first Socket it finds on the item that has a type matching the given socket type, inserting the indicated plug item.',
  },
)

export const DestinyDefinitionsDestinyNodeStepDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    stepIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The index of this step in the list of Steps on the Talent Node.\r\nUnfortunately, this is the closest thing we have to an identifier for the Step: steps are not provided a content version agnostic identifier. This means that, when you are dealing with talent nodes, you will need to first ensure that you have the latest version of content.',
      }),
    ),
    nodeStepHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash of this node step. Unfortunately, while it can be used to uniquely identify the step within a node, it is also content version dependent and should not be relied on without ensuring you have the latest vesion of content.',
      }),
    ),
    interactionDescription: t.Optional(
      t.String({
        description:
          'If you can interact with this node in some way, this is the localized description of that interaction.',
      }),
    ),
    damageType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'An enum representing a damage type granted by activating this step, if any.',
      }),
    ),
    damageTypeHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "If the step provides a damage type, this will be the hash identifier used to look up the damage type's DestinyDamageTypeDefinition.",
        }),
        t.Null(),
      ]),
    ),
    activationRequirement: t.Optional(DestinyDefinitionsDestinyNodeActivationRequirementSchema),
    canActivateNextStep: t.Optional(
      t.Boolean({
        description:
          'There was a time when talent nodes could be activated multiple times, and the effects of subsequent Steps would be compounded on each other, essentially "upgrading" the node. We have moved away from this, but theoretically the capability still exists.\r\nI continue to return this in case it is used in the future: if true and this step is the current step in the node, you are allowed to activate the node a second time to receive the benefits of the next step in the node, which will then become the active step.',
      }),
    ),
    nextStepIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The stepIndex of the next step in the talent node, or -1 if this is the last step or if the next step to be chosen is random.\r\nThis doesn't really matter anymore unless canActivateNextStep begins to be used again.",
      }),
    ),
    isNextStepRandom: t.Optional(
      t.Boolean({
        description:
          "If true, the next step to be chosen is random, and if you're allowed to activate the next step. (if canActivateNextStep = true)",
      }),
    ),
    perkHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'The list of hash identifiers for Perks (DestinySandboxPerkDefinition) that are applied when this step is active. Perks provide a variety of benefits and modifications - examine DestinySandboxPerkDefinition to learn more.',
      }),
    ),
    startProgressionBarAtProgress: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'When the Talent Grid\'s progression reaches this value, the circular "progress bar" that surrounds the talent node should be shown.\r\nThis also indicates the lower bound of said progress bar, with the upper bound being the progress required to reach activationRequirement.gridLevel. (at some point I should precalculate the upper bound and put it in the definition to save people time)',
      }),
    ),
    statHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'When the step provides stat benefits on the item or character, this is the list of hash identifiers for stats (DestinyStatDefinition) that are provided.',
      }),
    ),
    affectsQuality: t.Optional(
      t.Boolean({
        description:
          "If this is true, the step affects the item's Quality in some way. See DestinyInventoryItemDefinition for more information about the meaning of Quality. I already made a joke about Zen and the Art of Motorcycle Maintenance elsewhere in the documentation, so I will avoid doing it again. Oops too late",
      }),
    ),
    stepGroups: t.Optional(DestinyDefinitionsDestinyTalentNodeStepGroupsSchema),
    affectsLevel: t.Optional(
      t.Boolean({
        description:
          'If true, this step can affect the level of the item. See DestinyInventoryItemDefintion for more information about item levels and their effect on stats.',
      }),
    ),
    socketReplacements: t.Optional(
      t.Array(DestinyDefinitionsDestinyNodeSocketReplaceResponseSchema, {
        description:
          'If this step is activated, this will be a list of information used to replace socket items with new Plugs. See DestinyInventoryItemDefinition for more information about sockets and plugs.',
      }),
    ),
  },
  {
    description:
      'This defines the properties of a "Talent Node Step". When you see a talent node in game, the actual visible properties that you see (its icon, description, the perks and stats it provides) are not provided by the Node itself, but rather by the currently active Step on the node.\r\nWhen a Talent Node is activated, the currently active step\'s benefits are conferred upon the item and character.\r\nThe currently active step on talent nodes are determined when an item is first instantiated. Sometimes it is random, sometimes it is more deterministic (particularly when a node has only a single step).\r\nNote that, when dealing with Talent Node Steps, you must ensure that you have the latest version of content. stepIndex and nodeStepHash - two ways of identifying the step within a node - are both content version dependent, and thus are subject to change between content updates.',
  },
)

export const DestinyDefinitionsDestinyTalentNodeDefinitionSchema = t.Object(
  {
    nodeIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The index into the DestinyTalentGridDefinition\'s "nodes" property where this node is located. Used to uniquely identify the node within the Talent Grid. Note that this is content version dependent: make sure you have the latest version of content before trying to use these properties.',
      }),
    ),
    nodeHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier for the node, which unfortunately is also content version dependent but can be (and ideally, should be) used instead of the nodeIndex to uniquely identify the node.\r\nThe two exist side-by-side for backcompat reasons due to the Great Talent Node Restructuring of Destiny 1, and I ran out of time to remove one of them and standardize on the other. Sorry!',
      }),
    ),
    row: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The visual "row" where the node should be shown in the UI. If negative, then the node is hidden.',
      }),
    ),
    column: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The visual "column" where the node should be shown in the UI. If negative, the node is hidden.',
      }),
    ),
    prerequisiteNodeIndexes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Indexes into the DestinyTalentGridDefinition.nodes property for any nodes that must be activated before this one is allowed to be activated.\r\nI would have liked to change this to hashes for Destiny 2, but we have run out of time.',
      }),
    ),
    binaryPairNodeIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'At one point, Talent Nodes supported the idea of "Binary Pairs": nodes that overlapped each other visually, and where activating one deactivated the other. They ended up not being used, mostly because Exclusive Sets are *almost* a superset of this concept, but the potential for it to be used still exists in theory.\r\nIf this is ever used, this will be the index into the DestinyTalentGridDefinition.nodes property for the node that is the binary pair match to this node. Activating one deactivates the other.',
      }),
    ),
    autoUnlocks: t.Optional(
      t.Boolean({
        description:
          "If true, this node will automatically unlock when the Talent Grid's level reaches the required level of the current step of this node.",
      }),
    ),
    lastStepRepeats: t.Optional(
      t.Boolean({
        description:
          "At one point, Nodes were going to be able to be activated multiple times, changing the current step and potentially piling on multiple effects from the previously activated steps. This property would indicate if the last step could be activated multiple times. \r\nThis is not currently used, but it isn't out of the question that this could end up being used again in a theoretical future.",
      }),
    ),
    isRandom: t.Optional(
      t.Boolean({
        description:
          "If this is true, the node's step is determined randomly rather than the first step being chosen.",
      }),
    ),
    randomActivationRequirement: t.Optional(
      DestinyDefinitionsDestinyNodeActivationRequirementSchema,
    ),
    isRandomRepurchasable: t.Optional(
      t.Boolean({
        description:
          'If this is true, the node can be "re-rolled" to acquire a different random current step. This is not used, but still exists for a theoretical future of talent grids.',
      }),
    ),
    steps: t.Optional(
      t.Array(DestinyDefinitionsDestinyNodeStepDefinitionSchema, {
        description:
          'At this point, "steps" have been obfuscated into conceptual entities, aggregating the underlying notions of "properties" and "true steps".\r\nIf you need to know a step as it truly exists - such as when recreating Node logic when processing Vendor data - you\'ll have to use the "realSteps" property below.',
      }),
    ),
    exclusiveWithNodeHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'The nodeHash values for nodes that are in an Exclusive Set with this node.\r\nSee DestinyTalentGridDefinition.exclusiveSets for more info about exclusive sets.\r\nAgain, note that these are nodeHashes and *not* nodeIndexes.',
      }),
    ),
    randomStartProgressionBarAtProgression: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "If the node's step is randomly selected, this is the amount of the Talent Grid's progression experience at which the progression bar for the node should be shown.",
      }),
    ),
    layoutIdentifier: t.Optional(
      t.String({
        description:
          'A string identifier for a custom visual layout to apply to this talent node. Unfortunately, we do not have any data for rendering these custom layouts. It will be up to you to interpret these strings and change your UI if you want to have custom UI matching these layouts.',
      }),
    ),
    groupHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'As of Destiny 2, nodes can exist as part of "Exclusive Groups". These differ from exclusive sets in that, within the group, many nodes can be activated. But the act of activating any node in the group will cause "opposing" nodes (nodes in groups that are not allowed to be activated at the same time as this group) to deactivate.\r\nSee DestinyTalentExclusiveGroup for more information on the details. This is an identifier for this node\'s group, if it is part of one.',
        }),
        t.Null(),
      ]),
    ),
    loreHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'Talent nodes can be associated with a piece of Lore, generally rendered in a tooltip. This is the hash identifier of the lore element to show, if there is one to be show.',
        }),
        t.Null(),
      ]),
    ),
    nodeStyleIdentifier: t.Optional(
      t.String({
        description:
          'Comes from the talent grid node style: this identifier should be used to determine how to render the node in the UI.',
      }),
    ),
    ignoreForCompletion: t.Optional(
      t.Boolean({
        description:
          'Comes from the talent grid node style: if true, then this node should be ignored for determining whether the grid is complete.',
      }),
    ),
  },
  {
    description:
      'Talent Grids on items have Nodes. These nodes have positions in the talent grid\'s UI, and contain "Steps" (DestinyTalentNodeStepDefinition), one of whom will be the "Current" step.\r\nThe Current Step determines the visual properties of the node, as well as what the node grants when it is activated.\r\nSee DestinyTalentGridDefinition for a more complete overview of how Talent Grids work, and how they are used in Destiny 2 (and how they were used in Destiny 1).',
  },
)

export const DestinyDefinitionsDestinyTalentNodeExclusiveSetDefinitionSchema = t.Object(
  {
    nodeIndexes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          "The list of node indexes for the exclusive set. Historically, these were indexes. I would have liked to replace this with nodeHashes for consistency, but it's way too late for that. (9:09 PM, he's right!)",
      }),
    ),
  },
  {
    description:
      'The list of indexes into the Talent Grid\'s "nodes" property for nodes in this exclusive set. (See DestinyTalentNodeDefinition.nodeIndex)',
  },
)

export const DestinyDefinitionsDestinyTalentExclusiveGroupSchema = t.Object(
  {
    groupHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The identifier for this exclusive group. Only guaranteed unique within the talent grid, not globally.',
      }),
    ),
    loreHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If this group has an associated piece of lore to show next to it, this will be the identifier for that DestinyLoreDefinition.',
        }),
        t.Null(),
      ]),
    ),
    nodeHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'A quick reference of the talent nodes that are part of this group, by their Talent Node hashes. (See DestinyTalentNodeDefinition.nodeHash)',
      }),
    ),
    opposingGroupHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'A quick reference of Groups whose nodes will be deactivated if any node in this group is activated.',
      }),
    ),
    opposingNodeHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'A quick reference of Nodes that will be deactivated if any node in this group is activated, by their Talent Node hashes. (See DestinyTalentNodeDefinition.nodeHash)',
      }),
    ),
  },
  {
    description:
      'As of Destiny 2, nodes can exist as part of "Exclusive Groups". These differ from exclusive sets in that, within the group, many nodes can be activated. But the act of activating any node in the group will cause "opposing" nodes (nodes in groups that are not allowed to be activated at the same time as this group) to deactivate.',
  },
)

export const DestinyDefinitionsDestinyTalentNodeCategorySchema = t.Object(
  {
    identifier: t.Optional(
      t.String({
        description:
          "Mostly just for debug purposes, but if you find it useful you can have it. This is BNet's manually created identifier for this category.",
      }),
    ),
    isLoreDriven: t.Optional(
      t.Boolean({
        description:
          'If true, we found the localized content in a related DestinyLoreDefinition instead of local BNet localization files. This is mostly for ease of my own future investigations.',
      }),
    ),
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    nodeHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'The set of all hash identifiers for Talent Nodes (DestinyTalentNodeDefinition) in this Talent Grid that are part of this Category.',
      }),
    ),
  },
  {
    description:
      'An artificial construct provided by Bungie.Net, where we attempt to group talent nodes by functionality.\r\nThis is a single set of references to Talent Nodes that share a common trait or purpose.',
  },
)

export const DestinyDefinitionsDestinyTalentGridDefinitionSchema = t.Object(
  {
    maxGridLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum possible level of the Talent Grid: at this level, any nodes are allowed to be activated.',
      }),
    ),
    gridLevelPerColumn: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The meaning of this has been lost in the sands of time: it still exists as a property, but appears to be unused in the modern UI of talent grids. It used to imply that each visual "column" of talent nodes required identical progression levels in order to be activated. Returning this value in case it is still useful to someone? Perhaps it\'s just a bit of interesting history.',
      }),
    ),
    progressionHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The hash identifier of the Progression (DestinyProgressionDefinition) that drives whether and when Talent Nodes can be activated on the Grid. Items will have instances of this Progression, and will gain experience that will eventually cause the grid to increase in level. As the grid's level increases, it will cross the threshold where nodes can be activated. See DestinyTalentGridStepDefinition's activation requirements for more information.",
      }),
    ),
    nodes: t.Optional(
      t.Array(DestinyDefinitionsDestinyTalentNodeDefinitionSchema, {
        description:
          'The list of Talent Nodes on the Grid (recall that Nodes themselves are really just locations in the UI to show whatever their current Step is. You will only know the current step for a node by retrieving instanced data through platform calls to the API that return DestinyItemTalentGridComponent).',
      }),
    ),
    exclusiveSets: t.Optional(
      t.Array(DestinyDefinitionsDestinyTalentNodeExclusiveSetDefinitionSchema, {
        description:
          'Talent Nodes can exist in "exclusive sets": these are sets of nodes in which only a single node in the set can be activated at any given time. Activating a node in this set will automatically deactivate the other nodes in the set (referred to as a "Swap").\r\nIf a node in the exclusive set has already been activated, the game will not charge you materials to activate another node in the set, even if you have never activated it before, because you already paid the cost to activate one node in the set.\r\nNot to be confused with Exclusive Groups. (how the heck do we NOT get confused by that? Jeez) See the groups property for information about that only-tangentially-related concept.',
      }),
    ),
    independentNodeIndexes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'This is a quick reference to the indexes of nodes that are not part of exclusive sets. Handy for knowing which talent nodes can only be activated directly, rather than via swapping.',
      }),
    ),
    groups: t.Optional(
      t.Record(t.String(), DestinyDefinitionsDestinyTalentExclusiveGroupSchema, {
        description:
          'Talent Nodes can have "Exclusive Groups". These are not to be confused with Exclusive Sets (see exclusiveSets property).\r\nLook at the definition of DestinyTalentExclusiveGroup for more information and how they work. These groups are keyed by the "groupHash" from DestinyTalentExclusiveGroup.',
      }),
    ),
    nodeCategories: t.Optional(
      t.Array(DestinyDefinitionsDestinyTalentNodeCategorySchema, {
        description:
          'BNet wants to show talent nodes grouped by similar purpose with localized titles. This is the ordered list of those categories: if you want to show nodes by category, you can iterate over this list, render the displayProperties for the category as the title, and then iterate over the talent nodes referenced by the category to show the related nodes.\r\nNote that this is different from Exclusive Groups or Sets, because these categories also incorporate "Independent" nodes that belong to neither sets nor groups. These are purely for visual grouping of nodes rather than functional grouping.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'The time has unfortunately come to talk about Talent Grids.\r\nTalent Grids are the most complex and unintuitive part of the Destiny Definition data. Grab a cup of coffee before we begin, I can wait.\r\nTalent Grids were the primary way that items could be customized in Destiny 1. In Destiny 2, for now, talent grids have become exclusively used by Subclass/Build items: but the system is still in place for it to be used by items should the direction change back toward talent grids.\r\nTalent Grids have Nodes: the visual circles on the talent grid detail screen that have icons and can be activated if you meet certain requirements and pay costs. The actual visual data and effects, however, are driven by the "Steps" on Talent Nodes. Any given node will have 1:M of these steps, and the specific step that will be considered the "current" step (and thus the dictator of all benefits, visual state, and activation requirements on the Node) will almost always not be determined until an instance of the item is created. This is how, in Destiny 1, items were able to have such a wide variety of what users saw as "Perks": they were actually Talent Grids with nodes that had a wide variety of Steps, randomly chosen at the time of item creation.\r\nNow that Talent Grids are used exclusively by subclasses and builds, all of the properties within still apply: but there are additional visual elements on the Subclass/Build screens that are superimposed on top of the talent nodes. Unfortunately, BNet doesn\'t have this data: if you want to build a subclass screen, you will have to provide your own "decorative" assets, such as the visual connectors between nodes and the fancy colored-fire-bathed character standing behind the nodes.\r\nDestinyInventoryItem.talentGrid.talentGridHash defines an item\'s linked Talent Grid, which brings you to this definition that contains enough satic data about talent grids to make your head spin. These *must* be combined with instanced data - found when live data returns DestinyItemTalentGridComponent - in order to derive meaning. The instanced data will reference nodes and steps within these definitions, which you will then have to look up in the definition and combine with the instanced data to give the user the visual representation of their item\'s talent grid.',
  },
)

export const DestinyDefinitionsDestinyTalentNodeStepWeaponPerformancesSchema = t.UnionEnum(
  [0, 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096, 8191],
  { default: undefined },
)

export const DestinyDefinitionsDestinyTalentNodeStepImpactEffectsSchema = t.UnionEnum(
  [0, 1, 2, 4, 8, 16, 32, 63],
  { default: undefined },
)

export const DestinyDefinitionsDestinyTalentNodeStepGuardianAttributesSchema = t.UnionEnum(
  [0, 1, 2, 4, 8, 16, 32, 64, 128, 255],
  { default: undefined },
)

export const DestinyDefinitionsDestinyTalentNodeStepLightAbilitiesSchema = t.UnionEnum(
  [0, 1, 2, 4, 8, 16, 32, 63],
  { default: undefined },
)

export const DestinyDefinitionsDestinyTalentNodeStepDamageTypesSchema = t.UnionEnum(
  [0, 1, 2, 4, 8, 15],
  { default: undefined },
)

export const DestinyItemPerkVisibilitySchema = t.UnionEnum([0, 1, 2], {
  description:
    'Indicates how a perk should be shown, or if it should be, in the game UI. Maybe useful for those of you trying to filter out internal-use-only perks (or for those of you trying to figure out what they do!)',
  default: undefined,
})

export const DestinySpecialItemTypeSchema = t.UnionEnum([0, 1, 8, 9, 23, 24, 25, 27, 29], {
  description:
    'As you run into items that need to be classified for Milestone purposes in ways that we cannot infer via direct data, add a new classification here and use a string constant to represent it in the local item config file.\r\nNOTE: This is not all of the item types available, and some of these are holdovers from Destiny 1 that may or may not still exist.',
  default: undefined,
})

export const DestinyDestinyItemTypeSchema = t.UnionEnum(
  [
    0, 1, 2, 3, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28,
    29, 30,
  ],
  {
    description:
      'An enumeration that indicates the high-level "type" of the item, attempting to iron out the context specific differences for specific instances of an entity. For instance, though a weapon may be of various weapon "Types", in DestinyItemType they are all classified as "Weapon". This allows for better filtering on a higher level of abstraction for the concept of types.\r\n This enum is provided for historical compatibility with Destiny 1, but an ideal alternative is to use DestinyItemCategoryDefinitions and the DestinyItemDefinition.itemCategories property instead. Item Categories allow for arbitrary hierarchies of specificity, and for items to belong to multiple categories across multiple hierarchies simultaneously. For this enum, we pick a single type as a "best guess" fit.\r\n NOTE: This is not all of the item types available, and some of these are holdovers from Destiny 1 that may or may not still exist.\r\n I keep updating these because they\'re so damn convenient. I guess I shouldn\'t fight it.',
    default: undefined,
  },
)

export const DestinyDestinyBreakerTypeSchema = t.UnionEnum([0, 1, 2, 3], {
  description:
    'A plug can optionally have a "Breaker Type": a special ability that can affect units in unique ways. Activating this plug can grant one of these types.',
  default: undefined,
})

export const DestinyDefinitionsDestinyItemCategoryDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    visible: t.Optional(
      t.Boolean({
        description:
          "If True, this category should be visible in UI. Sometimes we make categories that we don't think are interesting externally. It's up to you if you want to skip on showing them.",
      }),
    ),
    deprecated: t.Optional(
      t.Boolean({
        description:
          'If True, this category has been deprecated: it may have no items left, or there may be only legacy items that remain in it which are no longer relevant to the game.',
      }),
    ),
    shortTitle: t.Optional(
      t.String({
        description:
          "A shortened version of the title. The reason why we have this is because the Armory in German had titles that were too long to display in our UI, so these were localized abbreviated versions of those categories. The property still exists today, even though the Armory doesn't exist for D2... yet.",
      }),
    ),
    itemTypeRegex: t.Optional(
      t.String({
        description:
          'The janky regular expression we used against the item type to try and discern whether the item belongs to this category.',
      }),
    ),
    grantDestinyBreakerType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If the item in question has this category, it also should have this breaker type.',
      }),
    ),
    plugCategoryIdentifier: t.Optional(
      t.String({
        description:
          'If the item is a plug, this is the identifier we expect to find associated with it if it is in this category.',
      }),
    ),
    itemTypeRegexNot: t.Optional(
      t.String({
        description:
          'If the item type matches this janky regex, it does *not* belong to this category.',
      }),
    ),
    originBucketIdentifier: t.Optional(
      t.String({
        description: 'If the item belongs to this bucket, it does belong to this category.',
      }),
    ),
    grantDestinyItemType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "If an item belongs to this category, it will also receive this item type. This is now how DestinyItemType is populated for items: it used to be an even jankier process, but that's a story that requires more alcohol.",
      }),
    ),
    grantDestinySubType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "If an item belongs to this category, it will also receive this subtype enum value.\r\nI know what you're thinking - what if it belongs to multiple categories that provide sub-types?\r\nThe last one processed wins, as is the case with all of these \"grant\" enums. Now you can see one reason why we moved away from these enums... but they're so convenient when they work, aren't they?",
      }),
    ),
    grantDestinyClass: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If an item belongs to this category, it will also get this class restriction enum value.\r\nSee the other "grant"-prefixed properties on this definition for my color commentary.',
      }),
    ),
    traitId: t.Optional(
      t.String({
        description: 'The traitId that can be found on items that belong to this category.',
      }),
    ),
    groupedCategoryHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'If this category is a "parent" category of other categories, those children will have their hashes listed in rendering order here, and can be looked up using these hashes against DestinyItemCategoryDefinition.\r\nIn this way, you can build up a visual hierarchy of item categories. That\'s what we did, and you can do it too. I believe in you. Yes, you, Carl.\r\n(I hope someone named Carl reads this someday)',
      }),
    ),
    parentCategoryHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'All item category hashes of "parent" categories: categories that contain this as a child through the hierarchy of groupedCategoryHashes. It\'s a bit redundant, but having this child-centric list speeds up some calculations.',
      }),
    ),
    groupCategoryOnly: t.Optional(
      t.Boolean({
        description:
          'If true, this category is only used for grouping, and should not be evaluated with its own checks. Rather, the item only has this category if it has one of its child categories.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      "In an attempt to categorize items by type, usage, and other interesting properties, we created DestinyItemCategoryDefinition: information about types that is assembled using a set of heuristics that examine the properties of an item such as what inventory bucket it's in, its item type name, and whether it has or is missing certain blocks of data.\r\nThis heuristic is imperfect, however. If you find an item miscategorized, let us know on the Bungie API forums!\r\nWe then populate all of the categories that we think an item belongs to in its DestinyInventoryItemDefinition.itemCategoryHashes property. You can use that to provide your own custom item filtering, sorting, aggregating... go nuts on it! And let us know if you see more categories that you wish would be added!",
  },
)

export const DestinyDefinitionsBreakerTypesDestinyBreakerTypeDefinitionSchema = t.Object({
  displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
  enumValue: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "We have an enumeration for Breaker types for quick reference. This is the current definition's breaker type enum value.",
    }),
  ),
  hash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    }),
  ),
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the entity as it was found in the investment tables.',
    }),
  ),
  redacted: t.Optional(
    t.Boolean({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    }),
  ),
})

export const DestinyDefinitionsSeasonsDestinySeasonPassReferenceSchema = t.Object(
  {
    seasonPassHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The Season Pass Hash',
      }),
    ),
    seasonPassStartDate: t.Optional(
      t.Union([t.Date({ description: 'The Season Pass Start Date' }), t.Null()]),
    ),
    seasonPassEndDate: t.Optional(
      t.Union([t.Date({ description: 'The Season Pass End Date' }), t.Null()]),
    ),
  },
  { description: 'Defines the hash, unlock flag and start time of season passes' },
)

export const DestinyDefinitionsSeasonsDestinySeasonActDefinitionSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'The name of the Act.' })),
    startTime: t.Optional(t.Date({ description: 'The start time of the Act.' })),
    rankCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of ranks included in the Act.',
      }),
    ),
  },
  { description: 'Defines the name, start time and ranks included in an Act of an Episode.' },
)

export const DestinyDefinitionsSeasonsDestinySeasonPreviewImageDefinitionSchema = t.Object(
  {
    thumbnailImage: t.Optional(
      t.String({
        description: 'A thumbnail icon path to preview seasonal content, probably 480x270.',
      }),
    ),
    highResImage: t.Optional(
      t.String({ description: 'An optional path to a high-resolution image, probably 1920x1080.' }),
    ),
  },
  {
    description:
      'Defines the thumbnail icon, high-res image, and video link for promotional images',
  },
)

export const DestinyDefinitionsSeasonsDestinySeasonPreviewDefinitionSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'A localized description of the season.' })),
    linkPath: t.Optional(
      t.String({
        description:
          'A relative path to learn more about the season. Web browsers should be automatically redirected to the user\'s Bungie.net locale. For example: "/SeasonOfTheChosen" will redirect to "/7/en/Seasons/SeasonOfTheChosen" for English users.',
      }),
    ),
    videoLink: t.Optional(
      t.String({ description: 'An optional link to a localized video, probably YouTube.' }),
    ),
    images: t.Optional(
      t.Array(DestinyDefinitionsSeasonsDestinySeasonPreviewImageDefinitionSchema, {
        description:
          'A list of images to preview the seasonal content. Should have at least three to show.',
      }),
    ),
  },
  { description: 'Defines the promotional text, images, and links to preview this season.' },
)

export const DestinyDefinitionsSeasonsDestinySeasonDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    backgroundImagePath: t.Optional(t.String()),
    seasonNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    startDate: t.Optional(t.Union([t.Date(), t.Null()])),
    endDate: t.Optional(t.Union([t.Date(), t.Null()])),
    seasonPassHash: t.Optional(
      t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
    ),
    seasonPassList: t.Optional(t.Array(DestinyDefinitionsSeasonsDestinySeasonPassReferenceSchema)),
    seasonPassProgressionHash: t.Optional(
      t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
    ),
    artifactItemHash: t.Optional(
      t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
    ),
    sealPresentationNodeHash: t.Optional(
      t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
    ),
    acts: t.Optional(
      t.Array(DestinyDefinitionsSeasonsDestinySeasonActDefinitionSchema, {
        description: 'A list of Acts for the Episode',
      }),
    ),
    seasonalChallengesPresentationNodeHash: t.Optional(
      t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
    ),
    preview: t.Optional(DestinyDefinitionsSeasonsDestinySeasonPreviewDefinitionSchema),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'Defines a canonical "Season" of Destiny: a range of a few months where the game highlights certain challenges, provides new loot, has new Clan-related rewards and celebrates various seasonal events.',
  },
)

export const DestinyDefinitionsSeasonsDestinySeasonPassImagesSchema = t.Object({
  iconImagePath: t.Optional(t.String()),
  themeBackgroundImagePath: t.Optional(t.String()),
})

export const DestinyDefinitionsSeasonsDestinySeasonPassDefinitionSchema = t.Object({
  displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
  rewardProgressionHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'This is the progression definition related to the progression for the initial levels 1-100 that provide item rewards for the Season pass. Further experience after you reach the limit is provided in the "Prestige" progression referred to by prestigeProgressionHash.',
    }),
  ),
  prestigeProgressionHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        "I know what you're thinking, but I promise we're not going to duplicate and drown you. Instead, we're giving you sweet, sweet power bonuses.\r\n Prestige progression is further progression that you can make on the Season pass after you gain max ranks, that will ultimately increase your power/light level over the theoretical limit.",
    }),
  ),
  linkRedirectPath: t.Optional(t.String()),
  color: t.Optional(DestinyMiscDestinyColorSchema),
  images: t.Optional(DestinyDefinitionsSeasonsDestinySeasonPassImagesSchema),
  hash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    }),
  ),
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the entity as it was found in the investment tables.',
    }),
  ),
  redacted: t.Optional(
    t.Boolean({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    }),
  ),
})

export const DestinyDestinyProgressionRewardItemAcquisitionBehaviorSchema = t.UnionEnum([0, 1], {
  description:
    'Represents the different kinds of acquisition behavior for progression reward items.',
  default: undefined,
})

export const GroupsV2GroupUserBaseSchema = t.Object({
  groupId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  destinyUserInfo: t.Optional(GroupsV2GroupUserInfoCardSchema),
  bungieNetUserInfo: t.Optional(UserUserInfoCardSchema),
  joinDate: t.Optional(t.Date()),
})

export const GroupsV2GroupAllianceStatusSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const GroupsV2GroupPotentialMemberStatusSchema = t.UnionEnum([0, 1, 2], {
  default: undefined,
})

export const ForumForumRecruitmentIntensityLabelSchema = t.UnionEnum([0, 1, 2], {
  default: undefined,
})

export const ForumForumRecruitmentToneLabelSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const ForumForumPostSortEnumSchema = t.UnionEnum([0, 1], { default: undefined })

export const ConfigGroupThemeSchema = t.Object({
  name: t.Optional(t.String()),
  folder: t.Optional(t.String()),
  description: t.Optional(t.String()),
})

export const GroupsV2GroupDateRangeSchema = t.UnionEnum([0, 1, 2, 3, 4], { default: undefined })

export const GroupsV2GroupV2CardSchema = t.Object(
  {
    groupId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
    groupType: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    creationDate: t.Optional(t.Date()),
    about: t.Optional(t.String()),
    motto: t.Optional(t.String()),
    memberCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    locale: t.Optional(t.String()),
    membershipOption: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    capabilities: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    remoteGroupId: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    clanInfo: t.Optional(GroupsV2GroupV2ClanInfoSchema),
    avatarPath: t.Optional(t.String()),
    theme: t.Optional(t.String()),
  },
  {
    description:
      'A small infocard of group information, usually used for when a list of groups are returned',
  },
)

export const SearchResultOfGroupV2CardSchema = t.Object({
  results: t.Optional(t.Array(GroupsV2GroupV2CardSchema)),
  totalResults: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  hasMore: t.Optional(t.Boolean()),
  query: t.Optional(QueriesPagedQuerySchema),
  replacementContinuationToken: t.Optional(t.String()),
  useTotalResults: t.Optional(
    t.Boolean({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    }),
  ),
})

export const GroupsV2GroupSearchResponseSchema = t.Object({
  results: t.Optional(t.Array(GroupsV2GroupV2CardSchema)),
  totalResults: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  hasMore: t.Optional(t.Boolean()),
  query: t.Optional(QueriesPagedQuerySchema),
  replacementContinuationToken: t.Optional(t.String()),
  useTotalResults: t.Optional(
    t.Boolean({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    }),
  ),
})

export const GroupsV2GroupQuerySchema = t.Object(
  {
    name: t.Optional(t.String()),
    groupType: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    creationDate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sortBy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    groupMemberCountFilter: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    localeFilter: t.Optional(t.String()),
    tagText: t.Optional(t.String()),
    itemsPerPage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    currentPage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    requestContinuationToken: t.Optional(t.String()),
  },
  {
    description:
      'NOTE: GroupQuery, as of Destiny 2, has essentially two totally different and incompatible "modes".\r\nIf you are querying for a group, you can pass any of the properties below.\r\nIf you are querying for a Clan, you MUST NOT pass any of the following properties (they must be null or undefined in your request, not just empty string/default values):\r\n- groupMemberCountFilter - localeFilter - tagText\r\nIf you pass these, you will get a useless InvalidParameters error.',
  },
)

export const GroupsV2GroupSortBySchema = t.UnionEnum([0, 1, 2, 3], { default: undefined })

export const GroupsV2GroupMemberCountFilterSchema = t.UnionEnum([0, 1, 2, 3], {
  default: undefined,
})

export const GroupsV2GroupNameSearchRequestSchema = t.Object({
  groupName: t.Optional(t.String()),
  groupType: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const GroupsV2GroupOptionalConversationSchema = t.Object({
  groupId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  conversationId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  chatEnabled: t.Optional(t.Boolean()),
  chatName: t.Optional(t.String()),
  chatSecurity: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const GroupsV2GroupEditActionSchema = t.Object({
  name: t.Optional(t.String()),
  about: t.Optional(t.String()),
  motto: t.Optional(t.String()),
  theme: t.Optional(t.String()),
  avatarImageIndex: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  tags: t.Optional(t.String()),
  isPublic: t.Optional(t.Union([t.Boolean(), t.Null()])),
  membershipOption: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  isPublicTopicAdminOnly: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allowChat: t.Optional(t.Union([t.Boolean(), t.Null()])),
  chatSecurity: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  callsign: t.Optional(t.String()),
  locale: t.Optional(t.String()),
  homepage: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  enableInvitationMessagingForAdmins: t.Optional(t.Union([t.Boolean(), t.Null()])),
  defaultPublicity: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
})

export const GroupsV2GroupOptionsEditActionSchema = t.Object({
  InvitePermissionOverride: t.Optional(
    t.Union([
      t.Boolean({
        description:
          "Minimum Member Level allowed to invite new members to group\r\nAlways Allowed: Founder, Acting Founder\r\nTrue means admins have this power, false means they don't\r\nDefault is false for clans, true for groups.",
      }),
      t.Null(),
    ]),
  ),
  UpdateCulturePermissionOverride: t.Optional(
    t.Union([
      t.Boolean({
        description:
          "Minimum Member Level allowed to update group culture\r\nAlways Allowed: Founder, Acting Founder\r\nTrue means admins have this power, false means they don't\r\nDefault is false for clans, true for groups.",
      }),
      t.Null(),
    ]),
  ),
  HostGuidedGamePermissionOverride: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Minimum Member Level allowed to host guided games\r\nAlways Allowed: Founder, Acting Founder, Admin\r\nAllowed Overrides: None, Member, Beginner\r\nDefault is Member for clans, None for groups, although this means nothing for groups.',
      }),
      t.Null(),
    ]),
  ),
  UpdateBannerPermissionOverride: t.Optional(
    t.Union([
      t.Boolean({
        description:
          "Minimum Member Level allowed to update banner\r\nAlways Allowed: Founder, Acting Founder\r\nTrue means admins have this power, false means they don't\r\nDefault is false for clans, true for groups.",
      }),
      t.Null(),
    ]),
  ),
  JoinLevel: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Level to join a member at when accepting an invite, application, or joining an open clan\r\nDefault is Beginner.',
      }),
      t.Null(),
    ]),
  ),
})

export const GroupsV2GroupOptionalConversationAddRequestSchema = t.Object({
  chatName: t.Optional(t.String()),
  chatSecurity: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const GroupsV2GroupOptionalConversationEditRequestSchema = t.Object({
  chatEnabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
  chatName: t.Optional(t.String()),
  chatSecurity: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
})

export const SearchResultOfGroupMemberSchema = t.Object({
  results: t.Optional(t.Array(GroupsV2GroupMemberSchema)),
  totalResults: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  hasMore: t.Optional(t.Boolean()),
  query: t.Optional(QueriesPagedQuerySchema),
  replacementContinuationToken: t.Optional(t.String()),
  useTotalResults: t.Optional(
    t.Boolean({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    }),
  ),
})

export const GroupsV2GroupMemberLeaveResultSchema = t.Object({
  group: t.Optional(GroupsV2GroupV2Schema),
  groupDeleted: t.Optional(t.Boolean()),
})

export const GroupsV2GroupBanRequestSchema = t.Object({
  comment: t.Optional(t.String()),
  length: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const IgnoresIgnoreLengthSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], {
  default: undefined,
})

export const GroupsV2GroupBanSchema = t.Object({
  groupId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lastModifiedBy: t.Optional(UserUserInfoCardSchema),
  createdBy: t.Optional(UserUserInfoCardSchema),
  dateBanned: t.Optional(t.Date()),
  dateExpires: t.Optional(t.Date()),
  comment: t.Optional(t.String()),
  bungieNetUserInfo: t.Optional(UserUserInfoCardSchema),
  destinyUserInfo: t.Optional(GroupsV2GroupUserInfoCardSchema),
})

export const SearchResultOfGroupBanSchema = t.Object({
  results: t.Optional(t.Array(GroupsV2GroupBanSchema)),
  totalResults: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  hasMore: t.Optional(t.Boolean()),
  query: t.Optional(QueriesPagedQuerySchema),
  replacementContinuationToken: t.Optional(t.String()),
  useTotalResults: t.Optional(
    t.Boolean({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    }),
  ),
})

export const GroupsV2GroupEditHistorySchema = t.Object({
  groupId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  nameEditors: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  about: t.Optional(t.String()),
  aboutEditors: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  motto: t.Optional(t.String()),
  mottoEditors: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  clanCallsign: t.Optional(t.String()),
  clanCallsignEditors: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  editDate: t.Optional(t.Union([t.Date(), t.Null()])),
  groupEditors: t.Optional(t.Array(UserUserInfoCardSchema)),
})

export const SearchResultOfGroupEditHistorySchema = t.Object({
  results: t.Optional(t.Array(GroupsV2GroupEditHistorySchema)),
  totalResults: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  hasMore: t.Optional(t.Boolean()),
  query: t.Optional(QueriesPagedQuerySchema),
  replacementContinuationToken: t.Optional(t.String()),
  useTotalResults: t.Optional(
    t.Boolean({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    }),
  ),
})

export const GroupsV2GroupMemberApplicationSchema = t.Object({
  groupId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  creationDate: t.Optional(t.Date()),
  resolveState: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  resolveDate: t.Optional(t.Union([t.Date(), t.Null()])),
  resolvedByMembershipId: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  requestMessage: t.Optional(t.String()),
  resolveMessage: t.Optional(t.String()),
  destinyUserInfo: t.Optional(GroupsV2GroupUserInfoCardSchema),
  bungieNetUserInfo: t.Optional(UserUserInfoCardSchema),
})

export const GroupsV2GroupApplicationResolveStateSchema = t.UnionEnum([0, 1, 2, 3], {
  default: undefined,
})

export const SearchResultOfGroupMemberApplicationSchema = t.Object({
  results: t.Optional(t.Array(GroupsV2GroupMemberApplicationSchema)),
  totalResults: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  hasMore: t.Optional(t.Boolean()),
  query: t.Optional(QueriesPagedQuerySchema),
  replacementContinuationToken: t.Optional(t.String()),
  useTotalResults: t.Optional(
    t.Boolean({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    }),
  ),
})

export const EntitiesEntityActionResultSchema = t.Object({
  entityId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  result: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ExceptionsPlatformErrorCodesSchema = t.UnionEnum(
  [
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
    26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49,
    50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100,
    101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 115, 116, 117, 118, 119, 120,
    121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139,
    140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 158,
    159, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177,
    178, 179, 180, 181, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214,
    215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233,
    234, 235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 300, 301, 302,
    303, 304, 305, 306, 307, 308, 309, 310, 311, 312, 313, 314, 400, 500, 501, 502, 503, 504, 505,
    506, 507, 508, 509, 510, 511, 512, 513, 514, 515, 516, 517, 518, 519, 520, 521, 522, 523, 524,
    525, 526, 527, 528, 529, 530, 531, 532, 533, 534, 535, 536, 537, 538, 539, 540, 541, 542, 543,
    544, 555, 556, 557, 558, 559, 560, 561, 562, 563, 564, 565, 566, 567, 568, 569, 570, 571, 572,
    573, 574, 575, 576, 577, 578, 579, 580, 581, 582, 583, 584, 585, 586, 587, 588, 589, 590, 591,
    592, 593, 594, 595, 596, 601, 602, 603, 604, 605, 606, 607, 608, 609, 610, 611, 612, 613, 614,
    615, 616, 617, 618, 619, 620, 621, 622, 623, 624, 625, 626, 627, 628, 629, 630, 631, 632, 633,
    634, 635, 636, 637, 638, 639, 641, 642, 643, 644, 646, 647, 648, 649, 650, 651, 652, 653, 654,
    655, 656, 657, 658, 659, 660, 661, 662, 663, 664, 665, 666, 667, 668, 669, 670, 671, 672, 673,
    674, 675, 676, 677, 678, 679, 680, 681, 682, 683, 684, 685, 686, 687, 688, 689, 690, 691, 692,
    693, 694, 695, 696, 697, 698, 699, 701, 702, 703, 704, 705, 706, 707, 750, 751, 752, 753, 754,
    755, 801, 802, 803, 804, 805, 806, 807, 900, 901, 902, 903, 904, 905, 906, 907, 908, 909, 1000,
    1001, 1002, 1003, 1004, 1005, 1006, 1007, 1008, 1009, 1010, 1100, 1204, 1205, 1218, 1223, 1224,
    1225, 1226, 1227, 1229, 1230, 1231, 1232, 1233, 1234, 1235, 1236, 1237, 1238, 1239, 1240, 1241,
    1242, 1300, 1301, 1302, 1303, 1304, 1305, 1306, 1307, 1308, 1309, 1310, 1311, 1312, 1313, 1314,
    1315, 1316, 1317, 1318, 1400, 1401, 1402, 1403, 1404, 1405, 1500, 1501, 1502, 1600, 1601, 1602,
    1603, 1604, 1605, 1606, 1607, 1608, 1609, 1610, 1611, 1612, 1613, 1614, 1615, 1616, 1617, 1618,
    1619, 1620, 1621, 1622, 1623, 1624, 1625, 1626, 1627, 1628, 1629, 1630, 1631, 1632, 1633, 1634,
    1635, 1636, 1637, 1638, 1639, 1640, 1641, 1642, 1643, 1644, 1645, 1646, 1647, 1648, 1649, 1650,
    1651, 1652, 1653, 1654, 1655, 1656, 1657, 1658, 1659, 1660, 1661, 1662, 1663, 1664, 1665, 1666,
    1667, 1668, 1669, 1670, 1671, 1672, 1673, 1674, 1675, 1676, 1677, 1678, 1679, 1680, 1681, 1682,
    1683, 1684, 1685, 1686, 1687, 1688, 1800, 1801, 1802, 1803, 1804, 1805, 1806, 1900, 1901, 1902,
    1903, 1904, 1905, 1906, 1907, 1908, 1910, 1911, 1912, 1913, 1914, 2000, 2001, 2002, 2003, 2004,
    2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020,
    2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035, 2036,
    2037, 2038, 2039, 2040, 2041, 2042, 2043, 2044, 2045, 2046, 2047, 2048, 2049, 2050, 2051, 2052,
    2053, 2054, 2055, 2056, 2057, 2058, 2059, 2060, 2061, 2062, 2063, 2064, 2065, 2100, 2101, 2102,
    2103, 2104, 2105, 2106, 2107, 2108, 2109, 2110, 2111, 2112, 2113, 2114, 2115, 2116, 2117, 2118,
    2119, 2120, 2121, 2122, 2123, 2124, 2125, 2126, 2200, 2201, 2202, 2203, 2204, 2205, 2206, 2207,
    2300, 2500, 2501, 2502, 2503, 2504, 2505, 2506, 2507, 2508, 2509, 2510, 2600, 2601, 2700, 2701,
    2702, 2703, 2800, 2801, 2802, 2803, 2804, 2805, 2806, 2900, 2901, 2902, 2903, 3000, 3001, 3002,
    3003, 3004, 3005, 3006, 3007, 3008, 3009, 3010, 3011, 3012, 3013, 3014, 3015, 3016, 3017, 3018,
    3019, 3020, 3021, 3022, 3023, 3024, 3025, 3026, 3027, 3028, 3029, 3030, 3031, 3032, 3033, 3034,
    3035, 3036, 3037, 3038, 3100, 3101, 3102, 3103, 3104, 3105, 3106, 3107, 3108, 3109, 3110, 3111,
    3112, 3113, 3114, 3115, 3116, 3117, 3118, 3119, 3120, 3121, 3122, 3123, 3124, 3125, 3126, 3127,
    3128, 3129, 3130, 3131, 3132, 3133, 3134, 3135, 3150, 3151, 3152, 3153, 3154, 3155, 3156, 3157,
    3158, 3159, 3200, 3201, 3202, 3203, 3204, 3206, 3207, 3208, 3209, 3210, 3211, 3212, 3213, 3214,
    3215, 3216, 3217, 3218, 3219, 3220, 3221, 3222, 3300, 3400, 3401, 3402, 3403, 3404, 3405, 3406,
    3407, 3408, 3409, 3410, 3411, 3412, 3413, 3414, 3500, 3600, 3702, 3703, 3705, 3706, 3707, 3708,
    3709, 3710, 3711, 3800, 3801, 3802, 3803, 3804, 3805, 3806, 3807, 3900, 3901, 3902, 3903, 3904,
    3905, 3906, 3907, 3908, 3910, 3911, 3912, 3913, 4000, 4001, 4002, 4003, 4004, 4005, 4006, 4007,
    4008, 4009, 5000, 5001, 5002, 5003, 5004, 5005, 5006, 5007,
  ],
  { default: undefined },
)

export const GroupsV2GroupApplicationRequestSchema = t.Object({ message: t.Optional(t.String()) })

export const GroupsV2GroupApplicationListRequestSchema = t.Object({
  memberships: t.Optional(t.Array(UserUserMembershipSchema)),
  message: t.Optional(t.String()),
})

export const GroupsV2GroupsForMemberFilterSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const GroupsV2GroupMembershipBaseSchema = t.Object({
  group: t.Optional(GroupsV2GroupV2Schema),
})

export const GroupsV2GroupMembershipSchema = t.Object({
  member: t.Optional(GroupsV2GroupMemberSchema),
  group: t.Optional(GroupsV2GroupV2Schema),
})

export const SearchResultOfGroupMembershipSchema = t.Object({
  results: t.Optional(t.Array(GroupsV2GroupMembershipSchema)),
  totalResults: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  hasMore: t.Optional(t.Boolean()),
  query: t.Optional(QueriesPagedQuerySchema),
  replacementContinuationToken: t.Optional(t.String()),
  useTotalResults: t.Optional(
    t.Boolean({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    }),
  ),
})

export const GroupsV2GroupMembershipSearchResponseSchema = t.Object({
  results: t.Optional(t.Array(GroupsV2GroupMembershipSchema)),
  totalResults: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  hasMore: t.Optional(t.Boolean()),
  query: t.Optional(QueriesPagedQuerySchema),
  replacementContinuationToken: t.Optional(t.String()),
  useTotalResults: t.Optional(
    t.Boolean({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    }),
  ),
})

export const GroupsV2GetGroupsForMemberResponseSchema = t.Object({
  areAllMembershipsInactive: t.Optional(
    t.Record(t.String(), t.Boolean(), {
      description:
        "A convenience property that indicates if every membership this user has that is a part of this group are part of an account that is considered inactive - for example, overridden accounts in Cross Save.\r\n The key is the Group ID for the group being checked, and the value is true if the users' memberships for that group are all inactive.",
    }),
  ),
  results: t.Optional(t.Array(GroupsV2GroupMembershipSchema)),
  totalResults: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  hasMore: t.Optional(t.Boolean()),
  query: t.Optional(QueriesPagedQuerySchema),
  replacementContinuationToken: t.Optional(t.String()),
  useTotalResults: t.Optional(
    t.Boolean({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    }),
  ),
})

export const GroupsV2GroupPotentialMembershipSchema = t.Object({
  member: t.Optional(GroupsV2GroupPotentialMemberSchema),
  group: t.Optional(GroupsV2GroupV2Schema),
})

export const SearchResultOfGroupPotentialMembershipSchema = t.Object({
  results: t.Optional(t.Array(GroupsV2GroupPotentialMembershipSchema)),
  totalResults: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  hasMore: t.Optional(t.Boolean()),
  query: t.Optional(QueriesPagedQuerySchema),
  replacementContinuationToken: t.Optional(t.String()),
  useTotalResults: t.Optional(
    t.Boolean({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    }),
  ),
})

export const GroupsV2GroupPotentialMembershipSearchResponseSchema = t.Object({
  results: t.Optional(t.Array(GroupsV2GroupPotentialMembershipSchema)),
  totalResults: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  hasMore: t.Optional(t.Boolean()),
  query: t.Optional(QueriesPagedQuerySchema),
  replacementContinuationToken: t.Optional(t.String()),
  useTotalResults: t.Optional(
    t.Boolean({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    }),
  ),
})

export const GroupsV2GroupApplicationResponseSchema = t.Object({
  resolution: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const TokensPartnerOfferClaimRequestSchema = t.Object({
  PartnerOfferId: t.Optional(t.String()),
  BungieNetMembershipId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  TransactionId: t.Optional(t.String()),
})

export const TokensPartnerOfferHistoryResponseSchema = t.Object({
  PartnerOfferKey: t.Optional(t.String()),
  MembershipId: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  MembershipType: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  LocalizedName: t.Optional(t.String()),
  LocalizedDescription: t.Optional(t.String()),
  IsConsumable: t.Optional(t.Boolean()),
  QuantityApplied: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ApplyDate: t.Optional(t.Union([t.Date(), t.Null()])),
})

export const TokensPartnerOfferSkuHistoryResponseSchema = t.Object({
  SkuIdentifier: t.Optional(t.String()),
  LocalizedName: t.Optional(t.String()),
  LocalizedDescription: t.Optional(t.String()),
  ClaimDate: t.Optional(t.Date()),
  AllOffersApplied: t.Optional(t.Boolean()),
  TransactionId: t.Optional(t.String()),
  SkuOffers: t.Optional(t.Array(TokensPartnerOfferHistoryResponseSchema)),
})

export const TokensTwitchDropHistoryResponseSchema = t.Object({
  Title: t.Optional(t.String()),
  Description: t.Optional(t.String()),
  CreatedAt: t.Optional(t.Union([t.Date(), t.Null()])),
  ClaimState: t.Optional(
    t.Union([t.Integer({ format: 'byte', maximum: 9007199254740991 }), t.Null()]),
  ),
})

export const TokensPartnerRewardHistoryResponseSchema = t.Object({
  PartnerOffers: t.Optional(t.Array(TokensPartnerOfferSkuHistoryResponseSchema)),
  TwitchDrops: t.Optional(t.Array(TokensTwitchDropHistoryResponseSchema)),
})

export const StreamingDropStateEnumSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const TokensCollectibleDefinitionsSchema = t.Object({
  CollectibleDefinition: t.Optional(
    DestinyDefinitionsCollectiblesDestinyCollectibleDefinitionSchema,
  ),
  DestinyInventoryItemDefinition: t.Optional(
    DestinyDefinitionsDestinyInventoryItemDefinitionSchema,
  ),
})

export const TokensRewardAvailabilityModelSchema = t.Object({
  HasExistingCode: t.Optional(t.Boolean()),
  RecordDefinitions: t.Optional(t.Array(DestinyDefinitionsRecordsDestinyRecordDefinitionSchema)),
  CollectibleDefinitions: t.Optional(t.Array(TokensCollectibleDefinitionsSchema)),
  IsOffer: t.Optional(t.Boolean()),
  HasOffer: t.Optional(t.Boolean()),
  OfferApplied: t.Optional(t.Boolean()),
  DecryptedToken: t.Optional(t.String()),
  IsLoyaltyReward: t.Optional(t.Boolean()),
  ShopifyEndDate: t.Optional(t.Union([t.Date(), t.Null()])),
  GameEarnByDate: t.Optional(t.Date()),
  RedemptionEndDate: t.Optional(t.Date()),
})

export const TokensUserRewardAvailabilityModelSchema = t.Object({
  AvailabilityModel: t.Optional(TokensRewardAvailabilityModelSchema),
  IsAvailableForUser: t.Optional(t.Boolean()),
  IsUnlockedForUser: t.Optional(t.Boolean()),
})

export const TokensRewardDisplayPropertiesSchema = t.Object({
  Name: t.Optional(t.String()),
  Description: t.Optional(t.String()),
  ImagePath: t.Optional(t.String()),
})

export const TokensBungieRewardDisplaySchema = t.Object({
  UserRewardAvailabilityModel: t.Optional(TokensUserRewardAvailabilityModelSchema),
  ObjectiveDisplayProperties: t.Optional(TokensRewardDisplayPropertiesSchema),
  RewardDisplayProperties: t.Optional(TokensRewardDisplayPropertiesSchema),
})

export const DestinyConfigGearAssetDataBaseDefinitionSchema = t.Object({
  version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  path: t.Optional(t.String()),
})

export const DestinyConfigImagePyramidEntrySchema = t.Object({
  name: t.Optional(
    t.String({ description: 'The name of the subfolder where these images are located.' }),
  ),
  factor: t.Optional(
    t.Number({
      format: 'float',
      description: 'The factor by which the original image size has been reduced.',
    }),
  ),
})

export const DestinyConfigDestinyManifestSchema = t.Object(
  {
    version: t.Optional(t.String()),
    mobileAssetContentPath: t.Optional(t.String()),
    mobileGearAssetDataBases: t.Optional(t.Array(DestinyConfigGearAssetDataBaseDefinitionSchema)),
    mobileWorldContentPaths: t.Optional(t.Record(t.String(), t.String())),
    jsonWorldContentPaths: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'This points to the generated JSON that contains all the Definitions. Each key is a locale. The value is a path to the aggregated world definitions (warning: large file!)',
      }),
    ),
    jsonWorldComponentContentPaths: t.Optional(
      t.Record(t.String(), t.Record(t.String(), t.String()), {
        description:
          'This points to the generated JSON that contains all the Definitions. Each key is a locale. The value is a dictionary, where the key is a definition type by name, and the value is the path to the file for that definition. WARNING: This is unsafe and subject to change - do not depend on data in these files staying around long-term.',
      }),
    ),
    mobileClanBannerDatabasePath: t.Optional(t.String()),
    mobileGearCDN: t.Optional(t.Record(t.String(), t.String())),
    iconImagePyramidInfo: t.Optional(
      t.Array(DestinyConfigImagePyramidEntrySchema, {
        description:
          'Information about the "Image Pyramid" for Destiny icons. Where possible, we create smaller versions of Destiny icons. These are found as subfolders under the location of the "original/full size" Destiny images, with the same file name and extension as the original image itself. (this lets us avoid sending largely redundant path info with every entity, at the expense of the smaller versions of the image being less discoverable)',
      }),
    ),
  },
  {
    description:
      'DestinyManifest is the external-facing contract for just the properties needed by those calling the Destiny Platform.',
  },
)

export const UserExactSearchRequestSchema = t.Object({
  displayName: t.Optional(t.String()),
  displayNameCode: t.Optional(t.Integer({ format: 'int16', maximum: 9007199254740991 })),
})

export const DestinyQuestsDestinyObjectiveProgressSchema = t.Object(
  {
    objectiveHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier of the Objective being referred to. Use to look up the DestinyObjectiveDefinition in static data.',
      }),
    ),
    destinationHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If the Objective has a Destination associated with it, this is the unique identifier of the Destination being referred to. Use to look up the DestinyDestinationDefinition in static data. This will give localized data about *where* in the universe the objective should be achieved.',
        }),
        t.Null(),
      ]),
    ),
    activityHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If the Objective has an Activity associated with it, this is the unique identifier of the Activity being referred to. Use to look up the DestinyActivityDefinition in static data. This will give localized data about *what* you should be playing for the objective to be achieved.',
        }),
        t.Null(),
      ]),
    ),
    progress: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'If progress has been made, and the progress can be measured numerically, this will be the value of that progress. You can compare it to the DestinyObjectiveDefinition.completionValue property for current vs. upper bounds, and use DestinyObjectiveDefinition.inProgressValueStyle or completedValueStyle to determine how this should be rendered. Note that progress, in Destiny 2, need not be a literal numeric progression. It could be one of a number of possible values, even a Timestamp. Always examine DestinyObjectiveDefinition.inProgressValueStyle or completedValueStyle before rendering progress.',
        }),
        t.Null(),
      ]),
    ),
    completionValue: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'As of Forsaken, objectives\' completion value is determined dynamically at runtime.\r\nThis value represents the threshold of progress you need to surpass in order for this objective to be considered "complete".\r\nIf you were using objective data, switch from using the DestinyObjectiveDefinition\'s "completionValue" to this value.',
      }),
    ),
    complete: t.Optional(t.Boolean({ description: 'Whether or not the Objective is completed.' })),
    visible: t.Optional(
      t.Boolean({
        description:
          "If this is true, the objective is visible in-game. Otherwise, it's not yet visible to the player. Up to you if you want to honor this property.",
      }),
    ),
  },
  {
    description:
      "Returns data about a character's status with a given Objective. Combine with DestinyObjectiveDefinition static data for display purposes.",
  },
)

export const DestinyEntitiesItemsDestinyItemComponentSchema = t.Object(
  {
    itemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The identifier for the item's definition, which is where most of the useful static information for the item can be found.",
      }),
    ),
    itemInstanceId: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'If the item is instanced, it will have an instance ID. Lack of an instance ID implies that the item has no distinct local qualities aside from stack size.',
        }),
        t.Null(),
      ]),
    ),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The quantity of the item in this stack. Note that Instanced items cannot stack. If an instanced item, this value will always be 1 (as the stack has exactly one item in it)',
      }),
    ),
    bindStatus: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'If the item is bound to a location, it will be specified in this enum.',
      }),
    ),
    location: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An easy reference for where the item is located. Redundant if you got the item from an Inventory, but useful when making detail calls on specific items.',
      }),
    ),
    bucketHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier for the specific inventory bucket in which the item is located.',
      }),
    ),
    transferStatus: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If there is a known error state that would cause this item to not be transferable, this Flags enum will indicate all of those error states. Otherwise, it will be 0 (CanTransfer).',
      }),
    ),
    lockable: t.Optional(
      t.Boolean({ description: 'If the item can be locked, this will indicate that state.' }),
    ),
    state: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "A flags enumeration indicating the transient/custom states of the item that affect how it is rendered: whether it's tracked or locked for example, or whether it has a masterwork plug inserted.",
      }),
    ),
    overrideStyleItemHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If populated, this is the hash of the item whose icon (and other secondary styles, but *not* the human readable strings) should override whatever icons/styles are on the item being sold.\r\nIf you don\'t do this, certain items whose styles are being overridden by socketed items - such as the "Recycle Shader" item - would show whatever their default icon/style is, and it wouldn\'t be pretty or look accurate.',
        }),
        t.Null(),
      ]),
    ),
    expirationDate: t.Optional(
      t.Union([
        t.Date({
          description: 'If the item can expire, this is the date at which it will/did expire.',
        }),
        t.Null(),
      ]),
    ),
    isWrapper: t.Optional(
      t.Boolean({
        description:
          'If this is true, the object is actually a "wrapper" of the object it\'s representing. This means that it\'s not the actual item itself, but rather an item that must be "opened" in game before you have and can use the item.\r\n Wrappers are an evolution of "bundles", which give an easy way to let you preview the contents of what you purchased while still letting you get a refund before you "open" it.',
      }),
    ),
    tooltipNotificationIndexes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'If this is populated, it is a list of indexes into DestinyInventoryItemDefinition.tooltipNotifications for any special tooltip messages that need to be shown for this item.',
      }),
    ),
    metricHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'The identifier for the currently-selected metric definition, to be displayed on the emblem nameplate.',
        }),
        t.Null(),
      ]),
    ),
    metricObjective: t.Optional(DestinyQuestsDestinyObjectiveProgressSchema),
    versionNumber: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The version of this item, used to index into the versions list in the item definition quality block.',
        }),
        t.Null(),
      ]),
    ),
    itemValueVisibility: t.Optional(
      t.Array(t.Boolean(), {
        description:
          'If available, a list that describes which item values (rewards) should be shown (true) or hidden (false).',
      }),
    ),
  },
  {
    description:
      "The base item component, filled with properties that are generally useful to know in any item request or that don't feel worthwhile to put in their own component.",
  },
)

export const DestinyComponentsInventoryDestinyPlatformSilverComponentSchema = t.Object({
  platformSilver: t.Optional(
    t.Record(t.String(), DestinyEntitiesItemsDestinyItemComponentSchema, {
      description:
        'If a Profile is played on multiple platforms, this is the silver they have for each platform, keyed by Membership Type.',
    }),
  ),
})

export const DestinyResponsesDestinyProfileUserInfoCardSchema = t.Object({
  dateLastPlayed: t.Optional(t.Date()),
  isOverridden: t.Optional(
    t.Boolean({
      description:
        'If this profile is being overridden/obscured by Cross Save, this will be set to true. We will still return the profile for display purposes where users need to know the info: it is up to any given area of the app/site to determine if this profile should still be shown.',
    }),
  ),
  isCrossSavePrimary: t.Optional(
    t.Boolean({
      description:
        'If true, this account is hooked up as the "Primary" cross save account for one or more platforms.',
    }),
  ),
  platformSilver: t.Optional(DestinyComponentsInventoryDestinyPlatformSilverComponentSchema),
  unpairedGameVersions: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "If this profile is not in a cross save pairing, this will return the game versions that we believe this profile has access to.\r\n For the time being, we will not return this information for any membership that is in a cross save pairing. The gist is that, once the pairing occurs, we do not currently have a consistent way to get that information for the profile's original Platform, and thus gameVersions would be too inconsistent (based on the last platform they happened to play on) for the info to be useful.\r\n If we ever can get this data, this field will be deprecated and replaced with data on the DestinyLinkedProfileResponse itself, with game versions per linked Platform. But since we can't get that, we have this as a stop-gap measure for getting the data in the only situation that we currently need it.",
      }),
      t.Null(),
    ]),
  ),
  supplementalDisplayName: t.Optional(
    t.String({
      description:
        'A platform specific additional display name - ex: psn Real Name, bnet Unique Name, etc.',
    }),
  ),
  iconPath: t.Optional(t.String({ description: 'URL the Icon if available.' })),
  crossSaveOverride: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'If there is a cross save override in effect, this value will tell you the type that is overridding this one.',
    }),
  ),
  applicableMembershipTypes: t.Optional(
    t.Array(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
      }),
      {
        description:
          'The list of Membership Types indicating the platforms on which this Membership can be used.\r\n Not in Cross Save = its original membership type. Cross Save Primary = Any membership types it is overridding, and its original membership type Cross Save Overridden = Empty list',
      },
    ),
  ),
  isPublic: t.Optional(t.Boolean({ description: 'If True, this is a public user membership.' })),
  membershipType: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Type of the membership. Not necessarily the native type.',
    }),
  ),
  membershipId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Membership ID as they user is known in the Accounts service',
    }),
  ),
  displayName: t.Optional(
    t.String({
      description:
        'Display Name the player has chosen for themselves. The display name is optional when the data type is used as input to a platform API.',
    }),
  ),
  bungieGlobalDisplayName: t.Optional(
    t.String({ description: 'The bungie global display name, if set.' }),
  ),
  bungieGlobalDisplayNameCode: t.Optional(
    t.Union([
      t.Integer({
        format: 'int16',
        maximum: 9007199254740991,
        description: 'The bungie global display name code, if set.',
      }),
      t.Null(),
    ]),
  ),
})

export const DestinyResponsesDestinyErrorProfileSchema = t.Object(
  {
    errorCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The error that we encountered. You should be able to look up localized text to show to the user for these failures.',
      }),
    ),
    infoCard: t.Optional(UserUserInfoCardSchema),
  },
  {
    description:
      "If a Destiny Profile can't be returned, but we're pretty certain it's a valid Destiny account, this will contain as much info as we can get about the profile for your use.\r\nAssume that the most you'll get is the Error Code, the Membership Type and the Membership ID.",
  },
)

export const DestinyResponsesDestinyLinkedProfilesResponseSchema = t.Object(
  {
    profiles: t.Optional(
      t.Array(DestinyResponsesDestinyProfileUserInfoCardSchema, {
        description:
          'Any Destiny account for whom we could successfully pull characters will be returned here, as the Platform-level summary of user data. (no character data, no Destiny account data other than the Membership ID and Type so you can make further queries)',
      }),
    ),
    bnetMembership: t.Optional(UserUserInfoCardSchema),
    profilesWithErrors: t.Optional(
      t.Array(DestinyResponsesDestinyErrorProfileSchema, {
        description:
          'This is brief summary info for profiles that we believe have valid Destiny info, but who failed to return data for some other reason and thus we know that subsequent calls for their info will also fail.',
      }),
    ),
  },
  {
    description:
      'I know what you seek. You seek linked accounts. Found them, you have.\r\nThis contract returns a minimal amount of data about Destiny Accounts that are linked through your Bungie.Net account. We will not return accounts in this response whose',
  },
)

export const DestinyItemBindStatusSchema = t.UnionEnum([0, 1, 2, 3], { default: undefined })

export const DestinyTransferStatusesSchema = t.UnionEnum([0, 1, 2, 4], {
  description: "Whether you can transfer an item, and why not if you can't.",
  default: undefined,
})

export const DestinyDestinyGameVersionsSchema = t.UnionEnum(
  [0, 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096],
  {
    description:
      'A flags enumeration/bitmask indicating the versions of the game that a given user has purchased.',
    default: undefined,
  },
)

export const DestinyDestinyComponentTypeSchema = t.UnionEnum(
  [
    0, 100, 101, 102, 103, 104, 105, 200, 201, 202, 203, 204, 205, 206, 300, 301, 302, 303, 304,
    305, 306, 307, 308, 309, 310, 400, 401, 402, 500, 600, 700, 800, 900, 1000, 1100, 1200, 1300,
    1400,
  ],
  {
    description:
      'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
    default: undefined,
  },
)

export const DestinyVendorsDestinyVendorReceiptSchema = t.Object(
  {
    currencyPaid: t.Optional(
      t.Array(DestinyDestinyItemQuantitySchema, {
        description:
          'The amount paid for the item, in terms of items that were consumed in the purchase and their quantity.',
      }),
    ),
    itemReceived: t.Optional(DestinyDestinyItemQuantitySchema),
    licenseUnlockHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The unlock flag used to determine whether you still have the purchased item.',
      }),
    ),
    purchasedByCharacterId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the character who made the purchase.',
      }),
    ),
    refundPolicy: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Whether you can get a refund, and what happens in order for the refund to be received. See the DestinyVendorItemRefundPolicy enum for details.',
      }),
    ),
    sequenceNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The identifier of this receipt.',
      }),
    ),
    timeToExpiration: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The seconds since epoch at which this receipt is rendered invalid.',
      }),
    ),
    expiresOn: t.Optional(
      t.Date({ description: 'The date at which this receipt is rendered invalid.' }),
    ),
  },
  {
    description:
      "If a character purchased an item that is refundable, a Vendor Receipt will be created on the user's Destiny Profile. These expire after a configurable period of time, but until then can be used to get refunds on items. BNet does not provide the ability to refund a purchase *yet*, but you know.",
  },
)

export const DestinyEntitiesProfilesDestinyVendorReceiptsComponentSchema = t.Object(
  {
    receipts: t.Optional(
      t.Array(DestinyVendorsDestinyVendorReceiptSchema, {
        description: 'The receipts for refundable purchases made at a vendor.',
      }),
    ),
  },
  {
    description:
      "For now, this isn't used for much: it's a record of the recent refundable purchases that the user has made. In the future, it could be used for providing refunds/buyback via the API. Wouldn't that be fun?",
  },
)

export const SingleComponentResponseOfDestinyVendorReceiptsComponentSchema = t.Object({
  data: t.Optional(DestinyEntitiesProfilesDestinyVendorReceiptsComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyEntitiesInventoryDestinyInventoryComponentSchema = t.Object(
  {
    items: t.Optional(
      t.Array(DestinyEntitiesItemsDestinyItemComponentSchema, {
        description:
          "The items in this inventory. If you care to bucket them, use the item's bucketHash property to group them.",
      }),
    ),
  },
  {
    description:
      "A list of minimal information for items in an inventory: be it a character's inventory, or a Profile's inventory. (Note that the Vault is a collection of inventory buckets in the Profile's inventory)\r\nInventory Items returned here are in a flat list, but importantly they have a bucketHash property that indicates the specific inventory bucket that is holding them. These buckets constitute things like the separate sections of the Vault, the user's inventory slots, etc. See DestinyInventoryBucketDefinition for more info.",
  },
)

export const SingleComponentResponseOfDestinyInventoryComponentSchema = t.Object({
  data: t.Optional(DestinyEntitiesInventoryDestinyInventoryComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyEntitiesProfilesDestinyProfileComponentSchema = t.Object(
  {
    userInfo: t.Optional(UserUserInfoCardSchema),
    dateLastPlayed: t.Optional(
      t.Date({ description: 'The last time the user played with any character on this Profile.' }),
    ),
    versionsOwned: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "If you want to know what expansions they own, this will contain that data.\r\n IMPORTANT: This field may not return the data you're interested in for Cross-Saved users. It returns the last ownership data we saw for this account - which is to say, what they've purchased on the platform on which they last played, which now could be a different platform.\r\n If you don't care about per-platform ownership and only care about whatever platform it seems they are playing on most recently, then this should be \"good enough.\" Otherwise, this should be considered deprecated. We do not have a good alternative to provide at this time with platform specific ownership data for DLC.",
      }),
    ),
    characterIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: 'A list of the character IDs, for further querying on your part.',
      }),
    ),
    seasonHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          "A list of seasons that this profile owns. Unlike versionsOwned, these stay with the profile across Platforms, and thus will be valid.\r\n It turns out that Stadia Pro subscriptions will give access to seasons but only while playing on Stadia and with an active subscription. So some users (users who have Stadia Pro but choose to play on some other platform) won't see these as available: it will be whatever seasons are available for the platform on which they last played.",
      }),
    ),
    seasonPassHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'A list of season passes aka reward passes that this profile owns. Unlike versionsOwned, these stay with the profile across Platforms, and thus will be valid.',
      }),
    ),
    eventCardHashesOwned: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'A list of hashes for event cards that a profile owns. Unlike most values in versionsOwned, these stay with the profile across all platforms.',
      }),
    ),
    currentSeasonHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description: 'If populated, this is a reference to the season that is currently active.',
        }),
        t.Null(),
      ]),
    ),
    currentSeasonPassHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If populated, this is a reference to the season pass that is currently active.',
        }),
        t.Null(),
      ]),
    ),
    currentSeasonRewardPowerCap: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'If populated, this is the reward power cap for the current season.',
        }),
        t.Null(),
      ]),
    ),
    activeEventCardHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If populated, this is a reference to the event card that is currently active.',
        }),
        t.Null(),
      ]),
    ),
    currentGuardianRank: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The 'current' Guardian Rank value, which starts at rank 1. This rank value will drop at the start of a new season to your 'renewed' rank from the previous season.",
      }),
    ),
    lifetimeHighestGuardianRank: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The 'lifetime highest' Guardian Rank value, which starts at rank 1. This rank value should never go down.",
      }),
    ),
    renewedGuardianRank: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The seasonal 'renewed' Guardian Rank value. This rank value resets at the start of each new season to the highest-earned non-advanced rank.",
      }),
    ),
  },
  {
    description:
      'The most essential summary information about a Profile (in Destiny 1, we called these "Accounts").',
  },
)

export const SingleComponentResponseOfDestinyProfileComponentSchema = t.Object({
  data: t.Optional(DestinyEntitiesProfilesDestinyProfileComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const SingleComponentResponseOfDestinyPlatformSilverComponentSchema = t.Object({
  data: t.Optional(DestinyComponentsInventoryDestinyPlatformSilverComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyComponentsKiosksDestinyKioskItemSchema = t.Object({
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "The index of the item in the related DestinyVendorDefintion's itemList property, representing the sale.",
    }),
  ),
  canAcquire: t.Optional(
    t.Boolean({
      description:
        'If true, the user can not only see the item, but they can acquire it. It is possible that a user can see a kiosk item and not be able to acquire it.',
    }),
  ),
  failureIndexes: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description:
        'Indexes into failureStrings for the Vendor, indicating the reasons why it failed if any.',
    }),
  ),
  flavorObjective: t.Optional(DestinyQuestsDestinyObjectiveProgressSchema),
})

export const DestinyComponentsKiosksDestinyKiosksComponentSchema = t.Object(
  {
    kioskItems: t.Optional(
      t.Record(t.String(), t.Array(DestinyComponentsKiosksDestinyKioskItemSchema), {
        description:
          'A dictionary keyed by the Kiosk Vendor\'s hash identifier (use it to look up the DestinyVendorDefinition for the relevant kiosk vendor), and whose value is a list of all the items that the user can "see" in the Kiosk, and any other interesting metadata.',
      }),
    ),
  },
  {
    description:
      "A Kiosk is a Vendor (DestinyVendorDefinition) that sells items based on whether you have already acquired that item before.\r\nThis component returns information about what Kiosk items are available to you on a *Profile* level. It is theoretically possible for Kiosks to have items gated by specific Character as well. If you ever have those, you will find them on the individual character's DestinyCharacterKiosksComponent.\r\nNote that, because this component returns vendorItemIndexes (that is to say, indexes into the Kiosk Vendor's itemList property), these results are necessarily content version dependent. Make sure that you have the latest version of the content manifest databases before using this data.",
  },
)

export const SingleComponentResponseOfDestinyKiosksComponentSchema = t.Object({
  data: t.Optional(DestinyComponentsKiosksDestinyKiosksComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinySocketsDestinyItemPlugSchema = t.Object({
  plugObjectives: t.Optional(
    t.Array(DestinyQuestsDestinyObjectiveProgressSchema, {
      description:
        "Sometimes, Plugs may have objectives: these are often used for flavor and display purposes, but they can be used for any arbitrary purpose (both fortunately and unfortunately). Recently (with Season 2) they were expanded in use to be used as the \"gating\" for whether the plug can be inserted at all. For instance, a Plug might be tracking the number of PVP kills you have made. It will use the parent item's data about that tracking status to determine what to show, and will generally show it using the DestinyObjectiveDefinition's progressDescription property. Refer to the plug's itemHash and objective property for more information if you would like to display even more data.",
    }),
  ),
  plugItemHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The hash identifier of the DestinyInventoryItemDefinition that represents this plug.',
    }),
  ),
  canInsert: t.Optional(
    t.Boolean({
      description: 'If true, this plug has met all of its insertion requirements. Big if true.',
    }),
  ),
  enabled: t.Optional(
    t.Boolean({ description: 'If true, this plug will provide its benefits while inserted.' }),
  ),
  insertFailIndexes: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description:
        "If the plug cannot be inserted for some reason, this will have the indexes into the plug item definition's plug.insertionRules property, so you can show the reasons why it can't be inserted.\r\nThis list will be empty if the plug can be inserted.",
    }),
  ),
  enableFailIndexes: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description:
        "If a plug is not enabled, this will be populated with indexes into the plug item definition's plug.enabledRules property, so that you can show the reasons why it is not enabled.\r\nThis list will be empty if the plug is enabled.",
    }),
  ),
  stackSize: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'If available, this is the stack size to display for the socket plug item.',
      }),
      t.Null(),
    ]),
  ),
  maxStackSize: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If available, this is the maximum stack size to display for the socket plug item.',
      }),
      t.Null(),
    ]),
  ),
})

export const DestinyComponentsPlugSetsDestinyPlugSetsComponentSchema = t.Object(
  {
    plugs: t.Optional(
      t.Record(t.String(), t.Array(DestinySocketsDestinyItemPlugSchema), {
        description:
          'The shared list of plugs for each relevant PlugSet, keyed by the hash identifier of the PlugSet (DestinyPlugSetDefinition).',
      }),
    ),
  },
  {
    description:
      'Sockets may refer to a "Plug Set": a set of reusable plugs that may be shared across multiple sockets (or even, in theory, multiple sockets over multiple items).\r\nThis is the set of those plugs that we came across in the users\' inventory, along with the values for plugs in the set. Any given set in this component may be represented in Character and Profile-level, as some plugs may be Profile-level restricted, and some character-level restricted. (note that the ones that are even more specific will remain on the actual socket component itself, as they cannot be reused)',
  },
)

export const SingleComponentResponseOfDestinyPlugSetsComponentSchema = t.Object({
  data: t.Optional(DestinyComponentsPlugSetsDestinyPlugSetsComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyArtifactsDestinyArtifactProfileScopedSchema = t.Object(
  {
    artifactHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    pointProgression: t.Optional(DestinyDestinyProgressionSchema),
    pointsAcquired: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    powerBonusProgression: t.Optional(DestinyDestinyProgressionSchema),
    powerBonus: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  {
    description:
      'Represents a Seasonal Artifact and all data related to it for the requested Account.\r\nIt can be combined with Character-scoped data for a full picture of what a character has available/has chosen, or just these settings can be used for overview information.',
  },
)

export const DestinyComponentsProfilesDestinyProfileProgressionComponentSchema = t.Object(
  {
    checklists: t.Optional(
      t.Record(t.String(), t.Record(t.String(), t.Boolean()), {
        description:
          "The set of checklists that can be examined on a profile-wide basis, keyed by the hash identifier of the Checklist (DestinyChecklistDefinition)\r\nFor each checklist returned, its value is itself a Dictionary keyed by the checklist's hash identifier with the value being a boolean indicating if it's been discovered yet.",
      }),
    ),
    seasonalArtifact: t.Optional(DestinyArtifactsDestinyArtifactProfileScopedSchema),
  },
  {
    description:
      "The set of progression-related information that applies at a Profile-wide level for your Destiny experience. This differs from the Jimi Hendrix Experience because there's less guitars on fire. Yet. #spoileralert?\r\nThis will include information such as Checklist info.",
  },
)

export const SingleComponentResponseOfDestinyProfileProgressionComponentSchema = t.Object({
  data: t.Optional(DestinyComponentsProfilesDestinyProfileProgressionComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyComponentsPresentationDestinyPresentationNodeComponentSchema = t.Object({
  state: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  objective: t.Optional(DestinyQuestsDestinyObjectiveProgressSchema),
  progressValue: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'How much of the presentation node is considered to be completed so far by the given character/profile.',
    }),
  ),
  completionValue: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The value at which the presentation node is considered to be completed.',
    }),
  ),
  recordCategoryScore: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If available, this is the current score for the record category that this node represents.',
      }),
      t.Null(),
    ]),
  ),
})

export const DestinyComponentsPresentationDestinyPresentationNodesComponentSchema = t.Object({
  nodes: t.Optional(
    t.Record(t.String(), DestinyComponentsPresentationDestinyPresentationNodeComponentSchema),
  ),
})

export const SingleComponentResponseOfDestinyPresentationNodesComponentSchema = t.Object({
  data: t.Optional(DestinyComponentsPresentationDestinyPresentationNodesComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyComponentsRecordsDestinyRecordComponentSchema = t.Object({
  state: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  objectives: t.Optional(t.Array(DestinyQuestsDestinyObjectiveProgressSchema)),
  intervalObjectives: t.Optional(t.Array(DestinyQuestsDestinyObjectiveProgressSchema)),
  intervalsRedeemedCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  completedCount: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If available, this is the number of times this record has been completed. For example, the number of times a seal title has been gilded.',
      }),
      t.Null(),
    ]),
  ),
  rewardVisibilty: t.Optional(
    t.Array(t.Boolean(), {
      description:
        'If available, a list that describes which reward rewards should be shown (true) or hidden (false). This property is for regular record rewards, and not for interval objective rewards.',
    }),
  ),
})

export const DestinyComponentsRecordsDestinyProfileRecordsComponentSchema = t.Object({
  score: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Your 'active' Triumphs score, maintained for backwards compatibility.",
    }),
  ),
  activeScore: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Your 'active' Triumphs score.",
    }),
  ),
  legacyScore: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Your 'legacy' Triumphs score.",
    }),
  ),
  lifetimeScore: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Your 'lifetime' Triumphs score.",
    }),
  ),
  trackedRecordHash: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'If this profile is tracking a record, this is the hash identifier of the record it is tracking.',
      }),
      t.Null(),
    ]),
  ),
  records: t.Optional(t.Record(t.String(), DestinyComponentsRecordsDestinyRecordComponentSchema)),
  recordCategoriesRootNodeHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The hash for the root presentation node definition of Triumph categories.',
    }),
  ),
  recordSealsRootNodeHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The hash for the root presentation node definition of Triumph Seals.',
    }),
  ),
})

export const SingleComponentResponseOfDestinyProfileRecordsComponentSchema = t.Object({
  data: t.Optional(DestinyComponentsRecordsDestinyProfileRecordsComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyComponentsCollectiblesDestinyCollectibleComponentSchema = t.Object({
  state: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const DestinyComponentsCollectiblesDestinyProfileCollectiblesComponentSchema = t.Object({
  recentCollectibleHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
      description:
        'The list of collectibles determined by the game as having been "recently" acquired.',
    }),
  ),
  newnessFlaggedCollectibleHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
      description:
        'The list of collectibles determined by the game as having been "recently" acquired.\r\nThe game client itself actually controls this data, so I personally question whether anyone will get much use out of this: because we can\'t edit this value through the API. But in case anyone finds it useful, here it is.',
    }),
  ),
  collectibles: t.Optional(
    t.Record(t.String(), DestinyComponentsCollectiblesDestinyCollectibleComponentSchema),
  ),
  collectionCategoriesRootNodeHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The hash for the root presentation node definition of Collection categories.',
    }),
  ),
  collectionBadgesRootNodeHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The hash for the root presentation node definition of Collection Badges.',
    }),
  ),
})

export const SingleComponentResponseOfDestinyProfileCollectiblesComponentSchema = t.Object({
  data: t.Optional(DestinyComponentsCollectiblesDestinyProfileCollectiblesComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyComponentsProfilesDestinyProfileTransitoryPartyMemberSchema = t.Object(
  {
    membershipId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The Membership ID that matches the party member.',
      }),
    ),
    emblemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The identifier for the DestinyInventoryItemDefinition of the player's emblem.",
      }),
    ),
    displayName: t.Optional(t.String({ description: "The player's last known display name." })),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'A Flags Enumeration value indicating the states that the player is in relevant to being on a fireteam.',
      }),
    ),
  },
  {
    description:
      "This is some bare minimum information about a party member in a Fireteam. Unfortunately, without great computational expense on our side we can only get at the data contained here. I'd like to give you a character ID for example, but we don't have it. But we do have these three pieces of information. May they help you on your quest to show meaningful data about current Fireteams.\r\nNotably, we don't and can't feasibly return info on characters. If you can, try to use just the data below for your UI and purposes. Only hit us with further queries if you absolutely must know the character ID of the currently playing character. Pretty please with sugar on top.",
  },
)

export const DestinyComponentsProfilesDestinyProfileTransitoryCurrentActivitySchema = t.Object(
  {
    startTime: t.Optional(
      t.Union([t.Date({ description: 'When the activity started.' }), t.Null()]),
    ),
    endTime: t.Optional(
      t.Union([
        t.Date({
          description:
            'If you\'re still in it but it "ended" (like when folks are dancing around the loot after they beat a boss), this is when the activity ended.',
        }),
        t.Null(),
      ]),
    ),
    score: t.Optional(
      t.Number({
        format: 'float',
        description: 'This is what our non-authoritative source thought the score was.',
      }),
    ),
    highestOpposingFactionScore: t.Optional(
      t.Number({
        format: 'float',
        description: "If you have human opponents, this is the highest opposing team's score.",
      }),
    ),
    numberOfOpponents: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'This is how many human or poorly crafted aimbot opponents you have.',
      }),
    ),
    numberOfPlayers: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'This is how many human or poorly crafted aimbots are on your team.',
      }),
    ),
  },
  {
    description:
      'If you are playing in an activity, this is some information about it.\r\nNote that we cannot guarantee any of this resembles what ends up in the PGCR in any way. They are sourced by two entirely separate systems with their own logic, and the one we source this data from should be considered non-authoritative in comparison.',
  },
)

export const DestinyComponentsProfilesDestinyProfileTransitoryJoinabilitySchema = t.Object(
  {
    openSlots: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "The number of slots still available on this person's fireteam.",
      }),
    ),
    privacySetting: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Who the person is currently allowing invites from.',
      }),
    ),
    closedReasons: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "Reasons why a person can't join this person's fireteam.",
      }),
    ),
  },
  {
    description:
      'Some basic information about whether you can be joined, how many slots are left etc. Note that this can change quickly, so it may not actually be useful. But perhaps it will be in some use cases?',
  },
)

export const DestinyComponentsProfilesDestinyProfileTransitoryTrackingEntrySchema = t.Object(
  {
    locationHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'OPTIONAL - If this is tracking a DestinyLocationDefinition, this is the identifier for that location.',
        }),
        t.Null(),
      ]),
    ),
    itemHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'OPTIONAL - If this is tracking the status of a DestinyInventoryItemDefinition, this is the identifier for that item.',
        }),
        t.Null(),
      ]),
    ),
    objectiveHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'OPTIONAL - If this is tracking the status of a DestinyObjectiveDefinition, this is the identifier for that objective.',
        }),
        t.Null(),
      ]),
    ),
    activityHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'OPTIONAL - If this is tracking the status of a DestinyActivityDefinition, this is the identifier for that activity.',
        }),
        t.Null(),
      ]),
    ),
    questlineItemHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'OPTIONAL - If this is tracking the status of a quest, this is the identifier for the DestinyInventoryItemDefinition that containst that questline data.',
        }),
        t.Null(),
      ]),
    ),
    trackedDate: t.Optional(
      t.Union([
        t.Date({
          description:
            "OPTIONAL - I've got to level with you, I don't really know what this is. Is it when you started tracking it? Is it only populated for tracked items that have time limits?\r\nI don't know, but we can get at it - when I get time to actually test what it is, I'll update this. In the meantime, bask in the mysterious data.",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'This represents a single "thing" being tracked by the player.\r\nThis can point to many types of entities, but only a subset of them will actually have a valid hash identifier for whatever it is being pointed to.\r\nIt\'s up to you to interpret what it means when various combinations of these entries have values being tracked.',
  },
)

export const DestinyComponentsProfilesDestinyProfileTransitoryComponentSchema = t.Object(
  {
    partyMembers: t.Optional(
      t.Array(DestinyComponentsProfilesDestinyProfileTransitoryPartyMemberSchema, {
        description:
          'If you have any members currently in your party, this is some (very) bare-bones information about those members.',
      }),
    ),
    currentActivity: t.Optional(
      DestinyComponentsProfilesDestinyProfileTransitoryCurrentActivitySchema,
    ),
    joinability: t.Optional(DestinyComponentsProfilesDestinyProfileTransitoryJoinabilitySchema),
    tracking: t.Optional(
      t.Array(DestinyComponentsProfilesDestinyProfileTransitoryTrackingEntrySchema, {
        description: 'Information about tracked entities.',
      }),
    ),
    lastOrbitedDestinationHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'The hash identifier for the DestinyDestinationDefinition of the last location you were orbiting when in orbit.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'This is an experimental set of data that Bungie considers to be "transitory" - information that may be useful for API users, but that is coming from a non-authoritative data source about information that could potentially change at a more frequent pace than Bungie.net will receive updates about it.\r\nThis information is provided exclusively for convenience should any of it be useful to users: we provide no guarantees to the accuracy or timeliness of data that comes from this source. Know that this data can potentially be out-of-date or even wrong entirely if the user disconnected from the game or suddenly changed their status before we can receive refreshed data.',
  },
)

export const SingleComponentResponseOfDestinyProfileTransitoryComponentSchema = t.Object({
  data: t.Optional(DestinyComponentsProfilesDestinyProfileTransitoryComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyComponentsMetricsDestinyMetricComponentSchema = t.Object({
  invisible: t.Optional(t.Boolean()),
  objectiveProgress: t.Optional(DestinyQuestsDestinyObjectiveProgressSchema),
})

export const DestinyComponentsMetricsDestinyMetricsComponentSchema = t.Object({
  metrics: t.Optional(t.Record(t.String(), DestinyComponentsMetricsDestinyMetricComponentSchema)),
  metricsRootNodeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
})

export const SingleComponentResponseOfDestinyMetricsComponentSchema = t.Object({
  data: t.Optional(DestinyComponentsMetricsDestinyMetricsComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyComponentsStringVariablesDestinyStringVariablesComponentSchema = t.Object({
  integerValuesByHash: t.Optional(
    t.Record(t.String(), t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
})

export const SingleComponentResponseOfDestinyStringVariablesComponentSchema = t.Object({
  data: t.Optional(DestinyComponentsStringVariablesDestinyStringVariablesComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyComponentsSocialDestinySocialCommendationsComponentSchema = t.Object({
  totalScore: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  commendationNodePercentagesByHash: t.Optional(
    t.Record(t.String(), t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
      description: 'The percentage for each commendation type out of total received',
    }),
  ),
  scoreDetailValues: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  commendationNodeScoresByHash: t.Optional(
    t.Record(t.String(), t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
  commendationScoresByHash: t.Optional(
    t.Record(t.String(), t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ),
})

export const SingleComponentResponseOfDestinySocialCommendationsComponentSchema = t.Object({
  data: t.Optional(DestinyComponentsSocialDestinySocialCommendationsComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyEntitiesCharactersDestinyCharacterComponentSchema = t.Object(
  {
    membershipId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Every Destiny Profile has a membershipId. This is provided on the character as well for convenience.',
      }),
    ),
    membershipType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'membershipType tells you the platform on which the character plays. Examine the BungieMembershipType enumeration for possible values.',
      }),
    ),
    characterId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The unique identifier for the character.',
      }),
    ),
    dateLastPlayed: t.Optional(
      t.Date({ description: 'The last date that the user played Destiny.' }),
    ),
    minutesPlayedThisSession: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: "If the user is currently playing, this is how long they've been playing.",
      }),
    ),
    minutesPlayedTotal: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "If this value is 525,600, then they played Destiny for a year. Or they're a very dedicated Rent fan. Note that this includes idle time, not just time spent actually in activities shooting things.",
      }),
    ),
    light: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The user's calculated \"Light Level\". Light level is an indicator of your power that mostly matters in the end game, once you've reached the maximum character level: it's a level that's dependent on the average Attack/Defense power of your items.",
      }),
    ),
    stats: t.Optional(
      t.Record(
        t.String(),
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        {
          description:
            "Your character's stats, such as Agility, Resilience, etc... *not* historical stats.\r\nYou'll have to call a different endpoint for those.",
        },
      ),
    ),
    raceHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: "Use this hash to look up the character's DestinyRaceDefinition.",
      }),
    ),
    genderHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: "Use this hash to look up the character's DestinyGenderDefinition.",
      }),
    ),
    classHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: "Use this hash to look up the character's DestinyClassDefinition.",
      }),
    ),
    raceType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Mostly for historical purposes at this point, this is an enumeration for the character's race.\r\nIt'll be preferable in the general case to look up the related definition: but for some people this was too convenient to remove.",
      }),
    ),
    classType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Mostly for historical purposes at this point, this is an enumeration for the character's class.\r\nIt'll be preferable in the general case to look up the related definition: but for some people this was too convenient to remove.",
      }),
    ),
    genderType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Mostly for historical purposes at this point, this is an enumeration for the character's Gender.\r\nIt'll be preferable in the general case to look up the related definition: but for some people this was too convenient to remove. And yeah, it's an enumeration and not a boolean. Fight me.",
      }),
    ),
    emblemPath: t.Optional(
      t.String({
        description:
          "A shortcut path to the user's currently equipped emblem image. If you're just showing summary info for a user, this is more convenient than examining their equipped emblem and looking up the definition.",
      }),
    ),
    emblemBackgroundPath: t.Optional(
      t.String({
        description:
          "A shortcut path to the user's currently equipped emblem background image. If you're just showing summary info for a user, this is more convenient than examining their equipped emblem and looking up the definition.",
      }),
    ),
    emblemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash of the currently equipped emblem for the user. Can be used to look up the DestinyInventoryItemDefinition.',
      }),
    ),
    emblemColor: t.Optional(DestinyMiscDestinyColorSchema),
    levelProgression: t.Optional(DestinyDestinyProgressionSchema),
    baseCharacterLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The "base" level of your character, not accounting for any light level.',
      }),
    ),
    percentToNextLevel: t.Optional(
      t.Number({
        format: 'float',
        description:
          'A number between 0 and 100, indicating the whole and fractional % remaining to get to the next character level.',
      }),
    ),
    titleRecordHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If this Character has a title assigned to it, this is the identifier of the DestinyRecordDefinition that has that title information.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      "This component contains base properties of the character. You'll probably want to always request this component, but hey you do you.",
  },
)

export const DictionaryComponentResponseOfint64AndDestinyCharacterComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesCharactersDestinyCharacterComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DictionaryComponentResponseOfint64AndDestinyInventoryComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesInventoryDestinyInventoryComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyComponentsLoadoutsDestinyLoadoutItemComponentSchema = t.Object({
  itemInstanceId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  plugItemHashes: t.Optional(t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }))),
})

export const DestinyComponentsLoadoutsDestinyLoadoutComponentSchema = t.Object({
  colorHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  iconHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  nameHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  items: t.Optional(t.Array(DestinyComponentsLoadoutsDestinyLoadoutItemComponentSchema)),
})

export const DestinyComponentsLoadoutsDestinyLoadoutsComponentSchema = t.Object({
  loadouts: t.Optional(t.Array(DestinyComponentsLoadoutsDestinyLoadoutComponentSchema)),
})

export const DictionaryComponentResponseOfint64AndDestinyLoadoutsComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyComponentsLoadoutsDestinyLoadoutsComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyProgressionDestinyFactionProgressionSchema = t.Object(
  {
    factionHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier of the Faction related to this progression. Use it to look up the DestinyFactionDefinition for more rendering info.',
      }),
    ),
    factionVendorIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The index of the Faction vendor that is currently available. Will be set to -1 if no vendors are available.',
      }),
    ),
    progressionHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier of the Progression in question. Use it to look up the DestinyProgressionDefinition in static data.',
      }),
    ),
    dailyProgress: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The amount of progress earned today for this progression.',
      }),
    ),
    dailyLimit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'If this progression has a daily limit, this is that limit.',
      }),
    ),
    weeklyProgress: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The amount of progress earned toward this progression in the current week.',
      }),
    ),
    weeklyLimit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'If this progression has a weekly limit, this is that limit.',
      }),
    ),
    currentProgress: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'This is the total amount of progress obtained overall for this progression (for instance, the total amount of Character Level experience earned)',
      }),
    ),
    level: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'This is the level of the progression (for instance, the Character Level).',
      }),
    ),
    levelCap: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'This is the maximum possible level you can achieve for this progression (for example, the maximum character level obtainable)',
      }),
    ),
    stepIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Progressions define their levels in "steps". Since the last step may be repeatable, the user may be at a higher level than the actual Step achieved in the progression. Not necessarily useful, but potentially interesting for those cruising the API. Relate this to the "steps" property of the DestinyProgression to see which step the user is on, if you care about that. (Note that this is Content Version dependent since it refers to indexes.)',
      }),
    ),
    progressToNextLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The amount of progression (i.e. "Experience") needed to reach the next level of this Progression. Jeez, progression is such an overloaded word.',
      }),
    ),
    nextLevelAt: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total amount of progression (i.e. "Experience") needed in order to reach the next level.',
      }),
    ),
    currentResetCount: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            "The number of resets of this progression you've executed this season, if applicable to this progression.",
        }),
        t.Null(),
      ]),
    ),
    seasonResets: t.Optional(
      t.Array(DestinyDestinyProgressionResetEntrySchema, {
        description:
          'Information about historical resets of this progression, if there is any data for it.',
      }),
    ),
    rewardItemStates: t.Optional(
      t.Array(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Represents the different states a progression reward item can be in.',
        }),
        {
          description:
            'Information about historical rewards for this progression, if there is any data for it.',
        },
      ),
    ),
    rewardItemSocketOverrideStates: t.Optional(
      t.Record(t.String(), DestinyDestinyProgressionRewardItemSocketOverrideStateSchema, {
        description:
          'Information about items stats and states that have socket overrides, if there is any data for it.',
      }),
    ),
  },
  {
    description:
      'Mostly for historical purposes, we segregate Faction progressions from other progressions. This is just a DestinyProgression with a shortcut for finding the DestinyFactionDefinition of the faction related to the progression.',
  },
)

export const DestinyQuestsDestinyQuestStatusSchema = t.Object(
  {
    questHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The hash identifier for the Quest Item. (Note: Quests are defined as Items, and thus you would use this to look up the quest's DestinyInventoryItemDefinition). For information on all steps in the quest, you can then examine its DestinyInventoryItemDefinition.setData property for Quest Steps (which are *also* items). You can use the Item Definition to display human readable data about the overall quest.",
      }),
    ),
    stepHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier of the current Quest Step, which is also a DestinyInventoryItemDefinition. You can use this to get human readable data about the current step and what to do in that step.',
      }),
    ),
    stepObjectives: t.Optional(
      t.Array(DestinyQuestsDestinyObjectiveProgressSchema, {
        description:
          'A step can have multiple objectives. This will give you the progress for each objective in the current step, in the order in which they are rendered in-game.',
      }),
    ),
    tracked: t.Optional(t.Boolean({ description: 'Whether or not the quest is tracked' })),
    itemInstanceId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "The current Quest Step will be an instanced item in the player's inventory. If you care about that, this is the instance ID of that item.",
      }),
    ),
    completed: t.Optional(
      t.Boolean({
        description:
          'Whether or not the whole quest has been completed, regardless of whether or not you have redeemed the rewards for the quest.',
      }),
    ),
    redeemed: t.Optional(
      t.Boolean({ description: 'Whether or not you have redeemed rewards for this quest.' }),
    ),
    started: t.Optional(t.Boolean({ description: 'Whether or not you have started this quest.' })),
    vendorHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If the quest has a related Vendor that you should talk to in order to initiate the quest/earn rewards/continue the quest, this will be the hash identifier of that Vendor. Look it up its DestinyVendorDefinition.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Data regarding the progress of a Quest for a specific character. Quests are composed of multiple steps, each with potentially multiple objectives: this QuestStatus will return Objective data for the *currently active* step in this quest.',
  },
)

export const DestinyMilestonesDestinyMilestoneActivityPhaseSchema = t.Object(
  {
    complete: t.Optional(t.Boolean({ description: 'Indicates if the phase has been completed.' })),
    phaseHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'In DestinyActivityDefinition, if the activity has phases, there will be a set of phases defined in the "insertionPoints" property. This is the hash that maps to that phase.',
      }),
    ),
  },
  {
    description:
      "Represents whatever information we can return about an explicit phase in an activity. In the future, I hope we'll have more than just \"guh, you done gone and did something,\" but for the forseeable future that's all we've got. I'm making it more than just a list of booleans out of that overly-optimistic hope.",
  },
)

export const DestinyMilestonesDestinyMilestoneActivityCompletionStatusSchema = t.Object(
  {
    completed: t.Optional(
      t.Boolean({
        description:
          'If the activity has been "completed", that information will be returned here.',
      }),
    ),
    phases: t.Optional(
      t.Array(DestinyMilestonesDestinyMilestoneActivityPhaseSchema, {
        description:
          'If the Activity has discrete "phases" that we can track, that info will be here. Otherwise, this value will be NULL. Note that this is a list and not a dictionary: the order implies the ascending order of phases or progression in this activity.',
      }),
    ),
  },
  {
    description:
      "Represents this player's personal completion status for the Activity under a Milestone, if the activity has trackable completion and progress information. (most activities won't, or the concept won't apply. For instance, it makes sense to talk about a tier of a raid as being Completed or having progress, but it doesn't make sense to talk about a Crucible Playlist in those terms.",
  },
)

export const DestinyMilestonesDestinyMilestoneActivityVariantSchema = t.Object(
  {
    activityHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash for the specific variant of the activity related to this milestone. You can pull more detailed static info from the DestinyActivityDefinition, such as difficulty level.',
      }),
    ),
    completionStatus: t.Optional(DestinyMilestonesDestinyMilestoneActivityCompletionStatusSchema),
    activityModeHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "The hash identifier of the most specific Activity Mode under which this activity is played. This is useful for situations where the activity in question is - for instance - a PVP map, but it's not clear what mode the PVP map is being played under. If it's a playlist, this will be less specific: but hopefully useful in some way.",
        }),
        t.Null(),
      ]),
    ),
    activityModeType: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The enumeration equivalent of the most specific Activity Mode under which this activity is played.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description: 'Represents custom data that we know about an individual variant of an activity.',
  },
)

export const DestinyMilestonesDestinyMilestoneActivitySchema = t.Object(
  {
    activityHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The hash of an arbitrarily chosen variant of this activity. We'll go ahead and call that the \"canonical\" activity, because if you're using this value you should only use it for properties that are common across the variants: things like the name of the activity, it's location, etc... Use this hash to look up the DestinyActivityDefinition of this activity for rendering data.",
      }),
    ),
    activityModeHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "The hash identifier of the most specific Activity Mode under which this activity is played. This is useful for situations where the activity in question is - for instance - a PVP map, but it's not clear what mode the PVP map is being played under. If it's a playlist, this will be less specific: but hopefully useful in some way.",
        }),
        t.Null(),
      ]),
    ),
    activityModeType: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The enumeration equivalent of the most specific Activity Mode under which this activity is played.',
        }),
        t.Null(),
      ]),
    ),
    modifierHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          "If the activity has modifiers, this will be the list of modifiers that all variants have in common. Perform lookups against DestinyActivityModifierDefinition which defines the modifier being applied to get at the modifier data. Note that, in the DestinyActivityDefinition, you will see many more modifiers than this being referred to: those are all *possible* modifiers for the activity, not the active ones. Use only the active ones to match what's really live.",
      }),
    ),
    variants: t.Optional(
      t.Array(DestinyMilestonesDestinyMilestoneActivityVariantSchema, {
        description:
          "If you want more than just name/location/etc... you're going to have to dig into and show the variants of the conceptual activity. These will differ in seemingly arbitrary ways, like difficulty level and modifiers applied. Show it in whatever way tickles your fancy.",
      }),
    ),
  },
  {
    description:
      "Sometimes, we know the specific activity that the Milestone wants you to play. This entity provides additional information about that Activity and all of its variants. (sometimes there's only one variant, but I think you get the point)",
  },
)

export const DestinyChallengesDestinyChallengeStatusSchema = t.Object(
  { objective: t.Optional(DestinyQuestsDestinyObjectiveProgressSchema) },
  {
    description:
      'Represents the status and other related information for a challenge that is - or was - available to a player. \r\nA challenge is a bonus objective, generally tacked onto Quests or Activities, that provide additional variations on play.',
  },
)

export const DestinyMilestonesDestinyMilestoneQuestSchema = t.Object(
  {
    questItemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "Quests are defined as Items in content. As such, this is the hash identifier of the DestinyInventoryItemDefinition that represents this quest. It will have pointers to all of the steps in the quest, and display information for the quest (title, description, icon etc) Individual steps will be referred to in the Quest item's DestinyInventoryItemDefinition.setData property, and themselves are Items with their own renderable data.",
      }),
    ),
    status: t.Optional(DestinyQuestsDestinyQuestStatusSchema),
    activity: t.Optional(DestinyMilestonesDestinyMilestoneActivitySchema),
    challenges: t.Optional(
      t.Array(DestinyChallengesDestinyChallengeStatusSchema, {
        description:
          "The activities referred to by this quest can have many associated challenges. They are all contained here, with activityHashes so that you can associate them with the specific activity variants in which they can be found. In retrospect, I probably should have put these under the specific Activity Variants, but it's too late to change it now. Theoretically, a quest without Activities can still have Challenges, which is why this is on a higher level than activity/variants, but it probably should have been in both places. That may come as a later revision.",
      }),
    ),
  },
  {
    description:
      "If a Milestone has one or more Quests, this will contain the live information for the character's status with one of those quests.",
  },
)

export const DestinyMilestonesDestinyMilestoneChallengeActivitySchema = t.Object({
  activityHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  challenges: t.Optional(t.Array(DestinyChallengesDestinyChallengeStatusSchema)),
  modifierHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
      description:
        "If the activity has modifiers, this will be the list of modifiers that all variants have in common. Perform lookups against DestinyActivityModifierDefinition which defines the modifier being applied to get at the modifier data.\r\nNote that, in the DestinyActivityDefinition, you will see many more modifiers than this being referred to: those are all *possible* modifiers for the activity, not the active ones. Use only the active ones to match what's really live.",
    }),
  ),
  booleanActivityOptions: t.Optional(
    t.Record(t.String(), t.Boolean(), {
      description:
        "The set of activity options for this activity, keyed by an identifier that's unique for this activity (not guaranteed to be unique between or across all activities, though should be unique for every *variant* of a given *conceptual* activity: for instance, the original D2 Raid has many variant DestinyActivityDefinitions. While other activities could potentially have the same option hashes, for any given D2 base Raid variant the hash will be unique).\r\nAs a concrete example of this data, the hashes you get for Raids will correspond to the currently active \"Challenge Mode\".\r\nWe don't have any human readable information for these, but savvy 3rd party app users could manually associate the key (a hash identifier for the \"option\" that is enabled/disabled) and the value (whether it's enabled or disabled presently)\r\nOn our side, we don't necessarily even know what these are used for (the game designers know, but we don't), and we have no human readable data for them. In order to use them, you will have to do some experimentation.",
    }),
  ),
  loadoutRequirementIndex: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If returned, this is the index into the DestinyActivityDefinition\'s "loadouts" property, indicating the currently active loadout requirements.',
      }),
      t.Null(),
    ]),
  ),
  phases: t.Optional(
    t.Array(DestinyMilestonesDestinyMilestoneActivityPhaseSchema, {
      description:
        'If the Activity has discrete "phases" that we can track, that info will be here. Otherwise, this value will be NULL. Note that this is a list and not a dictionary: the order implies the ascending order of phases or progression in this activity.',
    }),
  ),
})

export const DestinyMilestonesDestinyMilestoneVendorSchema = t.Object(
  {
    vendorHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier of the Vendor related to this Milestone. You can show useful things from this, such as thier Faction icon or whatever you might care about.',
      }),
    ),
    previewItemHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "If this vendor is featuring a specific item for this event, this will be the hash identifier of that item. I'm taking bets now on how long we go before this needs to be a list or some other, more complex representation instead and I deprecate this too. I'm going to go with 5 months. Calling it now, 2017-09-14 at 9:46pm PST.",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'If a Milestone has one or more Vendors that are relevant to it, this will contain information about that vendor that you can choose to show.',
  },
)

export const DestinyMilestonesDestinyMilestoneRewardEntrySchema = t.Object(
  {
    rewardEntryHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The identifier for the reward entry in question. It is important to look up the related DestinyMilestoneRewardEntryDefinition to get the static details about the reward, which you can do by looking up the milestone's DestinyMilestoneDefinition and examining the DestinyMilestoneDefinition.rewards[rewardCategoryHash].rewardEntries[rewardEntryHash] data.",
      }),
    ),
    earned: t.Optional(t.Boolean({ description: 'If TRUE, the player has earned this reward.' })),
    redeemed: t.Optional(
      t.Boolean({
        description:
          'If TRUE, the player has redeemed/picked up/obtained this reward. Feel free to alias this to "gotTheShinyBauble" in your own codebase.',
      }),
    ),
  },
  {
    description:
      "The character-specific data for a milestone's reward entry. See DestinyMilestoneDefinition for more information about Reward Entries.",
  },
)

export const DestinyMilestonesDestinyMilestoneRewardCategorySchema = t.Object(
  {
    rewardCategoryHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'Look up the relevant DestinyMilestoneDefinition, and then use rewardCategoryHash to look up the category info in DestinyMilestoneDefinition.rewards.',
      }),
    ),
    entries: t.Optional(
      t.Array(DestinyMilestonesDestinyMilestoneRewardEntrySchema, {
        description: 'The individual reward entries for this category, and their status.',
      }),
    ),
  },
  {
    description:
      'Represents a category of "summary" rewards that can be earned for the Milestone regardless of specific quest rewards that can be earned.',
  },
)

export const DestinyMilestonesDestinyMilestoneSchema = t.Object(
  {
    milestoneHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for the Milestone. Use it to look up the DestinyMilestoneDefinition, so you can combine the other data in this contract with static definition data.',
      }),
    ),
    availableQuests: t.Optional(
      t.Array(DestinyMilestonesDestinyMilestoneQuestSchema, {
        description:
          'Indicates what quests are available for this Milestone. Usually this will be only a single Quest, but some quests have multiple available that you can choose from at any given time. All possible quests for a milestone can be found in the DestinyMilestoneDefinition, but they must be combined with this Live data to determine which one(s) are actually active right now. It is possible for Milestones to not have any quests.',
      }),
    ),
    activities: t.Optional(
      t.Array(DestinyMilestonesDestinyMilestoneChallengeActivitySchema, {
        description:
          'The currently active Activities in this milestone, when the Milestone is driven by Challenges.\r\nNot all Milestones have Challenges, but when they do this will indicate the Activities and Challenges under those Activities related to this Milestone.',
      }),
    ),
    values: t.Optional(
      t.Record(t.String(), t.Number({ format: 'float' }), {
        description:
          "Milestones may have arbitrary key/value pairs associated with them, for data that users will want to know about but that doesn't fit neatly into any of the common components such as Quests. A good example of this would be - if this existed in Destiny 1 - the number of wins you currently have on your Trials of Osiris ticket. Looking in the DestinyMilestoneDefinition, you can use the string identifier of this dictionary to look up more info about the value, including localized string content for displaying the value. The value in the dictionary is the floating point number. The definition will tell you how to format this number.",
      }),
    ),
    vendorHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          "A milestone may have one or more active vendors that are \"related\" to it (that provide rewards, or that are the initiators of the Milestone). I already regret this, even as I'm typing it. [I told you I'd regret this] You see, sometimes a milestone may be directly correlated with a set of vendors that provide varying tiers of rewards. The player may not be able to interact with one or more of those vendors. This will return the hashes of the Vendors that the player *can* interact with, allowing you to show their current inventory as rewards or related items to the Milestone or its activities.\r\nBefore we even use it, it's already deprecated! How much of a bummer is that? We need more data.",
      }),
    ),
    vendors: t.Optional(
      t.Array(DestinyMilestonesDestinyMilestoneVendorSchema, {
        description:
          'Replaces vendorHashes, which I knew was going to be trouble the day it walked in the door. This will return not only what Vendors are active and relevant to the activity (in an implied order that you can choose to ignore), but also other data - for example, if the Vendor is featuring a specific item relevant to this event that you should show with them.',
      }),
    ),
    rewards: t.Optional(
      t.Array(DestinyMilestonesDestinyMilestoneRewardCategorySchema, {
        description:
          'If the entity to which this component is attached has known active Rewards for the player, this will detail information about those rewards, keyed by the RewardEntry Hash. (See DestinyMilestoneDefinition for more information about Reward Entries) Note that these rewards are not for the Quests related to the Milestone. Think of these as "overview/checklist" rewards that may be provided for Milestones that may provide rewards for performing a variety of tasks that aren\'t under a specific Quest.',
      }),
    ),
    startDate: t.Optional(
      t.Union([
        t.Date({
          description:
            'If known, this is the date when the event last began or refreshed. It will only be populated for events with fixed and repeating start and end dates.',
        }),
        t.Null(),
      ]),
    ),
    endDate: t.Optional(
      t.Union([
        t.Date({
          description:
            'If known, this is the date when the event will next end or repeat. It will only be populated for events with fixed and repeating start and end dates.',
        }),
        t.Null(),
      ]),
    ),
    order: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Used for ordering milestones in a display to match how we order them in BNet. May pull from static data, or possibly in the future from dynamic information.',
      }),
    ),
  },
  {
    description:
      'Represents a runtime instance of a user\'s milestone status. Live Milestone data should be combined with DestinyMilestoneDefinition data to show the user a picture of what is available for them to do in the game, and their status in regards to said "things to do." Consider it a big, wonky to-do list, or Advisors 3.0 for those who remember the Destiny 1 API.',
  },
)

export const DestinyPerksDestinyPerkReferenceSchema = t.Object(
  {
    perkHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The hash identifier for the perk, which can be used to look up DestinySandboxPerkDefinition if it exists. Be warned, perks frequently do not have user-viewable information. You should examine whether you actually found a name/description in the perk's definition before you show it to the user.",
      }),
    ),
    iconPath: t.Optional(t.String({ description: 'The icon for the perk.' })),
    isActive: t.Optional(
      t.Boolean({
        description:
          "Whether this perk is currently active. (We may return perks that you have not actually activated yet: these represent perks that you should show in the item's tooltip, but that the user has not yet activated.)",
      }),
    ),
    visible: t.Optional(
      t.Boolean({
        description:
          "Some perks provide benefits, but aren't visible in the UI. This value will let you know if this is perk should be shown in your UI.",
      }),
    ),
  },
  {
    description:
      'The list of perks to display in an item tooltip - and whether or not they have been activated.\r\nPerks apply a variety of effects to a character, and are generally either intrinsic to the item or provided in activated talent nodes or sockets.',
  },
)

export const DestinyEntitiesItemsDestinyItemPerksComponentSchema = t.Object(
  {
    perks: t.Optional(
      t.Array(DestinyPerksDestinyPerkReferenceSchema, {
        description:
          'The list of perks to display in an item tooltip - and whether or not they have been activated.',
      }),
    ),
  },
  {
    description:
      "Instanced items can have perks: benefits that the item bestows.\r\nThese are related to DestinySandboxPerkDefinition, and sometimes - but not always - have human readable info. When they do, they are the icons and text that you see in an item's tooltip.\r\nTalent Grids, Sockets, and the item itself can apply Perks, which are then summarized here for your convenience.",
  },
)

export const DestinyArtifactsDestinyArtifactTierItemSchema = t.Object({
  itemHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  isActive: t.Optional(t.Boolean()),
  isVisible: t.Optional(t.Boolean()),
})

export const DestinyArtifactsDestinyArtifactTierSchema = t.Object({
  tierHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  isUnlocked: t.Optional(t.Boolean()),
  pointsToUnlock: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  items: t.Optional(t.Array(DestinyArtifactsDestinyArtifactTierItemSchema)),
})

export const DestinyArtifactsDestinyArtifactCharacterScopedSchema = t.Object({
  artifactHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  pointsUsed: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  resetCount: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  tiers: t.Optional(t.Array(DestinyArtifactsDestinyArtifactTierSchema)),
})

export const DestinyEntitiesCharactersDestinyCharacterProgressionComponentSchema = t.Object(
  {
    progressions: t.Optional(
      t.Record(t.String(), DestinyDestinyProgressionSchema, {
        description:
          "A Dictionary of all known progressions for the Character, keyed by the Progression's hash.\r\nNot all progressions have user-facing data, but those who do will have that data contained in the DestinyProgressionDefinition.",
      }),
    ),
    factions: t.Optional(
      t.Record(t.String(), DestinyProgressionDestinyFactionProgressionSchema, {
        description:
          "A dictionary of all known Factions, keyed by the Faction's hash. It contains data about this character's status with the faction.",
      }),
    ),
    milestones: t.Optional(
      t.Record(t.String(), DestinyMilestonesDestinyMilestoneSchema, {
        description:
          "Milestones are related to the simple progressions shown in the game, but return additional and hopefully helpful information for users about the specifics of the Milestone's status.",
      }),
    ),
    quests: t.Optional(
      t.Array(DestinyQuestsDestinyQuestStatusSchema, {
        description:
          "If the user has any active quests, the quests' statuses will be returned here.\r\n Note that quests have been largely supplanted by Milestones, but that doesn't mean that they won't make a comeback independent of milestones at some point.\r\n (Fun fact: quests came back as I feared they would, but we never looped back to populate this... I'm going to put that in the backlog.)",
      }),
    ),
    uninstancedItemObjectives: t.Optional(
      t.Record(t.String(), t.Array(DestinyQuestsDestinyObjectiveProgressSchema), {
        description:
          "Sometimes, you have items in your inventory that don't have instances, but still have Objective information. This provides you that objective information for uninstanced items. \r\nThis dictionary is keyed by the item's hash: which you can use to look up the name and description for the overall task(s) implied by the objective. The value is the list of objectives for this item, and their statuses.",
      }),
    ),
    uninstancedItemPerks: t.Optional(
      t.Record(t.String(), DestinyEntitiesItemsDestinyItemPerksComponentSchema, {
        description:
          "Sometimes, you have items in your inventory that don't have instances, but still have perks (for example: Trials passage cards). This gives you the perk information for uninstanced items.\r\nThis dictionary is keyed by item hash, which you can use to look up the corresponding item definition. The value is the list of perks states for the item.",
      }),
    ),
    checklists: t.Optional(
      t.Record(t.String(), t.Record(t.String(), t.Boolean()), {
        description:
          "The set of checklists that can be examined for this specific character, keyed by the hash identifier of the Checklist (DestinyChecklistDefinition)\r\nFor each checklist returned, its value is itself a Dictionary keyed by the checklist's hash identifier with the value being a boolean indicating if it's been discovered yet.",
      }),
    ),
    seasonalArtifact: t.Optional(DestinyArtifactsDestinyArtifactCharacterScopedSchema),
    unclaimedOrderRewards: t.Optional(
      t.Record(
        t.String(),
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        { description: 'Unclaimed rewards earned by completing Orders.' },
      ),
    ),
  },
  {
    description:
      'This component returns anything that could be considered "Progression" on a user: data where the user is gaining levels, reputation, completions, rewards, etc...',
  },
)

export const DictionaryComponentResponseOfint64AndDestinyCharacterProgressionComponentSchema =
  t.Object({
    data: t.Optional(
      t.Record(t.String(), DestinyEntitiesCharactersDestinyCharacterProgressionComponentSchema),
    ),
    privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    disabled: t.Optional(
      t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
    ),
  })

export const DestinyCharacterDestinyCharacterCustomizationSchema = t.Object(
  {
    personality: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    face: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    skinColor: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    lipColor: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    eyeColor: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    hairColors: t.Optional(t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }))),
    featureColors: t.Optional(t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }))),
    decalColor: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    wearHelmet: t.Optional(t.Boolean()),
    hairIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    featureIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    decalIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  {
    description:
      "Raw data about the customization options chosen for a character's face and appearance.\r\nYou can look up the relevant class/race/gender combo in DestinyCharacterCustomizationOptionDefinition for the character, and then look up these values within the CustomizationOptions found to pull some data about their choices. Warning: not all of that data is meaningful. Some data has useful icons. Others have nothing, and are only meant for 3D rendering purposes (which we sadly do not expose yet)",
  },
)

export const DestinyCharacterDestinyItemPeerViewSchema = t.Object(
  {
    itemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier of the item in question. Use it to look up the DestinyInventoryItemDefinition of the item for static rendering data.',
      }),
    ),
    dyes: t.Optional(
      t.Array(DestinyDyeReferenceSchema, {
        description: 'The list of dyes that have been applied to this item.',
      }),
    ),
  },
  {
    description:
      'Bare minimum summary information for an item, for the sake of 3D rendering the item.',
  },
)

export const DestinyCharacterDestinyCharacterPeerViewSchema = t.Object(
  { equipment: t.Optional(t.Array(DestinyCharacterDestinyItemPeerViewSchema)) },
  {
    description:
      "A minimal view of a character's equipped items, for the purpose of rendering a summary screen or showing the character in 3D.",
  },
)

export const DestinyEntitiesCharactersDestinyCharacterRenderComponentSchema = t.Object(
  {
    customDyes: t.Optional(
      t.Array(DestinyDyeReferenceSchema, {
        description:
          "Custom dyes, calculated by iterating over the character's equipped items. Useful for pre-fetching all of the dye data needed from our server.",
      }),
    ),
    customization: t.Optional(DestinyCharacterDestinyCharacterCustomizationSchema),
    peerView: t.Optional(DestinyCharacterDestinyCharacterPeerViewSchema),
  },
  {
    description:
      "Only really useful if you're attempting to render the character's current appearance in 3D, this returns a bare minimum of information, pre-aggregated, that you'll need to perform that rendering. Note that you need to combine this with other 3D assets and data from our servers.\r\nExamine the Javascript returned by https://bungie.net/sharedbundle/spasm to see how we use this data, but be warned: the rabbit hole goes pretty deep.",
  },
)

export const DictionaryComponentResponseOfint64AndDestinyCharacterRenderComponentSchema = t.Object({
  data: t.Optional(
    t.Record(t.String(), DestinyEntitiesCharactersDestinyCharacterRenderComponentSchema),
  ),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyDefinitionsDestinyActivityRewardItemSchema = t.Object({
  itemQuantity: t.Optional(DestinyDestinyItemQuantitySchema),
  uiStyle: t.Optional(t.String()),
})

export const DestinyDefinitionsDestinyActivityRewardMappingSchema = t.Object({
  displayBehavior: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  rewardItems: t.Optional(t.Array(DestinyDefinitionsDestinyActivityRewardItemSchema)),
})

export const DestinyDestinyActivitySchema = t.Object(
  {
    activityHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier of the Activity. Use this to look up the DestinyActivityDefinition of the activity.',
      }),
    ),
    isNew: t.Optional(
      t.Boolean({
        description: 'If true, then the activity should have a "new" indicator in the Director UI.',
      }),
    ),
    canLead: t.Optional(
      t.Boolean({
        description: 'If true, the user is allowed to lead a Fireteam into this activity.',
      }),
    ),
    canJoin: t.Optional(
      t.Boolean({
        description: 'If true, the user is allowed to join with another Fireteam in this activity.',
      }),
    ),
    isCompleted: t.Optional(
      t.Boolean({
        description:
          "If true, we both have the ability to know that the user has completed this activity and they have completed it. Unfortunately, we can't necessarily know this for all activities. As such, this should probably only be used if you already know in advance which specific activities you wish to check.",
      }),
    ),
    isVisible: t.Optional(
      t.Boolean({ description: 'If true, the user should be able to see this activity.' }),
    ),
    displayLevel: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The difficulty level of the activity, if applicable.',
        }),
        t.Null(),
      ]),
    ),
    recommendedLight: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The recommended light level for the activity, if applicable.',
        }),
        t.Null(),
      ]),
    ),
    difficultyTier: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'A DestinyActivityDifficultyTier enum value indicating the difficulty of the activity.',
      }),
    ),
    challenges: t.Optional(t.Array(DestinyChallengesDestinyChallengeStatusSchema)),
    modifierHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          "If the activity has modifiers, this will be the list of modifiers that all variants have in common. Perform lookups against DestinyActivityModifierDefinition which defines the modifier being applied to get at the modifier data.\r\nNote that, in the DestinyActivityDefinition, you will see many more modifiers than this being referred to: those are all *possible* modifiers for the activity, not the active ones. Use only the active ones to match what's really live.",
      }),
    ),
    booleanActivityOptions: t.Optional(
      t.Record(t.String(), t.Boolean(), {
        description:
          "The set of activity options for this activity, keyed by an identifier that's unique for this activity (not guaranteed to be unique between or across all activities, though should be unique for every *variant* of a given *conceptual* activity: for instance, the original D2 Raid has many variant DestinyActivityDefinitions. While other activities could potentially have the same option hashes, for any given D2 base Raid variant the hash will be unique).\r\nAs a concrete example of this data, the hashes you get for Raids will correspond to the currently active \"Challenge Mode\".\r\nWe don't have any human readable information for these, but savvy 3rd party app users could manually associate the key (a hash identifier for the \"option\" that is enabled/disabled) and the value (whether it's enabled or disabled presently)\r\nOn our side, we don't necessarily even know what these are used for (the game designers know, but we don't), and we have no human readable data for them. In order to use them, you will have to do some experimentation.",
      }),
    ),
    loadoutRequirementIndex: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'If returned, this is the index into the DestinyActivityDefinition\'s "loadouts" property, indicating the currently active loadout requirements.',
        }),
        t.Null(),
      ]),
    ),
    visibleRewards: t.Optional(
      t.Array(DestinyDefinitionsDestinyActivityRewardMappingSchema, {
        description:
          'A filtered list of reward mappings with only the currently visible reward items.',
      }),
    ),
    isFocusedActivity: t.Optional(
      t.Boolean({
        description:
          'Whether or not this activity is currently in the "featured" carousel of the Portal',
      }),
    ),
    leaderRequirementFailureIndices: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description: 'Indexes of failure if this activity is inaccessible as a fireteam leader',
      }),
    ),
    fireteamRequirementFailureIndices: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description: 'Indexes of failure if this activity is inaccessible as a fireteam member',
      }),
    ),
  },
  {
    description:
      'Represents the "Live" data that we can obtain about a Character\'s status with a specific Activity. This will tell you whether the character can participate in the activity, as well as some other basic mutable information. \r\nMeant to be combined with static DestinyActivityDefinition data for a full picture of the Activity.',
  },
)

export const DestinyDefinitionsFireteamFinderDestinyActivityInteractableReferenceSchema = t.Object({
  activityInteractableHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  activityInteractableElementIndex: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const DestinyDestinyActivitySkullComponentSchema = t.Object({
  hash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  skullIdentifierHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  isEnabled: t.Optional(t.Boolean()),
})

export const DestinyDestinyActivityDifficultyTierComponentSchema = t.Object({
  difficultyTierIndex: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  fixedActivitySkulls: t.Optional(t.Array(DestinyDestinyActivitySkullComponentSchema)),
})

export const DestinyDestinyActivityDifficultyTierCollectionComponentSchema = t.Object({
  difficultyTierCollectionHash: t.Optional(
    t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
  ),
  difficultyTiers: t.Optional(t.Array(DestinyDestinyActivityDifficultyTierComponentSchema)),
})

export const DestinyDestinyActivitySelectableSkullCollectionComponentSchema = t.Object({
  selectableSkullCollectionHash: t.Optional(
    t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
  ),
  selectableSkulls: t.Optional(t.Array(DestinyDestinyActivitySkullComponentSchema)),
})

export const DestinyEntitiesCharactersDestinyCharacterActivitiesComponentSchema = t.Object(
  {
    dateActivityStarted: t.Optional(
      t.Date({ description: 'The last date that the user started playing an activity.' }),
    ),
    availableActivities: t.Optional(
      t.Array(DestinyDestinyActivitySchema, {
        description: 'The list of activities that the user can play.',
      }),
    ),
    availableActivityInteractables: t.Optional(
      t.Array(DestinyDefinitionsFireteamFinderDestinyActivityInteractableReferenceSchema, {
        description: 'The list of activity interactables that the player can interact with.',
      }),
    ),
    difficultyTierCollections: t.Optional(
      t.Record(t.String(), DestinyDestinyActivityDifficultyTierCollectionComponentSchema, {
        description: 'The activity difficulty tier states for this character.',
      }),
    ),
    selectableSkullCollections: t.Optional(
      t.Record(t.String(), DestinyDestinyActivitySelectableSkullCollectionComponentSchema, {
        description: 'The selectable activity skulls states for this character.',
      }),
    ),
    currentActivityHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'If the user is in an activity, this will be the hash of the Activity being played. Note that you must combine this info with currentActivityModeHash to get a real picture of what the user is doing right now. For instance, PVP "Activities" are just maps: it\'s the ActivityMode that determines what type of PVP game they\'re playing.',
      }),
    ),
    currentActivityModeHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "If the user is in an activity, this will be the hash of the activity mode being played. Combine with currentActivityHash to give a person a full picture of what they're doing right now.",
      }),
    ),
    currentActivityModeType: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: "And the current activity's most specific mode type, if it can be found.",
        }),
        t.Null(),
      ]),
    ),
    currentActivityModeHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          "If the user is in an activity, this will be the hashes of the DestinyActivityModeDefinition being played. Combine with currentActivityHash to give a person a full picture of what they're doing right now.",
      }),
    ),
    currentActivityModeTypes: t.Optional(
      t.Array(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
        }),
        {
          description:
            'All Activity Modes that apply to the current activity being played, in enum form.',
        },
      ),
    ),
    currentPlaylistActivityHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If the user is in a playlist, this is the hash identifier for the playlist that they chose.',
        }),
        t.Null(),
      ]),
    ),
    lastCompletedStoryHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'This will have the activity hash of the last completed story/campaign mission, in case you care about that.',
      }),
    ),
  },
  {
    description:
      "This component holds activity data for a character. It will tell you about the character's current activity status, as well as activities that are available to the user.",
  },
)

export const DictionaryComponentResponseOfint64AndDestinyCharacterActivitiesComponentSchema =
  t.Object({
    data: t.Optional(
      t.Record(t.String(), DestinyEntitiesCharactersDestinyCharacterActivitiesComponentSchema),
    ),
    privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    disabled: t.Optional(
      t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
    ),
  })

export const DictionaryComponentResponseOfint64AndDestinyKiosksComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyComponentsKiosksDestinyKiosksComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DictionaryComponentResponseOfint64AndDestinyPlugSetsComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyComponentsPlugSetsDestinyPlugSetsComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyEntitiesItemsDestinyItemObjectivesComponentSchema = t.Object(
  {
    objectives: t.Optional(
      t.Array(DestinyQuestsDestinyObjectiveProgressSchema, {
        description:
          'If the item has a hard association with objectives, your progress on them will be defined here. \r\nObjectives are our standard way to describe a series of tasks that have to be completed for a reward.',
      }),
    ),
    flavorObjective: t.Optional(DestinyQuestsDestinyObjectiveProgressSchema),
    dateCompleted: t.Optional(
      t.Union([
        t.Date({
          description:
            "If we have any information on when these objectives were completed, this will be the date of that completion. This won't be on many items, but could be interesting for some items that do store this information.",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Items can have objectives and progression. When you request this block, you will obtain information about any Objectives and progression tied to this item.',
  },
)

export const DictionaryComponentResponseOfuint32AndDestinyItemObjectivesComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesItemsDestinyItemObjectivesComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DictionaryComponentResponseOfuint32AndDestinyItemPerksComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesItemsDestinyItemPerksComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyBaseItemComponentSetOfuint32Schema = t.Object({
  objectives: t.Optional(
    DictionaryComponentResponseOfuint32AndDestinyItemObjectivesComponentSchema,
  ),
  perks: t.Optional(DictionaryComponentResponseOfuint32AndDestinyItemPerksComponentSchema),
})

export const DictionaryComponentResponseOfint64AndDestinyPresentationNodesComponentSchema =
  t.Object({
    data: t.Optional(
      t.Record(t.String(), DestinyComponentsPresentationDestinyPresentationNodesComponentSchema),
    ),
    privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    disabled: t.Optional(
      t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
    ),
  })

export const DestinyComponentsRecordsDestinyCharacterRecordsComponentSchema = t.Object({
  featuredRecordHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  ),
  records: t.Optional(t.Record(t.String(), DestinyComponentsRecordsDestinyRecordComponentSchema)),
  recordCategoriesRootNodeHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The hash for the root presentation node definition of Triumph categories.',
    }),
  ),
  recordSealsRootNodeHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The hash for the root presentation node definition of Triumph Seals.',
    }),
  ),
})

export const DictionaryComponentResponseOfint64AndDestinyCharacterRecordsComponentSchema = t.Object(
  {
    data: t.Optional(
      t.Record(t.String(), DestinyComponentsRecordsDestinyCharacterRecordsComponentSchema),
    ),
    privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    disabled: t.Optional(
      t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
    ),
  },
)

export const DestinyComponentsCollectiblesDestinyCollectiblesComponentSchema = t.Object({
  collectibles: t.Optional(
    t.Record(t.String(), DestinyComponentsCollectiblesDestinyCollectibleComponentSchema),
  ),
  collectionCategoriesRootNodeHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The hash for the root presentation node definition of Collection categories.',
    }),
  ),
  collectionBadgesRootNodeHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The hash for the root presentation node definition of Collection Badges.',
    }),
  ),
})

export const DictionaryComponentResponseOfint64AndDestinyCollectiblesComponentSchema = t.Object({
  data: t.Optional(
    t.Record(t.String(), DestinyComponentsCollectiblesDestinyCollectiblesComponentSchema),
  ),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DictionaryComponentResponseOfint64AndDestinyStringVariablesComponentSchema = t.Object({
  data: t.Optional(
    t.Record(t.String(), DestinyComponentsStringVariablesDestinyStringVariablesComponentSchema),
  ),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyComponentsCraftablesDestinyCraftableSocketPlugComponentSchema = t.Object({
  plugItemHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  failedRequirementIndexes: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description: 'Index into the unlock requirements to display failure descriptions',
    }),
  ),
})

export const DestinyComponentsCraftablesDestinyCraftableSocketComponentSchema = t.Object({
  plugSetHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  plugs: t.Optional(
    t.Array(DestinyComponentsCraftablesDestinyCraftableSocketPlugComponentSchema, {
      description: 'Unlock state for plugs in the socket plug set definition',
    }),
  ),
})

export const DestinyComponentsCraftablesDestinyCraftableComponentSchema = t.Object({
  visible: t.Optional(t.Boolean()),
  failedRequirementIndexes: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description:
        'If the requirements are not met for crafting this item, these will index into the list of failure strings.',
    }),
  ),
  sockets: t.Optional(
    t.Array(DestinyComponentsCraftablesDestinyCraftableSocketComponentSchema, {
      description: 'Plug item state for the crafting sockets.',
    }),
  ),
})

export const DestinyComponentsCraftablesDestinyCraftablesComponentSchema = t.Object({
  craftables: t.Optional(
    t.Record(t.String(), DestinyComponentsCraftablesDestinyCraftableComponentSchema, {
      description: 'A map of craftable item hashes to craftable item state components.',
    }),
  ),
  craftingRootNodeHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The hash for the root presentation node definition of craftable item categories.',
    }),
  ),
})

export const DictionaryComponentResponseOfint64AndDestinyCraftablesComponentSchema = t.Object({
  data: t.Optional(
    t.Record(t.String(), DestinyComponentsCraftablesDestinyCraftablesComponentSchema),
  ),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyEntitiesItemsDestinyItemInstanceEnergySchema = t.Object({
  energyTypeHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The type of energy for this item. Plugs that require Energy can only be inserted if they have the "Any" Energy Type or the matching energy type of this item. This is a reference to the DestinyEnergyTypeDefinition for the energy type, where you can find extended info about it.',
    }),
  ),
  energyType: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'This is the enum version of the Energy Type value, for convenience.',
    }),
  ),
  energyCapacity: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The total capacity of Energy that the item currently has, regardless of if it is currently being used.',
    }),
  ),
  energyUsed: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The amount of Energy currently in use by inserted plugs.',
    }),
  ),
  energyUnused: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The amount of energy still available for inserting new plugs.',
    }),
  ),
})

export const DestinyEntitiesItemsDestinyItemInstanceComponentSchema = t.Object(
  {
    damageType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "If the item has a damage type, this is the item's current damage type.",
      }),
    ),
    damageTypeHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "The current damage type's hash, so you can look up localized info and icons for it.",
        }),
        t.Null(),
      ]),
    ),
    primaryStat: t.Optional(DestinyDestinyStatSchema),
    itemLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The Item\'s "Level" has the most significant bearing on its stats, such as Light and Power.',
      }),
    ),
    quality: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The "Quality" of the item has a lesser - but still impactful - bearing on stats like Light and Power.',
      }),
    ),
    isEquipped: t.Optional(
      t.Boolean({ description: 'Is the item currently equipped on the given character?' }),
    ),
    canEquip: t.Optional(
      t.Boolean({
        description:
          'If this is an equippable item, you can check it here. There are permanent as well as transitory reasons why an item might not be able to be equipped: check cannotEquipReason for details.',
      }),
    ),
    equipRequiredLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If the item cannot be equipped until you reach a certain level, that level will be reflected here.',
      }),
    ),
    unlockHashesRequiredToEquip: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'Sometimes, there are limitations to equipping that are represented by character-level flags called "unlocks".\r\nThis is a list of flags that they need in order to equip the item that the character has not met. Use these to look up the descriptions to show in your UI by looking up the relevant DestinyUnlockDefinitions for the hashes.',
      }),
    ),
    cannotEquipReason: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "If you cannot equip the item, this is a flags enum that enumerates all of the reasons why you couldn't equip the item. You may need to refine your UI further by using unlockHashesRequiredToEquip and equipRequiredLevel.",
      }),
    ),
    breakerType: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'If populated, this item has a breaker type corresponding to the given value. See DestinyBreakerTypeDefinition for more details.',
        }),
        t.Null(),
      ]),
    ),
    breakerTypeHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "If populated, this is the hash identifier for the item's breaker type. See DestinyBreakerTypeDefinition for more details.",
        }),
        t.Null(),
      ]),
    ),
    energy: t.Optional(DestinyEntitiesItemsDestinyItemInstanceEnergySchema),
    gearTier: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Gear Tier, if applicable, fished up from the unlock value items.gear_tier',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'If an item is "instanced", this will contain information about the item\'s instance that doesn\'t fit easily into other components. One might say this is the "essential" instance data for the item.\r\nItems are instanced if they require information or state that can vary. For instance, weapons are Instanced: they are given a unique identifier, uniquely generated stats, and can have their properties altered. Non-instanced items have none of these things: for instance, Glimmer has no unique properties aside from how much of it you own.\r\nYou can tell from an item\'s definition whether it will be instanced or not by looking at the DestinyInventoryItemDefinition\'s definition.inventory.isInstanceItem property.',
  },
)

export const DictionaryComponentResponseOfint64AndDestinyItemInstanceComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesItemsDestinyItemInstanceComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyEntitiesItemsDestinyItemRenderComponentSchema = t.Object(
  {
    useCustomDyes: t.Optional(
      t.Boolean({
        description: 'If you should use custom dyes on this item, it will be indicated here.',
      }),
    ),
    artRegions: t.Optional(
      t.Record(
        t.String(),
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        {
          description:
            'A dictionary for rendering gear components, with:\r\nkey = Art Arrangement Region Index\r\nvalue = The chosen Arrangement Index for the Region, based on the value of a stat on the item used for making the choice.',
        },
      ),
    ),
  },
  {
    description:
      'Many items can be rendered in 3D. When you request this block, you will obtain the custom data needed to render this specific instance of the item.',
  },
)

export const DictionaryComponentResponseOfint64AndDestinyItemRenderComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesItemsDestinyItemRenderComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyEntitiesItemsDestinyItemStatsComponentSchema = t.Object(
  {
    stats: t.Optional(
      t.Record(t.String(), DestinyDestinyStatSchema, {
        description:
          'If the item has stats that it provides (damage, defense, etc...), it will be given here.',
      }),
    ),
  },
  {
    description:
      "If you want the stats on an item's instanced data, get this component.\r\nThese are stats like Attack, Defense etc... and *not* historical stats.\r\nNote that some stats have additional computation in-game at runtime - for instance, Magazine Size - and thus these stats might not be 100% accurate compared to what you see in-game for some stats. I know, it sucks. I hate it too.",
  },
)

export const DictionaryComponentResponseOfint64AndDestinyItemStatsComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesItemsDestinyItemStatsComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyEntitiesItemsDestinyItemSocketStateSchema = t.Object(
  {
    plugHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "The currently active plug, if any.\r\nNote that, because all plugs are statically defined, its effect on stats and perks can be statically determined using the plug item's definition. The stats and perks can be taken at face value on the plug item as the stats and perks it will provide to the user/item.",
        }),
        t.Null(),
      ]),
    ),
    isEnabled: t.Optional(
      t.Boolean({
        description:
          "Even if a plug is inserted, it doesn't mean it's enabled.\r\nThis flag indicates whether the plug is active and providing its benefits.",
      }),
    ),
    isVisible: t.Optional(
      t.Boolean({
        description:
          "A plug may theoretically provide benefits but not be visible - for instance, some older items use a plug's damage type perk to modify their own damage type. These, though they are not visible, still affect the item. This field indicates that state.\r\nAn invisible plug, while it provides benefits if it is Enabled, cannot be directly modified by the user.",
      }),
    ),
    enableFailIndexes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          "If a plug is inserted but not enabled, this will be populated with indexes into the plug item definition's plug.enabledRules property, so that you can show the reasons why it is not enabled.",
      }),
    ),
  },
  {
    description:
      'The status of a given item\'s socket. (which plug is inserted, if any: whether it is enabled, what "reusable" plugs can be inserted, etc...)\r\nIf I had it to do over, this would probably have a DestinyItemPlug representing the inserted item instead of most of these properties. :shrug:',
  },
)

export const DestinyEntitiesItemsDestinyItemSocketsComponentSchema = t.Object(
  {
    sockets: t.Optional(
      t.Array(DestinyEntitiesItemsDestinyItemSocketStateSchema, {
        description: 'The list of all sockets on the item, and their status information.',
      }),
    ),
  },
  {
    description:
      'Instanced items can have sockets, which are slots on the item where plugs can be inserted.\r\nSockets are a bit complex: be sure to examine the documentation on the DestinyInventoryItemDefinition\'s "socket" block and elsewhere on these objects for more details.',
  },
)

export const DictionaryComponentResponseOfint64AndDestinyItemSocketsComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesItemsDestinyItemSocketsComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinySocketsDestinyItemPlugBaseSchema = t.Object({
  plugItemHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The hash identifier of the DestinyInventoryItemDefinition that represents this plug.',
    }),
  ),
  canInsert: t.Optional(
    t.Boolean({
      description: 'If true, this plug has met all of its insertion requirements. Big if true.',
    }),
  ),
  enabled: t.Optional(
    t.Boolean({ description: 'If true, this plug will provide its benefits while inserted.' }),
  ),
  insertFailIndexes: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description:
        "If the plug cannot be inserted for some reason, this will have the indexes into the plug item definition's plug.insertionRules property, so you can show the reasons why it can't be inserted.\r\nThis list will be empty if the plug can be inserted.",
    }),
  ),
  enableFailIndexes: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description:
        "If a plug is not enabled, this will be populated with indexes into the plug item definition's plug.enabledRules property, so that you can show the reasons why it is not enabled.\r\nThis list will be empty if the plug is enabled.",
    }),
  ),
  stackSize: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'If available, this is the stack size to display for the socket plug item.',
      }),
      t.Null(),
    ]),
  ),
  maxStackSize: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If available, this is the maximum stack size to display for the socket plug item.',
      }),
      t.Null(),
    ]),
  ),
})

export const DestinyComponentsItemsDestinyItemReusablePlugsComponentSchema = t.Object({
  plugs: t.Optional(
    t.Record(t.String(), t.Array(DestinySocketsDestinyItemPlugBaseSchema), {
      description:
        "If the item supports reusable plugs, this is the list of plugs that are allowed to be used for the socket, and any relevant information about whether they are \"enabled\", whether they are allowed to be inserted, and any other information such as objectives.\r\n A Reusable Plug is a plug that you can always insert into this socket as long as its insertion rules are passed, regardless of whether or not you have the plug in your inventory. An example of it failing an insertion rule would be if it has an Objective that needs to be completed before it can be inserted, and that objective hasn't been completed yet.\r\n In practice, a socket will *either* have reusable plugs *or* it will allow for plugs in your inventory to be inserted. See DestinyInventoryItemDefinition.socket for more info.\r\n KEY = The INDEX into the item's list of sockets. VALUE = The set of plugs for that socket.\r\n If a socket doesn't have any reusable plugs defined at the item scope, there will be no entry for that socket.",
    }),
  ),
})

export const DictionaryComponentResponseOfint64AndDestinyItemReusablePlugsComponentSchema =
  t.Object({
    data: t.Optional(
      t.Record(t.String(), DestinyComponentsItemsDestinyItemReusablePlugsComponentSchema),
    ),
    privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    disabled: t.Optional(
      t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
    ),
  })

export const DestinyComponentsItemsDestinyItemPlugObjectivesComponentSchema = t.Object({
  objectivesPerPlug: t.Optional(
    t.Record(t.String(), t.Array(DestinyQuestsDestinyObjectiveProgressSchema), {
      description:
        "This set of data is keyed by the Item Hash (DestinyInventoryItemDefinition) of the plug whose objectives are being returned, with the value being the list of those objectives.\r\n What if two plugs with the same hash are returned for an item, you ask?\r\n Good question! They share the same item-scoped state, and as such would have identical objective state as a result. How's that for convenient.\r\n Sometimes, Plugs may have objectives: generally, these are used for flavor and display purposes. For instance, a Plug might be tracking the number of PVP kills you have made. It will use the parent item's data about that tracking status to determine what to show, and will generally show it using the DestinyObjectiveDefinition's progressDescription property. Refer to the plug's itemHash and objective property for more information if you would like to display even more data.",
    }),
  ),
})

export const DictionaryComponentResponseOfint64AndDestinyItemPlugObjectivesComponentSchema =
  t.Object({
    data: t.Optional(
      t.Record(t.String(), DestinyComponentsItemsDestinyItemPlugObjectivesComponentSchema),
    ),
    privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    disabled: t.Optional(
      t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
    ),
  })

export const DestinyDestinyTalentNodeStatBlockSchema = t.Object(
  {
    currentStepStats: t.Optional(
      t.Array(DestinyDestinyStatSchema, {
        description:
          'The stat benefits conferred when this talent node is activated for the current Step that is active on the node.',
      }),
    ),
    nextStepStats: t.Optional(
      t.Array(DestinyDestinyStatSchema, {
        description:
          'This is a holdover from the old days of Destiny 1, when a node could be activated multiple times, conferring multiple steps worth of benefits: you would use this property to show what activating the "next" step on the node would provide vs. what the current step is providing. While Nodes are currently not being used this way, the underlying system for this functionality still exists. I hesitate to remove this property while the ability for designers to make such a talent grid still exists. Whether you want to show it is up to you.',
      }),
    ),
  },
  {
    description:
      "This property has some history. A talent grid can provide stats on both the item it's related to and the character equipping the item. This returns data about those stat bonuses.",
  },
)

export const DestinyDestinyTalentNodeSchema = t.Object(
  {
    nodeIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The index of the Talent Node being referred to (an index into DestinyTalentGridDefinition.nodes[]). CONTENT VERSION DEPENDENT.',
      }),
    ),
    nodeHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The hash of the Talent Node being referred to (in DestinyTalentGridDefinition.nodes). Deceptively CONTENT VERSION DEPENDENT. We have no guarantee of the hash's immutability between content versions.",
      }),
    ),
    state: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "An DestinyTalentNodeState enum value indicating the node's state: whether it can be activated or swapped, and why not if neither can be performed.",
      }),
    ),
    isActivated: t.Optional(
      t.Boolean({
        description:
          "If true, the node is activated: it's current step then provides its benefits.",
      }),
    ),
    stepIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The currently relevant Step for the node. It is this step that has rendering data for the node and the benefits that are provided if the node is activated. (the actual rules for benefits provided are extremely complicated in theory, but with how Talent Grids are being used in Destiny 2 you don't have to worry about a lot of those old Destiny 1 rules.) This is an index into: DestinyTalentGridDefinition.nodes[nodeIndex].steps[stepIndex]",
      }),
    ),
    materialsToUpgrade: t.Optional(
      t.Array(DestinyDefinitionsDestinyMaterialRequirementSchema, {
        description:
          'If the node has material requirements to be activated, this is the list of those requirements.',
      }),
    ),
    activationGridLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The progression level required on the Talent Grid in order to be able to activate this talent node. Talent Grids have their own Progression - similar to Character Level, but in this case it is experience related to the item itself.',
      }),
    ),
    progressPercent: t.Optional(
      t.Number({
        format: 'float',
        description:
          "If you want to show a progress bar or circle for how close this talent node is to being activate-able, this is the percentage to show. It follows the node's underlying rules about when the progress bar should first show up, and when it should be filled.",
      }),
    ),
    hidden: t.Optional(
      t.Boolean({
        description:
          "Whether or not the talent node is actually visible in the game's UI. Whether you want to show it in your own UI is up to you! I'm not gonna tell you who to sock it to.",
      }),
    ),
    nodeStatsBlock: t.Optional(DestinyDestinyTalentNodeStatBlockSchema),
  },
  {
    description:
      "I see you've come to find out more about Talent Nodes. I'm so sorry. Talent Nodes are the conceptual, visual nodes that appear on Talent Grids. Talent Grids, in Destiny 1, were found on almost every instanced item: they had Nodes that could be activated to change the properties of the item. In Destiny 2, Talent Grids only exist for Builds/Subclasses, and while the basic concept is the same (Nodes can be activated once you've gained sufficient Experience on the Item, and provide effects), there are some new concepts from Destiny 1. Examine DestinyTalentGridDefinition and its subordinates for more information. This is the \"Live\" information for the current status of a Talent Node on a specific item. Talent Nodes have many Steps, but only one can be active at any one time: and it is the Step that determines both the visual and the game state-changing properties that the Node provides. Examine this and DestinyTalentNodeStepDefinition carefully. *IMPORTANT NOTE* Talent Nodes are, unfortunately, Content Version DEPENDENT. Though they refer to hashes for Nodes and Steps, those hashes are not guaranteed to be immutable across content versions. This is a source of great exasperation for me, but as a result anyone using Talent Grid data must ensure that the content version of their static content matches that of the server responses before showing or making decisions based on talent grid data.",
  },
)

export const DestinyEntitiesItemsDestinyItemTalentGridComponentSchema = t.Object(
  {
    talentGridHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "Most items don't have useful talent grids anymore, but Builds in particular still do.\r\nYou can use this hash to lookup the DestinyTalentGridDefinition attached to this item, which will be crucial for understanding the node values on the item.",
      }),
    ),
    nodes: t.Optional(
      t.Array(DestinyDestinyTalentNodeSchema, {
        description:
          'Detailed information about the individual nodes in the talent grid.\r\nA node represents a single visual "pip" in the talent grid or Build detail view, though each node may have multiple "steps" which indicate the actual bonuses and visual representation of that node.',
      }),
    ),
    isGridComplete: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the talent grid on this item is completed, and thus whether it should have a gold border around it.\r\nOnly will be true if the item actually *has* a talent grid, and only then if it is completed (i.e. every exclusive set has an activated node, and every non-exclusive set node has been activated)',
      }),
    ),
    gridProgression: t.Optional(DestinyDestinyProgressionSchema),
  },
  {
    description:
      "Well, we're here in Destiny 2, and Talent Grids are unfortunately still around.\r\nThe good news is that they're pretty much only being used for certain base information on items and for Builds/Subclasses. The bad news is that they still suck. If you really want this information, grab this component.\r\nAn important note is that talent grids are defined as such:\r\nA Grid has 1:M Nodes, which has 1:M Steps.\r\nAny given node can only have a single step active at one time, which represents the actual visual contents and effects of the Node (for instance, if you see a \"Super Cool Bonus\" node, the actual icon and text for the node is coming from the current Step of that node).\r\nNodes can be grouped into exclusivity sets *and* as of D2, exclusivity groups (which are collections of exclusivity sets that affect each other).\r\nSee DestinyTalentGridDefinition for more information. Brace yourself, the water's cold out there in the deep end.",
  },
)

export const DictionaryComponentResponseOfint64AndDestinyItemTalentGridComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesItemsDestinyItemTalentGridComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyComponentsItemsDestinyItemPlugComponentSchema = t.Object(
  {
    plugObjectives: t.Optional(
      t.Array(DestinyQuestsDestinyObjectiveProgressSchema, {
        description:
          "Sometimes, Plugs may have objectives: these are often used for flavor and display purposes, but they can be used for any arbitrary purpose (both fortunately and unfortunately). Recently (with Season 2) they were expanded in use to be used as the \"gating\" for whether the plug can be inserted at all. For instance, a Plug might be tracking the number of PVP kills you have made. It will use the parent item's data about that tracking status to determine what to show, and will generally show it using the DestinyObjectiveDefinition's progressDescription property. Refer to the plug's itemHash and objective property for more information if you would like to display even more data.",
      }),
    ),
    plugItemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier of the DestinyInventoryItemDefinition that represents this plug.',
      }),
    ),
    canInsert: t.Optional(
      t.Boolean({
        description: 'If true, this plug has met all of its insertion requirements. Big if true.',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({ description: 'If true, this plug will provide its benefits while inserted.' }),
    ),
    insertFailIndexes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          "If the plug cannot be inserted for some reason, this will have the indexes into the plug item definition's plug.insertionRules property, so you can show the reasons why it can't be inserted.\r\nThis list will be empty if the plug can be inserted.",
      }),
    ),
    enableFailIndexes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          "If a plug is not enabled, this will be populated with indexes into the plug item definition's plug.enabledRules property, so that you can show the reasons why it is not enabled.\r\nThis list will be empty if the plug is enabled.",
      }),
    ),
    stackSize: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'If available, this is the stack size to display for the socket plug item.',
        }),
        t.Null(),
      ]),
    ),
    maxStackSize: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'If available, this is the maximum stack size to display for the socket plug item.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Plugs are non-instanced items that can provide Stat and Perk benefits when socketed into an instanced item. Items have Sockets, and Plugs are inserted into Sockets.\r\nThis component finds all items that are considered "Plugs" in your inventory, and return information about the plug aside from any specific Socket into which it could be inserted.',
  },
)

export const DictionaryComponentResponseOfuint32AndDestinyItemPlugComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyComponentsItemsDestinyItemPlugComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DictionaryComponentResponseOfint64AndDestinyItemObjectivesComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesItemsDestinyItemObjectivesComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DictionaryComponentResponseOfint64AndDestinyItemPerksComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesItemsDestinyItemPerksComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyItemComponentSetOfint64Schema = t.Object({
  instances: t.Optional(DictionaryComponentResponseOfint64AndDestinyItemInstanceComponentSchema),
  renderData: t.Optional(DictionaryComponentResponseOfint64AndDestinyItemRenderComponentSchema),
  stats: t.Optional(DictionaryComponentResponseOfint64AndDestinyItemStatsComponentSchema),
  sockets: t.Optional(DictionaryComponentResponseOfint64AndDestinyItemSocketsComponentSchema),
  reusablePlugs: t.Optional(
    DictionaryComponentResponseOfint64AndDestinyItemReusablePlugsComponentSchema,
  ),
  plugObjectives: t.Optional(
    DictionaryComponentResponseOfint64AndDestinyItemPlugObjectivesComponentSchema,
  ),
  talentGrids: t.Optional(
    DictionaryComponentResponseOfint64AndDestinyItemTalentGridComponentSchema,
  ),
  plugStates: t.Optional(DictionaryComponentResponseOfuint32AndDestinyItemPlugComponentSchema),
  objectives: t.Optional(DictionaryComponentResponseOfint64AndDestinyItemObjectivesComponentSchema),
  perks: t.Optional(DictionaryComponentResponseOfint64AndDestinyItemPerksComponentSchema),
})

export const DestinyComponentsInventoryDestinyMaterialRequirementStateSchema = t.Object({
  itemHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        "The hash identifier of the material required. Use it to look up the material's DestinyInventoryItemDefinition.",
    }),
  ),
  count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The amount of the material required.',
    }),
  ),
  stackSize: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'A value for the amount of a (possibly virtual) material on some scope. For example: Dawning cookie baking material requirements.',
    }),
  ),
})

export const DestinyComponentsInventoryDestinyMaterialRequirementSetStateSchema = t.Object({
  materialRequirementSetHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The hash identifier of the material requirement set. Use it to look up the DestinyMaterialRequirementSetDefinition.',
    }),
  ),
  materialRequirementStates: t.Optional(
    t.Array(DestinyComponentsInventoryDestinyMaterialRequirementStateSchema, {
      description: 'The dynamic state values for individual material requirements.',
    }),
  ),
})

export const DestinyComponentsInventoryDestinyCurrenciesComponentSchema = t.Object(
  {
    itemQuantities: t.Optional(
      t.Record(
        t.String(),
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        {
          description:
            "A dictionary - keyed by the item's hash identifier (DestinyInventoryItemDefinition), and whose value is the amount of that item you have across all available inventory buckets for purchasing.\r\nThis allows you to see whether the requesting character can afford any given purchase/action without having to re-create this list itself.",
        },
      ),
    ),
    materialRequirementSetStates: t.Optional(
      t.Record(t.String(), DestinyComponentsInventoryDestinyMaterialRequirementSetStateSchema, {
        description: 'A map of material requirement hashes and their status information.',
      }),
    ),
  },
  {
    description:
      "This component provides a quick lookup of every item the requested character has and how much of that item they have.\r\nRequesting this component will allow you to circumvent manually putting together the list of which currencies you have for the purpose of testing currency requirements on an item being purchased, or operations that have costs.\r\nYou *could* figure this out yourself by doing a GetCharacter or GetProfile request and forming your own lookup table, but that is inconvenient enough that this feels like a worthwhile (and optional) redundancy. Don't bother requesting it if you have already created your own lookup from prior GetCharacter/GetProfile calls.",
  },
)

export const DictionaryComponentResponseOfint64AndDestinyCurrenciesComponentSchema = t.Object({
  data: t.Optional(
    t.Record(t.String(), DestinyComponentsInventoryDestinyCurrenciesComponentSchema),
  ),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyResponsesDestinyProfileResponseSchema = t.Object(
  {
    responseMintedTimestamp: t.Optional(
      t.Date({
        description:
          'Records the timestamp of when most components were last generated from the world server source. Unless the component type is specified in the documentation for secondaryComponentsMintedTimestamp, this value is sufficient to do data freshness.',
      }),
    ),
    secondaryComponentsMintedTimestamp: t.Optional(
      t.Date({
        description:
          'Some secondary components are not tracked in the primary response timestamp and have their timestamp tracked here. If your component is any of the following, this field is where you will find your timestamp value:\r\n PresentationNodes, Records, Collectibles, Metrics, StringVariables, Craftables, Transitory\r\n All other component types may use the primary timestamp property.',
      }),
    ),
    vendorReceipts: t.Optional(SingleComponentResponseOfDestinyVendorReceiptsComponentSchema),
    profileInventory: t.Optional(SingleComponentResponseOfDestinyInventoryComponentSchema),
    profileCurrencies: t.Optional(SingleComponentResponseOfDestinyInventoryComponentSchema),
    profile: t.Optional(SingleComponentResponseOfDestinyProfileComponentSchema),
    platformSilver: t.Optional(SingleComponentResponseOfDestinyPlatformSilverComponentSchema),
    profileKiosks: t.Optional(SingleComponentResponseOfDestinyKiosksComponentSchema),
    profilePlugSets: t.Optional(SingleComponentResponseOfDestinyPlugSetsComponentSchema),
    profileProgression: t.Optional(
      SingleComponentResponseOfDestinyProfileProgressionComponentSchema,
    ),
    profilePresentationNodes: t.Optional(
      SingleComponentResponseOfDestinyPresentationNodesComponentSchema,
    ),
    profileRecords: t.Optional(SingleComponentResponseOfDestinyProfileRecordsComponentSchema),
    profileCollectibles: t.Optional(
      SingleComponentResponseOfDestinyProfileCollectiblesComponentSchema,
    ),
    profileTransitoryData: t.Optional(
      SingleComponentResponseOfDestinyProfileTransitoryComponentSchema,
    ),
    metrics: t.Optional(SingleComponentResponseOfDestinyMetricsComponentSchema),
    profileStringVariables: t.Optional(
      SingleComponentResponseOfDestinyStringVariablesComponentSchema,
    ),
    profileCommendations: t.Optional(
      SingleComponentResponseOfDestinySocialCommendationsComponentSchema,
    ),
    characters: t.Optional(DictionaryComponentResponseOfint64AndDestinyCharacterComponentSchema),
    characterInventories: t.Optional(
      DictionaryComponentResponseOfint64AndDestinyInventoryComponentSchema,
    ),
    characterLoadouts: t.Optional(
      DictionaryComponentResponseOfint64AndDestinyLoadoutsComponentSchema,
    ),
    characterProgressions: t.Optional(
      DictionaryComponentResponseOfint64AndDestinyCharacterProgressionComponentSchema,
    ),
    characterRenderData: t.Optional(
      DictionaryComponentResponseOfint64AndDestinyCharacterRenderComponentSchema,
    ),
    characterActivities: t.Optional(
      DictionaryComponentResponseOfint64AndDestinyCharacterActivitiesComponentSchema,
    ),
    characterEquipment: t.Optional(
      DictionaryComponentResponseOfint64AndDestinyInventoryComponentSchema,
    ),
    characterKiosks: t.Optional(DictionaryComponentResponseOfint64AndDestinyKiosksComponentSchema),
    characterPlugSets: t.Optional(
      DictionaryComponentResponseOfint64AndDestinyPlugSetsComponentSchema,
    ),
    characterUninstancedItemComponents: t.Optional(
      t.Record(t.String(), DestinyBaseItemComponentSetOfuint32Schema, {
        description:
          "Do you ever get the feeling that a system was designed *too* flexibly? That it can be used in so many different ways that you end up being unable to provide an easy to use abstraction for the mess that's happening under the surface?\r\nLet's talk about character-specific data that might be related to items without instances. These two statements are totally unrelated, I promise.\r\nAt some point during D2, it was decided that items - such as Bounties - could be given to characters and *not* have instance data, but that *could* display and even use relevant state information on your account and character.\r\nUp to now, any item that had meaningful dependencies on character or account state had to be instanced, and thus \"itemComponents\" was all that you needed: it was keyed by item's instance IDs and provided the stateful information you needed inside.\r\nUnfortunately, we don't live in such a magical world anymore. This is information held on a per-character basis about non-instanced items that the characters have in their inventory - or that reference character-specific state information even if it's in Account-level inventory - and the values related to that item's state in relation to the given character.\r\nTo give a concrete example, look at a Moments of Triumph bounty. They exist in a character's inventory, and show/care about a character's progression toward completing the bounty. But the bounty itself is a non-instanced item, like a mod or a currency. This returns that data for the characters who have the bounty in their inventory.\r\nI'm not crying, you're crying Okay we're both crying but it's going to be okay I promise Actually I shouldn't promise that, I don't know if it's going to be okay",
      }),
    ),
    characterPresentationNodes: t.Optional(
      DictionaryComponentResponseOfint64AndDestinyPresentationNodesComponentSchema,
    ),
    characterRecords: t.Optional(
      DictionaryComponentResponseOfint64AndDestinyCharacterRecordsComponentSchema,
    ),
    characterCollectibles: t.Optional(
      DictionaryComponentResponseOfint64AndDestinyCollectiblesComponentSchema,
    ),
    characterStringVariables: t.Optional(
      DictionaryComponentResponseOfint64AndDestinyStringVariablesComponentSchema,
    ),
    characterCraftables: t.Optional(
      DictionaryComponentResponseOfint64AndDestinyCraftablesComponentSchema,
    ),
    itemComponents: t.Optional(DestinyItemComponentSetOfint64Schema),
    characterCurrencyLookups: t.Optional(
      DictionaryComponentResponseOfint64AndDestinyCurrenciesComponentSchema,
    ),
  },
  {
    description:
      'The response for GetDestinyProfile, with components for character and item-level data.',
  },
)

export const ComponentsComponentResponseSchema = t.Object(
  {
    privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    disabled: t.Optional(
      t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
    ),
  },
  {
    description:
      'The base class for any component-returning object that may need to indicate information about the state of the component being returned.',
  },
)

export const ComponentsComponentPrivacySettingSchema = t.UnionEnum([0, 1, 2], {
  description:
    'A set of flags for reason(s) why the component populated in the way that it did. Inspect the individual flags for the reasons.',
  default: undefined,
})

export const DestinyDefinitionsSeasonsDestinyEventCardImagesSchema = t.Object({
  unownedCardSleeveImagePath: t.Optional(t.String()),
  unownedCardSleeveWrapImagePath: t.Optional(t.String()),
  cardIncompleteImagePath: t.Optional(t.String()),
  cardCompleteImagePath: t.Optional(t.String()),
  cardCompleteWrapImagePath: t.Optional(t.String()),
  progressIconImagePath: t.Optional(t.String()),
  themeBackgroundImagePath: t.Optional(t.String()),
})

export const DestinyDefinitionsSeasonsDestinyEventCardDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    linkRedirectPath: t.Optional(t.String()),
    color: t.Optional(DestinyMiscDestinyColorSchema),
    images: t.Optional(DestinyDefinitionsSeasonsDestinyEventCardImagesSchema),
    triumphsPresentationNodeHash: t.Optional(
      t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
    ),
    sealPresentationNodeHash: t.Optional(
      t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
    ),
    eventCardCurrencyList: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    ),
    ticketCurrencyItemHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    ticketVendorHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    ticketVendorCategoryHash: t.Optional(
      t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
    ),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    rewardProgressionHash: t.Optional(
      t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
    ),
    rewardProgressionHashList: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    ),
    weeklyChallengesPresentationNodeHash: t.Optional(
      t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      "Defines the properties of an 'Event Card' in Destiny 2, to coincide with a seasonal event for additional challenges, premium rewards, a new seal, and a special title. For example: Solstice of Heroes 2022.",
  },
)

export const DestinyDefinitionsGuardianRanksDestinyGuardianRankDefinitionSchema = t.Object({
  displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
  rankNumber: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  presentationNodeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  foregroundImagePath: t.Optional(t.String()),
  overlayImagePath: t.Optional(t.String()),
  overlayMaskImagePath: t.Optional(t.String()),
  hash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    }),
  ),
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the entity as it was found in the investment tables.',
    }),
  ),
  redacted: t.Optional(
    t.Boolean({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    }),
  ),
})

export const DestinyDefinitionsChecklistsDestinyChecklistEntryDefinitionSchema = t.Object(
  {
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The identifier for this Checklist entry. Guaranteed unique only within this Checklist Definition, and not globally/for all checklists.',
      }),
    ),
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    destinationHash: t.Optional(
      t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
    ),
    locationHash: t.Optional(
      t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
    ),
    bubbleHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "Note that a Bubble's hash doesn't uniquely identify a \"top level\" entity in Destiny. Only the combination of location and bubble can uniquely identify a place in the world of Destiny: so if bubbleHash is populated, locationHash must too be populated for it to have any meaning.\r\nYou can use this property if it is populated to look up the DestinyLocationDefinition's associated .locationReleases[].activityBubbleName property.",
        }),
        t.Null(),
      ]),
    ),
    activityHash: t.Optional(
      t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
    ),
    itemHash: t.Optional(
      t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
    ),
    vendorHash: t.Optional(
      t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
    ),
    vendorInteractionIndex: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    scope: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The scope at which this specific entry can be computed.',
      }),
    ),
  },
  {
    description:
      "The properties of an individual checklist item. Note that almost everything is optional: it is *highly* variable what kind of data we'll actually be able to return: at times we may have no other relationships to entities at all.\r\nWhatever UI you build, do it with the knowledge that any given entry might not actually be able to be associated with some other Destiny entity.",
  },
)

export const DestinyDefinitionsChecklistsDestinyChecklistDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    viewActionString: t.Optional(
      t.String({ description: 'A localized string prompting you to view the checklist.' }),
    ),
    scope: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Indicates whether you will find this checklist on the Profile or Character components.',
      }),
    ),
    entries: t.Optional(
      t.Array(DestinyDefinitionsChecklistsDestinyChecklistEntryDefinitionSchema, {
        description: "The individual checklist items. Gotta catch 'em all.",
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'By public demand, Checklists are loose sets of "things to do/things you have done" in Destiny that we were actually able to track. They include easter eggs you find in the world, unique chests you unlock, and other such data where the first time you do it is significant enough to be tracked, and you have the potential to "get them all".\r\nThese may be account-wide, or may be per character. The status of these will be returned in related "Checklist" data coming down from API requests such as GetProfile or GetCharacter.\r\nGenerally speaking, the items in a checklist can be completed in any order: we return an ordered list which only implies the way we are showing them in our own UI, and you can feel free to alter it as you wish.\r\nNote that, in the future, there will be something resembling the old D1 Record Books in at least some vague form. When that is created, it may be that it will supercede much or all of this Checklist data. It remains to be seen if that will be the case, so for now assume that the Checklists will still exist even after the release of D2: Forsaken.',
  },
)

export const DestinyDestinyPresentationNodeStateSchema = t.UnionEnum([0, 1, 2], {
  description:
    "I know this doesn't look like a Flags Enumeration/bitmask right now, but I assure you it is. This is the possible states that a Presentation Node can be in, and it is almost certain that its potential states will increase in the future. So don't treat it like a straight up enumeration.",
  default: undefined,
})

export const DestinyComponentsRecordsDestinyRecordsComponentSchema = t.Object({
  records: t.Optional(t.Record(t.String(), DestinyComponentsRecordsDestinyRecordComponentSchema)),
  recordCategoriesRootNodeHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The hash for the root presentation node definition of Triumph categories.',
    }),
  ),
  recordSealsRootNodeHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The hash for the root presentation node definition of Triumph Seals.',
    }),
  ),
})

export const DestinyDestinyRecordStateSchema = t.UnionEnum([0, 1, 2, 4, 8, 16, 32, 64], {
  description:
    'A Flags enumeration/bitmask where each bit represents a possible state that a Record/Triumph can be in.',
  default: undefined,
})

export const DestinyDestinyCollectibleStateSchema = t.UnionEnum([0, 1, 2, 4, 8, 16, 32, 64], {
  description:
    'A Flags Enumeration/bitmask where each bit represents a different state that the Collectible can be in. A collectible can be in any number of these states, and you can choose to use or ignore any or all of them when making your own UI that shows Collectible info. Our displays are going to honor them, but we\'re also the kind of people who only pretend to inhale before quickly passing it to the left. So, you know, do what you got to do.\r\n(All joking aside, please note the caveat I mention around the Invisible flag: there are cases where it is in the best interest of your users to honor these flags even if you\'re a "show all the data" person. Collector-oriented compulsion is a very unfortunate and real thing, and I would hate to instill that compulsion in others through showing them items that they cannot earn. Please consider this when you are making your own apps/sites.)',
  default: undefined,
})

export const DestinyDestinyPartyMemberStatesSchema = t.UnionEnum([0, 1, 2, 4, 8], {
  description: "A flags enumeration that represents a Fireteam Member's status.",
  default: undefined,
})

export const DestinyDestinyGamePrivacySettingSchema = t.UnionEnum([0, 1, 2, 3, 4], {
  description:
    'A player can choose to restrict requests to join their Fireteam to specific states. These are the possible states a user can choose.',
  default: undefined,
})

export const DestinyDestinyJoinClosedReasonsSchema = t.UnionEnum([0, 1, 2, 4, 8, 16, 32768], {
  description:
    "A Flags enumeration representing the reasons why a person can't join this user's fireteam.",
  default: undefined,
})

export const DestinyDefinitionsSocialDestinySocialCommendationNodeDefinitionSchema = t.Object({
  displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
  color: t.Optional(DestinyMiscDestinyColorSchema),
  tintedIcon: t.Optional(
    t.String({
      description: 'A version of the displayProperties icon tinted with the color of this node.',
    }),
  ),
  parentCommendationNodeHash: t.Optional(
    t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
  ),
  childCommendationNodeHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
      description:
        'A list of hashes that map to child commendation nodes. Only the root commendations node is expected to have child nodes.',
    }),
  ),
  childCommendationHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
      description: 'A list of hashes that map to child commendations.',
    }),
  ),
  hash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    }),
  ),
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the entity as it was found in the investment tables.',
    }),
  ),
  redacted: t.Optional(
    t.Boolean({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    }),
  ),
})

export const DestinyDefinitionsSocialDestinySocialCommendationDefinitionSchema = t.Object({
  displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
  cardImagePath: t.Optional(t.String()),
  color: t.Optional(DestinyMiscDestinyColorSchema),
  displayPriority: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  activityGivingLimit: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  parentCommendationNodeHash: t.Optional(
    t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
  ),
  displayActivities: t.Optional(
    t.Array(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema, {
      description:
        'The display properties for the the activities that this commendation is available in.',
    }),
  ),
  hash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    }),
  ),
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the entity as it was found in the investment tables.',
    }),
  ),
  redacted: t.Optional(
    t.Boolean({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    }),
  ),
})

export const DestinyDestinyRaceSchema = t.UnionEnum([0, 1, 2, 3], { default: undefined })

export const DestinyDefinitionsDestinyRaceDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    raceType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An enumeration defining the existing, known Races/Species for player characters. This value will be the enum value matching this definition.',
      }),
    ),
    genderedRaceNames: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "A localized string referring to the singular form of the Race's name when referred to in gendered form. Keyed by the DestinyGender.",
      }),
    ),
    genderedRaceNamesByGenderHash: t.Optional(t.Record(t.String(), t.String())),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'In Destiny, "Races" are really more like "Species". Sort of. I mean, are the Awoken a separate species from humans? I\'m not sure. But either way, they\'re defined here. You\'ll see Exo, Awoken, and Human as examples of these Species. Players will choose one for their character.',
  },
)

export const DestinyDefinitionsLoadoutsDestinyLoadoutColorDefinitionSchema = t.Object({
  colorImagePath: t.Optional(t.String()),
  hash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    }),
  ),
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the entity as it was found in the investment tables.',
    }),
  ),
  redacted: t.Optional(
    t.Boolean({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    }),
  ),
})

export const DestinyDefinitionsLoadoutsDestinyLoadoutIconDefinitionSchema = t.Object({
  iconImagePath: t.Optional(t.String()),
  hash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    }),
  ),
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the entity as it was found in the investment tables.',
    }),
  ),
  redacted: t.Optional(
    t.Boolean({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    }),
  ),
})

export const DestinyDefinitionsLoadoutsDestinyLoadoutNameDefinitionSchema = t.Object({
  name: t.Optional(t.String()),
  hash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    }),
  ),
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the entity as it was found in the investment tables.',
    }),
  ),
  redacted: t.Optional(
    t.Boolean({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    }),
  ),
})

export const DestinyDefinitionsMilestonesDestinyMilestoneQuestRewardItemSchema = t.Object(
  {
    vendorHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'The quest reward item *may* be associated with a vendor. If so, this is that vendor. Use this hash to look up the DestinyVendorDefinition.',
        }),
        t.Null(),
      ]),
    ),
    vendorItemIndex: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The quest reward item *may* be associated with a vendor. If so, this is the index of the item being sold, which we can use at runtime to find instanced item information for the reward item.',
        }),
        t.Null(),
      ]),
    ),
    itemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The hash identifier for the item in question. Use it to look up the item's DestinyInventoryItemDefinition.",
      }),
    ),
    itemInstanceId: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            "If this quantity is referring to a specific instance of an item, this will have the item's instance ID. Normally, this will be null.",
        }),
        t.Null(),
      ]),
    ),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The amount of the item needed/available depending on the context of where DestinyItemQuantity is being used.',
      }),
    ),
    hasConditionalVisibility: t.Optional(
      t.Boolean({
        description:
          'Indicates that this item quantity may be conditionally shown or hidden, based on various sources of state. For example: server flags, account state, or character progress.',
      }),
    ),
  },
  {
    description:
      "A subclass of DestinyItemQuantity, that provides not just the item and its quantity but also information that BNet can - at some point - use internally to provide more robust runtime information about the item's qualities.\r\nIf you want it, please ask! We're just out of time to wire it up right now. Or a clever person just may do it with our existing endpoints.",
  },
)

export const DestinyDefinitionsMilestonesDestinyMilestoneQuestRewardsDefinitionSchema = t.Object(
  {
    items: t.Optional(
      t.Array(DestinyDefinitionsMilestonesDestinyMilestoneQuestRewardItemSchema, {
        description:
          'The items that represent your reward for completing the quest.\r\nBe warned, these could be "dummy" items: items that are only used to render a good-looking in-game tooltip, but aren\'t the actual items themselves.\r\nFor instance, when experience is given there\'s often a dummy item representing "experience", with quantity being the amount of experience you got. We don\'t have a programmatic association between those and whatever Progression is actually getting that experience... yet.',
      }),
    ),
  },
  {
    description:
      "If rewards are given in a quest - as opposed to overall in the entire Milestone - there's way less to track. We're going to simplify this contract as a result. However, this also gives us the opportunity to potentially put more than just item information into the reward data if we're able to mine it out in the future. Remember this if you come back and ask \"why are quest reward items nested inside of their own class?\"",
  },
)

export const DestinyDefinitionsMilestonesDestinyMilestoneActivityVariantDefinitionSchema = t.Object(
  {
    activityHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The hash to use for looking up the variant Activity's definition (DestinyActivityDefinition), where you can find its distinguishing characteristics such as difficulty level and recommended light level. \r\nFrequently, that will be the only distinguishing characteristics in practice, which is somewhat of a bummer.",
      }),
    ),
    order: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "If you care to do so, render the variants in the order prescribed by this value.\r\nWhen you combine live Milestone data with the definition, the order becomes more useful because you'll be cross-referencing between the definition and live data.",
      }),
    ),
  },
  {
    description:
      'Represents a variant on an activity for a Milestone: a specific difficulty tier, or a specific activity variant for example.\r\nThese will often have more specific details, such as an associated Guided Game, progression steps, tier-specific rewards, and custom values.',
  },
)

export const DestinyDefinitionsMilestonesDestinyMilestoneActivityDefinitionSchema = t.Object(
  {
    conceptualActivityHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The "Conceptual" activity hash. Basically, we picked the lowest level activity and are treating it as the canonical definition of the activity for rendering purposes.\r\nIf you care about the specific difficulty modes and variations, use the activities under "Variants".',
      }),
    ),
    variants: t.Optional(
      t.Record(
        t.String(),
        DestinyDefinitionsMilestonesDestinyMilestoneActivityVariantDefinitionSchema,
        {
          description:
            "A milestone-referenced activity can have many variants, such as Tiers or alternative modes of play.\r\nEven if there is only a single variant, the details for these are represented within as a variant definition.\r\nIt is assumed that, if this DestinyMilestoneActivityDefinition is active, then all variants should be active.\r\nIf a Milestone could ever split the variants' active status conditionally, they should all have their own DestinyMilestoneActivityDefinition instead! The potential duplication will be worth it for the obviousness of processing and use.",
        },
      ),
    ),
  },
  {
    description:
      'Milestones can have associated activities which provide additional information about the context, challenges, modifiers, state etc... related to this Milestone. \r\nInformation we need to be able to return that data is defined here, along with Tier data to establish a relationship between a conceptual Activity and its difficulty levels and variants.',
  },
)

export const DestinyDefinitionsMilestonesDestinyMilestoneQuestDefinitionSchema = t.Object(
  {
    questItemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The item representing this Milestone quest. Use this hash to look up the DestinyInventoryItemDefinition for the quest to find its steps and human readable data.',
      }),
    ),
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    overrideImage: t.Optional(
      t.String({
        description:
          "If populated, this image can be shown instead of the generic milestone's image when this quest is live, or it can be used to show a background image for the quest itself that differs from that of the Activity or the Milestone.",
      }),
    ),
    questRewards: t.Optional(
      DestinyDefinitionsMilestonesDestinyMilestoneQuestRewardsDefinitionSchema,
    ),
    activities: t.Optional(
      t.Record(t.String(), DestinyDefinitionsMilestonesDestinyMilestoneActivityDefinitionSchema, {
        description:
          'The full set of all possible "conceptual activities" that are related to this Milestone. Tiers or alternative modes of play within these conceptual activities will be defined as sub-entities. Keyed by the Conceptual Activity Hash. Use the key to look up DestinyActivityDefinition.',
      }),
    ),
    destinationHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "Sometimes, a Milestone's quest is related to an entire Destination rather than a specific activity. In that situation, this will be the hash of that Destination. Hotspots are currently the only Milestones that expose this data, but that does not preclude this data from being returned for other Milestones in the future.",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Any data we need to figure out whether this Quest Item is the currently active one for the conceptual Milestone. Even just typing this description, I already regret it.',
  },
)

export const DestinyDefinitionsMilestonesDestinyMilestoneRewardEntryDefinitionSchema = t.Object(
  {
    rewardEntryHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The identifier for this reward entry. Runtime data will refer to reward entries by this hash. Only guaranteed unique within the specific Milestone.',
      }),
    ),
    rewardEntryIdentifier: t.Optional(
      t.String({
        description:
          'The string identifier, if you care about it. Only guaranteed unique within the specific Milestone.',
      }),
    ),
    items: t.Optional(
      t.Array(DestinyDestinyItemQuantitySchema, {
        description: "The items you will get as rewards, and how much of it you'll get.",
      }),
    ),
    vendorHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If this reward is redeemed at a Vendor, this is the hash of the Vendor to go to in order to redeem the reward. Use this hash to look up the DestinyVendorDefinition.',
        }),
        t.Null(),
      ]),
    ),
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    order: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "If you want to follow BNet's ordering of these rewards, use this number within a given category to order the rewards. Yeah, I know. I feel dirty too.",
      }),
    ),
  },
  {
    description:
      'The definition of a specific reward, which may be contained in a category of rewards and that has optional information about how it is obtained.',
  },
)

export const DestinyDefinitionsMilestonesDestinyMilestoneRewardCategoryDefinitionSchema = t.Object(
  {
    categoryHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'Identifies the reward category. Only guaranteed unique within this specific component!',
      }),
    ),
    categoryIdentifier: t.Optional(
      t.String({
        description:
          'The string identifier for the category, if you want to use it for some end. Guaranteed unique within the specific component.',
      }),
    ),
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    rewardEntries: t.Optional(
      t.Record(
        t.String(),
        DestinyDefinitionsMilestonesDestinyMilestoneRewardEntryDefinitionSchema,
        {
          description:
            "If this milestone can provide rewards, this will define the sets of rewards that can be earned, the conditions under which they can be acquired, internal data that we'll use at runtime to determine whether you've already earned or redeemed this set of rewards, and the category that this reward should be placed under.",
        },
      ),
    ),
    order: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "If you want to use BNet's recommended order for rendering categories programmatically, use this value and compare it to other categories to determine the order in which they should be rendered. I don't feel great about putting this here, I won't lie.",
      }),
    ),
  },
  {
    description: 'The definition of a category of rewards, that contains many individual rewards.',
  },
)

export const DestinyDefinitionsMilestonesDestinyMilestoneVendorDefinitionSchema = t.Object(
  {
    vendorHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash of the vendor whose wares should be shown as associated with the Milestone.',
      }),
    ),
  },
  {
    description:
      "If the Milestone or a component has vendors whose inventories could/should be displayed that are relevant to it, this will return the vendor in question. \r\nIt also contains information we need to determine whether that vendor is actually relevant at the moment, given the user's current state.",
  },
)

export const DestinyDefinitionsMilestonesDestinyMilestoneValueDefinitionSchema = t.Object(
  {
    key: t.Optional(t.String()),
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
  },
  {
    description:
      "The definition for information related to a key/value pair that is relevant for a particular Milestone or component within the Milestone. \r\nThis lets us more flexibly pass up information that's useful to someone, even if it's not necessarily us.",
  },
)

export const DestinyDefinitionsMilestonesDestinyMilestoneChallengeDefinitionSchema = t.Object({
  challengeObjectiveHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The challenge related to this milestone.',
    }),
  ),
})

export const DestinyDefinitionsMilestonesDestinyMilestoneChallengeActivityGraphNodeEntrySchema =
  t.Object({
    activityGraphHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    activityGraphNodeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  })

export const DestinyDefinitionsMilestonesDestinyMilestoneChallengeActivityPhaseSchema = t.Object({
  phaseHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: "The hash identifier of the activity's phase.",
    }),
  ),
})

export const DestinyDefinitionsMilestonesDestinyMilestoneChallengeActivityDefinitionSchema =
  t.Object({
    activityHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The activity for which this challenge is active.',
      }),
    ),
    challenges: t.Optional(
      t.Array(DestinyDefinitionsMilestonesDestinyMilestoneChallengeDefinitionSchema),
    ),
    activityGraphNodes: t.Optional(
      t.Array(DestinyDefinitionsMilestonesDestinyMilestoneChallengeActivityGraphNodeEntrySchema, {
        description:
          'If the activity and its challenge is visible on any of these nodes, it will be returned.',
      }),
    ),
    phases: t.Optional(
      t.Array(DestinyDefinitionsMilestonesDestinyMilestoneChallengeActivityPhaseSchema, {
        description:
          'Phases related to this activity, if there are any.\r\nThese will be listed in the order in which they will appear in the actual activity.',
      }),
    ),
  })

export const DestinyDefinitionsMilestonesDestinyMilestoneDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    displayPreference: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'A hint to the UI to indicate what to show as the display properties for this Milestone when showing "Live" milestone data. Feel free to show more than this if desired: this hint is meant to simplify our own UI, but it may prove useful to you as well.',
      }),
    ),
    image: t.Optional(
      t.String({
        description: "A custom image someone made just for the milestone. Isn't that special?",
      }),
    ),
    milestoneType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An enumeration listing one of the possible types of milestones. Check out the DestinyMilestoneType enum for more info!',
      }),
    ),
    recruitable: t.Optional(
      t.Boolean({
        description:
          "If True, then the Milestone has been integrated with BNet's recruiting feature.",
      }),
    ),
    friendlyName: t.Optional(
      t.String({
        description:
          'If the milestone has a friendly identifier for association with other features - such as Recruiting - that identifier can be found here. This is "friendly" in that it looks better in a URL than whatever the identifier for the Milestone actually is.',
      }),
    ),
    showInExplorer: t.Optional(
      t.Boolean({
        description:
          'If TRUE, this entry should be returned in the list of milestones for the "Explore Destiny" (i.e. new BNet homepage) features of Bungie.net (as long as the underlying event is active) Note that this is a property specifically used by BNet and the companion app for the "Live Events" feature of the front page/welcome view: it\'s not a reflection of what you see in-game.',
      }),
    ),
    showInMilestones: t.Optional(
      t.Boolean({
        description:
          "Determines whether we'll show this Milestone in the user's personal Milestones list.",
      }),
    ),
    explorePrioritizesActivityImage: t.Optional(
      t.Boolean({
        description:
          'If TRUE, "Explore Destiny" (the front page of BNet and the companion app) prioritize using the activity image over any overriding Quest or Milestone image provided. This unfortunate hack is brought to you by Trials of The Nine.',
      }),
    ),
    hasPredictableDates: t.Optional(
      t.Boolean({
        description:
          'A shortcut for clients - and the server - to understand whether we can predict the start and end dates for this event. In practice, there are multiple ways that an event could have predictable date ranges, but not all events will be able to be predicted via any mechanism (for instance, events that are manually triggered on and off)',
      }),
    ),
    quests: t.Optional(
      t.Record(t.String(), DestinyDefinitionsMilestonesDestinyMilestoneQuestDefinitionSchema, {
        description:
          'The full set of possible Quests that give the overview of the Milestone event/activity in question. Only one of these can be active at a time for a given Conceptual Milestone, but many of them may be "available" for the user to choose from. (for instance, with Milestones you can choose from the three available Quests, but only one can be active at a time) Keyed by the quest item.\r\nAs of Forsaken (~September 2018), Quest-style Milestones are being removed for many types of activities. There will likely be further revisions to the Milestone concept in the future.',
      }),
    ),
    rewards: t.Optional(
      t.Record(
        t.String(),
        DestinyDefinitionsMilestonesDestinyMilestoneRewardCategoryDefinitionSchema,
        {
          description:
            "If this milestone can provide rewards, this will define the categories into which the individual reward entries are placed.\r\nThis is keyed by the Category's hash, which is only guaranteed to be unique within a given Milestone.",
        },
      ),
    ),
    vendorsDisplayTitle: t.Optional(
      t.String({
        description:
          "If you're going to show Vendors for the Milestone, you can use this as a localized \"header\" for the section where you show that vendor data. It'll provide a more context-relevant clue about what the vendor's role is in the Milestone.",
      }),
    ),
    vendors: t.Optional(
      t.Array(DestinyDefinitionsMilestonesDestinyMilestoneVendorDefinitionSchema, {
        description:
          'Sometimes, milestones will have rewards provided by Vendors. This definition gives the information needed to understand which vendors are relevant, the order in which they should be returned if order matters, and the conditions under which the Vendor is relevant to the user.',
      }),
    ),
    values: t.Optional(
      t.Record(t.String(), DestinyDefinitionsMilestonesDestinyMilestoneValueDefinitionSchema, {
        description:
          "Sometimes, milestones will have arbitrary values associated with them that are of interest to us or to third party developers. This is the collection of those values' definitions, keyed by the identifier of the value and providing useful definition information such as localizable names and descriptions for the value.",
      }),
    ),
    isInGameMilestone: t.Optional(
      t.Boolean({
        description:
          "Some milestones are explicit objectives that you can see and interact with in the game. Some milestones are more conceptual, built by BNet to help advise you on activities and events that happen in-game but that aren't explicitly shown in game as Milestones. If this is TRUE, you can see this as a milestone in the game. If this is FALSE, it's an event or activity you can participate in, but you won't see it as a Milestone in the game's UI.",
      }),
    ),
    activities: t.Optional(
      t.Array(DestinyDefinitionsMilestonesDestinyMilestoneChallengeActivityDefinitionSchema, {
        description:
          'A Milestone can now be represented by one or more activities directly (without a backing Quest), and that activity can have many challenges, modifiers, and related to it.',
      }),
    ),
    defaultOrder: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      "Milestones are an in-game concept where they're attempting to tell you what you can do next in-game.\r\nIf that sounds a lot like Advisors in Destiny 1, it is! So we threw out Advisors in the Destiny 2 API and tacked all of the data we would have put on Advisors onto Milestones instead.\r\nEach Milestone represents something going on in the game right now:\r\n- A \"ritual activity\" you can perform, like nightfall\r\n- A \"special event\" that may have activities related to it, like Taco Tuesday (there's no Taco Tuesday in Destiny 2)\r\n- A checklist you can fulfill, like helping your Clan complete all of its weekly objectives\r\n- A tutorial quest you can play through, like the introduction to the Crucible.\r\nMost of these milestones appear in game as well. Some of them are BNet only, because we're so extra. You're welcome.\r\nThere are some important caveats to understand about how we currently render Milestones and their deficiencies. The game currently doesn't have any content that actually tells you oughtright *what* the Milestone is: that is to say, what you'll be doing. The best we get is either a description of the overall Milestone, or of the Quest that the Milestone is having you partake in: which is usually something that assumes you already know what it's talking about, like \"Complete 5 Challenges\". 5 Challenges for what? What's a challenge? These are not questions that the Milestone data will answer for you unfortunately.\r\nThis isn't great, and in the future I'd like to add some custom text to give you more contextual information to pass on to your users. But for now, you can do what we do to render what little display info we do have:\r\nStart by looking at the currently active quest (ideally, you've fetched DestinyMilestone or DestinyPublicMilestone data from the API, so you know the currently active quest for the Milestone in question). Look up the Quests property in the Milestone Definition, and check if it has display properties. If it does, show that as the description of the Milestone. If it doesn't, fall back on the Milestone's description.\r\nThis approach will let you avoid, whenever possible, the even less useful (and sometimes nonexistant) milestone-level names and descriptions.",
  },
)

export const DestinyDefinitionsMilestonesDestinyMilestoneDisplayPreferenceSchema = t.UnionEnum(
  [0, 1, 2],
  {
    description:
      "A hint for the UI as to what display information ought to be shown. Defaults to showing the static MilestoneDefinition's display properties.\r\n If for some reason the indicated property is not populated, fall back to the MilestoneDefinition.displayProperties.",
    default: undefined,
  },
)

export const DestinyDefinitionsMilestonesDestinyMilestoneTypeSchema = t.UnionEnum(
  [0, 1, 2, 3, 4, 5],
  {
    description:
      'The type of milestone. Milestones can be Tutorials, one-time/triggered/non-repeating but not necessarily tutorials, or Repeating Milestones.',
    default: undefined,
  },
)

export const DestinyDestinyActivityDifficultyTierSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
  description:
    'An enumeration representing the potential difficulty levels of an activity. Their names are... more qualitative than quantitative.',
  default: undefined,
})

export const DestinyDestinyActivityRewardDisplayModeSchema = t.UnionEnum([0, 1, 2], {
  default: undefined,
})

export const DestinyDefinitionsActivitiesDestinyActivityInteractableEntryDefinitionSchema =
  t.Object(
    {
      activityHash: t.Optional(
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description: 'The activity that will trigger when you interact with this interactable.',
        }),
      ),
    },
    {
      description: 'Defines a specific interactable and the action that can occur when triggered.',
    },
  )

export const DestinyDefinitionsActivitiesDestinyActivityInteractableDefinitionSchema = t.Object(
  {
    entries: t.Optional(
      t.Array(DestinyDefinitionsActivitiesDestinyActivityInteractableEntryDefinitionSchema, {
        description: 'The possible interactables in this activity interactable definition.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      "There are times in every Activity's life when interacting with an object in the world will result in another Activity activating. Well, not every Activity. Just certain ones.\r\nAnyways, this defines a set of interactable components, the activities that they spawn when you interact with them, and the conditions under which they can be interacted with.\r\nSadly, we don't get any *really* good data for them, like positional data... yet. I have hopes for future data that we could put on this.",
  },
)

export const DestinyBaseItemComponentSetOfint64Schema = t.Object({
  objectives: t.Optional(DictionaryComponentResponseOfint64AndDestinyItemObjectivesComponentSchema),
  perks: t.Optional(DictionaryComponentResponseOfint64AndDestinyItemPerksComponentSchema),
})

export const DestinyEquipFailureReasonSchema = t.UnionEnum([0, 1, 2, 4, 8, 16, 32, 64, 128], {
  description:
    'The reasons why an item cannot be equipped, if any. Many flags can be set, or "None" if',
  default: undefined,
})

export const DestinyDefinitionsDestinyUnlockDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'Unlock Flags are small bits (literally, a bit, as in a boolean value) that the game server uses for an extremely wide range of state checks, progress storage, and other interesting tidbits of information.',
  },
)

export const DestinyDestinyTalentNodeStateSchema = t.UnionEnum(
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  { default: undefined },
)

export const SingleComponentResponseOfDestinyCharacterComponentSchema = t.Object({
  data: t.Optional(DestinyEntitiesCharactersDestinyCharacterComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const SingleComponentResponseOfDestinyCharacterProgressionComponentSchema = t.Object({
  data: t.Optional(DestinyEntitiesCharactersDestinyCharacterProgressionComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const SingleComponentResponseOfDestinyCharacterRenderComponentSchema = t.Object({
  data: t.Optional(DestinyEntitiesCharactersDestinyCharacterRenderComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const SingleComponentResponseOfDestinyCharacterActivitiesComponentSchema = t.Object({
  data: t.Optional(DestinyEntitiesCharactersDestinyCharacterActivitiesComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const SingleComponentResponseOfDestinyLoadoutsComponentSchema = t.Object({
  data: t.Optional(DestinyComponentsLoadoutsDestinyLoadoutsComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const SingleComponentResponseOfDestinyCharacterRecordsComponentSchema = t.Object({
  data: t.Optional(DestinyComponentsRecordsDestinyCharacterRecordsComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const SingleComponentResponseOfDestinyCollectiblesComponentSchema = t.Object({
  data: t.Optional(DestinyComponentsCollectiblesDestinyCollectiblesComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const SingleComponentResponseOfDestinyCurrenciesComponentSchema = t.Object({
  data: t.Optional(DestinyComponentsInventoryDestinyCurrenciesComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyResponsesDestinyCharacterResponseSchema = t.Object(
  {
    inventory: t.Optional(SingleComponentResponseOfDestinyInventoryComponentSchema),
    character: t.Optional(SingleComponentResponseOfDestinyCharacterComponentSchema),
    progressions: t.Optional(SingleComponentResponseOfDestinyCharacterProgressionComponentSchema),
    renderData: t.Optional(SingleComponentResponseOfDestinyCharacterRenderComponentSchema),
    activities: t.Optional(SingleComponentResponseOfDestinyCharacterActivitiesComponentSchema),
    equipment: t.Optional(SingleComponentResponseOfDestinyInventoryComponentSchema),
    loadouts: t.Optional(SingleComponentResponseOfDestinyLoadoutsComponentSchema),
    kiosks: t.Optional(SingleComponentResponseOfDestinyKiosksComponentSchema),
    plugSets: t.Optional(SingleComponentResponseOfDestinyPlugSetsComponentSchema),
    presentationNodes: t.Optional(SingleComponentResponseOfDestinyPresentationNodesComponentSchema),
    records: t.Optional(SingleComponentResponseOfDestinyCharacterRecordsComponentSchema),
    collectibles: t.Optional(SingleComponentResponseOfDestinyCollectiblesComponentSchema),
    itemComponents: t.Optional(DestinyItemComponentSetOfint64Schema),
    uninstancedItemComponents: t.Optional(DestinyBaseItemComponentSetOfuint32Schema),
    currencyLookups: t.Optional(SingleComponentResponseOfDestinyCurrenciesComponentSchema),
  },
  {
    description:
      'The response contract for GetDestinyCharacter, with components that can be returned for character and item-level data.',
  },
)

export const ConfigClanBannerClanBannerSourceSchema = t.Object({})

export const ConfigClanBannerClanBannerDecalSchema = t.Object({
  identifier: t.Optional(t.String()),
  foregroundPath: t.Optional(t.String()),
  backgroundPath: t.Optional(t.String()),
})

export const SingleComponentResponseOfDestinyItemComponentSchema = t.Object({
  data: t.Optional(DestinyEntitiesItemsDestinyItemComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const SingleComponentResponseOfDestinyItemInstanceComponentSchema = t.Object({
  data: t.Optional(DestinyEntitiesItemsDestinyItemInstanceComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const SingleComponentResponseOfDestinyItemObjectivesComponentSchema = t.Object({
  data: t.Optional(DestinyEntitiesItemsDestinyItemObjectivesComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const SingleComponentResponseOfDestinyItemPerksComponentSchema = t.Object({
  data: t.Optional(DestinyEntitiesItemsDestinyItemPerksComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const SingleComponentResponseOfDestinyItemRenderComponentSchema = t.Object({
  data: t.Optional(DestinyEntitiesItemsDestinyItemRenderComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const SingleComponentResponseOfDestinyItemStatsComponentSchema = t.Object({
  data: t.Optional(DestinyEntitiesItemsDestinyItemStatsComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const SingleComponentResponseOfDestinyItemTalentGridComponentSchema = t.Object({
  data: t.Optional(DestinyEntitiesItemsDestinyItemTalentGridComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const SingleComponentResponseOfDestinyItemSocketsComponentSchema = t.Object({
  data: t.Optional(DestinyEntitiesItemsDestinyItemSocketsComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const SingleComponentResponseOfDestinyItemReusablePlugsComponentSchema = t.Object({
  data: t.Optional(DestinyComponentsItemsDestinyItemReusablePlugsComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const SingleComponentResponseOfDestinyItemPlugObjectivesComponentSchema = t.Object({
  data: t.Optional(DestinyComponentsItemsDestinyItemPlugObjectivesComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyResponsesDestinyItemResponseSchema = t.Object(
  {
    characterId: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'If the item is on a character, this will return the ID of the character that is holding the item.',
        }),
        t.Null(),
      ]),
    ),
    item: t.Optional(SingleComponentResponseOfDestinyItemComponentSchema),
    instance: t.Optional(SingleComponentResponseOfDestinyItemInstanceComponentSchema),
    objectives: t.Optional(SingleComponentResponseOfDestinyItemObjectivesComponentSchema),
    perks: t.Optional(SingleComponentResponseOfDestinyItemPerksComponentSchema),
    renderData: t.Optional(SingleComponentResponseOfDestinyItemRenderComponentSchema),
    stats: t.Optional(SingleComponentResponseOfDestinyItemStatsComponentSchema),
    talentGrid: t.Optional(SingleComponentResponseOfDestinyItemTalentGridComponentSchema),
    sockets: t.Optional(SingleComponentResponseOfDestinyItemSocketsComponentSchema),
    reusablePlugs: t.Optional(SingleComponentResponseOfDestinyItemReusablePlugsComponentSchema),
    plugObjectives: t.Optional(SingleComponentResponseOfDestinyItemPlugObjectivesComponentSchema),
  },
  {
    description:
      'The response object for retrieving an individual instanced item. None of these components are relevant for an item that doesn\'t have an "itemInstanceId": for those, get your information from the DestinyInventoryDefinition.',
  },
)

export const DestinyDestinyVendorFilterSchema = t.UnionEnum([0, 1], {
  description: 'Indicates the type of filter to apply to Vendor results.',
  default: undefined,
})

export const DestinyComponentsVendorsDestinyVendorGroupSchema = t.Object(
  {
    vendorGroupHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    vendorHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description: 'The ordered list of vendors within a particular group.',
      }),
    ),
  },
  {
    description:
      "Represents a specific group of vendors that can be rendered in the recommended order.\r\nHow do we figure out this order? It's a long story, and will likely get more complicated over time.",
  },
)

export const DestinyComponentsVendorsDestinyVendorGroupComponentSchema = t.Object(
  {
    groups: t.Optional(
      t.Array(DestinyComponentsVendorsDestinyVendorGroupSchema, {
        description: 'The ordered list of groups being returned.',
      }),
    ),
  },
  {
    description:
      'This component returns references to all of the Vendors in the response, grouped by categorizations that Bungie has deemed to be interesting, in the order in which both the groups and the vendors within that group should be rendered.',
  },
)

export const SingleComponentResponseOfDestinyVendorGroupComponentSchema = t.Object({
  data: t.Optional(DestinyComponentsVendorsDestinyVendorGroupComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyEntitiesVendorsDestinyVendorComponentSchema = t.Object(
  {
    canPurchase: t.Optional(
      t.Boolean({ description: 'If True, you can purchase from the Vendor.' }),
    ),
    progression: t.Optional(DestinyDestinyProgressionSchema),
    vendorLocationIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An index into the vendor definition\'s "locations" property array, indicating which location they are at currently. If -1, then the vendor has no known location (and you may choose not to show them in your UI as a result. I mean, it\'s your bag honey)',
      }),
    ),
    seasonalRank: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            "If this vendor has a seasonal rank, this will be the calculated value of that rank. How nice is that? I mean, that's pretty sweeet. It's a whole 32 bit integer.",
        }),
        t.Null(),
      ]),
    ),
    vendorHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for the vendor. Use it to look up their DestinyVendorDefinition.',
      }),
    ),
    nextRefreshDate: t.Optional(
      t.Date({
        description:
          "The date when this vendor's inventory will next rotate/refresh.\r\nNote that this is distinct from the date ranges that the vendor is visible/available in-game: this field indicates the specific time when the vendor's available items refresh and rotate, regardless of whether the vendor is actually available at that time. Unfortunately, these two values may be (and are, for the case of important vendors like Xur) different.\r\nIssue https://github.com/Bungie-net/api/issues/353 is tracking a fix to start providing visibility date ranges where possible in addition to this refresh date, so that all important dates for vendors are available for use.",
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          'If True, the Vendor is currently accessible. \r\nIf False, they may not actually be visible in the world at the moment.',
      }),
    ),
  },
  { description: 'This component contains essential/summary information about the vendor.' },
)

export const DictionaryComponentResponseOfuint32AndDestinyVendorComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesVendorsDestinyVendorComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyEntitiesVendorsDestinyVendorCategorySchema = t.Object(
  {
    displayCategoryIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An index into the DestinyVendorDefinition.displayCategories property, so you can grab the display data for this category.',
      }),
    ),
    itemIndexes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'An ordered list of indexes into items being sold in this category (DestinyVendorDefinition.itemList) which will contain more information about the items being sold themselves. Can also be used to index into DestinyVendorSaleItemComponent data, if you asked for that data to be returned.',
      }),
    ),
  },
  { description: 'Information about the category and items currently sold in that category.' },
)

export const DestinyEntitiesVendorsDestinyVendorCategoriesComponentSchema = t.Object(
  {
    categories: t.Optional(
      t.Array(DestinyEntitiesVendorsDestinyVendorCategorySchema, {
        description:
          'The list of categories for items that the vendor sells, in rendering order.\r\nThese categories each point to a "display category" in the displayCategories property of the DestinyVendorDefinition, as opposed to the other categories.',
      }),
    ),
  },
  {
    description:
      "A vendor can have many categories of items that they sell. This component will return the category information for available items, as well as the index into those items in the user's sale item list.\r\nNote that, since both the category and items are indexes, this data is Content Version dependent. Be sure to check that your content is up to date before using this data. This is an unfortunate, but permanent, limitation of Vendor data.",
  },
)

export const DictionaryComponentResponseOfuint32AndDestinyVendorCategoriesComponentSchema =
  t.Object({
    data: t.Optional(
      t.Record(t.String(), DestinyEntitiesVendorsDestinyVendorCategoriesComponentSchema),
    ),
    privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    disabled: t.Optional(
      t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
    ),
  })

export const DestinyDestinyUnlockStatusSchema = t.Object(
  {
    unlockHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The hash identifier for the Unlock Flag. Use to lookup DestinyUnlockDefinition for static data. Not all unlocks have human readable data - in fact, most don't. But when they do, it can be very useful to show. Even if they don't have human readable data, you might be able to infer the meaning of an unlock flag with a bit of experimentation...",
      }),
    ),
    isSet: t.Optional(t.Boolean({ description: 'Whether the unlock flag is set.' })),
  },
  {
    description:
      'Indicates the status of an "Unlock Flag" on a Character or Profile.\r\nThese are individual bits of state that can be either set or not set, and sometimes provide interesting human-readable information in their related DestinyUnlockDefinition.',
  },
)

export const DestinyEntitiesVendorsDestinyVendorSaleItemComponentSchema = t.Object(
  {
    saleStatus: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "A flag indicating whether the requesting character can buy the item, and if not the reasons why the character can't buy it.",
      }),
    ),
    requiredUnlocks: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          "If you can't buy the item due to a complex character state, these will be hashes for DestinyUnlockDefinitions that you can check to see messages regarding the failure (if the unlocks have human readable information: it is not guaranteed that Unlocks will have human readable strings, and your application will have to handle that)\r\nPrefer using failureIndexes instead. These are provided for informational purposes, but have largely been supplanted by failureIndexes.",
      }),
    ),
    unlockStatuses: t.Optional(
      t.Array(DestinyDestinyUnlockStatusSchema, {
        description:
          'If any complex unlock states are checked in determining purchasability, these will be returned here along with the status of the unlock check.\r\nPrefer using failureIndexes instead. These are provided for informational purposes, but have largely been supplanted by failureIndexes.',
      }),
    ),
    failureIndexes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Indexes in to the "failureStrings" lookup table in DestinyVendorDefinition for the given Vendor. Gives some more reliable failure information for why you can\'t purchase an item.\r\nIt is preferred to use these over requiredUnlocks and unlockStatuses: the latter are provided mostly in case someone can do something interesting with it that I didn\'t anticipate.',
      }),
    ),
    augments: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'A flags enumeration value representing the current state of any "state modifiers" on the item being sold. These are meant to correspond with some sort of visual indicator as to the augmentation: for instance, if an item is on sale or if you already own the item in question.\r\nDetermining how you want to represent these in your own app (or if you even want to) is an exercise left for the reader.',
      }),
    ),
    itemValueVisibility: t.Optional(
      t.Array(t.Boolean(), {
        description:
          'If available, a list that describes which item values (rewards) should be shown (true) or hidden (false).',
      }),
    ),
    vendorItemIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The index into the DestinyVendorDefinition.itemList property. Note that this means Vendor data *is* Content Version dependent: make sure you have the latest content before you use Vendor data, or these indexes may mismatch. \r\nMost systems avoid this problem, but Vendors is one area where we are unable to reasonably avoid content dependency at the moment.',
      }),
    ),
    itemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash of the item being sold, as a quick shortcut for looking up the DestinyInventoryItemDefinition of the sale item.',
      }),
    ),
    overrideStyleItemHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If populated, this is the hash of the item whose icon (and other secondary styles, but *not* the human readable strings) should override whatever icons/styles are on the item being sold.\r\nIf you don\'t do this, certain items whose styles are being overridden by socketed items - such as the "Recycle Shader" item - would show whatever their default icon/style is, and it wouldn\'t be pretty or look accurate.',
        }),
        t.Null(),
      ]),
    ),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "How much of the item you'll be getting.",
      }),
    ),
    costs: t.Optional(
      t.Array(DestinyDestinyItemQuantitySchema, {
        description: 'A summary of the current costs of the item.',
      }),
    ),
    overrideNextRefreshDate: t.Optional(
      t.Union([
        t.Date({
          description:
            "If this item has its own custom date where it may be removed from the Vendor's rotation, this is that date.\r\nNote that there's not actually any guarantee that it will go away: it could be chosen again and end up still being in the Vendor's sale items! But this is the next date where that test will occur, and is also the date that the game shows for availability on things like Bounties being sold. So it's the best we can give.",
        }),
        t.Null(),
      ]),
    ),
    apiPurchasable: t.Optional(
      t.Union([
        t.Boolean({
          description: 'If true, this item can be purchased through the Bungie.net API.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Request this component if you want the details about an item being sold in relation to the character making the request: whether the character can buy it, whether they can afford it, and other data related to purchasing the item.\r\nNote that if you want instance, stats, etc... data for the item, you\'ll have to request additional components such as ItemInstances, ItemPerks etc... and acquire them from the DestinyVendorResponse\'s "items" property.',
  },
)

export const DestinyResponsesPersonalDestinyVendorSaleItemSetComponentSchema = t.Object({
  saleItems: t.Optional(
    t.Record(t.String(), DestinyEntitiesVendorsDestinyVendorSaleItemComponentSchema),
  ),
})

export const DictionaryComponentResponseOfuint32AndPersonalDestinyVendorSaleItemSetComponentSchema =
  t.Object({
    data: t.Optional(
      t.Record(t.String(), DestinyResponsesPersonalDestinyVendorSaleItemSetComponentSchema),
    ),
    privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    disabled: t.Optional(
      t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
    ),
  })

export const DictionaryComponentResponseOfint32AndDestinyItemComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesItemsDestinyItemComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DictionaryComponentResponseOfint32AndDestinyItemInstanceComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesItemsDestinyItemInstanceComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DictionaryComponentResponseOfint32AndDestinyItemRenderComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesItemsDestinyItemRenderComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DictionaryComponentResponseOfint32AndDestinyItemStatsComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesItemsDestinyItemStatsComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DictionaryComponentResponseOfint32AndDestinyItemSocketsComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesItemsDestinyItemSocketsComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DictionaryComponentResponseOfint32AndDestinyItemReusablePlugsComponentSchema =
  t.Object({
    data: t.Optional(
      t.Record(t.String(), DestinyComponentsItemsDestinyItemReusablePlugsComponentSchema),
    ),
    privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    disabled: t.Optional(
      t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
    ),
  })

export const DictionaryComponentResponseOfint32AndDestinyItemPlugObjectivesComponentSchema =
  t.Object({
    data: t.Optional(
      t.Record(t.String(), DestinyComponentsItemsDestinyItemPlugObjectivesComponentSchema),
    ),
    privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    disabled: t.Optional(
      t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
    ),
  })

export const DictionaryComponentResponseOfint32AndDestinyItemTalentGridComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesItemsDestinyItemTalentGridComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DictionaryComponentResponseOfint32AndDestinyItemObjectivesComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesItemsDestinyItemObjectivesComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DictionaryComponentResponseOfint32AndDestinyItemPerksComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesItemsDestinyItemPerksComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyVendorItemComponentSetOfint32Schema = t.Object({
  itemComponents: t.Optional(DictionaryComponentResponseOfint32AndDestinyItemComponentSchema),
  instances: t.Optional(DictionaryComponentResponseOfint32AndDestinyItemInstanceComponentSchema),
  renderData: t.Optional(DictionaryComponentResponseOfint32AndDestinyItemRenderComponentSchema),
  stats: t.Optional(DictionaryComponentResponseOfint32AndDestinyItemStatsComponentSchema),
  sockets: t.Optional(DictionaryComponentResponseOfint32AndDestinyItemSocketsComponentSchema),
  reusablePlugs: t.Optional(
    DictionaryComponentResponseOfint32AndDestinyItemReusablePlugsComponentSchema,
  ),
  plugObjectives: t.Optional(
    DictionaryComponentResponseOfint32AndDestinyItemPlugObjectivesComponentSchema,
  ),
  talentGrids: t.Optional(
    DictionaryComponentResponseOfint32AndDestinyItemTalentGridComponentSchema,
  ),
  plugStates: t.Optional(DictionaryComponentResponseOfuint32AndDestinyItemPlugComponentSchema),
  objectives: t.Optional(DictionaryComponentResponseOfint32AndDestinyItemObjectivesComponentSchema),
  perks: t.Optional(DictionaryComponentResponseOfint32AndDestinyItemPerksComponentSchema),
})

export const DestinyResponsesDestinyVendorsResponseSchema = t.Object(
  {
    vendorGroups: t.Optional(SingleComponentResponseOfDestinyVendorGroupComponentSchema),
    vendors: t.Optional(DictionaryComponentResponseOfuint32AndDestinyVendorComponentSchema),
    categories: t.Optional(
      DictionaryComponentResponseOfuint32AndDestinyVendorCategoriesComponentSchema,
    ),
    sales: t.Optional(
      DictionaryComponentResponseOfuint32AndPersonalDestinyVendorSaleItemSetComponentSchema,
    ),
    itemComponents: t.Optional(
      t.Record(t.String(), DestinyVendorItemComponentSetOfint32Schema, {
        description:
          'The set of item detail components, one set of item components per Vendor. These are keyed by the Vendor Hash, so you will get one Item Component Set per vendor returned.\r\nThe components contained inside are themselves keyed by the vendorSaleIndex, and will have whatever item-level components you requested (Sockets, Stats, Instance data etc...) per item being sold by the vendor.',
      }),
    ),
    currencyLookups: t.Optional(SingleComponentResponseOfDestinyCurrenciesComponentSchema),
    stringVariables: t.Optional(SingleComponentResponseOfDestinyStringVariablesComponentSchema),
  },
  { description: 'A response containing all of the components for all requested vendors.' },
)

export const DestinyComponentsVendorsDestinyVendorBaseComponentSchema = t.Object(
  {
    vendorHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for the vendor. Use it to look up their DestinyVendorDefinition.',
      }),
    ),
    nextRefreshDate: t.Optional(
      t.Date({
        description:
          "The date when this vendor's inventory will next rotate/refresh.\r\nNote that this is distinct from the date ranges that the vendor is visible/available in-game: this field indicates the specific time when the vendor's available items refresh and rotate, regardless of whether the vendor is actually available at that time. Unfortunately, these two values may be (and are, for the case of important vendors like Xur) different.\r\nIssue https://github.com/Bungie-net/api/issues/353 is tracking a fix to start providing visibility date ranges where possible in addition to this refresh date, so that all important dates for vendors are available for use.",
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          'If True, the Vendor is currently accessible. \r\nIf False, they may not actually be visible in the world at the moment.',
      }),
    ),
  },
  { description: 'This component contains essential/summary information about the vendor.' },
)

export const DestinyComponentsVendorsDestinyVendorSaleItemBaseComponentSchema = t.Object(
  {
    vendorItemIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The index into the DestinyVendorDefinition.itemList property. Note that this means Vendor data *is* Content Version dependent: make sure you have the latest content before you use Vendor data, or these indexes may mismatch. \r\nMost systems avoid this problem, but Vendors is one area where we are unable to reasonably avoid content dependency at the moment.',
      }),
    ),
    itemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash of the item being sold, as a quick shortcut for looking up the DestinyInventoryItemDefinition of the sale item.',
      }),
    ),
    overrideStyleItemHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If populated, this is the hash of the item whose icon (and other secondary styles, but *not* the human readable strings) should override whatever icons/styles are on the item being sold.\r\nIf you don\'t do this, certain items whose styles are being overridden by socketed items - such as the "Recycle Shader" item - would show whatever their default icon/style is, and it wouldn\'t be pretty or look accurate.',
        }),
        t.Null(),
      ]),
    ),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "How much of the item you'll be getting.",
      }),
    ),
    costs: t.Optional(
      t.Array(DestinyDestinyItemQuantitySchema, {
        description: 'A summary of the current costs of the item.',
      }),
    ),
    overrideNextRefreshDate: t.Optional(
      t.Union([
        t.Date({
          description:
            "If this item has its own custom date where it may be removed from the Vendor's rotation, this is that date.\r\nNote that there's not actually any guarantee that it will go away: it could be chosen again and end up still being in the Vendor's sale items! But this is the next date where that test will occur, and is also the date that the game shows for availability on things like Bounties being sold. So it's the best we can give.",
        }),
        t.Null(),
      ]),
    ),
    apiPurchasable: t.Optional(
      t.Union([
        t.Boolean({
          description: 'If true, this item can be purchased through the Bungie.net API.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The base class for Vendor Sale Item data. Has a bunch of character-agnostic state about the item being sold.\r\nNote that if you want instance, stats, etc... data for the item, you\'ll have to request additional components such as ItemInstances, ItemPerks etc... and acquire them from the DestinyVendorResponse\'s "items" property.',
  },
)

export const DestinyVendorItemStatusSchema = t.UnionEnum(
  [0, 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096, 8192],
  { default: undefined },
)

export const DestinyDestinyVendorItemStateSchema = t.UnionEnum(
  [
    0, 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096, 8192, 16384, 32768, 65536, 131072,
    262144, 524288, 1048576, 2097152, 4194304, 8388608, 16777216, 33554432,
  ],
  {
    description:
      'The possible states of Destiny Profile Records. IMPORTANT: Any given item can theoretically have many of these states simultaneously: as a result, this was altered to be a flags enumeration/bitmask for v3.2.0.',
    default: undefined,
  },
)

export const DestinyVendorSaleItemSetComponentOfDestinyVendorSaleItemComponentSchema = t.Object({
  saleItems: t.Optional(
    t.Record(t.String(), DestinyEntitiesVendorsDestinyVendorSaleItemComponentSchema),
  ),
})

export const DestinyBaseItemComponentSetOfint32Schema = t.Object({
  objectives: t.Optional(DictionaryComponentResponseOfint32AndDestinyItemObjectivesComponentSchema),
  perks: t.Optional(DictionaryComponentResponseOfint32AndDestinyItemPerksComponentSchema),
})

export const DestinyItemComponentSetOfint32Schema = t.Object({
  instances: t.Optional(DictionaryComponentResponseOfint32AndDestinyItemInstanceComponentSchema),
  renderData: t.Optional(DictionaryComponentResponseOfint32AndDestinyItemRenderComponentSchema),
  stats: t.Optional(DictionaryComponentResponseOfint32AndDestinyItemStatsComponentSchema),
  sockets: t.Optional(DictionaryComponentResponseOfint32AndDestinyItemSocketsComponentSchema),
  reusablePlugs: t.Optional(
    DictionaryComponentResponseOfint32AndDestinyItemReusablePlugsComponentSchema,
  ),
  plugObjectives: t.Optional(
    DictionaryComponentResponseOfint32AndDestinyItemPlugObjectivesComponentSchema,
  ),
  talentGrids: t.Optional(
    DictionaryComponentResponseOfint32AndDestinyItemTalentGridComponentSchema,
  ),
  plugStates: t.Optional(DictionaryComponentResponseOfuint32AndDestinyItemPlugComponentSchema),
  objectives: t.Optional(DictionaryComponentResponseOfint32AndDestinyItemObjectivesComponentSchema),
  perks: t.Optional(DictionaryComponentResponseOfint32AndDestinyItemPerksComponentSchema),
})

export const SingleComponentResponseOfDestinyVendorComponentSchema = t.Object({
  data: t.Optional(DestinyEntitiesVendorsDestinyVendorComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const SingleComponentResponseOfDestinyVendorCategoriesComponentSchema = t.Object({
  data: t.Optional(DestinyEntitiesVendorsDestinyVendorCategoriesComponentSchema),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DictionaryComponentResponseOfint32AndDestinyVendorSaleItemComponentSchema = t.Object({
  data: t.Optional(
    t.Record(t.String(), DestinyEntitiesVendorsDestinyVendorSaleItemComponentSchema),
  ),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyResponsesDestinyVendorResponseSchema = t.Object(
  {
    vendor: t.Optional(SingleComponentResponseOfDestinyVendorComponentSchema),
    categories: t.Optional(SingleComponentResponseOfDestinyVendorCategoriesComponentSchema),
    sales: t.Optional(DictionaryComponentResponseOfint32AndDestinyVendorSaleItemComponentSchema),
    itemComponents: t.Optional(DestinyVendorItemComponentSetOfint32Schema),
    currencyLookups: t.Optional(SingleComponentResponseOfDestinyCurrenciesComponentSchema),
    stringVariables: t.Optional(SingleComponentResponseOfDestinyStringVariablesComponentSchema),
  },
  { description: 'A response containing all of the components for a vendor.' },
)

export const DestinyComponentsVendorsDestinyPublicVendorComponentSchema = t.Object(
  {
    vendorHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for the vendor. Use it to look up their DestinyVendorDefinition.',
      }),
    ),
    nextRefreshDate: t.Optional(
      t.Date({
        description:
          "The date when this vendor's inventory will next rotate/refresh.\r\nNote that this is distinct from the date ranges that the vendor is visible/available in-game: this field indicates the specific time when the vendor's available items refresh and rotate, regardless of whether the vendor is actually available at that time. Unfortunately, these two values may be (and are, for the case of important vendors like Xur) different.\r\nIssue https://github.com/Bungie-net/api/issues/353 is tracking a fix to start providing visibility date ranges where possible in addition to this refresh date, so that all important dates for vendors are available for use.",
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          'If True, the Vendor is currently accessible. \r\nIf False, they may not actually be visible in the world at the moment.',
      }),
    ),
  },
  {
    description:
      'This component contains essential/summary information about the vendor from the perspective of a character-agnostic view.',
  },
)

export const DictionaryComponentResponseOfuint32AndDestinyPublicVendorComponentSchema = t.Object({
  data: t.Optional(
    t.Record(t.String(), DestinyComponentsVendorsDestinyPublicVendorComponentSchema),
  ),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyComponentsVendorsDestinyPublicVendorSaleItemComponentSchema = t.Object(
  {
    vendorItemIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The index into the DestinyVendorDefinition.itemList property. Note that this means Vendor data *is* Content Version dependent: make sure you have the latest content before you use Vendor data, or these indexes may mismatch. \r\nMost systems avoid this problem, but Vendors is one area where we are unable to reasonably avoid content dependency at the moment.',
      }),
    ),
    itemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash of the item being sold, as a quick shortcut for looking up the DestinyInventoryItemDefinition of the sale item.',
      }),
    ),
    overrideStyleItemHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            'If populated, this is the hash of the item whose icon (and other secondary styles, but *not* the human readable strings) should override whatever icons/styles are on the item being sold.\r\nIf you don\'t do this, certain items whose styles are being overridden by socketed items - such as the "Recycle Shader" item - would show whatever their default icon/style is, and it wouldn\'t be pretty or look accurate.',
        }),
        t.Null(),
      ]),
    ),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "How much of the item you'll be getting.",
      }),
    ),
    costs: t.Optional(
      t.Array(DestinyDestinyItemQuantitySchema, {
        description: 'A summary of the current costs of the item.',
      }),
    ),
    overrideNextRefreshDate: t.Optional(
      t.Union([
        t.Date({
          description:
            "If this item has its own custom date where it may be removed from the Vendor's rotation, this is that date.\r\nNote that there's not actually any guarantee that it will go away: it could be chosen again and end up still being in the Vendor's sale items! But this is the next date where that test will occur, and is also the date that the game shows for availability on things like Bounties being sold. So it's the best we can give.",
        }),
        t.Null(),
      ]),
    ),
    apiPurchasable: t.Optional(
      t.Union([
        t.Boolean({
          description: 'If true, this item can be purchased through the Bungie.net API.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      "Has character-agnostic information about an item being sold by a vendor.\r\nNote that if you want instance, stats, etc... data for the item, you'll have to request additional components such as ItemInstances, ItemPerks etc... and acquire them from the DestinyVendorResponse's \"items\" property. For most of these, however, you'll have to ask for it in context of a specific character.",
  },
)

export const DestinyResponsesPublicDestinyVendorSaleItemSetComponentSchema = t.Object({
  saleItems: t.Optional(
    t.Record(t.String(), DestinyComponentsVendorsDestinyPublicVendorSaleItemComponentSchema),
  ),
})

export const DictionaryComponentResponseOfuint32AndPublicDestinyVendorSaleItemSetComponentSchema =
  t.Object({
    data: t.Optional(
      t.Record(t.String(), DestinyResponsesPublicDestinyVendorSaleItemSetComponentSchema),
    ),
    privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    disabled: t.Optional(
      t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
    ),
  })

export const DestinyResponsesDestinyPublicVendorsResponseSchema = t.Object(
  {
    vendorGroups: t.Optional(SingleComponentResponseOfDestinyVendorGroupComponentSchema),
    vendors: t.Optional(DictionaryComponentResponseOfuint32AndDestinyPublicVendorComponentSchema),
    categories: t.Optional(
      DictionaryComponentResponseOfuint32AndDestinyVendorCategoriesComponentSchema,
    ),
    sales: t.Optional(
      DictionaryComponentResponseOfuint32AndPublicDestinyVendorSaleItemSetComponentSchema,
    ),
    stringVariables: t.Optional(SingleComponentResponseOfDestinyStringVariablesComponentSchema),
  },
  {
    description:
      "A response containing all valid components for the public Vendors endpoint.\r\n It is a decisively smaller subset of data compared to what we can get when we know the specific user making the request.\r\n If you want any of the other data - item details, whether or not you can buy it, etc... you'll have to call in the context of a character. I know, sad but true.",
  },
)

export const DestinyVendorSaleItemSetComponentOfDestinyPublicVendorSaleItemComponentSchema =
  t.Object({
    saleItems: t.Optional(
      t.Record(t.String(), DestinyComponentsVendorsDestinyPublicVendorSaleItemComponentSchema),
    ),
  })

export const DictionaryComponentResponseOfuint32AndDestinyItemInstanceComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesItemsDestinyItemInstanceComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DictionaryComponentResponseOfuint32AndDestinyItemRenderComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesItemsDestinyItemRenderComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DictionaryComponentResponseOfuint32AndDestinyItemStatsComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesItemsDestinyItemStatsComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DictionaryComponentResponseOfuint32AndDestinyItemSocketsComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesItemsDestinyItemSocketsComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DictionaryComponentResponseOfuint32AndDestinyItemReusablePlugsComponentSchema =
  t.Object({
    data: t.Optional(
      t.Record(t.String(), DestinyComponentsItemsDestinyItemReusablePlugsComponentSchema),
    ),
    privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    disabled: t.Optional(
      t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
    ),
  })

export const DictionaryComponentResponseOfuint32AndDestinyItemPlugObjectivesComponentSchema =
  t.Object({
    data: t.Optional(
      t.Record(t.String(), DestinyComponentsItemsDestinyItemPlugObjectivesComponentSchema),
    ),
    privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    disabled: t.Optional(
      t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
    ),
  })

export const DictionaryComponentResponseOfuint32AndDestinyItemTalentGridComponentSchema = t.Object({
  data: t.Optional(t.Record(t.String(), DestinyEntitiesItemsDestinyItemTalentGridComponentSchema)),
  privacy: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  disabled: t.Optional(
    t.Union([t.Boolean({ description: 'If true, this component is disabled.' }), t.Null()]),
  ),
})

export const DestinyItemComponentSetOfuint32Schema = t.Object({
  instances: t.Optional(DictionaryComponentResponseOfuint32AndDestinyItemInstanceComponentSchema),
  renderData: t.Optional(DictionaryComponentResponseOfuint32AndDestinyItemRenderComponentSchema),
  stats: t.Optional(DictionaryComponentResponseOfuint32AndDestinyItemStatsComponentSchema),
  sockets: t.Optional(DictionaryComponentResponseOfuint32AndDestinyItemSocketsComponentSchema),
  reusablePlugs: t.Optional(
    DictionaryComponentResponseOfuint32AndDestinyItemReusablePlugsComponentSchema,
  ),
  plugObjectives: t.Optional(
    DictionaryComponentResponseOfuint32AndDestinyItemPlugObjectivesComponentSchema,
  ),
  talentGrids: t.Optional(
    DictionaryComponentResponseOfuint32AndDestinyItemTalentGridComponentSchema,
  ),
  plugStates: t.Optional(DictionaryComponentResponseOfuint32AndDestinyItemPlugComponentSchema),
  objectives: t.Optional(
    DictionaryComponentResponseOfuint32AndDestinyItemObjectivesComponentSchema,
  ),
  perks: t.Optional(DictionaryComponentResponseOfuint32AndDestinyItemPerksComponentSchema),
})

export const DestinyResponsesDestinyCollectibleNodeDetailResponseSchema = t.Object(
  {
    collectibles: t.Optional(SingleComponentResponseOfDestinyCollectiblesComponentSchema),
    collectibleItemComponents: t.Optional(DestinyItemComponentSetOfuint32Schema),
  },
  {
    description:
      'Returns the detailed information about a Collectible Presentation Node and any Collectibles that are direct descendants.',
  },
)

export const DestinyRequestsActionsDestinyActionRequestSchema = t.Object({
  membershipType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const DestinyRequestsActionsDestinyCharacterActionRequestSchema = t.Object({
  characterId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  membershipType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const DestinyRequestsActionsDestinyItemActionRequestSchema = t.Object({
  itemId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The instance ID of the item for this action request.',
    }),
  ),
  characterId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  membershipType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const DestinyRequestsDestinyItemTransferRequestSchema = t.Object({
  itemReferenceHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  stackSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  transferToVault: t.Optional(t.Boolean()),
  itemId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The instance ID of the item for this action request.',
    }),
  ),
  characterId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  membershipType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const DestinyRequestsActionsDestinyPostmasterTransferRequestSchema = t.Object({
  itemReferenceHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  stackSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  itemId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The instance ID of the item for this action request.',
    }),
  ),
  characterId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  membershipType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const DestinyDestinyEquipItemResultSchema = t.Object(
  {
    itemInstanceId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The instance ID of the item in question (all items that can be equipped must, but definition, be Instanced and thus have an Instance ID that you can use to refer to them)',
      }),
    ),
    equipStatus: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'A PlatformErrorCodes enum indicating whether it succeeded, and if it failed why.',
      }),
    ),
  },
  { description: 'The results of an Equipping operation performed through the Destiny API.' },
)

export const DestinyDestinyEquipItemResultsSchema = t.Object(
  { equipResults: t.Optional(t.Array(DestinyDestinyEquipItemResultSchema)) },
  { description: 'The results of a bulk Equipping operation performed through the Destiny API.' },
)

export const DestinyRequestsActionsDestinyItemSetActionRequestSchema = t.Object({
  itemIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  characterId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  membershipType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const DestinyRequestsActionsDestinyLoadoutActionRequestSchema = t.Object({
  loadoutIndex: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the loadout for this action request.',
    }),
  ),
  characterId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  membershipType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const DestinyRequestsActionsDestinyLoadoutUpdateActionRequestSchema = t.Object({
  colorHash: t.Optional(
    t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
  ),
  iconHash: t.Optional(
    t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
  ),
  nameHash: t.Optional(
    t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
  ),
  loadoutIndex: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the loadout for this action request.',
    }),
  ),
  characterId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  membershipType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const DestinyRequestsActionsDestinyItemStateRequestSchema = t.Object({
  state: t.Optional(t.Boolean()),
  itemId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The instance ID of the item for this action request.',
    }),
  ),
  characterId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  membershipType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const DestinyResponsesInventoryChangedResponseSchema = t.Object(
  {
    addedInventoryItems: t.Optional(
      t.Array(DestinyEntitiesItemsDestinyItemComponentSchema, {
        description: 'Items that appeared in the inventory possibly as a result of an action.',
      }),
    ),
    removedInventoryItems: t.Optional(
      t.Array(DestinyEntitiesItemsDestinyItemComponentSchema, {
        description: 'Items that disappeared from the inventory possibly as a result of an action.',
      }),
    ),
  },
  { description: 'A response containing all of the components for all requested vendors.' },
)

export const DestinyResponsesDestinyItemChangeResponseSchema = t.Object({
  item: t.Optional(DestinyResponsesDestinyItemResponseSchema),
  addedInventoryItems: t.Optional(
    t.Array(DestinyEntitiesItemsDestinyItemComponentSchema, {
      description: 'Items that appeared in the inventory possibly as a result of an action.',
    }),
  ),
  removedInventoryItems: t.Optional(
    t.Array(DestinyEntitiesItemsDestinyItemComponentSchema, {
      description: 'Items that disappeared from the inventory possibly as a result of an action.',
    }),
  ),
})

export const DestinyRequestsActionsDestinyInsertPlugsRequestEntrySchema = t.Object(
  {
    socketIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The index into the socket array, which identifies the specific socket being operated on. We also need to know the socketArrayType in order to uniquely identify the socket.\r\nDon't point to or try to insert a plug into an infusion socket. It won't work.",
      }),
    ),
    socketArrayType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'This property, combined with the socketIndex, tells us which socket we are referring to (since operations can be performed on both Intrinsic and "default" sockets, and they occupy different arrays in the Inventory Item Definition). I know, I know. Don\'t give me that look.',
      }),
    ),
    plugItemHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "Plugs are never instanced (except in infusion). So with the hash alone, we should be able to: 1) Infer whether the player actually needs to have the item, or if it's a reusable plug 2) Perform any operation needed to use the Plug, including removing the plug item and running reward sheets.",
      }),
    ),
  },
  {
    description:
      "Represents all of the data related to a single plug to be inserted.\r\nNote that, while you *can* point to a socket that represents infusion, you will receive an error if you attempt to do so. Come on guys, let's play nice.",
  },
)

export const DestinyRequestsActionsDestinyInsertPlugsActionRequestSchema = t.Object({
  actionToken: t.Optional(
    t.String({ description: 'Action token provided by the AwaGetActionToken API call.' }),
  ),
  itemInstanceId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The instance ID of the item having a plug inserted. Only instanced items can have sockets.',
    }),
  ),
  plug: t.Optional(DestinyRequestsActionsDestinyInsertPlugsRequestEntrySchema),
  characterId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  membershipType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const DestinyRequestsActionsDestinySocketArrayTypeSchema = t.UnionEnum([0, 1], {
  description:
    'If you look in the DestinyInventoryItemDefinition\'s "sockets" property, you\'ll see that there are two types of sockets: intrinsic, and "socketEntry."\r\nUnfortunately, because Intrinsic sockets are a whole separate array, it is no longer sufficient to know the index into that array to know which socket we\'re talking about. You have to know whether it\'s in the default "socketEntries" or if it\'s in the "intrinsic" list.',
  default: undefined,
})

export const DestinyRequestsActionsDestinyInsertPlugsFreeActionRequestSchema = t.Object({
  plug: t.Optional(DestinyRequestsActionsDestinyInsertPlugsRequestEntrySchema),
  itemId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The instance ID of the item for this action request.',
    }),
  ),
  characterId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  membershipType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const DestinyHistoricalStatsDestinyHistoricalStatsActivitySchema = t.Object(
  {
    referenceId: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The unique hash identifier of the DestinyActivityDefinition that was played. If I had this to do over, it'd be named activityHash. Too late now.",
      }),
    ),
    directorActivityHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The unique hash identifier of the DestinyActivityDefinition that was played.',
      }),
    ),
    instanceId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this *specific* match that was played.\r\nThis value can be used to get additional data about this activity such as who else was playing via the GetPostGameCarnageReport endpoint.',
      }),
    ),
    mode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Indicates the most specific game mode of the activity that we could find.',
      }),
    ),
    modes: t.Optional(
      t.Array(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
        }),
        {
          description:
            'The list of all Activity Modes to which this activity applies, including aggregates. This will let you see, for example, whether the activity was both Clash and part of the Trials of the Nine event.',
        },
      ),
    ),
    isPrivate: t.Optional(
      t.Boolean({ description: 'Whether or not the match was a private match.' }),
    ),
    membershipType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The Membership Type indicating the platform on which this match was played.',
      }),
    ),
  },
  { description: 'Summary information about the activity that was played.' },
)

export const DestinyHistoricalStatsDestinyHistoricalStatsValuePairSchema = t.Object({
  value: t.Optional(t.Number({ format: 'double', description: 'Raw value of the statistic' })),
  displayValue: t.Optional(t.String({ description: 'Localized formated version of the value.' })),
})

export const DestinyHistoricalStatsDestinyHistoricalStatsValueSchema = t.Object({
  statId: t.Optional(t.String({ description: 'Unique ID for this stat' })),
  basic: t.Optional(DestinyHistoricalStatsDestinyHistoricalStatsValuePairSchema),
  pga: t.Optional(DestinyHistoricalStatsDestinyHistoricalStatsValuePairSchema),
  weighted: t.Optional(DestinyHistoricalStatsDestinyHistoricalStatsValuePairSchema),
  activityId: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'When a stat represents the best, most, longest, fastest or some other personal best, the actual activity ID where that personal best was established is available on this property.',
      }),
      t.Null(),
    ]),
  ),
})

export const DestinyHistoricalStatsDestinyPlayerSchema = t.Object({
  destinyUserInfo: t.Optional(UserUserInfoCardSchema),
  characterClass: t.Optional(
    t.String({ description: 'Class of the character if applicable and available.' }),
  ),
  classHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  raceHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  genderHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  characterLevel: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Level of the character if available. Zero if it is not available.',
    }),
  ),
  lightLevel: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Light Level of the character if available. Zero if it is not available.',
    }),
  ),
  bungieNetUserInfo: t.Optional(UserUserInfoCardSchema),
  clanName: t.Optional(
    t.String({
      description:
        'Current clan name for the player. This value may be null or an empty string if the user does not have a clan.',
    }),
  ),
  clanTag: t.Optional(
    t.String({
      description:
        'Current clan tag for the player. This value may be null or an empty string if the user does not have a clan.',
    }),
  ),
  emblemHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        "If we know the emblem's hash, this can be used to look up the player's emblem at the time of a match when receiving PGCR data, or otherwise their currently equipped emblem (if we are able to obtain it).",
    }),
  ),
})

export const DestinyHistoricalStatsDestinyHistoricalWeaponStatsSchema = t.Object({
  referenceId: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The hash ID of the item definition that describes the weapon.',
    }),
  ),
  values: t.Optional(
    t.Record(t.String(), DestinyHistoricalStatsDestinyHistoricalStatsValueSchema, {
      description: 'Collection of stats for the period.',
    }),
  ),
})

export const DestinyHistoricalStatsDestinyPostGameCarnageReportExtendedDataSchema = t.Object({
  weapons: t.Optional(
    t.Array(DestinyHistoricalStatsDestinyHistoricalWeaponStatsSchema, {
      description: 'List of weapons and their perspective values.',
    }),
  ),
  values: t.Optional(
    t.Record(t.String(), DestinyHistoricalStatsDestinyHistoricalStatsValueSchema, {
      description: 'Collection of stats for the player in this activity.',
    }),
  ),
  scoreboardValues: t.Optional(
    t.Record(t.String(), DestinyHistoricalStatsDestinyHistoricalStatsValueSchema, {
      description: 'Collection of stats from the player scoreboard in this activity.',
    }),
  ),
})

export const DestinyHistoricalStatsDestinyPostGameCarnageReportEntrySchema = t.Object({
  standing: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Standing of the player',
    }),
  ),
  score: t.Optional(DestinyHistoricalStatsDestinyHistoricalStatsValueSchema),
  player: t.Optional(DestinyHistoricalStatsDestinyPlayerSchema),
  characterId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: "ID of the player's character used in the activity.",
    }),
  ),
  values: t.Optional(
    t.Record(t.String(), DestinyHistoricalStatsDestinyHistoricalStatsValueSchema, {
      description: 'Collection of stats for the player in this activity.',
    }),
  ),
  extended: t.Optional(DestinyHistoricalStatsDestinyPostGameCarnageReportExtendedDataSchema),
})

export const DestinyHistoricalStatsDestinyPostGameCarnageReportTeamEntrySchema = t.Object({
  teamId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Integer ID for the team.',
    }),
  ),
  standing: t.Optional(DestinyHistoricalStatsDestinyHistoricalStatsValueSchema),
  score: t.Optional(DestinyHistoricalStatsDestinyHistoricalStatsValueSchema),
  teamName: t.Optional(t.String({ description: 'Alpha or Bravo' })),
})

export const DestinyHistoricalStatsDestinyPostGameCarnageReportDataSchema = t.Object({
  period: t.Optional(t.Date({ description: 'Date and time for the activity.' })),
  startingPhaseIndex: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If this activity has "phases", this is the phase at which the activity was started. This value is only valid for activities before the Beyond Light expansion shipped. Subsequent activities will not have a valid value here.',
      }),
      t.Null(),
    ]),
  ),
  activityWasStartedFromBeginning: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'True if the activity was started from the beginning, if that information is available and the activity was played post Witch Queen release.',
      }),
      t.Null(),
    ]),
  ),
  activityDifficultyTier: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Difficulty tier index value for the activity.',
      }),
      t.Null(),
    ]),
  ),
  selectedSkullHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
      description: 'Collection of player-selected skull hashes active for the activity.',
    }),
  ),
  activityDetails: t.Optional(DestinyHistoricalStatsDestinyHistoricalStatsActivitySchema),
  entries: t.Optional(
    t.Array(DestinyHistoricalStatsDestinyPostGameCarnageReportEntrySchema, {
      description: 'Collection of players and their data for this activity.',
    }),
  ),
  teams: t.Optional(
    t.Array(DestinyHistoricalStatsDestinyPostGameCarnageReportTeamEntrySchema, {
      description: 'Collection of stats for the player in this activity.',
    }),
  ),
})

export const DestinyReportingRequestsDestinyReportOffensePgcrRequestSchema = t.Object(
  {
    reasonCategoryHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          "So you've decided to report someone instead of cursing them and their descendants. Well, okay then. This is the category or categorie(s) of infractions for which you are reporting the user. These are hash identifiers that map to DestinyReportReasonCategoryDefinition entries.",
      }),
    ),
    reasonHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'If applicable, provide a more specific reason(s) within the general category of problems provided by the reasonHash. This is also an identifier for a reason. All reasonHashes provided must be children of at least one the reasonCategoryHashes provided.',
      }),
    ),
    offendingCharacterId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Within the PGCR provided when calling the Reporting endpoint, this should be the character ID of the user that you thought was violating terms of use. They must exist in the PGCR provided.',
      }),
    ),
  },
  {
    description:
      "If you want to report a player causing trouble in a game, this request will let you report that player and the specific PGCR in which the trouble was caused, along with why.\r\nPlease don't do this just because you dislike the person! I mean, I know people will do it anyways, but can you like take a good walk, or put a curse on them or something? Do me a solid and reconsider.\r\nNote that this request object doesn't have the actual PGCR ID nor your Account/Character ID in it. We will infer that information from your authentication information and the PGCR ID that you pass into the URL of the reporting endpoint itself.",
  },
)

export const DestinyDefinitionsReportingDestinyReportReasonDefinitionSchema = t.Object(
  {
    reasonHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The identifier for the reason: they are only guaranteed unique under the Category in which they are found.',
      }),
    ),
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
  },
  {
    description:
      'A specific reason for being banned. Only accessible under the related category (DestinyReportReasonCategoryDefinition) under which it is shown. Note that this means that report reasons\' reasonHash are not globally unique: and indeed, entries like "Other" are defined under most categories for example.',
  },
)

export const DestinyDefinitionsReportingDestinyReportReasonCategoryDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    reasons: t.Optional(
      t.Record(t.String(), DestinyDefinitionsReportingDestinyReportReasonDefinitionSchema, {
        description: 'The specific reasons for the report under this category.',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      "If you're going to report someone for a Terms of Service violation, you need to choose a category and reason for the report. This definition holds both the categories and the reasons within those categories, for simplicity and my own laziness' sake.\r\nNote tha this means that, to refer to a Reason by reasonHash, you need a combination of the reasonHash *and* the associated ReasonCategory's hash: there are some reasons defined under multiple categories.",
  },
)

export const DestinyHistoricalStatsDefinitionsDestinyHistoricalStatsDefinitionSchema = t.Object({
  statId: t.Optional(t.String({ description: 'Unique programmer friendly ID for this stat' })),
  group: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Statistic group',
    }),
  ),
  periodTypes: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description: 'Time periods the statistic covers',
    }),
  ),
  modes: t.Optional(
    t.Array(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
      }),
      { description: 'Game modes where this statistic can be reported.' },
    ),
  ),
  category: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Category for the stat.',
    }),
  ),
  statName: t.Optional(t.String({ description: 'Display name' })),
  statNameAbbr: t.Optional(t.String({ description: 'Display name abbreviated' })),
  statDescription: t.Optional(t.String({ description: 'Description of a stat if applicable.' })),
  unitType: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Unit, if any, for the statistic',
    }),
  ),
  iconImage: t.Optional(t.String({ description: 'Optional URI to an icon for the statistic' })),
  mergeMethod: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Optional icon for the statistic',
      }),
      t.Null(),
    ]),
  ),
  unitLabel: t.Optional(t.String({ description: 'Localized Unit Name for the stat.' })),
  weight: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Weight assigned to this stat indicating its relative impressiveness.',
    }),
  ),
  medalTierHash: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'The tier associated with this medal - be it implicitly or explicitly.',
      }),
      t.Null(),
    ]),
  ),
})

export const DestinyHistoricalStatsDefinitionsDestinyStatsGroupTypeSchema = t.UnionEnum(
  [0, 1, 2, 3, 100, 101, 102, 103, 104],
  {
    description:
      'If the enum value is > 100, it is a "special" group that cannot be queried for directly (special cases apply to when they are returned, and are not relevant in general cases)',
    default: undefined,
  },
)

export const DestinyHistoricalStatsDefinitionsPeriodTypeSchema = t.Array(
  t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
)

export const DestinyHistoricalStatsDefinitionsDestinyActivityModeType2Schema = t.Array(
  t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
  }),
)

export const DestinyHistoricalStatsDefinitionsDestinyStatsCategoryTypeSchema = t.UnionEnum(
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
  { default: undefined },
)

export const DestinyHistoricalStatsDefinitionsUnitTypeSchema = t.UnionEnum(
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  { default: undefined },
)

export const DestinyHistoricalStatsDefinitionsDestinyStatsMergeMethodSchema = t.UnionEnum(
  [0, 1, 2],
  { default: undefined },
)

export const DestinyDefinitionsDestinyMedalTierDefinitionSchema = t.Object(
  {
    tierName: t.Optional(t.String({ description: 'The name of the tier.' })),
    order: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "If you're rendering medals by tier, render them in this order (ascending)",
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      "An artificial construct of our own creation, to try and put some order on top of Medals and keep them from being one giant, unmanageable and unsorted blob of stats.\r\nUnfortunately, we haven't had time to do this evaluation yet in Destiny 2, so we're short on Medal Tiers. This will hopefully be updated over time, if Medals continue to exist.",
  },
)

export const DestinyHistoricalStatsDestinyLeaderboardEntrySchema = t.Object({
  rank: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Where this player ranks on the leaderboard. A value of 1 is the top rank.',
    }),
  ),
  player: t.Optional(DestinyHistoricalStatsDestinyPlayerSchema),
  characterId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: "ID of the player's best character for the reported stat.",
    }),
  ),
  value: t.Optional(DestinyHistoricalStatsDestinyHistoricalStatsValueSchema),
})

export const DestinyHistoricalStatsDestinyLeaderboardSchema = t.Object({
  statId: t.Optional(t.String()),
  entries: t.Optional(t.Array(DestinyHistoricalStatsDestinyLeaderboardEntrySchema)),
})

export const DestinyHistoricalStatsDestinyLeaderboardResultsSchema = t.Object(
  {
    focusMembershipId: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'Indicate the membership ID of the account that is the focal point of the provided leaderboards.',
        }),
        t.Null(),
      ]),
    ),
    focusCharacterId: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'Indicate the character ID of the character that is the focal point of the provided leaderboards. May be null, in which case any character from the focus membership can appear in the provided leaderboards.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: t.Record(t.String(), DestinyHistoricalStatsDestinyLeaderboardSchema) },
)

export const DestinyHistoricalStatsDestinyClanAggregateStatSchema = t.Object({
  mode: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The id of the mode of stats (allPvp, allPvE, etc)',
    }),
  ),
  statId: t.Optional(t.String({ description: 'The id of the stat' })),
  value: t.Optional(DestinyHistoricalStatsDestinyHistoricalStatsValueSchema),
})

export const DestinyDefinitionsDestinyEntitySearchResultItemSchema = t.Object(
  {
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier of the entity. You will use this to look up the DestinyDefinition relevant for the entity found.',
      }),
    ),
    entityType: t.Optional(
      t.String({
        description:
          "The type of entity, returned as a string matching the DestinyDefinition's contract class name. You'll have to have your own mapping from class names to actually looking up those definitions in the manifest databases.",
      }),
    ),
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    weight: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The ranking value for sorting that we calculated using our relevance formula. This will hopefully get better with time and iteration.',
      }),
    ),
  },
  { description: 'An individual Destiny Entity returned from the entity search.' },
)

export const SearchResultOfDestinyEntitySearchResultItemSchema = t.Object({
  results: t.Optional(t.Array(DestinyDefinitionsDestinyEntitySearchResultItemSchema)),
  totalResults: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  hasMore: t.Optional(t.Boolean()),
  query: t.Optional(QueriesPagedQuerySchema),
  replacementContinuationToken: t.Optional(t.String()),
  useTotalResults: t.Optional(
    t.Boolean({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    }),
  ),
})

export const DestinyDefinitionsDestinyEntitySearchResultSchema = t.Object(
  {
    suggestedWords: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of suggested words that might make for better search results, based on the text searched for.',
      }),
    ),
    results: t.Optional(SearchResultOfDestinyEntitySearchResultItemSchema),
  },
  {
    description:
      "The results of a search for Destiny content. This will be improved on over time, I've been doing some experimenting to see what might be useful.",
  },
)

export const DestinyHistoricalStatsDefinitionsPeriodType2Schema = t.UnionEnum([0, 1, 2, 3], {
  default: undefined,
})

export const DestinyHistoricalStatsDestinyHistoricalStatsPeriodGroupSchema = t.Object({
  period: t.Optional(
    t.Date({
      description:
        "Period for the group. If the stat periodType is day, then this will have a specific day. If the type is monthly, then this value will be the first day of the applicable month. This value is not set when the periodType is 'all time'.",
    }),
  ),
  activityDetails: t.Optional(DestinyHistoricalStatsDestinyHistoricalStatsActivitySchema),
  values: t.Optional(
    t.Record(t.String(), DestinyHistoricalStatsDestinyHistoricalStatsValueSchema, {
      description: 'Collection of stats for the period.',
    }),
  ),
})

export const DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema = t.Object({
  allTime: t.Optional(
    t.Record(t.String(), DestinyHistoricalStatsDestinyHistoricalStatsValueSchema),
  ),
  allTimeTier1: t.Optional(
    t.Record(t.String(), DestinyHistoricalStatsDestinyHistoricalStatsValueSchema),
  ),
  allTimeTier2: t.Optional(
    t.Record(t.String(), DestinyHistoricalStatsDestinyHistoricalStatsValueSchema),
  ),
  allTimeTier3: t.Optional(
    t.Record(t.String(), DestinyHistoricalStatsDestinyHistoricalStatsValueSchema),
  ),
  daily: t.Optional(t.Array(DestinyHistoricalStatsDestinyHistoricalStatsPeriodGroupSchema)),
  monthly: t.Optional(t.Array(DestinyHistoricalStatsDestinyHistoricalStatsPeriodGroupSchema)),
})

export const DestinyHistoricalStatsDestinyHistoricalStatsResultsSchema = t.Record(
  t.String(),
  DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema,
)

export const DestinyHistoricalStatsDestinyHistoricalStatsWithMergedSchema = t.Object({
  results: t.Optional(
    t.Record(t.String(), DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema),
  ),
  merged: t.Optional(DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema),
})

export const DestinyHistoricalStatsDestinyHistoricalStatsPerCharacterSchema = t.Object({
  characterId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  deleted: t.Optional(t.Boolean()),
  results: t.Optional(
    t.Record(t.String(), DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema),
  ),
  merged: t.Optional(DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema),
})

export const DestinyHistoricalStatsDestinyHistoricalStatsAccountResultSchema = t.Object({
  mergedDeletedCharacters: t.Optional(DestinyHistoricalStatsDestinyHistoricalStatsWithMergedSchema),
  mergedAllCharacters: t.Optional(DestinyHistoricalStatsDestinyHistoricalStatsWithMergedSchema),
  characters: t.Optional(t.Array(DestinyHistoricalStatsDestinyHistoricalStatsPerCharacterSchema)),
})

export const DestinyHistoricalStatsDestinyActivityHistoryResultsSchema = t.Object({
  activities: t.Optional(
    t.Array(DestinyHistoricalStatsDestinyHistoricalStatsPeriodGroupSchema, {
      description: 'List of activities, the most recent activity first.',
    }),
  ),
})

export const DestinyHistoricalStatsDestinyHistoricalWeaponStatsDataSchema = t.Object({
  weapons: t.Optional(
    t.Array(DestinyHistoricalStatsDestinyHistoricalWeaponStatsSchema, {
      description: 'List of weapons and their perspective values.',
    }),
  ),
})

export const DestinyHistoricalStatsDestinyAggregateActivityStatsSchema = t.Object({
  activityHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Hash ID that can be looked up in the DestinyActivityTable.',
    }),
  ),
  values: t.Optional(
    t.Record(t.String(), DestinyHistoricalStatsDestinyHistoricalStatsValueSchema, {
      description: 'Collection of stats for the player in this activity.',
    }),
  ),
})

export const DestinyHistoricalStatsDestinyAggregateActivityResultsSchema = t.Object({
  activities: t.Optional(
    t.Array(DestinyHistoricalStatsDestinyAggregateActivityStatsSchema, {
      description: 'List of all activities the player has participated in.',
    }),
  ),
})

export const DestinyMilestonesDestinyMilestoneContentItemCategorySchema = t.Object(
  {
    title: t.Optional(t.String()),
    itemHashes: t.Optional(t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }))),
  },
  {
    description:
      "Part of our dynamic, localized Milestone content is arbitrary categories of items. These are built in our content management system, and thus aren't the same as programmatically generated rewards.",
  },
)

export const DestinyMilestonesDestinyMilestoneContentSchema = t.Object(
  {
    about: t.Optional(
      t.String({ description: 'The "About this Milestone" text from the Firehose.' }),
    ),
    status: t.Optional(
      t.String({ description: 'The Current Status of the Milestone, as driven by the Firehose.' }),
    ),
    tips: t.Optional(
      t.Array(t.String(), { description: 'A list of tips, provided by the Firehose.' }),
    ),
    itemCategories: t.Optional(
      t.Array(DestinyMilestonesDestinyMilestoneContentItemCategorySchema, {
        description:
          'If DPS has defined items related to this Milestone, they can categorize those items in the Firehose. That data will then be returned as item categories here.',
      }),
    ),
  },
  {
    description:
      'Represents localized, extended content related to Milestones. This is intentionally returned by a separate endpoint and not with Character-level Milestone data because we do not put localized data into standard Destiny responses, both for brevity of response and for caching purposes. If you really need this data, hit the Milestone Content endpoint.',
  },
)

export const DestinyMilestonesDestinyPublicMilestoneActivityVariantSchema = t.Object(
  {
    activityHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "The hash identifier of this activity variant. Examine the activity's definition in the Manifest database to determine what makes it a distinct variant. Usually it will be difficulty level or whether or not it is a guided game variant of the activity, but theoretically it could be distinguished in any arbitrary way.",
      }),
    ),
    activityModeHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "The hash identifier of the most specific Activity Mode under which this activity is played. This is useful for situations where the activity in question is - for instance - a PVP map, but it's not clear what mode the PVP map is being played under. If it's a playlist, this will be less specific: but hopefully useful in some way.",
        }),
        t.Null(),
      ]),
    ),
    activityModeType: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The enumeration equivalent of the most specific Activity Mode under which this activity is played.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: "Represents a variant of an activity that's relevant to a milestone." },
)

export const DestinyMilestonesDestinyPublicMilestoneActivitySchema = t.Object(
  {
    activityHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier of the activity that\'s been chosen to be considered the canonical "conceptual" activity definition. This may have many variants, defined herein.',
      }),
    ),
    modifierHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'The activity may have 0-to-many modifiers: if it does, this will contain the hashes to the DestinyActivityModifierDefinition that defines the modifier being applied.',
      }),
    ),
    variants: t.Optional(
      t.Array(DestinyMilestonesDestinyPublicMilestoneActivityVariantSchema, {
        description:
          'Every relevant variation of this conceptual activity, including the conceptual activity itself, have variants defined here.',
      }),
    ),
    activityModeHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "The hash identifier of the most specific Activity Mode under which this activity is played. This is useful for situations where the activity in question is - for instance - a PVP map, but it's not clear what mode the PVP map is being played under. If it's a playlist, this will be less specific: but hopefully useful in some way.",
        }),
        t.Null(),
      ]),
    ),
    activityModeType: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The enumeration equivalent of the most specific Activity Mode under which this activity is played.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      "A milestone may have one or more conceptual Activities associated with it, and each of those conceptual activities could have a variety of variants, modes, tiers, what-have-you. Our attempts to determine what qualifies as a conceptual activity are, unfortunately, janky. So if you see missing modes or modes that don't seem appropriate to you, let us know and I'll buy you a beer if we ever meet up in person.",
  },
)

export const DestinyMilestonesDestinyPublicMilestoneChallengeSchema = t.Object(
  {
    objectiveHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The objective for the Challenge, which should have human-readable data about what needs to be done to accomplish the objective. Use this hash to look up the DestinyObjectiveDefinition.',
      }),
    ),
    activityHash: t.Optional(
      t.Union([
        t.Integer({
          format: 'uint32',
          maximum: 9007199254740991,
          description:
            "IF the Objective is related to a specific Activity, this will be that activity's hash. Use it to look up the DestinyActivityDefinition for additional data to show.",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'A Milestone can have many Challenges. Challenges are just extra Objectives that provide a fun way to mix-up play and provide extra rewards.',
  },
)

export const DestinyMilestonesDestinyPublicMilestoneQuestSchema = t.Object({
  questItemHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        "Quests are defined as Items in content. As such, this is the hash identifier of the DestinyInventoryItemDefinition that represents this quest. It will have pointers to all of the steps in the quest, and display information for the quest (title, description, icon etc) Individual steps will be referred to in the Quest item's DestinyInventoryItemDefinition.setData property, and themselves are Items with their own renderable data.",
    }),
  ),
  activity: t.Optional(DestinyMilestonesDestinyPublicMilestoneActivitySchema),
  challenges: t.Optional(
    t.Array(DestinyMilestonesDestinyPublicMilestoneChallengeSchema, {
      description:
        'For the given quest there could be 0-to-Many challenges: mini quests that you can perform in the course of doing this quest, that may grant you rewards and benefits.',
    }),
  ),
})

export const DestinyMilestonesDestinyPublicMilestoneChallengeActivitySchema = t.Object({
  activityHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  challengeObjectiveHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  ),
  modifierHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
      description:
        "If the activity has modifiers, this will be the list of modifiers that all variants have in common. Perform lookups against DestinyActivityModifierDefinition which defines the modifier being applied to get at the modifier data.\r\nNote that, in the DestinyActivityDefinition, you will see many more modifiers than this being referred to: those are all *possible* modifiers for the activity, not the active ones. Use only the active ones to match what's really live.",
    }),
  ),
  loadoutRequirementIndex: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If returned, this is the index into the DestinyActivityDefinition\'s "loadouts" property, indicating the currently active loadout requirements.',
      }),
      t.Null(),
    ]),
  ),
  phaseHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
      description:
        'The ordered list of phases for this activity, if any. Note that we have no human readable info for phases, nor any entities to relate them to: relating these hashes to something human readable is up to you unfortunately.',
    }),
  ),
  booleanActivityOptions: t.Optional(
    t.Record(t.String(), t.Boolean(), {
      description:
        'The set of activity options for this activity, keyed by an identifier that\'s unique for this activity (not guaranteed to be unique between or across all activities, though should be unique for every *variant* of a given *conceptual* activity: for instance, the original D2 Raid has many variant DestinyActivityDefinitions. While other activities could potentially have the same option hashes, for any given D2 base Raid variant the hash will be unique).\r\nAs a concrete example of this data, the hashes you get for Raids will correspond to the currently active "Challenge Mode".\r\nWe have no human readable information for this data, so it\'s up to you if you want to associate it with such info to show it.',
    }),
  ),
})

export const DestinyMilestonesDestinyPublicMilestoneVendorSchema = t.Object({
  vendorHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The hash identifier of the Vendor related to this Milestone. You can show useful things from this, such as thier Faction icon or whatever you might care about.',
    }),
  ),
  previewItemHash: t.Optional(
    t.Union([
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          "If this vendor is featuring a specific item for this event, this will be the hash identifier of that item. I'm taking bets now on how long we go before this needs to be a list or some other, more complex representation instead and I deprecate this too. I'm going to go with 5 months. Calling it now, 2017-09-14 at 9:46pm PST.",
      }),
      t.Null(),
    ]),
  ),
})

export const DestinyMilestonesDestinyPublicMilestoneSchema = t.Object(
  {
    milestoneHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The hash identifier for the milestone. Use it to look up the DestinyMilestoneDefinition for static data about the Milestone.',
      }),
    ),
    availableQuests: t.Optional(
      t.Array(DestinyMilestonesDestinyPublicMilestoneQuestSchema, {
        description:
          'A milestone not need have even a single quest, but if there are active quests they will be returned here.',
      }),
    ),
    activities: t.Optional(t.Array(DestinyMilestonesDestinyPublicMilestoneChallengeActivitySchema)),
    vendorHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'Sometimes milestones - or activities active in milestones - will have relevant vendors. These are the vendors that are currently relevant.\r\nDeprecated, already, for the sake of the new "vendors" property that has more data. What was I thinking.',
      }),
    ),
    vendors: t.Optional(
      t.Array(DestinyMilestonesDestinyPublicMilestoneVendorSchema, {
        description:
          "This is why we can't have nice things. This is the ordered list of vendors to be shown that relate to this milestone, potentially along with other interesting data.",
      }),
    ),
    startDate: t.Optional(
      t.Union([
        t.Date({
          description: 'If known, this is the date when the Milestone started/became active.',
        }),
        t.Null(),
      ]),
    ),
    endDate: t.Optional(
      t.Union([
        t.Date({
          description: 'If known, this is the date when the Milestone will expire/recycle/end.',
        }),
        t.Null(),
      ]),
    ),
    order: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Used for ordering milestones in a display to match how we order them in BNet. May pull from static data, or possibly in the future from dynamic information.',
      }),
    ),
  },
  {
    description:
      'Information about milestones, presented in a character state-agnostic manner. Combine this data with DestinyMilestoneDefinition to get a full picture of the milestone, which is basically a checklist of things to do in the game. Think of this as GetPublicAdvisors 3.0, for those who used the Destiny 1 API.',
  },
)

export const DestinyAdvancedAwaInitializeResponseSchema = t.Object({
  correlationId: t.Optional(
    t.String({
      description:
        'ID used to get the token. Present this ID to the user as it will identify this specific request on their device.',
    }),
  ),
  sentToSelf: t.Optional(
    t.Boolean({
      description:
        'True if the PUSH message will only be sent to the device that made this request.',
    }),
  ),
})

export const DestinyAdvancedAwaPermissionRequestedSchema = t.Object({
  type: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Type of advanced write action.',
    }),
  ),
  affectedItemId: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Item instance ID the action shall be applied to. This is optional for all but a new AwaType values. Rule of thumb is to provide the item instance ID if one is available.',
      }),
      t.Null(),
    ]),
  ),
  membershipType: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Destiny membership type of the account to modify.',
    }),
  ),
  characterId: t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Destiny character ID, if applicable, that will be affected by the action.',
      }),
      t.Null(),
    ]),
  ),
})

export const DestinyAdvancedAwaTypeSchema = t.UnionEnum([0, 1], { default: undefined })

export const DestinyAdvancedAwaUserResponseSchema = t.Object({
  selection: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Indication of the selection the user has made (Approving or rejecting the action)',
    }),
  ),
  correlationId: t.Optional(t.String({ description: 'Correlation ID of the request' })),
  nonce: t.Optional(
    t.Array(t.String({ format: 'byte' }), {
      description: 'Secret nonce received via the PUSH notification.',
    }),
  ),
})

export const DestinyAdvancedAwaUserSelectionSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const DestinyAdvancedAwaAuthorizationResultSchema = t.Object({
  userSelection: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Indication of how the user responded to the request. If the value is "Approved" the actionToken will contain the token that can be presented when performing the advanced write action.',
    }),
  ),
  responseReason: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  developerNote: t.Optional(
    t.String({ description: 'Message to the app developer to help understand the response.' }),
  ),
  actionToken: t.Optional(
    t.String({
      description: 'Credential used to prove the user authorized an advanced write action.',
    }),
  ),
  maximumNumberOfUses: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'This token may be used to perform the requested action this number of times, at a maximum. If this value is 0, then there is no limit.',
    }),
  ),
  validUntil: t.Optional(
    t.Union([t.Date({ description: 'Time, UTC, when token expires.' }), t.Null()]),
  ),
  type: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Advanced Write Action Type from the permission request.',
    }),
  ),
  membershipType: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'MembershipType from the permission request.',
    }),
  ),
})

export const DestinyAdvancedAwaResponseReasonSchema = t.UnionEnum([0, 1, 2, 3], {
  default: undefined,
})

export const ForumCommunityContentSortModeSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const TrendingTrendingEntrySchema = t.Recursive((Self) =>
  t.Object(
    {
      weight: t.Optional(
        t.Number({ format: 'double', description: 'The weighted score of this trending item.' }),
      ),
      isFeatured: t.Optional(t.Boolean()),
      identifier: t.Optional(
        t.String({
          description:
            "We don't know whether the identifier will be a string, a uint, or a long... so we're going to cast it all to a string. But either way, we need any trending item created to have a single unique identifier for its type.",
        }),
      ),
      entityType: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'An enum - unfortunately - dictating all of the possible kinds of trending items that you might get in your result set, in case you want to do custom rendering or call to get the details of the item.',
        }),
      ),
      displayName: t.Optional(
        t.String({
          description:
            'The localized "display name/article title/\'primary localized identifier\'" of the entity.',
        }),
      ),
      tagline: t.Optional(
        t.String({
          description:
            'If the entity has a localized tagline/subtitle/motto/whatever, that is found here.',
        }),
      ),
      image: t.Optional(t.String()),
      startDate: t.Optional(t.Union([t.Date(), t.Null()])),
      endDate: t.Optional(t.Union([t.Date(), t.Null()])),
      link: t.Optional(t.String()),
      webmVideo: t.Optional(
        t.String({
          description:
            'If this is populated, the entry has a related WebM video to show. I am 100% certain I am going to regret putting this directly on TrendingEntry, but it will work so yolo',
        }),
      ),
      mp4Video: t.Optional(
        t.String({
          description:
            'If this is populated, the entry has a related MP4 video to show. I am 100% certain I am going to regret putting this directly on TrendingEntry, but it will work so yolo',
        }),
      ),
      featureImage: t.Optional(
        t.String({
          description:
            "If isFeatured, this image will be populated with whatever the featured image is. Note that this will likely be a very large image, so don't use it all the time.",
        }),
      ),
      items: t.Optional(
        t.Array(Self, {
          description:
            "If the item is of entityType TrendingEntryType.Container, it may have items - also Trending Entries - contained within it. This is the ordered list of those to display under the Container's header.",
        }),
      ),
      creationDate: t.Optional(
        t.Union([
          t.Date({
            description: 'If the entry has a date at which it was created, this is that date.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      description:
        'The list entry view for trending items. Returns just enough to show the item on the trending page.',
    },
  ),
)

export const SearchResultOfTrendingEntrySchema = t.Object({
  results: t.Optional(t.Array(TrendingTrendingEntrySchema)),
  totalResults: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  hasMore: t.Optional(t.Boolean()),
  query: t.Optional(QueriesPagedQuerySchema),
  replacementContinuationToken: t.Optional(t.String()),
  useTotalResults: t.Optional(
    t.Boolean({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    }),
  ),
})

export const TrendingTrendingCategorySchema = t.Object({
  categoryName: t.Optional(t.String()),
  entries: t.Optional(SearchResultOfTrendingEntrySchema),
  categoryId: t.Optional(t.String()),
})

export const TrendingTrendingCategoriesSchema = t.Object({
  categories: t.Optional(t.Array(TrendingTrendingCategorySchema)),
})

export const TrendingTrendingEntryTypeSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], {
  description: 'The known entity types that you can have returned from Trending.',
  default: undefined,
})

export const TrendingTrendingEntryNewsSchema = t.Object({
  article: t.Optional(ContentContentItemPublicContractSchema),
})

export const TrendingTrendingEntrySupportArticleSchema = t.Object({
  article: t.Optional(ContentContentItemPublicContractSchema),
})

export const TrendingTrendingEntryDestinyItemSchema = t.Object({
  itemHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
})

export const DestinyActivitiesDestinyPublicActivityStatusSchema = t.Object(
  {
    challengeObjectiveHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'Active Challenges for the activity, if any - represented as hashes for DestinyObjectiveDefinitions.',
      }),
    ),
    modifierHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'The active modifiers on this activity, if any - represented as hashes for DestinyActivityModifierDefinitions.',
      }),
    ),
    rewardTooltipItems: t.Optional(
      t.Array(DestinyDestinyItemQuantitySchema, {
        description:
          'If the activity itself provides any specific "mock" rewards, this will be the items and their quantity.\r\nWhy "mock", you ask? Because these are the rewards as they are represented in the tooltip of the Activity.\r\nThese are often pointers to fake items that look good in a tooltip, but represent an abstract concept of what you will get for a reward rather than the specific items you may obtain.',
      }),
    ),
  },
  {
    description:
      "Represents the public-facing status of an activity: any data about what is currently active in the Activity, regardless of an individual character's progress in it.",
  },
)

export const TrendingTrendingEntryDestinyActivitySchema = t.Object({
  activityHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  status: t.Optional(DestinyActivitiesDestinyPublicActivityStatusSchema),
})

export const TrendingTrendingEntryDestinyRitualSchema = t.Object({
  image: t.Optional(t.String()),
  icon: t.Optional(t.String()),
  title: t.Optional(t.String()),
  subtitle: t.Optional(t.String()),
  dateStart: t.Optional(t.Union([t.Date(), t.Null()])),
  dateEnd: t.Optional(t.Union([t.Date(), t.Null()])),
  milestoneDetails: t.Optional(DestinyMilestonesDestinyPublicMilestoneSchema),
  eventContent: t.Optional(DestinyMilestonesDestinyMilestoneContentSchema),
})

export const TrendingTrendingEntryCommunityCreationSchema = t.Object({
  media: t.Optional(t.String()),
  title: t.Optional(t.String()),
  author: t.Optional(t.String()),
  authorMembershipId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  postId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  body: t.Optional(t.String()),
  upvotes: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const TrendingTrendingDetailSchema = t.Object({
  identifier: t.Optional(t.String()),
  entityType: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  news: t.Optional(TrendingTrendingEntryNewsSchema),
  support: t.Optional(TrendingTrendingEntrySupportArticleSchema),
  destinyItem: t.Optional(TrendingTrendingEntryDestinyItemSchema),
  destinyActivity: t.Optional(TrendingTrendingEntryDestinyActivitySchema),
  destinyRitual: t.Optional(TrendingTrendingEntryDestinyRitualSchema),
  creation: t.Optional(TrendingTrendingEntryCommunityCreationSchema),
})

export const FireteamFireteamDateRangeSchema = t.UnionEnum([0, 1, 2, 3, 4], { default: undefined })

export const FireteamFireteamPlatformSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6], {
  default: undefined,
})

export const FireteamFireteamPublicSearchOptionSchema = t.UnionEnum([0, 1, 2], {
  default: undefined,
})

export const FireteamFireteamSlotSearchSchema = t.UnionEnum([0, 1, 2], { default: undefined })

export const FireteamFireteamSummarySchema = t.Object({
  fireteamId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  groupId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  platform: t.Optional(t.Integer({ format: 'byte', maximum: 9007199254740991 })),
  activityType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  isImmediate: t.Optional(t.Boolean()),
  scheduledTime: t.Optional(t.Union([t.Date(), t.Null()])),
  ownerMembershipId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  playerSlotCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  alternateSlotCount: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  availablePlayerSlotCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  availableAlternateSlotCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  title: t.Optional(t.String()),
  dateCreated: t.Optional(t.Date()),
  dateModified: t.Optional(t.Union([t.Date(), t.Null()])),
  isPublic: t.Optional(t.Boolean()),
  locale: t.Optional(t.String()),
  isValid: t.Optional(t.Boolean()),
  datePlayerModified: t.Optional(t.Date()),
  titleBeforeModeration: t.Optional(t.String()),
  ownerCurrentGuardianRankSnapshot: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ownerHighestLifetimeGuardianRankSnapshot: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ownerTotalCommendationScoreSnapshot: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const SearchResultOfFireteamSummarySchema = t.Object({
  results: t.Optional(t.Array(FireteamFireteamSummarySchema)),
  totalResults: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  hasMore: t.Optional(t.Boolean()),
  query: t.Optional(QueriesPagedQuerySchema),
  replacementContinuationToken: t.Optional(t.String()),
  useTotalResults: t.Optional(
    t.Boolean({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    }),
  ),
})

export const FireteamFireteamUserInfoCardSchema = t.Object({
  FireteamDisplayName: t.Optional(t.String()),
  FireteamMembershipType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  supplementalDisplayName: t.Optional(
    t.String({
      description:
        'A platform specific additional display name - ex: psn Real Name, bnet Unique Name, etc.',
    }),
  ),
  iconPath: t.Optional(t.String({ description: 'URL the Icon if available.' })),
  crossSaveOverride: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'If there is a cross save override in effect, this value will tell you the type that is overridding this one.',
    }),
  ),
  applicableMembershipTypes: t.Optional(
    t.Array(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
      }),
      {
        description:
          'The list of Membership Types indicating the platforms on which this Membership can be used.\r\n Not in Cross Save = its original membership type. Cross Save Primary = Any membership types it is overridding, and its original membership type Cross Save Overridden = Empty list',
      },
    ),
  ),
  isPublic: t.Optional(t.Boolean({ description: 'If True, this is a public user membership.' })),
  membershipType: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Type of the membership. Not necessarily the native type.',
    }),
  ),
  membershipId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Membership ID as they user is known in the Accounts service',
    }),
  ),
  displayName: t.Optional(
    t.String({
      description:
        'Display Name the player has chosen for themselves. The display name is optional when the data type is used as input to a platform API.',
    }),
  ),
  bungieGlobalDisplayName: t.Optional(
    t.String({ description: 'The bungie global display name, if set.' }),
  ),
  bungieGlobalDisplayNameCode: t.Optional(
    t.Union([
      t.Integer({
        format: 'int16',
        maximum: 9007199254740991,
        description: 'The bungie global display name code, if set.',
      }),
      t.Null(),
    ]),
  ),
})

export const FireteamFireteamMemberSchema = t.Object({
  destinyUserInfo: t.Optional(FireteamFireteamUserInfoCardSchema),
  bungieNetUserInfo: t.Optional(UserUserInfoCardSchema),
  characterId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  dateJoined: t.Optional(t.Date()),
  hasMicrophone: t.Optional(t.Boolean()),
  lastPlatformInviteAttemptDate: t.Optional(t.Date()),
  lastPlatformInviteAttemptResult: t.Optional(
    t.Integer({ format: 'byte', maximum: 9007199254740991 }),
  ),
})

export const FireteamFireteamResponseSchema = t.Object({
  Summary: t.Optional(FireteamFireteamSummarySchema),
  Members: t.Optional(t.Array(FireteamFireteamMemberSchema)),
  Alternates: t.Optional(t.Array(FireteamFireteamMemberSchema)),
})

export const FireteamFireteamPlatformInviteResultSchema = t.UnionEnum([0, 1, 2, 3, 4], {
  default: undefined,
})

export const SearchResultOfFireteamResponseSchema = t.Object({
  results: t.Optional(t.Array(FireteamFireteamResponseSchema)),
  totalResults: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  hasMore: t.Optional(t.Boolean()),
  query: t.Optional(QueriesPagedQuerySchema),
  replacementContinuationToken: t.Optional(t.String()),
  useTotalResults: t.Optional(
    t.Boolean({
      description:
        'If useTotalResults is true, then totalResults represents an accurate count.\r\nIf False, it does not, and may be estimated/only the size of the current page.\r\nEither way, you should probably always only trust hasMore.\r\nThis is a long-held historical throwback to when we used to do paging with known total results. Those queries toasted our database, and we were left to hastily alter our endpoints and create backward- compatible shims, of which useTotalResults is one.',
    }),
  ),
})

export const SocialFriendsBungieFriendSchema = t.Object({
  lastSeenAsMembershipId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lastSeenAsBungieMembershipType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  bungieGlobalDisplayName: t.Optional(t.String()),
  bungieGlobalDisplayNameCode: t.Optional(
    t.Union([t.Integer({ format: 'int16', maximum: 9007199254740991 }), t.Null()]),
  ),
  onlineStatus: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  onlineTitle: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  relationship: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  bungieNetUser: t.Optional(UserGeneralUserSchema),
})

export const SocialFriendsBungieFriendListResponseSchema = t.Object({
  friends: t.Optional(t.Array(SocialFriendsBungieFriendSchema)),
})

export const SocialFriendsPresenceStatusSchema = t.UnionEnum([0, 1], { default: undefined })

export const SocialFriendsPresenceOnlineStateFlagsSchema = t.UnionEnum([0, 1, 2], {
  default: undefined,
})

export const SocialFriendsFriendRelationshipStateSchema = t.UnionEnum([0, 1, 2, 3], {
  default: undefined,
})

export const SocialFriendsBungieFriendRequestListResponseSchema = t.Object({
  incomingRequests: t.Optional(t.Array(SocialFriendsBungieFriendSchema)),
  outgoingRequests: t.Optional(t.Array(SocialFriendsBungieFriendSchema)),
})

export const SocialFriendsPlatformFriendTypeSchema = t.UnionEnum([0, 1, 2, 3, 4], {
  default: undefined,
})

export const SocialFriendsPlatformFriendSchema = t.Object({
  platformDisplayName: t.Optional(t.String()),
  friendPlatform: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  destinyMembershipId: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  destinyMembershipType: t.Optional(
    t.Union([t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.Null()]),
  ),
  bungieNetMembershipId: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  bungieGlobalDisplayName: t.Optional(t.String()),
  bungieGlobalDisplayNameCode: t.Optional(
    t.Union([t.Integer({ format: 'int16', maximum: 9007199254740991 }), t.Null()]),
  ),
})

export const SocialFriendsPlatformFriendResponseSchema = t.Object({
  itemsPerPage: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  currentPage: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  hasMore: t.Optional(t.Boolean()),
  platformFriends: t.Optional(t.Array(SocialFriendsPlatformFriendSchema)),
})

export const CommonModelsCoreSystemSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  parameters: t.Optional(t.Record(t.String(), t.String())),
})

export const CommonModelsCoreSettingSchema = t.Recursive((Self) =>
  t.Object({
    identifier: t.Optional(t.String()),
    isDefault: t.Optional(t.Boolean()),
    displayName: t.Optional(t.String()),
    summary: t.Optional(t.String()),
    imagePath: t.Optional(t.String()),
    childSettings: t.Optional(t.Array(Self)),
  }),
)

export const CommonModelsDestiny2CoreSettingsSchema = t.Object({
  collectionRootNode: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  badgesRootNode: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  recordsRootNode: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  medalsRootNode: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  metricsRootNode: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  activeTriumphsRootNodeHash: t.Optional(
    t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
  ),
  activeSealsRootNodeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  legacyTriumphsRootNodeHash: t.Optional(
    t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
  ),
  legacySealsRootNodeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  medalsRootNodeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  exoticCatalystsRootNodeHash: t.Optional(
    t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
  ),
  loreRootNodeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  craftingRootNodeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  globalConstantsHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  loadoutConstantsHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  guardianRankConstantsHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  fireteamFinderConstantsHash: t.Optional(
    t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
  ),
  inventoryItemConstantsHash: t.Optional(
    t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
  ),
  featuredItemsListHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  armorArchetypePlugSetHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  seasonalHubEventCardHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  guardianRanksRootNodeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  currentRankProgressionHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  ),
  insertPlugFreeProtectedPlugItemHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  ),
  insertPlugFreeBlockedSocketTypeHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  ),
  enabledFireteamFinderActivityGraphHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  ),
  undiscoveredCollectibleImage: t.Optional(t.String()),
  ammoTypeHeavyIcon: t.Optional(t.String()),
  ammoTypeSpecialIcon: t.Optional(t.String()),
  ammoTypePrimaryIcon: t.Optional(t.String()),
  currentSeasonalArtifactHash: t.Optional(
    t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
  ),
  currentSeasonHash: t.Optional(
    t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
  ),
  currentSeasonPassHash: t.Optional(
    t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
  ),
  seasonalChallengesPresentationNodeHash: t.Optional(
    t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
  ),
  futureSeasonHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  ),
  pastSeasonHashes: t.Optional(t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }))),
})

export const UserEMailSettingSubscriptionLocalizationSchema = t.Object(
  {
    unknownUserDescription: t.Optional(t.String()),
    registeredUserDescription: t.Optional(t.String()),
    unregisteredUserDescription: t.Optional(t.String()),
    unknownUserActionText: t.Optional(t.String()),
    knownUserActionText: t.Optional(t.String()),
    title: t.Optional(t.String()),
    description: t.Optional(t.String()),
  },
  {
    description:
      'Localized text relevant to a given EMail setting in a given localization. Extra settings specifically for subscriptions.',
  },
)

export const UserEmailSubscriptionDefinitionSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The unique identifier for this subscription.' })),
    localization: t.Optional(
      t.Record(t.String(), UserEMailSettingSubscriptionLocalizationSchema, {
        description:
          'A dictionary of localized text for the EMail Opt-in setting, keyed by the locale.',
      }),
    ),
    value: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The bitflag value for this subscription. Should be a unique power of two value.',
      }),
    ),
  },
  {
    description:
      'Defines a single subscription: permission to send emails for a specific, focused subject (generally timeboxed, such as for a specific release of a product or feature).',
  },
)

export const UserEmailOptInDefinitionSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The unique identifier for this opt-in category.' })),
    value: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The flag value for this opt-in category. For historical reasons, this is defined as a flags enum.',
      }),
    ),
    setByDefault: t.Optional(
      t.Boolean({
        description:
          "If true, this opt-in setting should be set by default in situations where accounts are created without explicit choices about what they're opting into.",
      }),
    ),
    dependentSubscriptions: t.Optional(
      t.Array(UserEmailSubscriptionDefinitionSchema, {
        description: 'Information about the dependent subscriptions for this opt-in.',
      }),
    ),
  },
  {
    description:
      'Defines a single opt-in category: a wide-scoped permission to send emails for the subject related to the opt-in.',
  },
)

export const UserEMailSettingLocalizationSchema = t.Object(
  { title: t.Optional(t.String()), description: t.Optional(t.String()) },
  { description: 'Localized text relevant to a given EMail setting in a given localization.' },
)

export const UserEmailViewDefinitionSettingSchema = t.Object({
  name: t.Optional(
    t.String({
      description:
        'The identifier for this UI Setting, which can be used to relate it to custom strings or other data as desired.',
    }),
  ),
  localization: t.Optional(
    t.Record(t.String(), UserEMailSettingLocalizationSchema, {
      description: 'A dictionary of localized text for the EMail setting, keyed by the locale.',
    }),
  ),
  setByDefault: t.Optional(
    t.Boolean({
      description:
        "If true, this setting should be set by default if the user hasn't chosen whether it's set or cleared yet.",
    }),
  ),
  optInAggregateValue: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The OptInFlags value to set or clear if this setting is set or cleared in the UI. It is the aggregate of all underlying opt-in flags related to this setting.',
    }),
  ),
  subscriptions: t.Optional(
    t.Array(UserEmailSubscriptionDefinitionSchema, {
      description: 'The subscriptions to show as children of this setting, if any.',
    }),
  ),
})

export const UserEmailViewDefinitionSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The identifier for this view.' })),
    viewSettings: t.Optional(
      t.Array(UserEmailViewDefinitionSettingSchema, {
        description: 'The ordered list of settings to show in this view.',
      }),
    ),
  },
  {
    description:
      'Represents a data-driven view for Email settings. Web/Mobile UI can use this data to show new EMail settings consistently without further manual work.',
  },
)

export const UserEmailSettingsSchema = t.Object(
  {
    optInDefinitions: t.Optional(
      t.Record(t.String(), UserEmailOptInDefinitionSchema, {
        description: 'Keyed by the name identifier of the opt-in definition.',
      }),
    ),
    subscriptionDefinitions: t.Optional(
      t.Record(t.String(), UserEmailSubscriptionDefinitionSchema, {
        description: 'Keyed by the name identifier of the Subscription definition.',
      }),
    ),
    views: t.Optional(
      t.Record(t.String(), UserEmailViewDefinitionSchema, {
        description: 'Keyed by the name identifier of the View definition.',
      }),
    ),
  },
  { description: 'The set of all email subscription/opt-in settings and definitions.' },
)

export const CommonModelsCoreSettingsConfigurationSchema = t.Object({
  environment: t.Optional(t.String()),
  systems: t.Optional(t.Record(t.String(), CommonModelsCoreSystemSchema)),
  ignoreReasons: t.Optional(t.Array(CommonModelsCoreSettingSchema)),
  forumCategories: t.Optional(t.Array(CommonModelsCoreSettingSchema)),
  groupAvatars: t.Optional(t.Array(CommonModelsCoreSettingSchema)),
  defaultGroupTheme: t.Optional(CommonModelsCoreSettingSchema),
  destinyMembershipTypes: t.Optional(t.Array(CommonModelsCoreSettingSchema)),
  recruitmentPlatformTags: t.Optional(t.Array(CommonModelsCoreSettingSchema)),
  recruitmentMiscTags: t.Optional(t.Array(CommonModelsCoreSettingSchema)),
  recruitmentActivities: t.Optional(t.Array(CommonModelsCoreSettingSchema)),
  userContentLocales: t.Optional(t.Array(CommonModelsCoreSettingSchema)),
  systemContentLocales: t.Optional(t.Array(CommonModelsCoreSettingSchema)),
  clanBannerDecals: t.Optional(t.Array(CommonModelsCoreSettingSchema)),
  clanBannerDecalColors: t.Optional(t.Array(CommonModelsCoreSettingSchema)),
  clanBannerGonfalons: t.Optional(t.Array(CommonModelsCoreSettingSchema)),
  clanBannerGonfalonColors: t.Optional(t.Array(CommonModelsCoreSettingSchema)),
  clanBannerGonfalonDetails: t.Optional(t.Array(CommonModelsCoreSettingSchema)),
  clanBannerGonfalonDetailColors: t.Optional(t.Array(CommonModelsCoreSettingSchema)),
  clanBannerStandards: t.Optional(t.Array(CommonModelsCoreSettingSchema)),
  destiny2CoreSettings: t.Optional(CommonModelsDestiny2CoreSettingsSchema),
  emailSettings: t.Optional(UserEmailSettingsSchema),
  fireteamActivities: t.Optional(t.Array(CommonModelsCoreSettingSchema)),
})

export const DestinyDefinitionsCommonDestinyPathfinderConstantsDefinitionSchema = t.Object({
  thePaleHeartPathfinderRootNodeHash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Pathfinder root node for The Pale Heart',
    }),
  ),
  allPathfinderRootNodeHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
      description: 'Root presentation nodes for all currently valid Pathfinder boards',
    }),
  ),
  pathfinderTreeTiers: t.Optional(
    t.Record(t.String(), t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
      description:
        'The current shape of Pathfinder boards, where a Pathfinder board is stored as as flat list of Records. The key of this dictionary is the index at which a tier starts, and the value is the total number of objectives in the tier.',
    }),
  ),
  pathfinderTopology: t.Optional(
    t.Record(t.String(), t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })), {
      description:
        'The topology of the Pathfinder board. The key is the index of the Record in the Pathfinder board, and the value is a list of the indices of Records that are connected to the Key Record. Using this topology, clients can ascertain if a Record can be unlocked, by checking if the objective of any connected Record has been completed and/or claimed.',
    }),
  ),
  hash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    }),
  ),
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the entity as it was found in the investment tables.',
    }),
  ),
  redacted: t.Optional(
    t.Boolean({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    }),
  ),
})

export const DestinyDefinitionsCommonDestinyRewardPassRankSealImagesSchema = t.Object({
  rewardPassRankSealImagePath: t.Optional(t.String()),
  rewardPassRankSealPremiumImagePath: t.Optional(t.String()),
  rewardPassRankSealPrestigeImagePath: t.Optional(t.String()),
  rewardPassRankSealPremiumPrestigeImagePath: t.Optional(t.String()),
})

export const DestinyDefinitionsCommonDestinySeasonalHubRankIconImagesSchema = t.Object({
  seasonalHubRankIconUnearned: t.Optional(t.String()),
  seasonalHubRankIconEarning: t.Optional(t.String()),
  seasonalHubRankIconActive: t.Optional(t.String()),
})

export const DestinyDefinitionsCommonDestinyGlobalConstantsDefinitionSchema = t.Object({
  pathfinderConstants: t.Optional(
    DestinyDefinitionsCommonDestinyPathfinderConstantsDefinitionSchema,
  ),
  collectionsRootNodeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  collectionBadgesRootNodeHash: t.Optional(
    t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
  ),
  activeTriumphsRootNodeHash: t.Optional(
    t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
  ),
  activeSealsRootNodeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  legacyTriumphsRootNodeHash: t.Optional(
    t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
  ),
  legacySealsRootNodeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  medalsRootNodeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  exoticCatalystsRootNodeHash: t.Optional(
    t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
  ),
  loreRootNodeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  metricsRootNodeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  craftingRootNodeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  guardianRanksRootNodeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  seasonalHubEventCardHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  destinyRewardPassRankSealImages: t.Optional(
    DestinyDefinitionsCommonDestinyRewardPassRankSealImagesSchema,
  ),
  destinySeasonalHubRankIconImages: t.Optional(
    DestinyDefinitionsCommonDestinySeasonalHubRankIconImagesSchema,
  ),
  armorArchetypePlugSetHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  featuredItemsListHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  portalActivityGraphRootNodesWithIcons: t.Optional(t.Record(t.String(), t.String())),
  orderRewardsUnlockValueHashesToRewardItemHashes: t.Optional(
    t.Record(t.String(), t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  ),
  questItemTraitToFeaturedQuestImagePath: t.Optional(t.Record(t.String(), t.String())),
  hash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    }),
  ),
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the entity as it was found in the investment tables.',
    }),
  ),
  redacted: t.Optional(
    t.Boolean({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    }),
  ),
})

export const DestinyDefinitionsInventoryDestinyItemFilterDefinitionSchema = t.Object(
  {
    allowedItems: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description: 'The items in this set',
      }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
  {
    description:
      'Lists of items that can be used for a variety of purposes, including featuring them as new gear',
  },
)

export const DestinyDefinitionsLoadoutsDestinyLoadoutConstantsDefinitionSchema = t.Object({
  displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
  whiteIconImagePath: t.Optional(
    t.String({
      description:
        'This is the same icon as the one in the display properties, offered here as well with a more descriptive name.',
    }),
  ),
  blackIconImagePath: t.Optional(
    t.String({ description: 'This is a color-inverted version of the whiteIconImagePath.' }),
  ),
  loadoutCountPerCharacter: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The maximum number of loadouts available to each character. The loadouts component API response can return fewer loadouts than this, as more loadouts are unlocked by reaching higher Guardian Ranks.',
    }),
  ),
  loadoutPreviewFilterOutSocketCategoryHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
      description:
        'A list of the socket category hashes to be filtered out of loadout item preview displays.',
    }),
  ),
  loadoutPreviewFilterOutSocketTypeHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
      description:
        'A list of the socket type hashes to be filtered out of loadout item preview displays.',
    }),
  ),
  loadoutNameHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
      description: 'A list of the loadout name hashes in index order, for convenience.',
    }),
  ),
  loadoutIconHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
      description: 'A list of the loadout icon hashes in index order, for convenience.',
    }),
  ),
  loadoutColorHashes: t.Optional(
    t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
      description: 'A list of the loadout color hashes in index order, for convenience.',
    }),
  ),
  hash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    }),
  ),
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the entity as it was found in the investment tables.',
    }),
  ),
  redacted: t.Optional(
    t.Boolean({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    }),
  ),
})

export const DestinyDefinitionsGuardianRanksDestinyGuardianRankIconBackgroundsDefinitionSchema =
  t.Object({
    backgroundEmptyBorderedImagePath: t.Optional(t.String()),
    backgroundEmptyBlueGradientBorderedImagePath: t.Optional(t.String()),
    backgroundFilledBlueBorderedImagePath: t.Optional(t.String()),
    backgroundFilledBlueGradientBorderedImagePath: t.Optional(t.String()),
    backgroundFilledBlueLowAlphaImagePath: t.Optional(t.String()),
    backgroundFilledBlueMediumAlphaImagePath: t.Optional(t.String()),
    backgroundFilledGrayMediumAlphaBorderedImagePath: t.Optional(t.String()),
    backgroundFilledGrayHeavyAlphaBorderedImagePath: t.Optional(t.String()),
    backgroundFilledWhiteMediumAlphaImagePath: t.Optional(t.String()),
    backgroundFilledWhiteImagePath: t.Optional(t.String()),
    backgroundPlateWhiteImagePath: t.Optional(t.String()),
    backgroundPlateBlackImagePath: t.Optional(t.String()),
    backgroundPlateBlackAlphaImagePath: t.Optional(t.String()),
  })

export const DestinyDefinitionsGuardianRanksDestinyGuardianRankConstantsDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    rankCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    guardianRankHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    ),
    rootNodeHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    iconBackgrounds: t.Optional(
      DestinyDefinitionsGuardianRanksDestinyGuardianRankIconBackgroundsDefinitionSchema,
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
)

export const DestinyDefinitionsFireteamFinderDestinyFireteamFinderConstantsDefinitionSchema =
  t.Object({
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    fireteamFinderActivityGraphRootCategoryHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    ),
    allFireteamFinderActivityHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    ),
    guardianOathDisplayProperties: t.Optional(
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema,
    ),
    guardianOathTenets: t.Optional(
      t.Array(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  })

export const DestinyDefinitionsFireteamFinderDestinyActivityGraphReferenceSchema = t.Object({
  activityGraphHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
})

export const DestinyDefinitionsFireteamFinderDestinyFireteamFinderActivityGraphDefinitionSchema =
  t.Object({
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    color: t.Optional(DestinyMiscDestinyColorSchema),
    isPlayerElectedDifficultyNode: t.Optional(t.Boolean()),
    parentHash: t.Optional(
      t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
    ),
    children: t.Optional(t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }))),
    selfAndAllDescendantHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    ),
    relatedActivitySetHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    ),
    specificActivitySetHash: t.Optional(
      t.Union([t.Integer({ format: 'uint32', maximum: 9007199254740991 }), t.Null()]),
    ),
    relatedActivityHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    ),
    relatedDirectorNodes: t.Optional(
      t.Array(DestinyDefinitionsFireteamFinderDestinyActivityGraphReferenceSchema),
    ),
    relatedInteractableActivities: t.Optional(
      t.Array(DestinyDefinitionsFireteamFinderDestinyActivityInteractableReferenceSchema),
    ),
    relatedLocationHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    ),
    sortMatchmadeActivitiesToFront: t.Optional(t.Boolean()),
    enabledOnTreeTypesListEnum: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    activityTreeChildSortMode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sortPriority: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  })

export const DestinyDestinyActivityTreeTypeSchema = t.UnionEnum([0, 1, 2, 3, 4], {
  default: undefined,
})

export const DestinyDestinyActivityTreeChildSortModeSchema = t.UnionEnum([0, 1, 2], {
  default: undefined,
})

export const DestinyDefinitionsFireteamFinderDestinyFireteamFinderActivitySetDefinitionSchema =
  t.Object({
    maximumPartySize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    optionHashes: t.Optional(t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }))),
    labelHashes: t.Optional(t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }))),
    activityGraphHashes: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    ),
    activityHashes: t.Optional(t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }))),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  })

export const DestinyDefinitionsFireteamFinderDestinyFireteamFinderOptionSettingsControlSchema =
  t.Object({
    type: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    minSelectedItems: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxSelectedItems: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  })

export const DestinyDefinitionsFireteamFinderDestinyFireteamFinderOptionCreatorSettingsSchema =
  t.Object({
    control: t.Optional(
      DestinyDefinitionsFireteamFinderDestinyFireteamFinderOptionSettingsControlSchema,
    ),
  })

export const DestinyDefinitionsFireteamFinderDestinyFireteamFinderOptionSearcherSettingsSchema =
  t.Object({
    control: t.Optional(
      DestinyDefinitionsFireteamFinderDestinyFireteamFinderOptionSettingsControlSchema,
    ),
    searchFilterType: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  })

export const DestinyDefinitionsFireteamFinderDestinyFireteamFinderOptionValueDefinitionSchema =
  t.Object({
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    value: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    flags: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  })

export const DestinyDefinitionsFireteamFinderDestinyFireteamFinderOptionValuesSchema = t.Object({
  optionalNull: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
  optionalFormatString: t.Optional(t.String()),
  displayFormatType: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  type: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  valueDefinitions: t.Optional(
    t.Array(DestinyDefinitionsFireteamFinderDestinyFireteamFinderOptionValueDefinitionSchema),
  ),
})

export const DestinyDefinitionsFireteamFinderDestinyFireteamFinderOptionDefinitionSchema = t.Object(
  {
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    descendingSortPriority: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    groupHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    codeOptionType: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    availability: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    visibility: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    uiDisplayStyle: t.Optional(t.String()),
    creatorSettings: t.Optional(
      DestinyDefinitionsFireteamFinderDestinyFireteamFinderOptionCreatorSettingsSchema,
    ),
    searcherSettings: t.Optional(
      DestinyDefinitionsFireteamFinderDestinyFireteamFinderOptionSearcherSettingsSchema,
    ),
    values: t.Optional(DestinyDefinitionsFireteamFinderDestinyFireteamFinderOptionValuesSchema),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  },
)

export const DestinyFireteamFinderCodeOptionTypeSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
  default: undefined,
})

export const DestinyFireteamFinderOptionAvailabilitySchema = t.UnionEnum([0, 1, 2, 4, 8], {
  default: undefined,
})

export const DestinyFireteamFinderOptionVisibilitySchema = t.UnionEnum([0, 1], {
  default: undefined,
})

export const DestinyFireteamFinderOptionControlTypeSchema = t.UnionEnum([0, 1, 2], {
  default: undefined,
})

export const DestinyFireteamFinderOptionSearchFilterTypeSchema = t.UnionEnum(
  [0, 1, 2, 3, 4, 5, 6, 7, 8],
  { default: undefined },
)

export const DestinyFireteamFinderOptionDisplayFormatSchema = t.UnionEnum([0, 1, 2, 3], {
  default: undefined,
})

export const DestinyFireteamFinderOptionValueProviderTypeSchema = t.UnionEnum([0, 1, 2, 3, 4, 5], {
  default: undefined,
})

export const DestinyFireteamFinderOptionValueFlagsSchema = t.UnionEnum([0, 1, 2], {
  default: undefined,
})

export const DestinyDefinitionsFireteamFinderDestinyFireteamFinderOptionGroupDefinitionSchema =
  t.Object({
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    descendingSortPriority: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  })

export const DestinyDefinitionsFireteamFinderDestinyFireteamFinderLabelDefinitionSchema = t.Object({
  displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
  descendingSortPriority: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  groupHash: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  allowInFields: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  hash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    }),
  ),
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the entity as it was found in the investment tables.',
    }),
  ),
  redacted: t.Optional(
    t.Boolean({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    }),
  ),
})

export const DestinyFireteamFinderLabelFieldTypeSchema = t.UnionEnum([0, 1], { default: undefined })

export const DestinyDefinitionsFireteamFinderDestinyFireteamFinderLabelGroupDefinitionSchema =
  t.Object({
    displayProperties: t.Optional(DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema),
    descendingSortPriority: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    hash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
      }),
    ),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the entity as it was found in the investment tables.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        description:
          'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
      }),
    ),
  })

export const DestinyDefinitionsItemsDestinyInventoryItemConstantsDefinitionSchema = t.Object({
  gearTierOverlayImagePaths: t.Optional(
    t.Array(t.String(), { description: 'Gear tier overlay images' }),
  ),
  watermarkDropShadowPath: t.Optional(t.String({ description: 'Watermark drop shadow' })),
  craftedBackgroundPath: t.Optional(
    t.String({ description: 'Reverse drop shadow for crafted icon identifier' }),
  ),
  featuredItemFlagPath: t.Optional(
    t.String({ description: 'Teal flag for featured item watermarks' }),
  ),
  masterworkOverlayPath: t.Optional(
    t.String({ description: 'Gold masterwork glow for non-Exotic items' }),
  ),
  masterworkExoticOverlayPath: t.Optional(
    t.String({ description: 'Gold masterwork glow for Exotic items' }),
  ),
  masterworkBorderedOverlayPath: t.Optional(
    t.String({ description: 'Gold masterwork glow for non-Exotic Items, with a gold border' }),
  ),
  masterworkExoticBorderedOverlayPath: t.Optional(
    t.String({ description: 'Gold masterwork glow for Exotic items, with a gold border' }),
  ),
  craftedOverlayPath: t.Optional(t.String({ description: 'Crafted weapon overlay path' })),
  enhancedItemOverlayPath: t.Optional(t.String({ description: 'Enhanced item overlay' })),
  holofoilBackgroundOverlayPath: t.Optional(
    t.String({
      description:
        'Layer between item and color background to denote holofoil status, introduced in v736',
    }),
  ),
  holofoil900BackgroundOverlayPath: t.Optional(
    t.String({
      description:
        'Layer between item and color background to denote holofoil status, introduced in v900',
    }),
  ),
  holofoil900AnimatedBackgroundOverlayPath: t.Optional(
    t.String({
      description:
        'Layer between item and color background to denote holofoil status, introduced in v900, animated',
    }),
  ),
  universalOrnamentBackgroundOverlayPath: t.Optional(
    t.String({
      description: 'Layer between item and color background to denote universal ornament status',
    }),
  ),
  universalOrnamentLegendaryBackgroundOverlayPath: t.Optional(
    t.String({
      description:
        'Layer between a legendary item and its color background to denote universal ornament status',
    }),
  ),
  universalOrnamentExoticBackgroundOverlayPath: t.Optional(
    t.String({
      description:
        'Layer between an exotic item and its color background to denote universal ornament status',
    }),
  ),
  hash: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'The unique identifier for this entity. Guaranteed to be unique for the type of entity, but not globally.\r\nWhen entities refer to each other in Destiny content, it is this hash that they are referring to.',
    }),
  ),
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the entity as it was found in the investment tables.',
    }),
  ),
  redacted: t.Optional(
    t.Boolean({
      description:
        'If this is true, then there is an entity with this identifier/type combination, but BNet is not yet allowed to show it. Sorry!',
    }),
  ),
})

export const UserOptInFlagsSchema = t.UnionEnum([0, 1, 2, 4, 8, 16, 32, 64, 128, 256], {
  default: undefined,
})

export const StreamInfoSchema = t.Object({ ChannelName: t.Optional(t.String()) })

export const GlobalAlertSchema = t.Object({
  AlertKey: t.Optional(t.String()),
  AlertHtml: t.Optional(t.String()),
  AlertTimestamp: t.Optional(t.Date()),
  AlertLink: t.Optional(t.String()),
  AlertLevel: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  AlertType: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  StreamInfo: t.Optional(StreamInfoSchema),
})

export const GlobalAlertLevelSchema = t.UnionEnum([0, 1, 2, 3], { default: undefined })

export const GlobalAlertTypeSchema = t.UnionEnum([0, 1], { default: undefined })
