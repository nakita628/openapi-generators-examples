import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AnySchema = type('unknown').describe('Any').configure({ ref: 'any' })

export type Any = typeof AnySchema.infer

export const ErrorSchema = type({
  message: type('string').describe('Error message.'),
  code: type('string').describe('Error code.'),
  type: type('string').describe(
    'Error type. You can learn more about all the error types at https://appwrite.io/docs/error-codes#errorTypes',
  ),
  version: type('string').describe('Server version number.'),
})
  .describe('Error')
  .configure({ ref: 'error' })

export type Error = typeof ErrorSchema.infer

export const DocumentSchema = type({
  $id: type('string').describe('Document ID.'),
  $sequence: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Document automatically incrementing ID.',
  ),
  $collectionId: type('string').describe('Collection ID.'),
  $databaseId: type('string').describe('Database ID.'),
  $createdAt: type('string').describe('Document creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Document update date in ISO 8601 format.'),
  $permissions: type('string[]').describe(
    'Document permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
  ),
  '+': 'delete',
})
  .describe('Document')
  .configure({ ref: 'document' })

export type Document = typeof DocumentSchema.infer

export const DocumentListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of documents documents that matched your query.',
  ),
  documents: type(DocumentSchema).array().describe('List of documents.'),
})
  .describe('Documents List')
  .configure({ ref: 'documentList' })

export type DocumentList = typeof DocumentListSchema.infer

export const AttributeBooleanSchema = type({
  key: type('string').describe('Attribute Key.'),
  type: type('string').describe('Attribute type.'),
  status: type('string').describe(
    'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
  ),
  error: type('string').describe(
    'Error message. Displays error generated on failure of creating or deleting an attribute.',
  ),
  required: type('boolean').describe('Is attribute required?'),
  'array?': type('boolean | null').describe('Is attribute an array?'),
  $createdAt: type('string').describe('Attribute creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Attribute update date in ISO 8601 format.'),
  'default?': type('boolean | null').describe(
    'Default value for attribute when not provided. Cannot be set when attribute is required.',
  ),
})
  .describe('AttributeBoolean')
  .configure({ ref: 'attributeBoolean' })

export type AttributeBoolean = typeof AttributeBooleanSchema.infer

export const AttributeIntegerSchema = type({
  key: type('string').describe('Attribute Key.'),
  type: type('string').describe('Attribute type.'),
  status: type('string').describe(
    'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
  ),
  error: type('string').describe(
    'Error message. Displays error generated on failure of creating or deleting an attribute.',
  ),
  required: type('boolean').describe('Is attribute required?'),
  'array?': type('boolean | null').describe('Is attribute an array?'),
  $createdAt: type('string').describe('Attribute creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Attribute update date in ISO 8601 format.'),
  'min?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Minimum value to enforce for new documents.',
  ),
  'max?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Maximum value to enforce for new documents.',
  ),
  'default?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Default value for attribute when not provided. Cannot be set when attribute is required.',
  ),
})
  .describe('AttributeInteger')
  .configure({ ref: 'attributeInteger' })

export type AttributeInteger = typeof AttributeIntegerSchema.infer

export const AttributeFloatSchema = type({
  key: type('string').describe('Attribute Key.'),
  type: type('string').describe('Attribute type.'),
  status: type('string').describe(
    'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
  ),
  error: type('string').describe(
    'Error message. Displays error generated on failure of creating or deleting an attribute.',
  ),
  required: type('boolean').describe('Is attribute required?'),
  'array?': type('boolean | null').describe('Is attribute an array?'),
  $createdAt: type('string').describe('Attribute creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Attribute update date in ISO 8601 format.'),
  'min?': type('number | null').describe('Minimum value to enforce for new documents.'),
  'max?': type('number | null').describe('Maximum value to enforce for new documents.'),
  'default?': type('number | null').describe(
    'Default value for attribute when not provided. Cannot be set when attribute is required.',
  ),
})
  .describe('AttributeFloat')
  .configure({ ref: 'attributeFloat' })

export type AttributeFloat = typeof AttributeFloatSchema.infer

export const AttributeEmailSchema = type({
  key: type('string').describe('Attribute Key.'),
  type: type('string').describe('Attribute type.'),
  status: type('string').describe(
    'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
  ),
  error: type('string').describe(
    'Error message. Displays error generated on failure of creating or deleting an attribute.',
  ),
  required: type('boolean').describe('Is attribute required?'),
  'array?': type('boolean | null').describe('Is attribute an array?'),
  $createdAt: type('string').describe('Attribute creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Attribute update date in ISO 8601 format.'),
  format: type('string').describe('String format.'),
  'default?': type('string | null').describe(
    'Default value for attribute when not provided. Cannot be set when attribute is required.',
  ),
})
  .describe('AttributeEmail')
  .configure({ ref: 'attributeEmail' })

export type AttributeEmail = typeof AttributeEmailSchema.infer

export const AttributeEnumSchema = type({
  key: type('string').describe('Attribute Key.'),
  type: type('string').describe('Attribute type.'),
  status: type('string').describe(
    'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
  ),
  error: type('string').describe(
    'Error message. Displays error generated on failure of creating or deleting an attribute.',
  ),
  required: type('boolean').describe('Is attribute required?'),
  'array?': type('boolean | null').describe('Is attribute an array?'),
  $createdAt: type('string').describe('Attribute creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Attribute update date in ISO 8601 format.'),
  elements: type('string[]').describe('Array of elements in enumerated type.'),
  format: type('string').describe('String format.'),
  'default?': type('string | null').describe(
    'Default value for attribute when not provided. Cannot be set when attribute is required.',
  ),
})
  .describe('AttributeEnum')
  .configure({ ref: 'attributeEnum' })

export type AttributeEnum = typeof AttributeEnumSchema.infer

export const AttributeUrlSchema = type({
  key: type('string').describe('Attribute Key.'),
  type: type('string').describe('Attribute type.'),
  status: type('string').describe(
    'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
  ),
  error: type('string').describe(
    'Error message. Displays error generated on failure of creating or deleting an attribute.',
  ),
  required: type('boolean').describe('Is attribute required?'),
  'array?': type('boolean | null').describe('Is attribute an array?'),
  $createdAt: type('string').describe('Attribute creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Attribute update date in ISO 8601 format.'),
  format: type('string').describe('String format.'),
  'default?': type('string | null').describe(
    'Default value for attribute when not provided. Cannot be set when attribute is required.',
  ),
})
  .describe('AttributeURL')
  .configure({ ref: 'attributeUrl' })

export type AttributeUrl = typeof AttributeUrlSchema.infer

export const AttributeIpSchema = type({
  key: type('string').describe('Attribute Key.'),
  type: type('string').describe('Attribute type.'),
  status: type('string').describe(
    'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
  ),
  error: type('string').describe(
    'Error message. Displays error generated on failure of creating or deleting an attribute.',
  ),
  required: type('boolean').describe('Is attribute required?'),
  'array?': type('boolean | null').describe('Is attribute an array?'),
  $createdAt: type('string').describe('Attribute creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Attribute update date in ISO 8601 format.'),
  format: type('string').describe('String format.'),
  'default?': type('string | null').describe(
    'Default value for attribute when not provided. Cannot be set when attribute is required.',
  ),
})
  .describe('AttributeIP')
  .configure({ ref: 'attributeIp' })

export type AttributeIp = typeof AttributeIpSchema.infer

export const AttributeDatetimeSchema = type({
  key: type('string').describe('Attribute Key.'),
  type: type('string').describe('Attribute type.'),
  status: type('string').describe(
    'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
  ),
  error: type('string').describe(
    'Error message. Displays error generated on failure of creating or deleting an attribute.',
  ),
  required: type('boolean').describe('Is attribute required?'),
  'array?': type('boolean | null').describe('Is attribute an array?'),
  $createdAt: type('string').describe('Attribute creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Attribute update date in ISO 8601 format.'),
  format: type('string').describe('ISO 8601 format.'),
  'default?': type('string | null').describe(
    'Default value for attribute when not provided. Only null is optional',
  ),
})
  .describe('AttributeDatetime')
  .configure({ ref: 'attributeDatetime' })

export type AttributeDatetime = typeof AttributeDatetimeSchema.infer

export const AttributeRelationshipSchema = type({
  key: type('string').describe('Attribute Key.'),
  type: type('string').describe('Attribute type.'),
  status: type('string').describe(
    'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
  ),
  error: type('string').describe(
    'Error message. Displays error generated on failure of creating or deleting an attribute.',
  ),
  required: type('boolean').describe('Is attribute required?'),
  'array?': type('boolean | null').describe('Is attribute an array?'),
  $createdAt: type('string').describe('Attribute creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Attribute update date in ISO 8601 format.'),
  relatedCollection: type('string').describe('The ID of the related collection.'),
  relationType: type('string').describe('The type of the relationship.'),
  twoWay: type('boolean').describe('Is the relationship two-way?'),
  twoWayKey: type('string').describe('The key of the two-way relationship.'),
  onDelete: type('string').describe(
    'How deleting the parent document will propagate to child documents.',
  ),
  side: type('string').describe('Whether this is the parent or child side of the relationship'),
})
  .describe('AttributeRelationship')
  .configure({ ref: 'attributeRelationship' })

export type AttributeRelationship = typeof AttributeRelationshipSchema.infer

export const AttributeStringSchema = type({
  key: type('string').describe('Attribute Key.'),
  type: type('string').describe('Attribute type.'),
  status: type('string').describe(
    'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
  ),
  error: type('string').describe(
    'Error message. Displays error generated on failure of creating or deleting an attribute.',
  ),
  required: type('boolean').describe('Is attribute required?'),
  'array?': type('boolean | null').describe('Is attribute an array?'),
  $createdAt: type('string').describe('Attribute creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Attribute update date in ISO 8601 format.'),
  size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Attribute size.',
  ),
  'default?': type('string | null').describe(
    'Default value for attribute when not provided. Cannot be set when attribute is required.',
  ),
  'encrypt?': type('boolean | null').describe(
    'Defines whether this attribute is encrypted or not.',
  ),
})
  .describe('AttributeString')
  .configure({ ref: 'attributeString' })

export type AttributeString = typeof AttributeStringSchema.infer

export const IndexSchema = type({
  key: type('string').describe('Index Key.'),
  type: type('string').describe('Index type.'),
  status: type('string').describe(
    'Index status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
  ),
  error: type('string').describe(
    'Error message. Displays error generated on failure of creating or deleting an index.',
  ),
  attributes: type('string[]').describe('Index attributes.'),
  lengths: type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('Index attributes length.'),
  'orders?': type('string[] | null').describe('Index orders.'),
  $createdAt: type('string').describe('Index creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Index update date in ISO 8601 format.'),
})
  .describe('Index')
  .configure({ ref: 'index' })

export type Index = typeof IndexSchema.infer

export const CollectionSchema = type({
  $id: type('string').describe('Collection ID.'),
  $createdAt: type('string').describe('Collection creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Collection update date in ISO 8601 format.'),
  $permissions: type('string[]').describe(
    'Collection permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
  ),
  databaseId: type('string').describe('Database ID.'),
  name: type('string').describe('Collection name.'),
  enabled: type('boolean').describe(
    "Collection enabled. Can be 'enabled' or 'disabled'. When disabled, the collection is inaccessible to users, but remains accessible to Server SDKs using API keys.",
  ),
  documentSecurity: type('boolean').describe(
    'Whether document-level permissions are enabled. [Learn more about permissions](https://appwrite.io/docs/permissions).',
  ),
  attributes: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type(AttributeBooleanSchema).or(AttributeIntegerSchema)).or(
                    AttributeFloatSchema,
                  ),
                ).or(AttributeEmailSchema),
              ).or(AttributeEnumSchema),
            ).or(AttributeUrlSchema),
          ).or(AttributeIpSchema),
        ).or(AttributeDatetimeSchema),
      ).or(AttributeRelationshipSchema),
    ).or(AttributeStringSchema),
  )
    .array()
    .describe('Collection attributes.'),
  indexes: type(IndexSchema).array().describe('Collection indexes.'),
})
  .describe('Collection')
  .configure({ ref: 'collection' })

export type Collection = typeof CollectionSchema.infer

export const CollectionListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of collections documents that matched your query.',
  ),
  collections: type(CollectionSchema).array().describe('List of collections.'),
})
  .describe('Collections List')
  .configure({ ref: 'collectionList' })

export type CollectionList = typeof CollectionListSchema.infer

export const DatabaseSchema = type({
  $id: type('string').describe('Database ID.'),
  name: type('string').describe('Database name.'),
  $createdAt: type('string').describe('Database creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Database update date in ISO 8601 format.'),
  enabled: type('boolean').describe(
    "If database is enabled. Can be 'enabled' or 'disabled'. When disabled, the database is inaccessible to users, but remains accessible to Server SDKs using API keys.",
  ),
})
  .describe('Database')
  .configure({ ref: 'database' })

export type Database = typeof DatabaseSchema.infer

export const DatabaseListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of databases documents that matched your query.',
  ),
  databases: type(DatabaseSchema).array().describe('List of databases.'),
})
  .describe('Databases List')
  .configure({ ref: 'databaseList' })

export type DatabaseList = typeof DatabaseListSchema.infer

export const IndexListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of indexes documents that matched your query.',
  ),
  indexes: type(IndexSchema).array().describe('List of indexes.'),
})
  .describe('Indexes List')
  .configure({ ref: 'indexList' })

export type IndexList = typeof IndexListSchema.infer

export const AlgoArgon2Schema = type({
  type: type('string').describe('Algo type.'),
  memoryCost: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Memory used to compute hash.',
  ),
  timeCost: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Amount of time consumed to compute hash',
  ),
  threads: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of threads used to compute hash.',
  ),
})
  .describe('AlgoArgon2')
  .configure({ ref: 'algoArgon2' })

export type AlgoArgon2 = typeof AlgoArgon2Schema.infer

export const AlgoScryptSchema = type({
  type: type('string').describe('Algo type.'),
  costCpu: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'CPU complexity of computed hash.',
  ),
  costMemory: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Memory complexity of computed hash.',
  ),
  costParallel: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Parallelization of computed hash.',
  ),
  length: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Length used to compute hash.',
  ),
})
  .describe('AlgoScrypt')
  .configure({ ref: 'algoScrypt' })

export type AlgoScrypt = typeof AlgoScryptSchema.infer

export const AlgoScryptModifiedSchema = type({
  type: type('string').describe('Algo type.'),
  salt: type('string').describe('Salt used to compute hash.'),
  saltSeparator: type('string').describe('Separator used to compute hash.'),
  signerKey: type('string').describe('Key used to compute hash.'),
})
  .describe('AlgoScryptModified')
  .configure({ ref: 'algoScryptModified' })

export type AlgoScryptModified = typeof AlgoScryptModifiedSchema.infer

export const AlgoBcryptSchema = type({ type: type('string').describe('Algo type.') })
  .describe('AlgoBcrypt')
  .configure({ ref: 'algoBcrypt' })

export type AlgoBcrypt = typeof AlgoBcryptSchema.infer

export const AlgoPhpassSchema = type({ type: type('string').describe('Algo type.') })
  .describe('AlgoPHPass')
  .configure({ ref: 'algoPhpass' })

export type AlgoPhpass = typeof AlgoPhpassSchema.infer

export const AlgoShaSchema = type({ type: type('string').describe('Algo type.') })
  .describe('AlgoSHA')
  .configure({ ref: 'algoSha' })

export type AlgoSha = typeof AlgoShaSchema.infer

export const AlgoMd5Schema = type({ type: type('string').describe('Algo type.') })
  .describe('AlgoMD5')
  .configure({ ref: 'algoMd5' })

export type AlgoMd5 = typeof AlgoMd5Schema.infer

export const PreferencesSchema = type('unknown')
  .describe('Preferences')
  .configure({ ref: 'preferences' })

export type Preferences = typeof PreferencesSchema.infer

export const TargetSchema = type({
  $id: type('string').describe('Target ID.'),
  $createdAt: type('string').describe('Target creation time in ISO 8601 format.'),
  $updatedAt: type('string').describe('Target update date in ISO 8601 format.'),
  name: type('string').describe('Target Name.'),
  userId: type('string').describe('User ID.'),
  'providerId?': type('string | null').describe('Provider ID.'),
  providerType: type('string').describe(
    'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
  ),
  identifier: type('string').describe('The target identifier.'),
  expired: type('boolean').describe('Is the target expired.'),
})
  .describe('Target')
  .configure({ ref: 'target' })

export type Target = typeof TargetSchema.infer

export const UserSchema = type({
  $id: type('string').describe('User ID.'),
  $createdAt: type('string').describe('User creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('User update date in ISO 8601 format.'),
  name: type('string').describe('User name.'),
  'password?': type('string | null').describe('Hashed user password.'),
  'hash?': type('string | null').describe('Password hashing algorithm.'),
  'hashOptions?': type(type({})).or('null').describe('Password hashing algorithm configuration.'),
  registration: type('string').describe('User registration date in ISO 8601 format.'),
  status: type('boolean').describe(
    'User status. Pass `true` for enabled and `false` for disabled.',
  ),
  labels: type('string[]').describe('Labels for the user.'),
  passwordUpdate: type('string').describe('Password update time in ISO 8601 format.'),
  email: type('string').describe('User email address.'),
  phone: type('string').describe('User phone number in E.164 format.'),
  emailVerification: type('boolean').describe('Email verification status.'),
  phoneVerification: type('boolean').describe('Phone verification status.'),
  mfa: type('boolean').describe('Multi factor authentication status.'),
  prefs: type({}).describe('User preferences as a key-value object'),
  targets: type(TargetSchema)
    .array()
    .describe(
      'A user-owned message receiver. A single user may have multiple e.g. emails, phones, and a browser. Each target is registered with a single provider.',
    ),
  accessedAt: type('string').describe(
    'Most recent access date in ISO 8601 format. This attribute is only updated again after 24 hours.',
  ),
})
  .describe('User')
  .configure({ ref: 'user' })

export type User = typeof UserSchema.infer

export const UserListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of users documents that matched your query.',
  ),
  users: type(UserSchema).array().describe('List of users.'),
})
  .describe('Users List')
  .configure({ ref: 'userList' })

export type UserList = typeof UserListSchema.infer

export const SessionSchema = type({
  $id: type('string').describe('Session ID.'),
  $createdAt: type('string').describe('Session creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Session update date in ISO 8601 format.'),
  userId: type('string').describe('User ID.'),
  expire: type('string').describe('Session expiration date in ISO 8601 format.'),
  provider: type('string').describe('Session Provider.'),
  providerUid: type('string').describe('Session Provider User ID.'),
  providerAccessToken: type('string').describe('Session Provider Access Token.'),
  providerAccessTokenExpiry: type('string').describe(
    'The date of when the access token expires in ISO 8601 format.',
  ),
  providerRefreshToken: type('string').describe('Session Provider Refresh Token.'),
  ip: type('string').describe('IP in use when the session was created.'),
  osCode: type('string').describe(
    'Operating system code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/os.json).',
  ),
  osName: type('string').describe('Operating system name.'),
  osVersion: type('string').describe('Operating system version.'),
  clientType: type('string').describe('Client type.'),
  clientCode: type('string').describe(
    'Client code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/clients.json).',
  ),
  clientName: type('string').describe('Client name.'),
  clientVersion: type('string').describe('Client version.'),
  clientEngine: type('string').describe('Client engine name.'),
  clientEngineVersion: type('string').describe('Client engine name.'),
  deviceName: type('string').describe('Device name.'),
  deviceBrand: type('string').describe('Device brand name.'),
  deviceModel: type('string').describe('Device model name.'),
  countryCode: type('string').describe('Country two-character ISO 3166-1 alpha code.'),
  countryName: type('string').describe('Country name.'),
  current: type('boolean').describe('Returns true if this the current user session.'),
  factors: type('string[]').describe('Returns a list of active session factors.'),
  secret: type('string').describe(
    'Secret used to authenticate the user. Only included if the request was made with an API key',
  ),
  mfaUpdatedAt: type('string').describe(
    'Most recent date in ISO 8601 format when the session successfully passed MFA challenge.',
  ),
})
  .describe('Session')
  .configure({ ref: 'session' })

export type Session = typeof SessionSchema.infer

export const SessionListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of sessions documents that matched your query.',
  ),
  sessions: type(SessionSchema).array().describe('List of sessions.'),
})
  .describe('Sessions List')
  .configure({ ref: 'sessionList' })

export type SessionList = typeof SessionListSchema.infer

export const IdentitySchema = type({
  $id: type('string').describe('Identity ID.'),
  $createdAt: type('string').describe('Identity creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Identity update date in ISO 8601 format.'),
  userId: type('string').describe('User ID.'),
  provider: type('string').describe('Identity Provider.'),
  providerUid: type('string').describe('ID of the User in the Identity Provider.'),
  providerEmail: type('string').describe('Email of the User in the Identity Provider.'),
  providerAccessToken: type('string').describe('Identity Provider Access Token.'),
  providerAccessTokenExpiry: type('string').describe(
    'The date of when the access token expires in ISO 8601 format.',
  ),
  providerRefreshToken: type('string').describe('Identity Provider Refresh Token.'),
})
  .describe('Identity')
  .configure({ ref: 'identity' })

export type Identity = typeof IdentitySchema.infer

export const IdentityListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of identities documents that matched your query.',
  ),
  identities: type(IdentitySchema).array().describe('List of identities.'),
})
  .describe('Identities List')
  .configure({ ref: 'identityList' })

export type IdentityList = typeof IdentityListSchema.infer

export const LogSchema = type({
  event: type('string').describe('Event name.'),
  userId: type('string').describe('User ID.'),
  userEmail: type('string').describe('User Email.'),
  userName: type('string').describe('User Name.'),
  mode: type('string').describe('API mode when event triggered.'),
  ip: type('string').describe('IP session in use when the session was created.'),
  time: type('string').describe('Log creation date in ISO 8601 format.'),
  osCode: type('string').describe(
    'Operating system code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/os.json).',
  ),
  osName: type('string').describe('Operating system name.'),
  osVersion: type('string').describe('Operating system version.'),
  clientType: type('string').describe('Client type.'),
  clientCode: type('string').describe(
    'Client code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/clients.json).',
  ),
  clientName: type('string').describe('Client name.'),
  clientVersion: type('string').describe('Client version.'),
  clientEngine: type('string').describe('Client engine name.'),
  clientEngineVersion: type('string').describe('Client engine name.'),
  deviceName: type('string').describe('Device name.'),
  deviceBrand: type('string').describe('Device brand name.'),
  deviceModel: type('string').describe('Device model name.'),
  countryCode: type('string').describe('Country two-character ISO 3166-1 alpha code.'),
  countryName: type('string').describe('Country name.'),
})
  .describe('Log')
  .configure({ ref: 'log' })

export type Log = typeof LogSchema.infer

export const LogListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of logs documents that matched your query.',
  ),
  logs: type(LogSchema).array().describe('List of logs.'),
})
  .describe('Logs List')
  .configure({ ref: 'logList' })

export type LogList = typeof LogListSchema.infer

export const FileSchema = type({
  $id: type('string').describe('File ID.'),
  bucketId: type('string').describe('Bucket ID.'),
  $createdAt: type('string').describe('File creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('File update date in ISO 8601 format.'),
  $permissions: type('string[]').describe(
    'File permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
  ),
  name: type('string').describe('File name.'),
  signature: type('string').describe('File MD5 signature.'),
  mimeType: type('string').describe('File mime type.'),
  sizeOriginal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'File original size in bytes.',
  ),
  chunksTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of chunks available',
  ),
  chunksUploaded: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of chunks uploaded',
  ),
})
  .describe('File')
  .configure({ ref: 'file' })

export type File = typeof FileSchema.infer

export const FileListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of files documents that matched your query.',
  ),
  files: type(FileSchema).array().describe('List of files.'),
})
  .describe('Files List')
  .configure({ ref: 'fileList' })

export type FileList = typeof FileListSchema.infer

export const BucketSchema = type({
  $id: type('string').describe('Bucket ID.'),
  $createdAt: type('string').describe('Bucket creation time in ISO 8601 format.'),
  $updatedAt: type('string').describe('Bucket update date in ISO 8601 format.'),
  $permissions: type('string[]').describe(
    'Bucket permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
  ),
  fileSecurity: type('boolean').describe(
    'Whether file-level security is enabled. [Learn more about permissions](https://appwrite.io/docs/permissions).',
  ),
  name: type('string').describe('Bucket name.'),
  enabled: type('boolean').describe('Bucket enabled.'),
  maximumFileSize: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum file size supported.',
  ),
  allowedFileExtensions: type('string[]').describe('Allowed file extensions.'),
  compression: type('string').describe(
    'Compression algorithm choosen for compression. Will be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd).',
  ),
  encryption: type('boolean').describe('Bucket is encrypted.'),
  antivirus: type('boolean').describe('Virus scanning is enabled.'),
})
  .describe('Bucket')
  .configure({ ref: 'bucket' })

export type Bucket = typeof BucketSchema.infer

export const BucketListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of buckets documents that matched your query.',
  ),
  buckets: type(BucketSchema).array().describe('List of buckets.'),
})
  .describe('Buckets List')
  .configure({ ref: 'bucketList' })

export type BucketList = typeof BucketListSchema.infer

export const ResourceTokenSchema = type({
  $id: type('string').describe('Token ID.'),
  $createdAt: type('string').describe('Token creation date in ISO 8601 format.'),
  resourceId: type('string').describe('Resource ID.'),
  resourceType: type('string').describe('Resource type.'),
  expire: type('string').describe('Token expiration date in ISO 8601 format.'),
  secret: type('string').describe('JWT encoded string.'),
  accessedAt: type('string').describe(
    'Most recent access date in ISO 8601 format. This attribute is only updated again after 24 hours.',
  ),
})
  .describe('ResourceToken')
  .configure({ ref: 'resourceToken' })

export type ResourceToken = typeof ResourceTokenSchema.infer

export const ResourceTokenListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of tokens documents that matched your query.',
  ),
  tokens: type(ResourceTokenSchema).array().describe('List of tokens.'),
})
  .describe('Resource Tokens List')
  .configure({ ref: 'resourceTokenList' })

export type ResourceTokenList = typeof ResourceTokenListSchema.infer

export const TeamSchema = type({
  $id: type('string').describe('Team ID.'),
  $createdAt: type('string').describe('Team creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Team update date in ISO 8601 format.'),
  name: type('string').describe('Team name.'),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of team members.',
  ),
  prefs: type({}).describe('Team preferences as a key-value object'),
})
  .describe('Team')
  .configure({ ref: 'team' })

export type Team = typeof TeamSchema.infer

export const TeamListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of teams documents that matched your query.',
  ),
  teams: type(TeamSchema).array().describe('List of teams.'),
})
  .describe('Teams List')
  .configure({ ref: 'teamList' })

export type TeamList = typeof TeamListSchema.infer

export const MembershipSchema = type({
  $id: type('string').describe('Membership ID.'),
  $createdAt: type('string').describe('Membership creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Membership update date in ISO 8601 format.'),
  userId: type('string').describe('User ID.'),
  userName: type('string').describe(
    'User name. Hide this attribute by toggling membership privacy in the Console.',
  ),
  userEmail: type('string').describe(
    'User email address. Hide this attribute by toggling membership privacy in the Console.',
  ),
  teamId: type('string').describe('Team ID.'),
  teamName: type('string').describe('Team name.'),
  invited: type('string').describe(
    'Date, the user has been invited to join the team in ISO 8601 format.',
  ),
  joined: type('string').describe(
    'Date, the user has accepted the invitation to join the team in ISO 8601 format.',
  ),
  confirm: type('boolean').describe(
    'User confirmation status, true if the user has joined the team or false otherwise.',
  ),
  mfa: type('boolean').describe(
    'Multi factor authentication status, true if the user has MFA enabled or false otherwise. Hide this attribute by toggling membership privacy in the Console.',
  ),
  roles: type('string[]').describe('User list of roles'),
})
  .describe('Membership')
  .configure({ ref: 'membership' })

export type Membership = typeof MembershipSchema.infer

export const MembershipListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of memberships documents that matched your query.',
  ),
  memberships: type(MembershipSchema).array().describe('List of memberships.'),
})
  .describe('Memberships List')
  .configure({ ref: 'membershipList' })

export type MembershipList = typeof MembershipListSchema.infer

export const VariableSchema = type({
  $id: type('string').describe('Variable ID.'),
  $createdAt: type('string').describe('Variable creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Variable creation date in ISO 8601 format.'),
  key: type('string').describe('Variable key.'),
  value: type('string').describe('Variable value.'),
  secret: type('boolean').describe(
    'Variable secret flag. Secret variables can only be updated or deleted, but never read.',
  ),
  resourceType: type('string').describe(
    'Service to which the variable belongs. Possible values are "project", "function"',
  ),
  resourceId: type('string').describe(
    'ID of resource to which the variable belongs. If resourceType is "project", it is empty. If resourceType is "function", it is ID of the function.',
  ),
})
  .describe('Variable')
  .configure({ ref: 'variable' })

export type Variable = typeof VariableSchema.infer

export const SiteSchema = type({
  $id: type('string').describe('Site ID.'),
  $createdAt: type('string').describe('Site creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Site update date in ISO 8601 format.'),
  name: type('string').describe('Site name.'),
  enabled: type('boolean').describe('Site enabled.'),
  live: type('boolean').describe(
    "Is the site deployed with the latest configuration? This is set to false if you've changed an environment variables, entrypoint, commands, or other settings that needs redeploy to be applied. When the value is false, redeploy the site to update it with the latest configuration.",
  ),
  logging: type('boolean').describe(
    'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
  ),
  framework: type('string').describe('Site framework.'),
  deploymentId: type('string').describe("Site's active deployment ID."),
  deploymentCreatedAt: type('string').describe(
    'Active deployment creation date in ISO 8601 format.',
  ),
  deploymentScreenshotLight: type('string').describe(
    'Screenshot of active deployment with light theme preference file ID.',
  ),
  deploymentScreenshotDark: type('string').describe(
    'Screenshot of active deployment with dark theme preference file ID.',
  ),
  latestDeploymentId: type('string').describe("Site's latest deployment ID."),
  latestDeploymentCreatedAt: type('string').describe(
    'Latest deployment creation date in ISO 8601 format.',
  ),
  latestDeploymentStatus: type('string').describe(
    'Status of latest deployment. Possible values are "waiting", "processing", "building", "ready", and "failed".',
  ),
  vars: type(VariableSchema).array().describe('Site variables.'),
  timeout: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Site request timeout in seconds.',
  ),
  installCommand: type('string').describe(
    'The install command used to install the site dependencies.',
  ),
  buildCommand: type('string').describe('The build command used to build the site.'),
  outputDirectory: type('string').describe('The directory where the site build output is located.'),
  installationId: type('string').describe('Site VCS (Version Control System) installation id.'),
  providerRepositoryId: type('string').describe('VCS (Version Control System) Repository ID'),
  providerBranch: type('string').describe('VCS (Version Control System) branch name'),
  providerRootDirectory: type('string').describe(
    'Path to site in VCS (Version Control System) repository',
  ),
  providerSilentMode: type('boolean').describe(
    'Is VCS (Version Control System) connection is in silent mode? When in silence mode, no comments will be posted on the repository pull or merge requests',
  ),
  specification: type('string').describe('Machine specification for builds and executions.'),
  buildRuntime: type('string').describe('Site build runtime.'),
  adapter: type('string').describe('Site framework adapter.'),
  fallbackFile: type('string').describe(
    'Name of fallback file to use instead of 404 page. If null, Appwrite 404 page will be displayed.',
  ),
})
  .describe('Site')
  .configure({ ref: 'site' })

export type Site = typeof SiteSchema.infer

export const SiteListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of sites documents that matched your query.',
  ),
  sites: type(SiteSchema).array().describe('List of sites.'),
})
  .describe('Sites List')
  .configure({ ref: 'siteList' })

export type SiteList = typeof SiteListSchema.infer

export const FunctionSchema = type({
  $id: type('string').describe('Function ID.'),
  $createdAt: type('string').describe('Function creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Function update date in ISO 8601 format.'),
  execute: type('string[]').describe('Execution permissions.'),
  name: type('string').describe('Function name.'),
  enabled: type('boolean').describe('Function enabled.'),
  live: type('boolean').describe(
    "Is the function deployed with the latest configuration? This is set to false if you've changed an environment variables, entrypoint, commands, or other settings that needs redeploy to be applied. When the value is false, redeploy the function to update it with the latest configuration.",
  ),
  logging: type('boolean').describe(
    'When disabled, executions will exclude logs and errors, and will be slightly faster.',
  ),
  runtime: type('string').describe('Function execution and build runtime.'),
  deploymentId: type('string').describe("Function's active deployment ID."),
  deploymentCreatedAt: type('string').describe(
    'Active deployment creation date in ISO 8601 format.',
  ),
  latestDeploymentId: type('string').describe("Function's latest deployment ID."),
  latestDeploymentCreatedAt: type('string').describe(
    'Latest deployment creation date in ISO 8601 format.',
  ),
  latestDeploymentStatus: type('string').describe(
    'Status of latest deployment. Possible values are "waiting", "processing", "building", "ready", and "failed".',
  ),
  scopes: type('string[]').describe('Allowed permission scopes.'),
  vars: type(VariableSchema).array().describe('Function variables.'),
  events: type('string[]').describe('Function trigger events.'),
  schedule: type('string').describe('Function execution schedule in CRON format.'),
  timeout: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Function execution timeout in seconds.',
  ),
  entrypoint: type('string').describe('The entrypoint file used to execute the deployment.'),
  commands: type('string').describe('The build command used to build the deployment.'),
  version: type('string').describe('Version of Open Runtimes used for the function.'),
  installationId: type('string').describe('Function VCS (Version Control System) installation id.'),
  providerRepositoryId: type('string').describe('VCS (Version Control System) Repository ID'),
  providerBranch: type('string').describe('VCS (Version Control System) branch name'),
  providerRootDirectory: type('string').describe(
    'Path to function in VCS (Version Control System) repository',
  ),
  providerSilentMode: type('boolean').describe(
    'Is VCS (Version Control System) connection is in silent mode? When in silence mode, no comments will be posted on the repository pull or merge requests',
  ),
  specification: type('string').describe('Machine specification for builds and executions.'),
})
  .describe('Function')
  .configure({ ref: 'function' })

export type Function = typeof FunctionSchema.infer

export const FunctionListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of functions documents that matched your query.',
  ),
  functions: type(FunctionSchema).array().describe('List of functions.'),
})
  .describe('Functions List')
  .configure({ ref: 'functionList' })

export type FunctionList = typeof FunctionListSchema.infer

export const FrameworkAdapterSchema = type({
  key: type('string').describe('Adapter key.'),
  installCommand: type('string').describe('Default command to download dependencies.'),
  buildCommand: type('string').describe('Default command to build site into output directory.'),
  outputDirectory: type('string').describe('Default output directory of build.'),
  fallbackFile: type('string').describe(
    'Name of fallback file to use instead of 404 page. If null, Appwrite 404 page will be displayed.',
  ),
})
  .describe('Framework Adapter')
  .configure({ ref: 'frameworkAdapter' })

export type FrameworkAdapter = typeof FrameworkAdapterSchema.infer

export const FrameworkSchema = type({
  key: type('string').describe('Framework key.'),
  name: type('string').describe('Framework Name.'),
  buildRuntime: type('string').describe('Default runtime version.'),
  runtimes: type('string[]').describe('List of supported runtime versions.'),
  adapters: type(FrameworkAdapterSchema).array().describe('List of supported adapters.'),
})
  .describe('Framework')
  .configure({ ref: 'framework' })

export type Framework = typeof FrameworkSchema.infer

export const FrameworkListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of frameworks documents that matched your query.',
  ),
  frameworks: type(FrameworkSchema).array().describe('List of frameworks.'),
})
  .describe('Frameworks List')
  .configure({ ref: 'frameworkList' })

export type FrameworkList = typeof FrameworkListSchema.infer

export const RuntimeSchema = type({
  $id: type('string').describe('Runtime ID.'),
  key: type('string').describe('Parent runtime key.'),
  name: type('string').describe('Runtime Name.'),
  version: type('string').describe('Runtime version.'),
  base: type('string').describe('Base Docker image used to build the runtime.'),
  image: type('string').describe('Image name of Docker Hub.'),
  logo: type('string').describe('Name of the logo image.'),
  supports: type('string[]').describe('List of supported architectures.'),
})
  .describe('Runtime')
  .configure({ ref: 'runtime' })

export type Runtime = typeof RuntimeSchema.infer

export const RuntimeListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of runtimes documents that matched your query.',
  ),
  runtimes: type(RuntimeSchema).array().describe('List of runtimes.'),
})
  .describe('Runtimes List')
  .configure({ ref: 'runtimeList' })

export type RuntimeList = typeof RuntimeListSchema.infer

export const DeploymentSchema = type({
  $id: type('string').describe('Deployment ID.'),
  $createdAt: type('string').describe('Deployment creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Deployment update date in ISO 8601 format.'),
  type: type('string').describe('Type of deployment.'),
  resourceId: type('string').describe('Resource ID.'),
  resourceType: type('string').describe('Resource type.'),
  entrypoint: type('string').describe('The entrypoint file to use to execute the deployment code.'),
  sourceSize: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The code size in bytes.',
  ),
  buildSize: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The build output size in bytes.',
  ),
  totalSize: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total size in bytes (source and build output).',
  ),
  buildId: type('string').describe('The current build ID.'),
  activate: type('boolean').describe('Whether the deployment should be automatically activated.'),
  screenshotLight: type('string').describe('Screenshot with light theme preference file ID.'),
  screenshotDark: type('string').describe('Screenshot with dark theme preference file ID.'),
  status: type('string').describe(
    'The deployment status. Possible values are "waiting", "processing", "building", "ready", and "failed".',
  ),
  buildLogs: type('string').describe('The build logs.'),
  buildDuration: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The current build time in seconds.',
  ),
  providerRepositoryName: type('string').describe('The name of the vcs provider repository'),
  providerRepositoryOwner: type('string').describe('The name of the vcs provider repository owner'),
  providerRepositoryUrl: type('string').describe('The url of the vcs provider repository'),
  providerBranch: type('string').describe('The branch of the vcs repository'),
  providerCommitHash: type('string').describe('The commit hash of the vcs commit'),
  providerCommitAuthorUrl: type('string').describe('The url of vcs commit author'),
  providerCommitAuthor: type('string').describe('The name of vcs commit author'),
  providerCommitMessage: type('string').describe('The commit message'),
  providerCommitUrl: type('string').describe('The url of the vcs commit'),
  providerBranchUrl: type('string').describe('The branch of the vcs repository'),
})
  .describe('Deployment')
  .configure({ ref: 'deployment' })

export type Deployment = typeof DeploymentSchema.infer

export const DeploymentListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of deployments documents that matched your query.',
  ),
  deployments: type(DeploymentSchema).array().describe('List of deployments.'),
})
  .describe('Deployments List')
  .configure({ ref: 'deploymentList' })

export type DeploymentList = typeof DeploymentListSchema.infer

export const HeadersSchema = type({
  name: type('string').describe('Header name.'),
  value: type('string').describe('Header value.'),
})
  .describe('Headers')
  .configure({ ref: 'headers' })

export type Headers = typeof HeadersSchema.infer

export const ExecutionSchema = type({
  $id: type('string').describe('Execution ID.'),
  $createdAt: type('string').describe('Execution creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Execution upate date in ISO 8601 format.'),
  $permissions: type('string[]').describe('Execution roles.'),
  functionId: type('string').describe('Function ID.'),
  deploymentId: type('string').describe("Function's deployment ID used to create the execution."),
  trigger: type('string').describe(
    'The trigger that caused the function to execute. Possible values can be: `http`, `schedule`, or `event`.',
  ),
  status: type('string').describe(
    'The status of the function execution. Possible values can be: `waiting`, `processing`, `completed`, or `failed`.',
  ),
  requestMethod: type('string').describe('HTTP request method type.'),
  requestPath: type('string').describe('HTTP request path and query.'),
  requestHeaders: type(HeadersSchema)
    .array()
    .describe(
      'HTTP response headers as a key-value object. This will return only whitelisted headers. All headers are returned if execution is created as synchronous.',
    ),
  responseStatusCode: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'HTTP response status code.',
  ),
  responseBody: type('string').describe(
    'HTTP response body. This will return empty unless execution is created as synchronous.',
  ),
  responseHeaders: type(HeadersSchema)
    .array()
    .describe(
      'HTTP response headers as a key-value object. This will return only whitelisted headers. All headers are returned if execution is created as synchronous.',
    ),
  logs: type('string').describe(
    'Function logs. Includes the last 4,000 characters. This will return an empty string unless the response is returned using an API key or as part of a webhook payload.',
  ),
  errors: type('string').describe(
    'Function errors. Includes the last 4,000 characters. This will return an empty string unless the response is returned using an API key or as part of a webhook payload.',
  ),
  duration: type('number').describe('Resource(function/site) execution duration in seconds.'),
  'scheduledAt?': type('string | null').describe(
    'The scheduled time for execution. If left empty, execution will be queued immediately.',
  ),
})
  .describe('Execution')
  .configure({ ref: 'execution' })

export type Execution = typeof ExecutionSchema.infer

export const ExecutionListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of executions documents that matched your query.',
  ),
  executions: type(ExecutionSchema).array().describe('List of executions.'),
})
  .describe('Executions List')
  .configure({ ref: 'executionList' })

export type ExecutionList = typeof ExecutionListSchema.infer

export const CountrySchema = type({
  name: type('string').describe('Country name.'),
  code: type('string').describe('Country two-character ISO 3166-1 alpha code.'),
})
  .describe('Country')
  .configure({ ref: 'country' })

export type Country = typeof CountrySchema.infer

export const CountryListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of countries documents that matched your query.',
  ),
  countries: type(CountrySchema).array().describe('List of countries.'),
})
  .describe('Countries List')
  .configure({ ref: 'countryList' })

export type CountryList = typeof CountryListSchema.infer

export const ContinentSchema = type({
  name: type('string').describe('Continent name.'),
  code: type('string').describe('Continent two letter code.'),
})
  .describe('Continent')
  .configure({ ref: 'continent' })

export type Continent = typeof ContinentSchema.infer

export const ContinentListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of continents documents that matched your query.',
  ),
  continents: type(ContinentSchema).array().describe('List of continents.'),
})
  .describe('Continents List')
  .configure({ ref: 'continentList' })

export type ContinentList = typeof ContinentListSchema.infer

export const LanguageSchema = type({
  name: type('string').describe('Language name.'),
  code: type('string').describe('Language two-character ISO 639-1 codes.'),
  nativeName: type('string').describe('Language native name.'),
})
  .describe('Language')
  .configure({ ref: 'language' })

export type Language = typeof LanguageSchema.infer

export const LanguageListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of languages documents that matched your query.',
  ),
  languages: type(LanguageSchema).array().describe('List of languages.'),
})
  .describe('Languages List')
  .configure({ ref: 'languageList' })

export type LanguageList = typeof LanguageListSchema.infer

export const CurrencySchema = type({
  symbol: type('string').describe('Currency symbol.'),
  name: type('string').describe('Currency name.'),
  symbolNative: type('string').describe('Currency native symbol.'),
  decimalDigits: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of decimal digits.',
  ),
  rounding: type('number').describe('Currency digit rounding.'),
  code: type('string').describe(
    'Currency code in [ISO 4217-1](http://en.wikipedia.org/wiki/ISO_4217) three-character format.',
  ),
  namePlural: type('string').describe('Currency plural name'),
})
  .describe('Currency')
  .configure({ ref: 'currency' })

export type Currency = typeof CurrencySchema.infer

export const CurrencyListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of currencies documents that matched your query.',
  ),
  currencies: type(CurrencySchema).array().describe('List of currencies.'),
})
  .describe('Currencies List')
  .configure({ ref: 'currencyList' })

export type CurrencyList = typeof CurrencyListSchema.infer

export const PhoneSchema = type({
  code: type('string').describe('Phone code.'),
  countryCode: type('string').describe('Country two-character ISO 3166-1 alpha code.'),
  countryName: type('string').describe('Country name.'),
})
  .describe('Phone')
  .configure({ ref: 'phone' })

export type Phone = typeof PhoneSchema.infer

export const PhoneListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of phones documents that matched your query.',
  ),
  phones: type(PhoneSchema).array().describe('List of phones.'),
})
  .describe('Phones List')
  .configure({ ref: 'phoneList' })

export type PhoneList = typeof PhoneListSchema.infer

export const VariableListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of variables documents that matched your query.',
  ),
  variables: type(VariableSchema).array().describe('List of variables.'),
})
  .describe('Variables List')
  .configure({ ref: 'variableList' })

export type VariableList = typeof VariableListSchema.infer

export const LocaleCodeSchema = type({
  code: type('string').describe(
    'Locale codes in [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes)',
  ),
  name: type('string').describe('Locale name'),
})
  .describe('LocaleCode')
  .configure({ ref: 'localeCode' })

export type LocaleCode = typeof LocaleCodeSchema.infer

export const LocaleCodeListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of localeCodes documents that matched your query.',
  ),
  localeCodes: type(LocaleCodeSchema).array().describe('List of localeCodes.'),
})
  .describe('Locale codes list')
  .configure({ ref: 'localeCodeList' })

export type LocaleCodeList = typeof LocaleCodeListSchema.infer

export const ProviderSchema = type({
  $id: type('string').describe('Provider ID.'),
  $createdAt: type('string').describe('Provider creation time in ISO 8601 format.'),
  $updatedAt: type('string').describe('Provider update date in ISO 8601 format.'),
  name: type('string').describe('The name for the provider instance.'),
  provider: type('string').describe('The name of the provider service.'),
  enabled: type('boolean').describe('Is provider enabled?'),
  type: type('string').describe('Type of provider.'),
  credentials: type({}).describe('Provider credentials.'),
  'options?': type(type({})).or('null').describe('Provider options.'),
})
  .describe('Provider')
  .configure({ ref: 'provider' })

export type Provider = typeof ProviderSchema.infer

export const ProviderListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of providers documents that matched your query.',
  ),
  providers: type(ProviderSchema).array().describe('List of providers.'),
})
  .describe('Provider list')
  .configure({ ref: 'providerList' })

export type ProviderList = typeof ProviderListSchema.infer

export const MessageSchema = type({
  $id: type('string').describe('Message ID.'),
  $createdAt: type('string').describe('Message creation time in ISO 8601 format.'),
  $updatedAt: type('string').describe('Message update date in ISO 8601 format.'),
  providerType: type('string').describe('Message provider type.'),
  topics: type('string[]').describe('Topic IDs set as recipients.'),
  users: type('string[]').describe('User IDs set as recipients.'),
  targets: type('string[]').describe('Target IDs set as recipients.'),
  'scheduledAt?': type('string | null').describe('The scheduled time for message.'),
  'deliveredAt?': type('string | null').describe('The time when the message was delivered.'),
  'deliveryErrors?': type('string[] | null').describe('Delivery errors if any.'),
  deliveredTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of recipients the message was delivered to.',
  ),
  data: type({}).describe('Data of the message.'),
  status: type('string').describe('Status of delivery.'),
})
  .describe('Message')
  .configure({ ref: 'message' })

export type Message = typeof MessageSchema.infer

export const MessageListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of messages documents that matched your query.',
  ),
  messages: type(MessageSchema).array().describe('List of messages.'),
})
  .describe('Message list')
  .configure({ ref: 'messageList' })

export type MessageList = typeof MessageListSchema.infer

export const TopicSchema = type({
  $id: type('string').describe('Topic ID.'),
  $createdAt: type('string').describe('Topic creation time in ISO 8601 format.'),
  $updatedAt: type('string').describe('Topic update date in ISO 8601 format.'),
  name: type('string').describe('The name of the topic.'),
  emailTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total count of email subscribers subscribed to the topic.',
  ),
  smsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total count of SMS subscribers subscribed to the topic.',
  ),
  pushTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total count of push subscribers subscribed to the topic.',
  ),
  subscribe: type('string[]').describe('Subscribe permissions.'),
})
  .describe('Topic')
  .configure({ ref: 'topic' })

export type Topic = typeof TopicSchema.infer

export const TopicListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of topics documents that matched your query.',
  ),
  topics: type(TopicSchema).array().describe('List of topics.'),
})
  .describe('Topic list')
  .configure({ ref: 'topicList' })

export type TopicList = typeof TopicListSchema.infer

export const SubscriberSchema = type({
  $id: type('string').describe('Subscriber ID.'),
  $createdAt: type('string').describe('Subscriber creation time in ISO 8601 format.'),
  $updatedAt: type('string').describe('Subscriber update date in ISO 8601 format.'),
  targetId: type('string').describe('Target ID.'),
  target: type({}).describe('Target.'),
  userId: type('string').describe('Topic ID.'),
  userName: type('string').describe('User Name.'),
  topicId: type('string').describe('Topic ID.'),
  providerType: type('string').describe(
    'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
  ),
})
  .describe('Subscriber')
  .configure({ ref: 'subscriber' })

export type Subscriber = typeof SubscriberSchema.infer

export const SubscriberListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of subscribers documents that matched your query.',
  ),
  subscribers: type(SubscriberSchema).array().describe('List of subscribers.'),
})
  .describe('Subscriber list')
  .configure({ ref: 'subscriberList' })

export type SubscriberList = typeof SubscriberListSchema.infer

export const TargetListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of targets documents that matched your query.',
  ),
  targets: type(TargetSchema).array().describe('List of targets.'),
})
  .describe('Target list')
  .configure({ ref: 'targetList' })

export type TargetList = typeof TargetListSchema.infer

export const SpecificationSchema = type({
  memory: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Memory size in MB.',
  ),
  cpus: type('number').describe('Number of CPUs.'),
  enabled: type('boolean').describe('Is size enabled.'),
  slug: type('string').describe('Size slug.'),
})
  .describe('Specification')
  .configure({ ref: 'specification' })

export type Specification = typeof SpecificationSchema.infer

export const SpecificationListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of specifications documents that matched your query.',
  ),
  specifications: type(SpecificationSchema).array().describe('List of specifications.'),
})
  .describe('Specifications List')
  .configure({ ref: 'specificationList' })

export type SpecificationList = typeof SpecificationListSchema.infer

export const AttributeListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of attributes in the given collection.',
  ),
  attributes: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type(AttributeBooleanSchema).or(AttributeIntegerSchema)).or(
                    AttributeFloatSchema,
                  ),
                ).or(AttributeEmailSchema),
              ).or(AttributeEnumSchema),
            ).or(AttributeUrlSchema),
          ).or(AttributeIpSchema),
        ).or(AttributeDatetimeSchema),
      ).or(AttributeRelationshipSchema),
    ).or(AttributeStringSchema),
  )
    .array()
    .describe('List of attributes.'),
})
  .describe('Attributes List')
  .configure({ ref: 'attributeList' })

export type AttributeList = typeof AttributeListSchema.infer

export const TokenSchema = type({
  $id: type('string').describe('Token ID.'),
  $createdAt: type('string').describe('Token creation date in ISO 8601 format.'),
  userId: type('string').describe('User ID.'),
  secret: type('string').describe(
    'Token secret key. This will return an empty string unless the response is returned using an API key or as part of a webhook payload.',
  ),
  expire: type('string').describe('Token expiration date in ISO 8601 format.'),
  phrase: type('string').describe(
    'Security phrase of a token. Empty if security phrase was not requested when creating a token. It includes randomly generated phrase which is also sent in the external resource such as email.',
  ),
})
  .describe('Token')
  .configure({ ref: 'token' })

export type Token = typeof TokenSchema.infer

export const JwtSchema = type({ jwt: type('string').describe('JWT encoded string.') })
  .describe('JWT')
  .configure({ ref: 'jwt' })

export type Jwt = typeof JwtSchema.infer

export const LocaleSchema = type({
  ip: type('string').describe('User IP address.'),
  countryCode: type('string').describe(
    'Country code in [ISO 3166-1](http://en.wikipedia.org/wiki/ISO_3166-1) two-character format',
  ),
  country: type('string').describe('Country name. This field support localization.'),
  continentCode: type('string').describe(
    'Continent code. A two character continent code "AF" for Africa, "AN" for Antarctica, "AS" for Asia, "EU" for Europe, "NA" for North America, "OC" for Oceania, and "SA" for South America.',
  ),
  continent: type('string').describe('Continent name. This field support localization.'),
  eu: type('boolean').describe('True if country is part of the European Union.'),
  currency: type('string').describe(
    'Currency code in [ISO 4217-1](http://en.wikipedia.org/wiki/ISO_4217) three-character format',
  ),
})
  .describe('Locale')
  .configure({ ref: 'locale' })

export type Locale = typeof LocaleSchema.infer

export const HealthAntivirusSchema = type({
  version: type('string').describe('Antivirus version.'),
  status: type('string').describe(
    'Antivirus status. Possible values can are: `disabled`, `offline`, `online`',
  ),
})
  .describe('Health Antivirus')
  .configure({ ref: 'healthAntivirus' })

export type HealthAntivirus = typeof HealthAntivirusSchema.infer

export const HealthQueueSchema = type({
  size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Amount of actions in the queue.',
  ),
})
  .describe('Health Queue')
  .configure({ ref: 'healthQueue' })

export type HealthQueue = typeof HealthQueueSchema.infer

export const HealthStatusSchema = type({
  name: type('string').describe('Name of the service.'),
  ping: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Duration in milliseconds how long the health check took.',
  ),
  status: type('string').describe('Service status. Possible values can are: `pass`, `fail`'),
})
  .describe('Health Status')
  .configure({ ref: 'healthStatus' })

export type HealthStatus = typeof HealthStatusSchema.infer

export const HealthCertificateSchema = type({
  name: type('string').describe('Certificate name'),
  subjectSN: type('string').describe('Subject SN'),
  issuerOrganisation: type('string').describe('Issuer organisation'),
  validFrom: type('string').describe('Valid from'),
  validTo: type('string').describe('Valid to'),
  signatureTypeSN: type('string').describe('Signature type SN'),
})
  .describe('Health Certificate')
  .configure({ ref: 'healthCertificate' })

export type HealthCertificate = typeof HealthCertificateSchema.infer

export const HealthTimeSchema = type({
  remoteTime: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Current unix timestamp on trustful remote server.',
  ),
  localTime: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Current unix timestamp of local server where Appwrite runs.',
  ),
  diff: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Difference of unix remote and local timestamps in milliseconds.',
  ),
})
  .describe('Health Time')
  .configure({ ref: 'healthTime' })

export type HealthTime = typeof HealthTimeSchema.infer

export const MfaChallengeSchema = type({
  $id: type('string').describe('Token ID.'),
  $createdAt: type('string').describe('Token creation date in ISO 8601 format.'),
  userId: type('string').describe('User ID.'),
  expire: type('string').describe('Token expiration date in ISO 8601 format.'),
})
  .describe('MFA Challenge')
  .configure({ ref: 'mfaChallenge' })

export type MfaChallenge = typeof MfaChallengeSchema.infer

export const MfaRecoveryCodesSchema = type({
  recoveryCodes: type('string[]').describe('Recovery codes.'),
})
  .describe('MFA Recovery Codes')
  .configure({ ref: 'mfaRecoveryCodes' })

export type MfaRecoveryCodes = typeof MfaRecoveryCodesSchema.infer

export const MfaTypeSchema = type({
  secret: type('string').describe('Secret token used for TOTP factor.'),
  uri: type('string').describe('URI for authenticator apps.'),
})
  .describe('MFAType')
  .configure({ ref: 'mfaType' })

export type MfaType = typeof MfaTypeSchema.infer

export const MfaFactorsSchema = type({
  totp: type('boolean').describe('Can TOTP be used for MFA challenge for this account.'),
  phone: type('boolean').describe('Can phone (SMS) be used for MFA challenge for this account.'),
  email: type('boolean').describe('Can email be used for MFA challenge for this account.'),
  recoveryCode: type('boolean').describe(
    'Can recovery code be used for MFA challenge for this account.',
  ),
})
  .describe('MFAFactors')
  .configure({ ref: 'mfaFactors' })

export type MfaFactors = typeof MfaFactorsSchema.infer

export const ProjectSecurityScheme = {
  type: 'apiKey',
  name: 'X-Appwrite-Project',
  description: 'Your project ID',
  in: 'header',
  'x-appwrite': { demo: '<YOUR_PROJECT_ID>' },
}
export const KeySecurityScheme = {
  type: 'apiKey',
  name: 'X-Appwrite-Key',
  description: 'Your secret API key',
  in: 'header',
  'x-appwrite': { demo: '<YOUR_API_KEY>' },
}
export const JWTSecurityScheme = {
  type: 'apiKey',
  name: 'X-Appwrite-JWT',
  description: 'Your secret JSON Web Token',
  in: 'header',
}
export const LocaleSecurityScheme = {
  type: 'apiKey',
  name: 'X-Appwrite-Locale',
  description: '',
  in: 'header',
  'x-appwrite': { demo: 'en' },
}
export const SessionSecurityScheme = {
  type: 'apiKey',
  name: 'X-Appwrite-Session',
  description: 'The user session to authenticate with',
  in: 'header',
}
export const ForwardedUserAgentSecurityScheme = {
  type: 'apiKey',
  name: 'X-Forwarded-User-Agent',
  description: 'The user agent string of the client that made the request',
  in: 'header',
}
