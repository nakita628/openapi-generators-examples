import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AnySchema = type('unknown').describe('Any')

export type Any = typeof AnySchema.infer

export const ErrorSchema = type({
  message: type('string').describe('Error message.'),
  code: type('string').describe('Error code.'),
  type: type('string').describe(
    'Error type. You can learn more about all the error types at https://appwrite.io/docs/error-codes#errorTypes',
  ),
  version: type('string').describe('Server version number.'),
}).describe('Error')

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
}).describe('Document')

export type Document = typeof DocumentSchema.infer

export const DocumentListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of documents documents that matched your query.',
  ),
  documents: type(DocumentSchema).array().describe('List of documents.'),
}).describe('Documents List')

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
}).describe('AttributeBoolean')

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
}).describe('AttributeInteger')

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
}).describe('AttributeFloat')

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
}).describe('AttributeEmail')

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
}).describe('AttributeEnum')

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
}).describe('AttributeURL')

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
}).describe('AttributeIP')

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
}).describe('AttributeDatetime')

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
}).describe('AttributeRelationship')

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
}).describe('AttributeString')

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
}).describe('Index')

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
}).describe('Collection')

export type Collection = typeof CollectionSchema.infer

export const CollectionListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of collections documents that matched your query.',
  ),
  collections: type(CollectionSchema).array().describe('List of collections.'),
}).describe('Collections List')

export type CollectionList = typeof CollectionListSchema.infer

export const DatabaseSchema = type({
  $id: type('string').describe('Database ID.'),
  name: type('string').describe('Database name.'),
  $createdAt: type('string').describe('Database creation date in ISO 8601 format.'),
  $updatedAt: type('string').describe('Database update date in ISO 8601 format.'),
  enabled: type('boolean').describe(
    "If database is enabled. Can be 'enabled' or 'disabled'. When disabled, the database is inaccessible to users, but remains accessible to Server SDKs using API keys.",
  ),
}).describe('Database')

export type Database = typeof DatabaseSchema.infer

export const DatabaseListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of databases documents that matched your query.',
  ),
  databases: type(DatabaseSchema).array().describe('List of databases.'),
}).describe('Databases List')

export type DatabaseList = typeof DatabaseListSchema.infer

export const IndexListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of indexes documents that matched your query.',
  ),
  indexes: type(IndexSchema).array().describe('List of indexes.'),
}).describe('Indexes List')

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
}).describe('AlgoArgon2')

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
}).describe('AlgoScrypt')

export type AlgoScrypt = typeof AlgoScryptSchema.infer

export const AlgoScryptModifiedSchema = type({
  type: type('string').describe('Algo type.'),
  salt: type('string').describe('Salt used to compute hash.'),
  saltSeparator: type('string').describe('Separator used to compute hash.'),
  signerKey: type('string').describe('Key used to compute hash.'),
}).describe('AlgoScryptModified')

export type AlgoScryptModified = typeof AlgoScryptModifiedSchema.infer

export const AlgoBcryptSchema = type({ type: type('string').describe('Algo type.') }).describe(
  'AlgoBcrypt',
)

export type AlgoBcrypt = typeof AlgoBcryptSchema.infer

export const AlgoPhpassSchema = type({ type: type('string').describe('Algo type.') }).describe(
  'AlgoPHPass',
)

export type AlgoPhpass = typeof AlgoPhpassSchema.infer

export const AlgoShaSchema = type({ type: type('string').describe('Algo type.') }).describe(
  'AlgoSHA',
)

export type AlgoSha = typeof AlgoShaSchema.infer

export const AlgoMd5Schema = type({ type: type('string').describe('Algo type.') }).describe(
  'AlgoMD5',
)

export type AlgoMd5 = typeof AlgoMd5Schema.infer

export const PreferencesSchema = type('unknown').describe('Preferences')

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
}).describe('Target')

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
}).describe('User')

export type User = typeof UserSchema.infer

export const UserListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of users documents that matched your query.',
  ),
  users: type(UserSchema).array().describe('List of users.'),
}).describe('Users List')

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
}).describe('Session')

export type Session = typeof SessionSchema.infer

export const SessionListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of sessions documents that matched your query.',
  ),
  sessions: type(SessionSchema).array().describe('List of sessions.'),
}).describe('Sessions List')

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
}).describe('Identity')

export type Identity = typeof IdentitySchema.infer

export const IdentityListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of identities documents that matched your query.',
  ),
  identities: type(IdentitySchema).array().describe('List of identities.'),
}).describe('Identities List')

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
}).describe('Log')

export type Log = typeof LogSchema.infer

export const LogListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of logs documents that matched your query.',
  ),
  logs: type(LogSchema).array().describe('List of logs.'),
}).describe('Logs List')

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
}).describe('File')

export type File = typeof FileSchema.infer

export const FileListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of files documents that matched your query.',
  ),
  files: type(FileSchema).array().describe('List of files.'),
}).describe('Files List')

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
}).describe('Bucket')

export type Bucket = typeof BucketSchema.infer

export const BucketListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of buckets documents that matched your query.',
  ),
  buckets: type(BucketSchema).array().describe('List of buckets.'),
}).describe('Buckets List')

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
}).describe('ResourceToken')

export type ResourceToken = typeof ResourceTokenSchema.infer

export const ResourceTokenListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of tokens documents that matched your query.',
  ),
  tokens: type(ResourceTokenSchema).array().describe('List of tokens.'),
}).describe('Resource Tokens List')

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
}).describe('Team')

export type Team = typeof TeamSchema.infer

export const TeamListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of teams documents that matched your query.',
  ),
  teams: type(TeamSchema).array().describe('List of teams.'),
}).describe('Teams List')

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
}).describe('Membership')

export type Membership = typeof MembershipSchema.infer

export const MembershipListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of memberships documents that matched your query.',
  ),
  memberships: type(MembershipSchema).array().describe('List of memberships.'),
}).describe('Memberships List')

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
}).describe('Variable')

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
}).describe('Site')

export type Site = typeof SiteSchema.infer

export const SiteListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of sites documents that matched your query.',
  ),
  sites: type(SiteSchema).array().describe('List of sites.'),
}).describe('Sites List')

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
}).describe('Function')

export type Function = typeof FunctionSchema.infer

export const FunctionListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of functions documents that matched your query.',
  ),
  functions: type(FunctionSchema).array().describe('List of functions.'),
}).describe('Functions List')

export type FunctionList = typeof FunctionListSchema.infer

export const FrameworkAdapterSchema = type({
  key: type('string').describe('Adapter key.'),
  installCommand: type('string').describe('Default command to download dependencies.'),
  buildCommand: type('string').describe('Default command to build site into output directory.'),
  outputDirectory: type('string').describe('Default output directory of build.'),
  fallbackFile: type('string').describe(
    'Name of fallback file to use instead of 404 page. If null, Appwrite 404 page will be displayed.',
  ),
}).describe('Framework Adapter')

export type FrameworkAdapter = typeof FrameworkAdapterSchema.infer

export const FrameworkSchema = type({
  key: type('string').describe('Framework key.'),
  name: type('string').describe('Framework Name.'),
  buildRuntime: type('string').describe('Default runtime version.'),
  runtimes: type('string[]').describe('List of supported runtime versions.'),
  adapters: type(FrameworkAdapterSchema).array().describe('List of supported adapters.'),
}).describe('Framework')

export type Framework = typeof FrameworkSchema.infer

export const FrameworkListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of frameworks documents that matched your query.',
  ),
  frameworks: type(FrameworkSchema).array().describe('List of frameworks.'),
}).describe('Frameworks List')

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
}).describe('Runtime')

export type Runtime = typeof RuntimeSchema.infer

export const RuntimeListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of runtimes documents that matched your query.',
  ),
  runtimes: type(RuntimeSchema).array().describe('List of runtimes.'),
}).describe('Runtimes List')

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
}).describe('Deployment')

export type Deployment = typeof DeploymentSchema.infer

export const DeploymentListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of deployments documents that matched your query.',
  ),
  deployments: type(DeploymentSchema).array().describe('List of deployments.'),
}).describe('Deployments List')

export type DeploymentList = typeof DeploymentListSchema.infer

export const HeadersSchema = type({
  name: type('string').describe('Header name.'),
  value: type('string').describe('Header value.'),
}).describe('Headers')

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
}).describe('Execution')

export type Execution = typeof ExecutionSchema.infer

export const ExecutionListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of executions documents that matched your query.',
  ),
  executions: type(ExecutionSchema).array().describe('List of executions.'),
}).describe('Executions List')

export type ExecutionList = typeof ExecutionListSchema.infer

export const CountrySchema = type({
  name: type('string').describe('Country name.'),
  code: type('string').describe('Country two-character ISO 3166-1 alpha code.'),
}).describe('Country')

export type Country = typeof CountrySchema.infer

export const CountryListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of countries documents that matched your query.',
  ),
  countries: type(CountrySchema).array().describe('List of countries.'),
}).describe('Countries List')

export type CountryList = typeof CountryListSchema.infer

export const ContinentSchema = type({
  name: type('string').describe('Continent name.'),
  code: type('string').describe('Continent two letter code.'),
}).describe('Continent')

export type Continent = typeof ContinentSchema.infer

export const ContinentListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of continents documents that matched your query.',
  ),
  continents: type(ContinentSchema).array().describe('List of continents.'),
}).describe('Continents List')

export type ContinentList = typeof ContinentListSchema.infer

export const LanguageSchema = type({
  name: type('string').describe('Language name.'),
  code: type('string').describe('Language two-character ISO 639-1 codes.'),
  nativeName: type('string').describe('Language native name.'),
}).describe('Language')

export type Language = typeof LanguageSchema.infer

export const LanguageListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of languages documents that matched your query.',
  ),
  languages: type(LanguageSchema).array().describe('List of languages.'),
}).describe('Languages List')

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
}).describe('Currency')

export type Currency = typeof CurrencySchema.infer

export const CurrencyListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of currencies documents that matched your query.',
  ),
  currencies: type(CurrencySchema).array().describe('List of currencies.'),
}).describe('Currencies List')

export type CurrencyList = typeof CurrencyListSchema.infer

export const PhoneSchema = type({
  code: type('string').describe('Phone code.'),
  countryCode: type('string').describe('Country two-character ISO 3166-1 alpha code.'),
  countryName: type('string').describe('Country name.'),
}).describe('Phone')

export type Phone = typeof PhoneSchema.infer

export const PhoneListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of phones documents that matched your query.',
  ),
  phones: type(PhoneSchema).array().describe('List of phones.'),
}).describe('Phones List')

export type PhoneList = typeof PhoneListSchema.infer

export const VariableListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of variables documents that matched your query.',
  ),
  variables: type(VariableSchema).array().describe('List of variables.'),
}).describe('Variables List')

export type VariableList = typeof VariableListSchema.infer

export const LocaleCodeSchema = type({
  code: type('string').describe(
    'Locale codes in [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes)',
  ),
  name: type('string').describe('Locale name'),
}).describe('LocaleCode')

export type LocaleCode = typeof LocaleCodeSchema.infer

export const LocaleCodeListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of localeCodes documents that matched your query.',
  ),
  localeCodes: type(LocaleCodeSchema).array().describe('List of localeCodes.'),
}).describe('Locale codes list')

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
}).describe('Provider')

export type Provider = typeof ProviderSchema.infer

export const ProviderListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of providers documents that matched your query.',
  ),
  providers: type(ProviderSchema).array().describe('List of providers.'),
}).describe('Provider list')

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
}).describe('Message')

export type Message = typeof MessageSchema.infer

export const MessageListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of messages documents that matched your query.',
  ),
  messages: type(MessageSchema).array().describe('List of messages.'),
}).describe('Message list')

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
}).describe('Topic')

export type Topic = typeof TopicSchema.infer

export const TopicListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of topics documents that matched your query.',
  ),
  topics: type(TopicSchema).array().describe('List of topics.'),
}).describe('Topic list')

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
}).describe('Subscriber')

export type Subscriber = typeof SubscriberSchema.infer

export const SubscriberListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of subscribers documents that matched your query.',
  ),
  subscribers: type(SubscriberSchema).array().describe('List of subscribers.'),
}).describe('Subscriber list')

export type SubscriberList = typeof SubscriberListSchema.infer

export const TargetListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of targets documents that matched your query.',
  ),
  targets: type(TargetSchema).array().describe('List of targets.'),
}).describe('Target list')

export type TargetList = typeof TargetListSchema.infer

export const SpecificationSchema = type({
  memory: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Memory size in MB.',
  ),
  cpus: type('number').describe('Number of CPUs.'),
  enabled: type('boolean').describe('Is size enabled.'),
  slug: type('string').describe('Size slug.'),
}).describe('Specification')

export type Specification = typeof SpecificationSchema.infer

export const SpecificationListSchema = type({
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of specifications documents that matched your query.',
  ),
  specifications: type(SpecificationSchema).array().describe('List of specifications.'),
}).describe('Specifications List')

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
}).describe('Attributes List')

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
}).describe('Token')

export type Token = typeof TokenSchema.infer

export const JwtSchema = type({ jwt: type('string').describe('JWT encoded string.') }).describe(
  'JWT',
)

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
}).describe('Locale')

export type Locale = typeof LocaleSchema.infer

export const HealthAntivirusSchema = type({
  version: type('string').describe('Antivirus version.'),
  status: type('string').describe(
    'Antivirus status. Possible values can are: `disabled`, `offline`, `online`',
  ),
}).describe('Health Antivirus')

export type HealthAntivirus = typeof HealthAntivirusSchema.infer

export const HealthQueueSchema = type({
  size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Amount of actions in the queue.',
  ),
}).describe('Health Queue')

export type HealthQueue = typeof HealthQueueSchema.infer

export const HealthStatusSchema = type({
  name: type('string').describe('Name of the service.'),
  ping: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Duration in milliseconds how long the health check took.',
  ),
  status: type('string').describe('Service status. Possible values can are: `pass`, `fail`'),
}).describe('Health Status')

export type HealthStatus = typeof HealthStatusSchema.infer

export const HealthCertificateSchema = type({
  name: type('string').describe('Certificate name'),
  subjectSN: type('string').describe('Subject SN'),
  issuerOrganisation: type('string').describe('Issuer organisation'),
  validFrom: type('string').describe('Valid from'),
  validTo: type('string').describe('Valid to'),
  signatureTypeSN: type('string').describe('Signature type SN'),
}).describe('Health Certificate')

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
}).describe('Health Time')

export type HealthTime = typeof HealthTimeSchema.infer

export const MfaChallengeSchema = type({
  $id: type('string').describe('Token ID.'),
  $createdAt: type('string').describe('Token creation date in ISO 8601 format.'),
  userId: type('string').describe('User ID.'),
  expire: type('string').describe('Token expiration date in ISO 8601 format.'),
}).describe('MFA Challenge')

export type MfaChallenge = typeof MfaChallengeSchema.infer

export const MfaRecoveryCodesSchema = type({
  recoveryCodes: type('string[]').describe('Recovery codes.'),
}).describe('MFA Recovery Codes')

export type MfaRecoveryCodes = typeof MfaRecoveryCodesSchema.infer

export const MfaTypeSchema = type({
  secret: type('string').describe('Secret token used for TOTP factor.'),
  uri: type('string').describe('URI for authenticator apps.'),
}).describe('MFAType')

export type MfaType = typeof MfaTypeSchema.infer

export const MfaFactorsSchema = type({
  totp: type('boolean').describe('Can TOTP be used for MFA challenge for this account.'),
  phone: type('boolean').describe('Can phone (SMS) be used for MFA challenge for this account.'),
  email: type('boolean').describe('Can email be used for MFA challenge for this account.'),
  recoveryCode: type('boolean').describe(
    'Can recovery code be used for MFA challenge for this account.',
  ),
}).describe('MFAFactors')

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

export const getAccountHandler = defineHandler({
  response: { '~standard': UserSchema['~standard'] },
})

export const postAccountHandler = defineHandler({
  json: {
    '~standard': type({
      userId: type('string').describe(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      email: type('string').describe('User email.'),
      password: type('string').describe('New user password. Must be between 8 and 256 chars.'),
      'name?': type('string').describe('User name. Max length: 128 chars.'),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const patchAccountEmailHandler = defineHandler({
  json: {
    '~standard': type({
      email: type('string').describe('User email.'),
      password: type('string').describe('User password. Must be at least 8 chars.'),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const getAccountIdentitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': IdentityListSchema['~standard'] },
})

export const deleteAccountIdentitiesIdentityIdHandler = defineHandler({
  param: { '~standard': type({ identityId: 'string' })['~standard'] },
})

export const postAccountJwtsHandler = defineHandler({
  response: { '~standard': JwtSchema['~standard'] },
})

export const getAccountLogsHandler = defineHandler({
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': LogListSchema['~standard'] },
})

export const patchAccountMfaHandler = defineHandler({
  json: {
    '~standard': type({ mfa: type('boolean').describe('Enable or disable MFA.') })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const putAccountMfaAuthenticatorsTypeHandler = defineHandler({
  param: { '~standard': type({ type: "'totp'" })['~standard'] },
  json: {
    '~standard': type({ otp: type('string').describe('Valid verification token.') })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const postAccountMfaAuthenticatorsTypeHandler = defineHandler({
  param: { '~standard': type({ type: "'totp'" })['~standard'] },
  response: { '~standard': MfaTypeSchema['~standard'] },
})

export const deleteAccountMfaAuthenticatorsTypeHandler = defineHandler({
  param: { '~standard': type({ type: "'totp'" })['~standard'] },
})

export const putAccountMfaChallengeHandler = defineHandler({
  json: {
    '~standard': type({
      challengeId: type('string').describe('ID of the challenge.'),
      otp: type('string').describe('Valid verification token.'),
    })['~standard'],
  },
  response: { '~standard': SessionSchema['~standard'] },
})

export const postAccountMfaChallengeHandler = defineHandler({
  json: {
    '~standard': type({
      factor: type("'email' | 'phone' | 'totp' | 'recoverycode'").describe(
        'Factor used for verification. Must be one of following: `email`, `phone`, `totp`, `recoveryCode`.',
      ),
    })['~standard'],
  },
  response: { '~standard': MfaChallengeSchema['~standard'] },
})

export const getAccountMfaFactorsHandler = defineHandler({
  response: { '~standard': MfaFactorsSchema['~standard'] },
})

export const getAccountMfaRecoveryCodesHandler = defineHandler({
  response: { '~standard': MfaRecoveryCodesSchema['~standard'] },
})

export const postAccountMfaRecoveryCodesHandler = defineHandler({
  response: { '~standard': MfaRecoveryCodesSchema['~standard'] },
})

export const patchAccountMfaRecoveryCodesHandler = defineHandler({
  response: { '~standard': MfaRecoveryCodesSchema['~standard'] },
})

export const patchAccountNameHandler = defineHandler({
  json: {
    '~standard': type({ name: type('string').describe('User name. Max length: 128 chars.') })[
      '~standard'
    ],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const patchAccountPasswordHandler = defineHandler({
  json: {
    '~standard': type({
      password: type('string').describe('New user password. Must be at least 8 chars.'),
      'oldPassword?': type('string').describe('Current user password. Must be at least 8 chars.'),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const patchAccountPhoneHandler = defineHandler({
  json: {
    '~standard': type({
      phone: type('string').describe(
        "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      ),
      password: type('string').describe('User password. Must be at least 8 chars.'),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const getAccountPrefsHandler = defineHandler({
  response: { '~standard': PreferencesSchema['~standard'] },
})

export const patchAccountPrefsHandler = defineHandler({
  json: {
    '~standard': type({ prefs: type({}).describe('Prefs key-value JSON object.') })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const putAccountRecoveryHandler = defineHandler({
  json: {
    '~standard': type({
      userId: type('string').describe('User ID.'),
      secret: type('string').describe('Valid reset token.'),
      password: type('string').describe('New user password. Must be between 8 and 256 chars.'),
    })['~standard'],
  },
  response: { '~standard': TokenSchema['~standard'] },
})

export const postAccountRecoveryHandler = defineHandler({
  json: {
    '~standard': type({
      email: type('string').describe('User email.'),
      url: type('string').describe(
        'URL to redirect the user back to your app from the recovery email. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
      ),
    })['~standard'],
  },
  response: { '~standard': TokenSchema['~standard'] },
})

export const getAccountSessionsHandler = defineHandler({
  response: { '~standard': SessionListSchema['~standard'] },
})

export const deleteAccountSessionsHandler = defineHandler({})

export const postAccountSessionsAnonymousHandler = defineHandler({
  response: { '~standard': SessionSchema['~standard'] },
})

export const postAccountSessionsEmailHandler = defineHandler({
  json: {
    '~standard': type({
      email: type('string').describe('User email.'),
      password: type('string').describe('User password. Must be at least 8 chars.'),
    })['~standard'],
  },
  response: { '~standard': SessionSchema['~standard'] },
})

export const putAccountSessionsMagicUrlHandler = defineHandler({
  json: {
    '~standard': type({
      userId: type('string').describe(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      secret: type('string').describe('Valid verification token.'),
    })['~standard'],
  },
  response: { '~standard': SessionSchema['~standard'] },
})

export const putAccountSessionsPhoneHandler = defineHandler({
  json: {
    '~standard': type({
      userId: type('string').describe(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      secret: type('string').describe('Valid verification token.'),
    })['~standard'],
  },
  response: { '~standard': SessionSchema['~standard'] },
})

export const postAccountSessionsTokenHandler = defineHandler({
  json: {
    '~standard': type({
      userId: type('string').describe(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      secret: type('string').describe(
        'Secret of a token generated by login methods. For example, the `createMagicURLToken` or `createPhoneToken` methods.',
      ),
    })['~standard'],
  },
  response: { '~standard': SessionSchema['~standard'] },
})

export const getAccountSessionsSessionIdHandler = defineHandler({
  param: { '~standard': type({ sessionId: 'string' })['~standard'] },
  response: { '~standard': SessionSchema['~standard'] },
})

export const deleteAccountSessionsSessionIdHandler = defineHandler({
  param: { '~standard': type({ sessionId: 'string' })['~standard'] },
})

export const patchAccountSessionsSessionIdHandler = defineHandler({
  param: { '~standard': type({ sessionId: 'string' })['~standard'] },
  response: { '~standard': SessionSchema['~standard'] },
})

export const patchAccountStatusHandler = defineHandler({
  response: { '~standard': UserSchema['~standard'] },
})

export const postAccountTokensEmailHandler = defineHandler({
  json: {
    '~standard': type({
      userId: type('string').describe(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the email address has never been used, a new account is created using the provided userId. Otherwise, if the email address is already attached to an account, the user ID is ignored.",
      ),
      email: type('string').describe('User email.'),
      'phrase?': type('boolean').describe(
        'Toggle for security phrase. If enabled, email will be send with a randomly generated phrase and the phrase will also be included in the response. Confirming phrases match increases the security of your authentication flow.',
      ),
    })['~standard'],
  },
  response: { '~standard': TokenSchema['~standard'] },
})

export const postAccountTokensMagicUrlHandler = defineHandler({
  json: {
    '~standard': type({
      userId: type('string').describe(
        "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the email address has never been used, a new account is created using the provided userId. Otherwise, if the email address is already attached to an account, the user ID is ignored.",
      ),
      email: type('string').describe('User email.'),
      'url?': type('string').describe(
        'URL to redirect the user back to your app from the magic URL login. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
      ),
      'phrase?': type('boolean').describe(
        'Toggle for security phrase. If enabled, email will be send with a randomly generated phrase and the phrase will also be included in the response. Confirming phrases match increases the security of your authentication flow.',
      ),
    })['~standard'],
  },
  response: { '~standard': TokenSchema['~standard'] },
})

export const getAccountTokensOauth2ProviderHandler = defineHandler({
  param: {
    '~standard': type({
      provider: type.enumerated(
        'amazon',
        'apple',
        'auth0',
        'authentik',
        'autodesk',
        'bitbucket',
        'bitly',
        'box',
        'dailymotion',
        'discord',
        'disqus',
        'dropbox',
        'etsy',
        'facebook',
        'figma',
        'github',
        'gitlab',
        'google',
        'linkedin',
        'microsoft',
        'notion',
        'oidc',
        'okta',
        'paypal',
        'paypalSandbox',
        'podio',
        'salesforce',
        'slack',
        'spotify',
        'stripe',
        'tradeshift',
        'tradeshiftBox',
        'twitch',
        'wordpress',
        'yahoo',
        'yammer',
        'yandex',
        'zoho',
        'zoom',
        'mock',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'success?': 'string.url',
      'failure?': 'string.url',
      'scopes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const postAccountTokensPhoneHandler = defineHandler({
  json: {
    '~standard': type({
      userId: type('string').describe(
        "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the phone number has never been used, a new account is created using the provided userId. Otherwise, if the phone number is already attached to an account, the user ID is ignored.",
      ),
      phone: type('string').describe(
        "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      ),
    })['~standard'],
  },
  response: { '~standard': TokenSchema['~standard'] },
})

export const putAccountVerificationHandler = defineHandler({
  json: {
    '~standard': type({
      userId: type('string').describe('User ID.'),
      secret: type('string').describe('Valid verification token.'),
    })['~standard'],
  },
  response: { '~standard': TokenSchema['~standard'] },
})

export const postAccountVerificationHandler = defineHandler({
  json: {
    '~standard': type({
      url: type('string').describe(
        'URL to redirect the user back to your app from the verification email. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
      ),
    })['~standard'],
  },
  response: { '~standard': TokenSchema['~standard'] },
})

export const putAccountVerificationPhoneHandler = defineHandler({
  json: {
    '~standard': type({
      userId: type('string').describe('User ID.'),
      secret: type('string').describe('Valid verification token.'),
    })['~standard'],
  },
  response: { '~standard': TokenSchema['~standard'] },
})

export const postAccountVerificationPhoneHandler = defineHandler({
  response: { '~standard': TokenSchema['~standard'] },
})

export const getAvatarsBrowsersCodeHandler = defineHandler({
  param: {
    '~standard': type({
      code: "'aa' | 'an' | 'ch' | 'ci' | 'cm' | 'cr' | 'ff' | 'sf' | 'mf' | 'ps' | 'oi' | 'om' | 'op' | 'on'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'quality?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getAvatarsCreditCardsCodeHandler = defineHandler({
  param: {
    '~standard': type({
      code: type.enumerated(
        'amex',
        'argencard',
        'cabal',
        'cencosud',
        'diners',
        'discover',
        'elo',
        'hipercard',
        'jcb',
        'mastercard',
        'naranja',
        'targeta-shopping',
        'unionpay',
        'visa',
        'mir',
        'maestro',
        'rupay',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'quality?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getAvatarsFaviconHandler = defineHandler({
  query: { '~standard': type({ url: 'string.url' })['~standard'] },
})

export const getAvatarsFlagsCodeHandler = defineHandler({
  param: {
    '~standard': type({
      code: type.enumerated(
        'af',
        'ao',
        'al',
        'ad',
        'ae',
        'ar',
        'am',
        'ag',
        'au',
        'at',
        'az',
        'bi',
        'be',
        'bj',
        'bf',
        'bd',
        'bg',
        'bh',
        'bs',
        'ba',
        'by',
        'bz',
        'bo',
        'br',
        'bb',
        'bn',
        'bt',
        'bw',
        'cf',
        'ca',
        'ch',
        'cl',
        'cn',
        'ci',
        'cm',
        'cd',
        'cg',
        'co',
        'km',
        'cv',
        'cr',
        'cu',
        'cy',
        'cz',
        'de',
        'dj',
        'dm',
        'dk',
        'do',
        'dz',
        'ec',
        'eg',
        'er',
        'es',
        'ee',
        'et',
        'fi',
        'fj',
        'fr',
        'fm',
        'ga',
        'gb',
        'ge',
        'gh',
        'gn',
        'gm',
        'gw',
        'gq',
        'gr',
        'gd',
        'gt',
        'gy',
        'hn',
        'hr',
        'ht',
        'hu',
        'id',
        'in',
        'ie',
        'ir',
        'iq',
        'is',
        'il',
        'it',
        'jm',
        'jo',
        'jp',
        'kz',
        'ke',
        'kg',
        'kh',
        'ki',
        'kn',
        'kr',
        'kw',
        'la',
        'lb',
        'lr',
        'ly',
        'lc',
        'li',
        'lk',
        'ls',
        'lt',
        'lu',
        'lv',
        'ma',
        'mc',
        'md',
        'mg',
        'mv',
        'mx',
        'mh',
        'mk',
        'ml',
        'mt',
        'mm',
        'me',
        'mn',
        'mz',
        'mr',
        'mu',
        'mw',
        'my',
        'na',
        'ne',
        'ng',
        'ni',
        'nl',
        'no',
        'np',
        'nr',
        'nz',
        'om',
        'pk',
        'pa',
        'pe',
        'ph',
        'pw',
        'pg',
        'pl',
        'pf',
        'kp',
        'pt',
        'py',
        'qa',
        'ro',
        'ru',
        'rw',
        'sa',
        'sd',
        'sn',
        'sg',
        'sb',
        'sl',
        'sv',
        'sm',
        'so',
        'rs',
        'ss',
        'st',
        'sr',
        'sk',
        'si',
        'se',
        'sz',
        'sc',
        'sy',
        'td',
        'tg',
        'th',
        'tj',
        'tm',
        'tl',
        'to',
        'tt',
        'tn',
        'tr',
        'tv',
        'tz',
        'ug',
        'ua',
        'uy',
        'us',
        'uz',
        'va',
        'vc',
        've',
        'vn',
        'vu',
        'ws',
        'ye',
        'za',
        'zm',
        'zw',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'quality?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getAvatarsImageHandler = defineHandler({
  query: {
    '~standard': type({
      url: 'string.url',
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getAvatarsInitialsHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'background?': 'string',
    })['~standard'],
  },
})

export const getAvatarsQrHandler = defineHandler({
  query: {
    '~standard': type({
      text: 'string',
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'margin?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getDatabasesHandler = defineHandler({
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': DatabaseListSchema['~standard'] },
})

export const postDatabasesHandler = defineHandler({
  json: {
    '~standard': type({
      databaseId: type('string').describe(
        "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Database name. Max length: 128 chars.'),
      'enabled?': type('boolean').describe(
        "Is the database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
      ),
    })['~standard'],
  },
  response: { '~standard': DatabaseSchema['~standard'] },
})

export const getDatabasesDatabaseIdHandler = defineHandler({
  param: { '~standard': type({ databaseId: 'string' })['~standard'] },
  response: { '~standard': DatabaseSchema['~standard'] },
})

export const putDatabasesDatabaseIdHandler = defineHandler({
  param: { '~standard': type({ databaseId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('Database name. Max length: 128 chars.'),
      'enabled?': type('boolean').describe(
        "Is database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
      ),
    })['~standard'],
  },
  response: { '~standard': DatabaseSchema['~standard'] },
})

export const deleteDatabasesDatabaseIdHandler = defineHandler({
  param: { '~standard': type({ databaseId: 'string' })['~standard'] },
})

export const getDatabasesDatabaseIdCollectionsHandler = defineHandler({
  param: { '~standard': type({ databaseId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': CollectionListSchema['~standard'] },
})

export const postDatabasesDatabaseIdCollectionsHandler = defineHandler({
  param: { '~standard': type({ databaseId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      collectionId: type('string').describe(
        "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Collection name. Max length: 128 chars.'),
      'permissions?': type('string[]').describe(
        'An array of permissions strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
      'documentSecurity?': type('boolean').describe(
        'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
      'enabled?': type('boolean').describe(
        "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
      ),
    })['~standard'],
  },
  response: { '~standard': CollectionSchema['~standard'] },
})

export const getDatabasesDatabaseIdCollectionsCollectionIdHandler = defineHandler({
  param: { '~standard': type({ databaseId: 'string', collectionId: 'string' })['~standard'] },
  response: { '~standard': CollectionSchema['~standard'] },
})

export const putDatabasesDatabaseIdCollectionsCollectionIdHandler = defineHandler({
  param: { '~standard': type({ databaseId: 'string', collectionId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('Collection name. Max length: 128 chars.'),
      'permissions?': type('string[]').describe(
        'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
      'documentSecurity?': type('boolean').describe(
        'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
      'enabled?': type('boolean').describe(
        "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
      ),
    })['~standard'],
  },
  response: { '~standard': CollectionSchema['~standard'] },
})

export const deleteDatabasesDatabaseIdCollectionsCollectionIdHandler = defineHandler({
  param: { '~standard': type({ databaseId: 'string', collectionId: 'string' })['~standard'] },
})

export const getDatabasesDatabaseIdCollectionsCollectionIdAttributesHandler = defineHandler({
  param: { '~standard': type({ databaseId: 'string', collectionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': AttributeListSchema['~standard'] },
})

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanHandler = defineHandler(
  {
    param: { '~standard': type({ databaseId: 'string', collectionId: 'string' })['~standard'] },
    json: {
      '~standard': type({
        key: type('string').describe('Attribute Key.'),
        required: type('boolean').describe('Is attribute required?'),
        'default?': type('boolean').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'array?': type('boolean').describe('Is attribute an array?'),
      })['~standard'],
    },
    response: { '~standard': AttributeBooleanSchema['~standard'] },
  },
)

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKeyHandler =
  defineHandler({
    param: {
      '~standard': type({ databaseId: 'string', collectionId: 'string', key: 'string' })[
        '~standard'
      ],
    },
    json: {
      '~standard': type({
        required: type('boolean').describe('Is attribute required?'),
        default: type('boolean').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      })['~standard'],
    },
    response: { '~standard': AttributeBooleanSchema['~standard'] },
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeHandler =
  defineHandler({
    param: { '~standard': type({ databaseId: 'string', collectionId: 'string' })['~standard'] },
    json: {
      '~standard': type({
        key: type('string').describe('Attribute Key.'),
        required: type('boolean').describe('Is attribute required?'),
        'default?': type('string').describe(
          'Default value for the attribute in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. Cannot be set when attribute is required.',
        ),
        'array?': type('boolean').describe('Is attribute an array?'),
      })['~standard'],
    },
    response: { '~standard': AttributeDatetimeSchema['~standard'] },
  })

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKeyHandler =
  defineHandler({
    param: {
      '~standard': type({ databaseId: 'string', collectionId: 'string', key: 'string' })[
        '~standard'
      ],
    },
    json: {
      '~standard': type({
        required: type('boolean').describe('Is attribute required?'),
        default: type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      })['~standard'],
    },
    response: { '~standard': AttributeDatetimeSchema['~standard'] },
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailHandler = defineHandler({
  param: { '~standard': type({ databaseId: 'string', collectionId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      key: type('string').describe('Attribute Key.'),
      required: type('boolean').describe('Is attribute required?'),
      'default?': type('string').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'array?': type('boolean').describe('Is attribute an array?'),
    })['~standard'],
  },
  response: { '~standard': AttributeEmailSchema['~standard'] },
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKeyHandler =
  defineHandler({
    param: {
      '~standard': type({ databaseId: 'string', collectionId: 'string', key: 'string' })[
        '~standard'
      ],
    },
    json: {
      '~standard': type({
        required: type('boolean').describe('Is attribute required?'),
        default: type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      })['~standard'],
    },
    response: { '~standard': AttributeEmailSchema['~standard'] },
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumHandler = defineHandler({
  param: { '~standard': type({ databaseId: 'string', collectionId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      key: type('string').describe('Attribute Key.'),
      elements: type('string[]').describe(
        'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
      ),
      required: type('boolean').describe('Is attribute required?'),
      'default?': type('string').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'array?': type('boolean').describe('Is attribute an array?'),
    })['~standard'],
  },
  response: { '~standard': AttributeEnumSchema['~standard'] },
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKeyHandler =
  defineHandler({
    param: {
      '~standard': type({ databaseId: 'string', collectionId: 'string', key: 'string' })[
        '~standard'
      ],
    },
    json: {
      '~standard': type({
        elements: type('string[]').describe(
          'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
        ),
        required: type('boolean').describe('Is attribute required?'),
        default: type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      })['~standard'],
    },
    response: { '~standard': AttributeEnumSchema['~standard'] },
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatHandler = defineHandler({
  param: { '~standard': type({ databaseId: 'string', collectionId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      key: type('string').describe('Attribute Key.'),
      required: type('boolean').describe('Is attribute required?'),
      'min?': type('number').describe('Minimum value to enforce on new documents'),
      'max?': type('number').describe('Maximum value to enforce on new documents'),
      'default?': type('number').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'array?': type('boolean').describe('Is attribute an array?'),
    })['~standard'],
  },
  response: { '~standard': AttributeFloatSchema['~standard'] },
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKeyHandler =
  defineHandler({
    param: {
      '~standard': type({ databaseId: 'string', collectionId: 'string', key: 'string' })[
        '~standard'
      ],
    },
    json: {
      '~standard': type({
        required: type('boolean').describe('Is attribute required?'),
        'min?': type('number').describe('Minimum value to enforce on new documents'),
        'max?': type('number').describe('Maximum value to enforce on new documents'),
        default: type('number').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      })['~standard'],
    },
    response: { '~standard': AttributeFloatSchema['~standard'] },
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerHandler = defineHandler(
  {
    param: { '~standard': type({ databaseId: 'string', collectionId: 'string' })['~standard'] },
    json: {
      '~standard': type({
        key: type('string').describe('Attribute Key.'),
        required: type('boolean').describe('Is attribute required?'),
        'min?': type('number.integer').describe('Minimum value to enforce on new documents'),
        'max?': type('number.integer').describe('Maximum value to enforce on new documents'),
        'default?': type('number.integer').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'array?': type('boolean').describe('Is attribute an array?'),
      })['~standard'],
    },
    response: { '~standard': AttributeIntegerSchema['~standard'] },
  },
)

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKeyHandler =
  defineHandler({
    param: {
      '~standard': type({ databaseId: 'string', collectionId: 'string', key: 'string' })[
        '~standard'
      ],
    },
    json: {
      '~standard': type({
        required: type('boolean').describe('Is attribute required?'),
        'min?': type('number.integer').describe('Minimum value to enforce on new documents'),
        'max?': type('number.integer').describe('Maximum value to enforce on new documents'),
        default: type('number.integer').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      })['~standard'],
    },
    response: { '~standard': AttributeIntegerSchema['~standard'] },
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesIpHandler = defineHandler({
  param: { '~standard': type({ databaseId: 'string', collectionId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      key: type('string').describe('Attribute Key.'),
      required: type('boolean').describe('Is attribute required?'),
      'default?': type('string').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'array?': type('boolean').describe('Is attribute an array?'),
    })['~standard'],
  },
  response: { '~standard': AttributeIpSchema['~standard'] },
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKeyHandler = defineHandler({
  param: {
    '~standard': type({ databaseId: 'string', collectionId: 'string', key: 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      required: type('boolean').describe('Is attribute required?'),
      default: type('string').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'newKey?': type('string').describe('New attribute key.'),
    })['~standard'],
  },
  response: { '~standard': AttributeIpSchema['~standard'] },
})

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesRelationshipHandler =
  defineHandler({
    param: { '~standard': type({ databaseId: 'string', collectionId: 'string' })['~standard'] },
    json: {
      '~standard': type({
        relatedCollectionId: type('string').describe(
          'Related Collection ID. You can create a new collection using the Database service [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection).',
        ),
        type: type("'oneToOne' | 'manyToOne' | 'manyToMany' | 'oneToMany'").describe(
          'Relation type',
        ),
        'twoWay?': type('boolean').describe('Is Two Way?'),
        'key?': type('string').describe('Attribute Key.'),
        'twoWayKey?': type('string').describe('Two Way Attribute Key.'),
        'onDelete?': type("'cascade' | 'restrict' | 'setNull'").describe('Constraints option'),
      })['~standard'],
    },
    response: { '~standard': AttributeRelationshipSchema['~standard'] },
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesStringHandler = defineHandler({
  param: { '~standard': type({ databaseId: 'string', collectionId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      key: type('string').describe('Attribute Key.'),
      size: type('number.integer').describe(
        'Attribute size for text attributes, in number of characters.',
      ),
      required: type('boolean').describe('Is attribute required?'),
      'default?': type('string').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'array?': type('boolean').describe('Is attribute an array?'),
      'encrypt?': type('boolean').describe(
        'Toggle encryption for the attribute. Encryption enhances security by not storing any plain text values in the database. However, encrypted attributes cannot be queried.',
      ),
    })['~standard'],
  },
  response: { '~standard': AttributeStringSchema['~standard'] },
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKeyHandler =
  defineHandler({
    param: {
      '~standard': type({ databaseId: 'string', collectionId: 'string', key: 'string' })[
        '~standard'
      ],
    },
    json: {
      '~standard': type({
        required: type('boolean').describe('Is attribute required?'),
        default: type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'size?': type('number.integer').describe('Maximum size of the string attribute.'),
        'newKey?': type('string').describe('New attribute key.'),
      })['~standard'],
    },
    response: { '~standard': AttributeStringSchema['~standard'] },
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlHandler = defineHandler({
  param: { '~standard': type({ databaseId: 'string', collectionId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      key: type('string').describe('Attribute Key.'),
      required: type('boolean').describe('Is attribute required?'),
      'default?': type('string').describe(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
      'array?': type('boolean').describe('Is attribute an array?'),
    })['~standard'],
  },
  response: { '~standard': AttributeUrlSchema['~standard'] },
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKeyHandler = defineHandler(
  {
    param: {
      '~standard': type({ databaseId: 'string', collectionId: 'string', key: 'string' })[
        '~standard'
      ],
    },
    json: {
      '~standard': type({
        required: type('boolean').describe('Is attribute required?'),
        default: type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      })['~standard'],
    },
    response: { '~standard': AttributeUrlSchema['~standard'] },
  },
)

export const getDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyHandler = defineHandler({
  param: {
    '~standard': type({ databaseId: 'string', collectionId: 'string', key: 'string' })['~standard'],
  },
  response: {
    '~standard': type(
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
    ).or(AttributeStringSchema)['~standard'],
  },
})

export const deleteDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyHandler = defineHandler({
  param: {
    '~standard': type({ databaseId: 'string', collectionId: 'string', key: 'string' })['~standard'],
  },
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyRelationshipHandler =
  defineHandler({
    param: {
      '~standard': type({ databaseId: 'string', collectionId: 'string', key: 'string' })[
        '~standard'
      ],
    },
    json: {
      '~standard': type({
        'onDelete?': type("'cascade' | 'restrict' | 'setNull'").describe('Constraints option'),
        'newKey?': type('string').describe('New attribute key.'),
      })['~standard'],
    },
    response: { '~standard': AttributeRelationshipSchema['~standard'] },
  })

export const getDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler = defineHandler({
  param: { '~standard': type({ databaseId: 'string', collectionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': DocumentListSchema['~standard'] },
})

export const putDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler = defineHandler({
  param: { '~standard': type({ databaseId: 'string', collectionId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      documents: type(type({}))
        .array()
        .describe('Array of document data as JSON objects. May contain partial documents.'),
    })['~standard'],
  },
  response: { '~standard': DocumentListSchema['~standard'] },
})

export const postDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler = defineHandler({
  param: { '~standard': type({ databaseId: 'string', collectionId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'documentId?': type('string').describe(
        "Document ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      'data?': type({}).describe('Document data as JSON object.'),
      'permissions?': type('string[]').describe(
        'An array of permissions strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
      'documents?': type(type({})).array().describe('Array of documents data as JSON objects.'),
    })['~standard'],
  },
  response: { '~standard': DocumentSchema['~standard'] },
})

export const deleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler = defineHandler({
  param: { '~standard': type({ databaseId: 'string', collectionId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'queries?': type('string[]').describe(
        'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
      ),
    })['~standard'],
  },
  response: { '~standard': DocumentListSchema['~standard'] },
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler = defineHandler({
  param: { '~standard': type({ databaseId: 'string', collectionId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'data?': type({}).describe(
        'Document data as JSON object. Include only attribute and value pairs to be updated.',
      ),
      'queries?': type('string[]').describe(
        'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
      ),
    })['~standard'],
  },
  response: { '~standard': DocumentListSchema['~standard'] },
})

export const getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler =
  defineHandler({
    param: {
      '~standard': type({ databaseId: 'string', collectionId: 'string', documentId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      })['~standard'],
    },
    response: { '~standard': DocumentSchema['~standard'] },
  })

export const putDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler =
  defineHandler({
    param: {
      '~standard': type({ databaseId: 'string', collectionId: 'string', documentId: 'string' })[
        '~standard'
      ],
    },
    json: {
      '~standard': type({
        data: type({}).describe(
          'Document data as JSON object. Include all required attributes of the document to be created or updated.',
        ),
        'permissions?': type('string[]').describe(
          'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
      })['~standard'],
    },
    response: { '~standard': DocumentSchema['~standard'] },
  })

export const deleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler =
  defineHandler({
    param: {
      '~standard': type({ databaseId: 'string', collectionId: 'string', documentId: 'string' })[
        '~standard'
      ],
    },
  })

export const patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler =
  defineHandler({
    param: {
      '~standard': type({ databaseId: 'string', collectionId: 'string', documentId: 'string' })[
        '~standard'
      ],
    },
    json: {
      '~standard': type({
        'data?': type({}).describe(
          'Document data as JSON object. Include only attribute and value pairs to be updated.',
        ),
        'permissions?': type('string[]').describe(
          'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
      })['~standard'],
    },
    response: { '~standard': DocumentSchema['~standard'] },
  })

export const patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeDecrementHandler =
  defineHandler({
    param: {
      '~standard': type({
        databaseId: 'string',
        collectionId: 'string',
        documentId: 'string',
        attribute: 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'value?': type('number').describe(
          'Value to decrement the attribute by. The value must be a number.',
        ),
        'min?': type('number').describe(
          'Minimum value for the attribute. If the current value is lesser than this value, an exception will be thrown.',
        ),
      })['~standard'],
    },
    response: { '~standard': DocumentSchema['~standard'] },
  })

export const patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeIncrementHandler =
  defineHandler({
    param: {
      '~standard': type({
        databaseId: 'string',
        collectionId: 'string',
        documentId: 'string',
        attribute: 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'value?': type('number').describe(
          'Value to increment the attribute by. The value must be a number.',
        ),
        'max?': type('number').describe(
          'Maximum value for the attribute. If the current value is greater than this value, an error will be thrown.',
        ),
      })['~standard'],
    },
    response: { '~standard': DocumentSchema['~standard'] },
  })

export const getDatabasesDatabaseIdCollectionsCollectionIdIndexesHandler = defineHandler({
  param: { '~standard': type({ databaseId: 'string', collectionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': IndexListSchema['~standard'] },
})

export const postDatabasesDatabaseIdCollectionsCollectionIdIndexesHandler = defineHandler({
  param: { '~standard': type({ databaseId: 'string', collectionId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      key: type('string').describe('Index Key.'),
      type: type("'key' | 'fulltext' | 'unique'").describe('Index type.'),
      attributes: type('string[]').describe(
        'Array of attributes to index. Maximum of 100 attributes are allowed, each 32 characters long.',
      ),
      'orders?': type('string[]').describe(
        'Array of index orders. Maximum of 100 orders are allowed.',
      ),
      'lengths?': type('number.integer[]').describe('Length of index. Maximum of 100'),
    })['~standard'],
  },
  response: { '~standard': IndexSchema['~standard'] },
})

export const getDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyHandler = defineHandler({
  param: {
    '~standard': type({ databaseId: 'string', collectionId: 'string', key: 'string' })['~standard'],
  },
  response: { '~standard': IndexSchema['~standard'] },
})

export const deleteDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyHandler = defineHandler({
  param: {
    '~standard': type({ databaseId: 'string', collectionId: 'string', key: 'string' })['~standard'],
  },
})

export const getFunctionsHandler = defineHandler({
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': FunctionListSchema['~standard'] },
})

export const postFunctionsHandler = defineHandler({
  json: {
    '~standard': type({
      functionId: type('string').describe(
        "Function ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Function name. Max length: 128 chars.'),
      runtime: type
        .enumerated(
          'node-14.5',
          'node-16.0',
          'node-18.0',
          'node-19.0',
          'node-20.0',
          'node-21.0',
          'node-22',
          'php-8.0',
          'php-8.1',
          'php-8.2',
          'php-8.3',
          'ruby-3.0',
          'ruby-3.1',
          'ruby-3.2',
          'ruby-3.3',
          'python-3.8',
          'python-3.9',
          'python-3.10',
          'python-3.11',
          'python-3.12',
          'python-ml-3.11',
          'python-ml-3.12',
          'deno-1.21',
          'deno-1.24',
          'deno-1.35',
          'deno-1.40',
          'deno-1.46',
          'deno-2.0',
          'dart-2.15',
          'dart-2.16',
          'dart-2.17',
          'dart-2.18',
          'dart-2.19',
          'dart-3.0',
          'dart-3.1',
          'dart-3.3',
          'dart-3.5',
          'dart-3.8',
          'dotnet-6.0',
          'dotnet-7.0',
          'dotnet-8.0',
          'java-8.0',
          'java-11.0',
          'java-17.0',
          'java-18.0',
          'java-21.0',
          'java-22',
          'swift-5.5',
          'swift-5.8',
          'swift-5.9',
          'swift-5.10',
          'kotlin-1.6',
          'kotlin-1.8',
          'kotlin-1.9',
          'kotlin-2.0',
          'cpp-17',
          'cpp-20',
          'bun-1.0',
          'bun-1.1',
          'go-1.23',
          'static-1',
          'flutter-3.24',
          'flutter-3.27',
          'flutter-3.29',
          'flutter-3.32',
        )
        .describe('Execution runtime.'),
      'execute?': type('string[]').describe(
        'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
      ),
      'events?': type('string[]').describe('Events list. Maximum of 100 events are allowed.'),
      'schedule?': type('string').describe('Schedule CRON syntax.'),
      'timeout?': type('number.integer').describe('Function maximum execution time in seconds.'),
      'enabled?': type('boolean').describe(
        "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
      ),
      'logging?': type('boolean').describe(
        'When disabled, executions will exclude logs and errors, and will be slightly faster.',
      ),
      'entrypoint?': type('string').describe(
        'Entrypoint File. This path is relative to the "providerRootDirectory".',
      ),
      'commands?': type('string').describe('Build Commands.'),
      'scopes?': type('string[]').describe(
        'List of scopes allowed for API key auto-generated for every execution. Maximum of 100 scopes are allowed.',
      ),
      'installationId?': type('string').describe(
        'Appwrite Installation ID for VCS (Version Control System) deployment.',
      ),
      'providerRepositoryId?': type('string').describe(
        'Repository ID of the repo linked to the function.',
      ),
      'providerBranch?': type('string').describe(
        'Production branch for the repo linked to the function.',
      ),
      'providerSilentMode?': type('boolean').describe(
        'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
      ),
      'providerRootDirectory?': type('string').describe(
        'Path to function code in the linked repo.',
      ),
      'specification?': type('string').describe(
        'Runtime specification for the function and builds.',
      ),
    })['~standard'],
  },
  response: { '~standard': FunctionSchema['~standard'] },
})

export const getFunctionsRuntimesHandler = defineHandler({
  response: { '~standard': RuntimeListSchema['~standard'] },
})

export const getFunctionsSpecificationsHandler = defineHandler({
  response: { '~standard': SpecificationListSchema['~standard'] },
})

export const getFunctionsFunctionIdHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string' })['~standard'] },
  response: { '~standard': FunctionSchema['~standard'] },
})

export const putFunctionsFunctionIdHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('Function name. Max length: 128 chars.'),
      'runtime?': type
        .enumerated(
          'node-14.5',
          'node-16.0',
          'node-18.0',
          'node-19.0',
          'node-20.0',
          'node-21.0',
          'node-22',
          'php-8.0',
          'php-8.1',
          'php-8.2',
          'php-8.3',
          'ruby-3.0',
          'ruby-3.1',
          'ruby-3.2',
          'ruby-3.3',
          'python-3.8',
          'python-3.9',
          'python-3.10',
          'python-3.11',
          'python-3.12',
          'python-ml-3.11',
          'python-ml-3.12',
          'deno-1.21',
          'deno-1.24',
          'deno-1.35',
          'deno-1.40',
          'deno-1.46',
          'deno-2.0',
          'dart-2.15',
          'dart-2.16',
          'dart-2.17',
          'dart-2.18',
          'dart-2.19',
          'dart-3.0',
          'dart-3.1',
          'dart-3.3',
          'dart-3.5',
          'dart-3.8',
          'dotnet-6.0',
          'dotnet-7.0',
          'dotnet-8.0',
          'java-8.0',
          'java-11.0',
          'java-17.0',
          'java-18.0',
          'java-21.0',
          'java-22',
          'swift-5.5',
          'swift-5.8',
          'swift-5.9',
          'swift-5.10',
          'kotlin-1.6',
          'kotlin-1.8',
          'kotlin-1.9',
          'kotlin-2.0',
          'cpp-17',
          'cpp-20',
          'bun-1.0',
          'bun-1.1',
          'go-1.23',
          'static-1',
          'flutter-3.24',
          'flutter-3.27',
          'flutter-3.29',
          'flutter-3.32',
        )
        .describe('Execution runtime.'),
      'execute?': type('string[]').describe(
        'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
      ),
      'events?': type('string[]').describe('Events list. Maximum of 100 events are allowed.'),
      'schedule?': type('string').describe('Schedule CRON syntax.'),
      'timeout?': type('number.integer').describe('Maximum execution time in seconds.'),
      'enabled?': type('boolean').describe(
        "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
      ),
      'logging?': type('boolean').describe(
        'When disabled, executions will exclude logs and errors, and will be slightly faster.',
      ),
      'entrypoint?': type('string').describe(
        'Entrypoint File. This path is relative to the "providerRootDirectory".',
      ),
      'commands?': type('string').describe('Build Commands.'),
      'scopes?': type('string[]').describe(
        'List of scopes allowed for API Key auto-generated for every execution. Maximum of 100 scopes are allowed.',
      ),
      'installationId?': type('string').describe(
        'Appwrite Installation ID for VCS (Version Controle System) deployment.',
      ),
      'providerRepositoryId?': type('string').describe(
        'Repository ID of the repo linked to the function',
      ),
      'providerBranch?': type('string').describe(
        'Production branch for the repo linked to the function',
      ),
      'providerSilentMode?': type('boolean').describe(
        'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
      ),
      'providerRootDirectory?': type('string').describe(
        'Path to function code in the linked repo.',
      ),
      'specification?': type('string').describe(
        'Runtime specification for the function and builds.',
      ),
    })['~standard'],
  },
  response: { '~standard': FunctionSchema['~standard'] },
})

export const deleteFunctionsFunctionIdHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string' })['~standard'] },
})

export const patchFunctionsFunctionIdDeploymentHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string' })['~standard'] },
  json: {
    '~standard': type({ deploymentId: type('string').describe('Deployment ID.') })['~standard'],
  },
  response: { '~standard': FunctionSchema['~standard'] },
})

export const getFunctionsFunctionIdDeploymentsHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeploymentListSchema['~standard'] },
})

export const postFunctionsFunctionIdDeploymentsHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'entrypoint?': type('string').describe('Entrypoint File.'),
      'commands?': type('string').describe('Build Commands.'),
      code: type('string').describe(
        'Gzip file with your code package. When used with the Appwrite CLI, pass the path to your code directory, and the CLI will automatically package your code. Use a path that is within the current directory.',
      ),
      activate: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Automatically activate the deployment when it is finished building.'),
    })['~standard'],
  },
  response: { '~standard': DeploymentSchema['~standard'] },
})

export const postFunctionsFunctionIdDeploymentsDuplicateHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      deploymentId: type('string').describe('Deployment ID.'),
      'buildId?': type('string').describe('Build unique ID.'),
    })['~standard'],
  },
  response: { '~standard': DeploymentSchema['~standard'] },
})

export const postFunctionsFunctionIdDeploymentsTemplateHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      repository: type('string').describe('Repository name of the template.'),
      owner: type('string').describe('The name of the owner of the template.'),
      rootDirectory: type('string').describe('Path to function code in the template repo.'),
      version: type('string').describe(
        'Version (tag) for the repo linked to the function template.',
      ),
      'activate?': type('boolean').describe(
        'Automatically activate the deployment when it is finished building.',
      ),
    })['~standard'],
  },
  response: { '~standard': DeploymentSchema['~standard'] },
})

export const postFunctionsFunctionIdDeploymentsVcsHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      type: type("'branch' | 'commit'").describe(
        'Type of reference passed. Allowed values are: branch, commit',
      ),
      reference: type('string').describe(
        'VCS reference to create deployment from. Depending on type this can be: branch name, commit hash',
      ),
      'activate?': type('boolean').describe(
        'Automatically activate the deployment when it is finished building.',
      ),
    })['~standard'],
  },
  response: { '~standard': DeploymentSchema['~standard'] },
})

export const getFunctionsFunctionIdDeploymentsDeploymentIdHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string', deploymentId: 'string' })['~standard'] },
  response: { '~standard': DeploymentSchema['~standard'] },
})

export const deleteFunctionsFunctionIdDeploymentsDeploymentIdHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string', deploymentId: 'string' })['~standard'] },
})

export const getFunctionsFunctionIdDeploymentsDeploymentIdDownloadHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string', deploymentId: 'string' })['~standard'] },
  query: { '~standard': type({ 'type?': "'source' | 'output'" })['~standard'] },
})

export const patchFunctionsFunctionIdDeploymentsDeploymentIdStatusHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string', deploymentId: 'string' })['~standard'] },
  response: { '~standard': DeploymentSchema['~standard'] },
})

export const getFunctionsFunctionIdExecutionsHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': ExecutionListSchema['~standard'] },
})

export const postFunctionsFunctionIdExecutionsHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'body?': type('string').describe('HTTP body of execution. Default value is empty string.'),
      'async?': type('boolean').describe('Execute code in the background. Default value is false.'),
      'path?': type('string').describe(
        'HTTP path of execution. Path can include query params. Default value is /',
      ),
      'method?': type("'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'OPTIONS'").describe(
        'HTTP method of execution. Default value is GET.',
      ),
      'headers?': type('string').describe('HTTP headers of execution. Defaults to empty.'),
      'scheduledAt?': type('string').describe(
        'Scheduled execution time in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future with precision in minutes.',
      ),
    })['~standard'],
  },
})

export const getFunctionsFunctionIdExecutionsExecutionIdHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string', executionId: 'string' })['~standard'] },
  response: { '~standard': ExecutionSchema['~standard'] },
})

export const deleteFunctionsFunctionIdExecutionsExecutionIdHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string', executionId: 'string' })['~standard'] },
})

export const getFunctionsFunctionIdVariablesHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string' })['~standard'] },
  response: { '~standard': VariableListSchema['~standard'] },
})

export const postFunctionsFunctionIdVariablesHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      key: type('string').describe('Variable key. Max length: 255 chars.'),
      value: type('string').describe('Variable value. Max length: 8192 chars.'),
      'secret?': type('boolean').describe(
        'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
      ),
    })['~standard'],
  },
  response: { '~standard': VariableSchema['~standard'] },
})

export const getFunctionsFunctionIdVariablesVariableIdHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string', variableId: 'string' })['~standard'] },
  response: { '~standard': VariableSchema['~standard'] },
})

export const putFunctionsFunctionIdVariablesVariableIdHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string', variableId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      key: type('string').describe('Variable key. Max length: 255 chars.'),
      'value?': type('string').describe('Variable value. Max length: 8192 chars.'),
      'secret?': type('boolean').describe(
        'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
      ),
    })['~standard'],
  },
  response: { '~standard': VariableSchema['~standard'] },
})

export const deleteFunctionsFunctionIdVariablesVariableIdHandler = defineHandler({
  param: { '~standard': type({ functionId: 'string', variableId: 'string' })['~standard'] },
})

export const postGraphqlHandler = defineHandler({
  response: { '~standard': AnySchema['~standard'] },
})

export const postGraphqlMutationHandler = defineHandler({
  response: { '~standard': AnySchema['~standard'] },
})

export const getHealthHandler = defineHandler({
  response: { '~standard': HealthStatusSchema['~standard'] },
})

export const getHealthAntiVirusHandler = defineHandler({
  response: { '~standard': HealthAntivirusSchema['~standard'] },
})

export const getHealthCacheHandler = defineHandler({
  response: { '~standard': HealthStatusSchema['~standard'] },
})

export const getHealthCertificateHandler = defineHandler({
  query: { '~standard': type({ 'domain?': 'string' })['~standard'] },
  response: { '~standard': HealthCertificateSchema['~standard'] },
})

export const getHealthDbHandler = defineHandler({
  response: { '~standard': HealthStatusSchema['~standard'] },
})

export const getHealthPubsubHandler = defineHandler({
  response: { '~standard': HealthStatusSchema['~standard'] },
})

export const getHealthQueueBuildsHandler = defineHandler({
  query: {
    '~standard': type({
      'threshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': HealthQueueSchema['~standard'] },
})

export const getHealthQueueCertificatesHandler = defineHandler({
  query: {
    '~standard': type({
      'threshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': HealthQueueSchema['~standard'] },
})

export const getHealthQueueDatabasesHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'threshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': HealthQueueSchema['~standard'] },
})

export const getHealthQueueDeletesHandler = defineHandler({
  query: {
    '~standard': type({
      'threshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': HealthQueueSchema['~standard'] },
})

export const getHealthQueueFailedNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: "'v1-database' | 'v1-deletes' | 'v1-audits' | 'v1-mails' | 'v1-functions' | 'v1-stats-resources' | 'v1-stats-usage' | 'v1-webhooks' | 'v1-certificates' | 'v1-builds' | 'v1-messaging' | 'v1-migrations'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'threshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': HealthQueueSchema['~standard'] },
})

export const getHealthQueueFunctionsHandler = defineHandler({
  query: {
    '~standard': type({
      'threshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': HealthQueueSchema['~standard'] },
})

export const getHealthQueueLogsHandler = defineHandler({
  query: {
    '~standard': type({
      'threshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': HealthQueueSchema['~standard'] },
})

export const getHealthQueueMailsHandler = defineHandler({
  query: {
    '~standard': type({
      'threshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': HealthQueueSchema['~standard'] },
})

export const getHealthQueueMessagingHandler = defineHandler({
  query: {
    '~standard': type({
      'threshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': HealthQueueSchema['~standard'] },
})

export const getHealthQueueMigrationsHandler = defineHandler({
  query: {
    '~standard': type({
      'threshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': HealthQueueSchema['~standard'] },
})

export const getHealthQueueStatsResourcesHandler = defineHandler({
  query: {
    '~standard': type({
      'threshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': HealthQueueSchema['~standard'] },
})

export const getHealthQueueStatsUsageHandler = defineHandler({
  query: {
    '~standard': type({
      'threshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': HealthQueueSchema['~standard'] },
})

export const getHealthQueueWebhooksHandler = defineHandler({
  query: {
    '~standard': type({
      'threshold?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': HealthQueueSchema['~standard'] },
})

export const getHealthStorageHandler = defineHandler({
  response: { '~standard': HealthStatusSchema['~standard'] },
})

export const getHealthStorageLocalHandler = defineHandler({
  response: { '~standard': HealthStatusSchema['~standard'] },
})

export const getHealthTimeHandler = defineHandler({
  response: { '~standard': HealthTimeSchema['~standard'] },
})

export const getLocaleHandler = defineHandler({
  response: { '~standard': LocaleSchema['~standard'] },
})

export const getLocaleCodesHandler = defineHandler({
  response: { '~standard': LocaleCodeListSchema['~standard'] },
})

export const getLocaleContinentsHandler = defineHandler({
  response: { '~standard': ContinentListSchema['~standard'] },
})

export const getLocaleCountriesHandler = defineHandler({
  response: { '~standard': CountryListSchema['~standard'] },
})

export const getLocaleCountriesEuHandler = defineHandler({
  response: { '~standard': CountryListSchema['~standard'] },
})

export const getLocaleCountriesPhonesHandler = defineHandler({
  response: { '~standard': PhoneListSchema['~standard'] },
})

export const getLocaleCurrenciesHandler = defineHandler({
  response: { '~standard': CurrencyListSchema['~standard'] },
})

export const getLocaleLanguagesHandler = defineHandler({
  response: { '~standard': LanguageListSchema['~standard'] },
})

export const getMessagingMessagesHandler = defineHandler({
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': MessageListSchema['~standard'] },
})

export const postMessagingMessagesEmailHandler = defineHandler({
  json: {
    '~standard': type({
      messageId: type('string').describe(
        "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      subject: type('string').describe('Email Subject.'),
      content: type('string').describe('Email Content.'),
      'topics?': type('string[]').describe('List of Topic IDs.'),
      'users?': type('string[]').describe('List of User IDs.'),
      'targets?': type('string[]').describe('List of Targets IDs.'),
      'cc?': type('string[]').describe('Array of target IDs to be added as CC.'),
      'bcc?': type('string[]').describe('Array of target IDs to be added as BCC.'),
      'attachments?': type('string[]').describe(
        'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
      ),
      'draft?': type('boolean').describe('Is message a draft'),
      'html?': type('boolean').describe('Is content of type HTML'),
      'scheduledAt?': type('string').describe(
        'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
      ),
    })['~standard'],
  },
  response: { '~standard': MessageSchema['~standard'] },
})

export const patchMessagingMessagesEmailMessageIdHandler = defineHandler({
  param: { '~standard': type({ messageId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'topics?': type('string[]').describe('List of Topic IDs.'),
      'users?': type('string[]').describe('List of User IDs.'),
      'targets?': type('string[]').describe('List of Targets IDs.'),
      'subject?': type('string').describe('Email Subject.'),
      'content?': type('string').describe('Email Content.'),
      'draft?': type('boolean').describe('Is message a draft'),
      'html?': type('boolean').describe('Is content of type HTML'),
      'cc?': type('string[]').describe('Array of target IDs to be added as CC.'),
      'bcc?': type('string[]').describe('Array of target IDs to be added as BCC.'),
      'scheduledAt?': type('string').describe(
        'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
      ),
      'attachments?': type('string[]').describe(
        'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
      ),
    })['~standard'],
  },
  response: { '~standard': MessageSchema['~standard'] },
})

export const postMessagingMessagesPushHandler = defineHandler({
  json: {
    '~standard': type({
      messageId: type('string').describe(
        "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      'title?': type('string').describe('Title for push notification.'),
      'body?': type('string').describe('Body for push notification.'),
      'topics?': type('string[]').describe('List of Topic IDs.'),
      'users?': type('string[]').describe('List of User IDs.'),
      'targets?': type('string[]').describe('List of Targets IDs.'),
      'data?': type({}).describe('Additional key-value pair data for push notification.'),
      'action?': type('string').describe('Action for push notification.'),
      'image?': type('string').describe(
        'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
      ),
      'icon?': type('string').describe(
        'Icon for push notification. Available only for Android and Web Platform.',
      ),
      'sound?': type('string').describe(
        'Sound for push notification. Available only for Android and iOS Platform.',
      ),
      'color?': type('string').describe(
        'Color for push notification. Available only for Android Platform.',
      ),
      'tag?': type('string').describe(
        'Tag for push notification. Available only for Android Platform.',
      ),
      'badge?': type('number.integer').describe(
        'Badge for push notification. Available only for iOS Platform.',
      ),
      'draft?': type('boolean').describe('Is message a draft'),
      'scheduledAt?': type('string').describe(
        'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
      ),
      'contentAvailable?': type('boolean').describe(
        'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
      ),
      'critical?': type('boolean').describe(
        'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
      ),
      'priority?': type("'normal' | 'high'").describe(
        'Set the notification priority. "normal" will consider device state and may not deliver notifications immediately. "high" will always attempt to immediately deliver the notification.',
      ),
    })['~standard'],
  },
  response: { '~standard': MessageSchema['~standard'] },
})

export const patchMessagingMessagesPushMessageIdHandler = defineHandler({
  param: { '~standard': type({ messageId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'topics?': type('string[]').describe('List of Topic IDs.'),
      'users?': type('string[]').describe('List of User IDs.'),
      'targets?': type('string[]').describe('List of Targets IDs.'),
      'title?': type('string').describe('Title for push notification.'),
      'body?': type('string').describe('Body for push notification.'),
      'data?': type({}).describe('Additional Data for push notification.'),
      'action?': type('string').describe('Action for push notification.'),
      'image?': type('string').describe(
        'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
      ),
      'icon?': type('string').describe(
        'Icon for push notification. Available only for Android and Web platforms.',
      ),
      'sound?': type('string').describe(
        'Sound for push notification. Available only for Android and iOS platforms.',
      ),
      'color?': type('string').describe(
        'Color for push notification. Available only for Android platforms.',
      ),
      'tag?': type('string').describe(
        'Tag for push notification. Available only for Android platforms.',
      ),
      'badge?': type('number.integer').describe(
        'Badge for push notification. Available only for iOS platforms.',
      ),
      'draft?': type('boolean').describe('Is message a draft'),
      'scheduledAt?': type('string').describe(
        'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
      ),
      'contentAvailable?': type('boolean').describe(
        'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
      ),
      'critical?': type('boolean').describe(
        'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
      ),
      'priority?': type("'normal' | 'high'").describe(
        'Set the notification priority. "normal" will consider device battery state and may send notifications later. "high" will always attempt to immediately deliver the notification.',
      ),
    })['~standard'],
  },
  response: { '~standard': MessageSchema['~standard'] },
})

export const postMessagingMessagesSmsHandler = defineHandler({
  json: {
    '~standard': type({
      messageId: type('string').describe(
        "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      content: type('string').describe('SMS Content.'),
      'topics?': type('string[]').describe('List of Topic IDs.'),
      'users?': type('string[]').describe('List of User IDs.'),
      'targets?': type('string[]').describe('List of Targets IDs.'),
      'draft?': type('boolean').describe('Is message a draft'),
      'scheduledAt?': type('string').describe(
        'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
      ),
    })['~standard'],
  },
  response: { '~standard': MessageSchema['~standard'] },
})

export const patchMessagingMessagesSmsMessageIdHandler = defineHandler({
  param: { '~standard': type({ messageId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'topics?': type('string[]').describe('List of Topic IDs.'),
      'users?': type('string[]').describe('List of User IDs.'),
      'targets?': type('string[]').describe('List of Targets IDs.'),
      'content?': type('string').describe('Email Content.'),
      'draft?': type('boolean').describe('Is message a draft'),
      'scheduledAt?': type('string').describe(
        'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
      ),
    })['~standard'],
  },
  response: { '~standard': MessageSchema['~standard'] },
})

export const getMessagingMessagesMessageIdHandler = defineHandler({
  param: { '~standard': type({ messageId: 'string' })['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const deleteMessagingMessagesMessageIdHandler = defineHandler({
  param: { '~standard': type({ messageId: 'string' })['~standard'] },
})

export const getMessagingMessagesMessageIdLogsHandler = defineHandler({
  param: { '~standard': type({ messageId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': LogListSchema['~standard'] },
})

export const getMessagingMessagesMessageIdTargetsHandler = defineHandler({
  param: { '~standard': type({ messageId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': TargetListSchema['~standard'] },
})

export const getMessagingProvidersHandler = defineHandler({
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProviderListSchema['~standard'] },
})

export const postMessagingProvidersApnsHandler = defineHandler({
  json: {
    '~standard': type({
      providerId: type('string').describe(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Provider name.'),
      'authKey?': type('string').describe('APNS authentication key.'),
      'authKeyId?': type('string').describe('APNS authentication key ID.'),
      'teamId?': type('string').describe('APNS team ID.'),
      'bundleId?': type('string').describe('APNS bundle ID.'),
      'sandbox?': type('boolean').describe('Use APNS sandbox environment.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
    })['~standard'],
  },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const patchMessagingProvidersApnsProviderIdHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe('Provider name.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
      'authKey?': type('string').describe('APNS authentication key.'),
      'authKeyId?': type('string').describe('APNS authentication key ID.'),
      'teamId?': type('string').describe('APNS team ID.'),
      'bundleId?': type('string').describe('APNS bundle ID.'),
      'sandbox?': type('boolean').describe('Use APNS sandbox environment.'),
    })['~standard'],
  },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const postMessagingProvidersFcmHandler = defineHandler({
  json: {
    '~standard': type({
      providerId: type('string').describe(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Provider name.'),
      'serviceAccountJSON?': type({}).describe('FCM service account JSON.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
    })['~standard'],
  },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const patchMessagingProvidersFcmProviderIdHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe('Provider name.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
      'serviceAccountJSON?': type({}).describe('FCM service account JSON.'),
    })['~standard'],
  },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const postMessagingProvidersMailgunHandler = defineHandler({
  json: {
    '~standard': type({
      providerId: type('string').describe(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Provider name.'),
      'apiKey?': type('string').describe('Mailgun API Key.'),
      'domain?': type('string').describe('Mailgun Domain.'),
      'isEuRegion?': type('boolean').describe('Set as EU region.'),
      'fromName?': type('string').describe('Sender Name.'),
      'fromEmail?': type('string').describe('Sender email address.'),
      'replyToName?': type('string').describe(
        'Name set in the reply to field for the mail. Default value is sender name. Reply to name must have reply to email as well.',
      ),
      'replyToEmail?': type('string').describe(
        'Email set in the reply to field for the mail. Default value is sender email. Reply to email must have reply to name as well.',
      ),
      'enabled?': type('boolean').describe('Set as enabled.'),
    })['~standard'],
  },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const patchMessagingProvidersMailgunProviderIdHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe('Provider name.'),
      'apiKey?': type('string').describe('Mailgun API Key.'),
      'domain?': type('string').describe('Mailgun Domain.'),
      'isEuRegion?': type('boolean').describe('Set as EU region.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
      'fromName?': type('string').describe('Sender Name.'),
      'fromEmail?': type('string').describe('Sender email address.'),
      'replyToName?': type('string').describe(
        'Name set in the reply to field for the mail. Default value is sender name.',
      ),
      'replyToEmail?': type('string').describe(
        'Email set in the reply to field for the mail. Default value is sender email.',
      ),
    })['~standard'],
  },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const postMessagingProvidersMsg91Handler = defineHandler({
  json: {
    '~standard': type({
      providerId: type('string').describe(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Provider name.'),
      'templateId?': type('string').describe('Msg91 template ID'),
      'senderId?': type('string').describe('Msg91 sender ID.'),
      'authKey?': type('string').describe('Msg91 auth key.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
    })['~standard'],
  },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const patchMessagingProvidersMsg91ProviderIdHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe('Provider name.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
      'templateId?': type('string').describe('Msg91 template ID.'),
      'senderId?': type('string').describe('Msg91 sender ID.'),
      'authKey?': type('string').describe('Msg91 auth key.'),
    })['~standard'],
  },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const postMessagingProvidersSendgridHandler = defineHandler({
  json: {
    '~standard': type({
      providerId: type('string').describe(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Provider name.'),
      'apiKey?': type('string').describe('Sendgrid API key.'),
      'fromName?': type('string').describe('Sender Name.'),
      'fromEmail?': type('string').describe('Sender email address.'),
      'replyToName?': type('string').describe(
        'Name set in the reply to field for the mail. Default value is sender name.',
      ),
      'replyToEmail?': type('string').describe(
        'Email set in the reply to field for the mail. Default value is sender email.',
      ),
      'enabled?': type('boolean').describe('Set as enabled.'),
    })['~standard'],
  },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const patchMessagingProvidersSendgridProviderIdHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe('Provider name.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
      'apiKey?': type('string').describe('Sendgrid API key.'),
      'fromName?': type('string').describe('Sender Name.'),
      'fromEmail?': type('string').describe('Sender email address.'),
      'replyToName?': type('string').describe(
        'Name set in the Reply To field for the mail. Default value is Sender Name.',
      ),
      'replyToEmail?': type('string').describe(
        'Email set in the Reply To field for the mail. Default value is Sender Email.',
      ),
    })['~standard'],
  },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const postMessagingProvidersSmtpHandler = defineHandler({
  json: {
    '~standard': type({
      providerId: type('string').describe(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Provider name.'),
      host: type('string').describe(
        'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
      ),
      'port?': type('number.integer').describe('The default SMTP server port.'),
      'username?': type('string').describe('Authentication username.'),
      'password?': type('string').describe('Authentication password.'),
      'encryption?': type("'none' | 'ssl' | 'tls'").describe(
        "Encryption type. Can be omitted, 'ssl', or 'tls'",
      ),
      'autoTLS?': type('boolean').describe('Enable SMTP AutoTLS feature.'),
      'mailer?': type('string').describe('The value to use for the X-Mailer header.'),
      'fromName?': type('string').describe('Sender Name.'),
      'fromEmail?': type('string').describe('Sender email address.'),
      'replyToName?': type('string').describe(
        'Name set in the reply to field for the mail. Default value is sender name.',
      ),
      'replyToEmail?': type('string').describe(
        'Email set in the reply to field for the mail. Default value is sender email.',
      ),
      'enabled?': type('boolean').describe('Set as enabled.'),
    })['~standard'],
  },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const patchMessagingProvidersSmtpProviderIdHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe('Provider name.'),
      'host?': type('string').describe(
        'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
      ),
      'port?': type('number.integer').describe('SMTP port.'),
      'username?': type('string').describe('Authentication username.'),
      'password?': type('string').describe('Authentication password.'),
      'encryption?': type("'none' | 'ssl' | 'tls'").describe(
        "Encryption type. Can be 'ssl' or 'tls'",
      ),
      'autoTLS?': type('boolean').describe('Enable SMTP AutoTLS feature.'),
      'mailer?': type('string').describe('The value to use for the X-Mailer header.'),
      'fromName?': type('string').describe('Sender Name.'),
      'fromEmail?': type('string').describe('Sender email address.'),
      'replyToName?': type('string').describe(
        'Name set in the Reply To field for the mail. Default value is Sender Name.',
      ),
      'replyToEmail?': type('string').describe(
        'Email set in the Reply To field for the mail. Default value is Sender Email.',
      ),
      'enabled?': type('boolean').describe('Set as enabled.'),
    })['~standard'],
  },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const postMessagingProvidersTelesignHandler = defineHandler({
  json: {
    '~standard': type({
      providerId: type('string').describe(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Provider name.'),
      'from?': type('string').describe(
        "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      ),
      'customerId?': type('string').describe('Telesign customer ID.'),
      'apiKey?': type('string').describe('Telesign API key.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
    })['~standard'],
  },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const patchMessagingProvidersTelesignProviderIdHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe('Provider name.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
      'customerId?': type('string').describe('Telesign customer ID.'),
      'apiKey?': type('string').describe('Telesign API key.'),
      'from?': type('string').describe('Sender number.'),
    })['~standard'],
  },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const postMessagingProvidersTextmagicHandler = defineHandler({
  json: {
    '~standard': type({
      providerId: type('string').describe(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Provider name.'),
      'from?': type('string').describe(
        "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      ),
      'username?': type('string').describe('Textmagic username.'),
      'apiKey?': type('string').describe('Textmagic apiKey.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
    })['~standard'],
  },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const patchMessagingProvidersTextmagicProviderIdHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe('Provider name.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
      'username?': type('string').describe('Textmagic username.'),
      'apiKey?': type('string').describe('Textmagic apiKey.'),
      'from?': type('string').describe('Sender number.'),
    })['~standard'],
  },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const postMessagingProvidersTwilioHandler = defineHandler({
  json: {
    '~standard': type({
      providerId: type('string').describe(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Provider name.'),
      'from?': type('string').describe(
        "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      ),
      'accountSid?': type('string').describe('Twilio account secret ID.'),
      'authToken?': type('string').describe('Twilio authentication token.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
    })['~standard'],
  },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const patchMessagingProvidersTwilioProviderIdHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe('Provider name.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
      'accountSid?': type('string').describe('Twilio account secret ID.'),
      'authToken?': type('string').describe('Twilio authentication token.'),
      'from?': type('string').describe('Sender number.'),
    })['~standard'],
  },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const postMessagingProvidersVonageHandler = defineHandler({
  json: {
    '~standard': type({
      providerId: type('string').describe(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Provider name.'),
      'from?': type('string').describe(
        "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      ),
      'apiKey?': type('string').describe('Vonage API key.'),
      'apiSecret?': type('string').describe('Vonage API secret.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
    })['~standard'],
  },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const patchMessagingProvidersVonageProviderIdHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe('Provider name.'),
      'enabled?': type('boolean').describe('Set as enabled.'),
      'apiKey?': type('string').describe('Vonage API key.'),
      'apiSecret?': type('string').describe('Vonage API secret.'),
      'from?': type('string').describe('Sender number.'),
    })['~standard'],
  },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const getMessagingProvidersProviderIdHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string' })['~standard'] },
  response: { '~standard': ProviderSchema['~standard'] },
})

export const deleteMessagingProvidersProviderIdHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string' })['~standard'] },
})

export const getMessagingProvidersProviderIdLogsHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': LogListSchema['~standard'] },
})

export const getMessagingSubscribersSubscriberIdLogsHandler = defineHandler({
  param: { '~standard': type({ subscriberId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': LogListSchema['~standard'] },
})

export const getMessagingTopicsHandler = defineHandler({
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': TopicListSchema['~standard'] },
})

export const postMessagingTopicsHandler = defineHandler({
  json: {
    '~standard': type({
      topicId: type('string').describe('Topic ID. Choose a custom Topic ID or a new Topic ID.'),
      name: type('string').describe('Topic Name.'),
      'subscribe?': type('string[]').describe(
        'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
      ),
    })['~standard'],
  },
  response: { '~standard': TopicSchema['~standard'] },
})

export const getMessagingTopicsTopicIdHandler = defineHandler({
  param: { '~standard': type({ topicId: 'string' })['~standard'] },
  response: { '~standard': TopicSchema['~standard'] },
})

export const deleteMessagingTopicsTopicIdHandler = defineHandler({
  param: { '~standard': type({ topicId: 'string' })['~standard'] },
})

export const patchMessagingTopicsTopicIdHandler = defineHandler({
  param: { '~standard': type({ topicId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe('Topic Name.'),
      'subscribe?': type('string[]').describe(
        'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
      ),
    })['~standard'],
  },
  response: { '~standard': TopicSchema['~standard'] },
})

export const getMessagingTopicsTopicIdLogsHandler = defineHandler({
  param: { '~standard': type({ topicId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': LogListSchema['~standard'] },
})

export const getMessagingTopicsTopicIdSubscribersHandler = defineHandler({
  param: { '~standard': type({ topicId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': SubscriberListSchema['~standard'] },
})

export const postMessagingTopicsTopicIdSubscribersHandler = defineHandler({
  param: { '~standard': type({ topicId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      subscriberId: type('string').describe(
        'Subscriber ID. Choose a custom Subscriber ID or a new Subscriber ID.',
      ),
      targetId: type('string').describe(
        'Target ID. The target ID to link to the specified Topic ID.',
      ),
    })['~standard'],
  },
  response: { '~standard': SubscriberSchema['~standard'] },
})

export const getMessagingTopicsTopicIdSubscribersSubscriberIdHandler = defineHandler({
  param: { '~standard': type({ topicId: 'string', subscriberId: 'string' })['~standard'] },
  response: { '~standard': SubscriberSchema['~standard'] },
})

export const deleteMessagingTopicsTopicIdSubscribersSubscriberIdHandler = defineHandler({
  param: { '~standard': type({ topicId: 'string', subscriberId: 'string' })['~standard'] },
})

export const getSitesHandler = defineHandler({
  query: { '~standard': type({ 'queries?': 'string', 'search?': 'string' })['~standard'] },
  response: { '~standard': SiteListSchema['~standard'] },
})

export const postSitesHandler = defineHandler({
  json: {
    '~standard': type({
      siteId: type('string').describe(
        "Site ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Site name. Max length: 128 chars.'),
      framework: type(
        "'analog' | 'angular' | 'nextjs' | 'react' | 'nuxt' | 'vue' | 'sveltekit' | 'astro' | 'remix' | 'lynx' | 'flutter' | 'react-native' | 'vite' | 'other'",
      ).describe('Sites framework.'),
      'enabled?': type('boolean').describe(
        "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
      ),
      'logging?': type('boolean').describe(
        'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
      ),
      'timeout?': type('number.integer').describe('Maximum request time in seconds.'),
      'installCommand?': type('string').describe('Install Command.'),
      'buildCommand?': type('string').describe('Build Command.'),
      'outputDirectory?': type('string').describe('Output Directory for site.'),
      buildRuntime: type
        .enumerated(
          'node-14.5',
          'node-16.0',
          'node-18.0',
          'node-19.0',
          'node-20.0',
          'node-21.0',
          'node-22',
          'php-8.0',
          'php-8.1',
          'php-8.2',
          'php-8.3',
          'ruby-3.0',
          'ruby-3.1',
          'ruby-3.2',
          'ruby-3.3',
          'python-3.8',
          'python-3.9',
          'python-3.10',
          'python-3.11',
          'python-3.12',
          'python-ml-3.11',
          'python-ml-3.12',
          'deno-1.21',
          'deno-1.24',
          'deno-1.35',
          'deno-1.40',
          'deno-1.46',
          'deno-2.0',
          'dart-2.15',
          'dart-2.16',
          'dart-2.17',
          'dart-2.18',
          'dart-2.19',
          'dart-3.0',
          'dart-3.1',
          'dart-3.3',
          'dart-3.5',
          'dart-3.8',
          'dotnet-6.0',
          'dotnet-7.0',
          'dotnet-8.0',
          'java-8.0',
          'java-11.0',
          'java-17.0',
          'java-18.0',
          'java-21.0',
          'java-22',
          'swift-5.5',
          'swift-5.8',
          'swift-5.9',
          'swift-5.10',
          'kotlin-1.6',
          'kotlin-1.8',
          'kotlin-1.9',
          'kotlin-2.0',
          'cpp-17',
          'cpp-20',
          'bun-1.0',
          'bun-1.1',
          'go-1.23',
          'static-1',
          'flutter-3.24',
          'flutter-3.27',
          'flutter-3.29',
          'flutter-3.32',
        )
        .describe('Runtime to use during build step.'),
      'adapter?': type("'static' | 'ssr'").describe(
        'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
      ),
      'installationId?': type('string').describe(
        'Appwrite Installation ID for VCS (Version Control System) deployment.',
      ),
      'fallbackFile?': type('string').describe('Fallback file for single page application sites.'),
      'providerRepositoryId?': type('string').describe(
        'Repository ID of the repo linked to the site.',
      ),
      'providerBranch?': type('string').describe(
        'Production branch for the repo linked to the site.',
      ),
      'providerSilentMode?': type('boolean').describe(
        'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
      ),
      'providerRootDirectory?': type('string').describe('Path to site code in the linked repo.'),
      'specification?': type('string').describe('Framework specification for the site and builds.'),
    })['~standard'],
  },
  response: { '~standard': SiteSchema['~standard'] },
})

export const getSitesFrameworksHandler = defineHandler({
  response: { '~standard': FrameworkListSchema['~standard'] },
})

export const getSitesSpecificationsHandler = defineHandler({
  response: { '~standard': SpecificationListSchema['~standard'] },
})

export const getSitesSiteIdHandler = defineHandler({
  param: { '~standard': type({ siteId: 'string' })['~standard'] },
  response: { '~standard': SiteSchema['~standard'] },
})

export const putSitesSiteIdHandler = defineHandler({
  param: { '~standard': type({ siteId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('Site name. Max length: 128 chars.'),
      framework: type(
        "'analog' | 'angular' | 'nextjs' | 'react' | 'nuxt' | 'vue' | 'sveltekit' | 'astro' | 'remix' | 'lynx' | 'flutter' | 'react-native' | 'vite' | 'other'",
      ).describe('Sites framework.'),
      'enabled?': type('boolean').describe(
        "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
      ),
      'logging?': type('boolean').describe(
        'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
      ),
      'timeout?': type('number.integer').describe('Maximum request time in seconds.'),
      'installCommand?': type('string').describe('Install Command.'),
      'buildCommand?': type('string').describe('Build Command.'),
      'outputDirectory?': type('string').describe('Output Directory for site.'),
      'buildRuntime?': type
        .enumerated(
          'node-14.5',
          'node-16.0',
          'node-18.0',
          'node-19.0',
          'node-20.0',
          'node-21.0',
          'node-22',
          'php-8.0',
          'php-8.1',
          'php-8.2',
          'php-8.3',
          'ruby-3.0',
          'ruby-3.1',
          'ruby-3.2',
          'ruby-3.3',
          'python-3.8',
          'python-3.9',
          'python-3.10',
          'python-3.11',
          'python-3.12',
          'python-ml-3.11',
          'python-ml-3.12',
          'deno-1.21',
          'deno-1.24',
          'deno-1.35',
          'deno-1.40',
          'deno-1.46',
          'deno-2.0',
          'dart-2.15',
          'dart-2.16',
          'dart-2.17',
          'dart-2.18',
          'dart-2.19',
          'dart-3.0',
          'dart-3.1',
          'dart-3.3',
          'dart-3.5',
          'dart-3.8',
          'dotnet-6.0',
          'dotnet-7.0',
          'dotnet-8.0',
          'java-8.0',
          'java-11.0',
          'java-17.0',
          'java-18.0',
          'java-21.0',
          'java-22',
          'swift-5.5',
          'swift-5.8',
          'swift-5.9',
          'swift-5.10',
          'kotlin-1.6',
          'kotlin-1.8',
          'kotlin-1.9',
          'kotlin-2.0',
          'cpp-17',
          'cpp-20',
          'bun-1.0',
          'bun-1.1',
          'go-1.23',
          'static-1',
          'flutter-3.24',
          'flutter-3.27',
          'flutter-3.29',
          'flutter-3.32',
        )
        .describe('Runtime to use during build step.'),
      'adapter?': type("'static' | 'ssr'").describe(
        'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
      ),
      'fallbackFile?': type('string').describe('Fallback file for single page application sites.'),
      'installationId?': type('string').describe(
        'Appwrite Installation ID for VCS (Version Control System) deployment.',
      ),
      'providerRepositoryId?': type('string').describe(
        'Repository ID of the repo linked to the site.',
      ),
      'providerBranch?': type('string').describe(
        'Production branch for the repo linked to the site.',
      ),
      'providerSilentMode?': type('boolean').describe(
        'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
      ),
      'providerRootDirectory?': type('string').describe('Path to site code in the linked repo.'),
      'specification?': type('string').describe('Framework specification for the site and builds.'),
    })['~standard'],
  },
  response: { '~standard': SiteSchema['~standard'] },
})

export const deleteSitesSiteIdHandler = defineHandler({
  param: { '~standard': type({ siteId: 'string' })['~standard'] },
})

export const patchSitesSiteIdDeploymentHandler = defineHandler({
  param: { '~standard': type({ siteId: 'string' })['~standard'] },
  json: {
    '~standard': type({ deploymentId: type('string').describe('Deployment ID.') })['~standard'],
  },
  response: { '~standard': SiteSchema['~standard'] },
})

export const getSitesSiteIdDeploymentsHandler = defineHandler({
  param: { '~standard': type({ siteId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeploymentListSchema['~standard'] },
})

export const postSitesSiteIdDeploymentsHandler = defineHandler({
  param: { '~standard': type({ siteId: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'installCommand?': type('string').describe('Install Commands.'),
      'buildCommand?': type('string').describe('Build Commands.'),
      'outputDirectory?': type('string').describe('Output Directory.'),
      code: type('string').describe(
        'Gzip file with your code package. When used with the Appwrite CLI, pass the path to your code directory, and the CLI will automatically package your code. Use a path that is within the current directory.',
      ),
      activate: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Automatically activate the deployment when it is finished building.'),
    })['~standard'],
  },
  response: { '~standard': DeploymentSchema['~standard'] },
})

export const postSitesSiteIdDeploymentsDuplicateHandler = defineHandler({
  param: { '~standard': type({ siteId: 'string' })['~standard'] },
  json: {
    '~standard': type({ deploymentId: type('string').describe('Deployment ID.') })['~standard'],
  },
  response: { '~standard': DeploymentSchema['~standard'] },
})

export const postSitesSiteIdDeploymentsTemplateHandler = defineHandler({
  param: { '~standard': type({ siteId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      repository: type('string').describe('Repository name of the template.'),
      owner: type('string').describe('The name of the owner of the template.'),
      rootDirectory: type('string').describe('Path to site code in the template repo.'),
      version: type('string').describe('Version (tag) for the repo linked to the site template.'),
      'activate?': type('boolean').describe(
        'Automatically activate the deployment when it is finished building.',
      ),
    })['~standard'],
  },
  response: { '~standard': DeploymentSchema['~standard'] },
})

export const postSitesSiteIdDeploymentsVcsHandler = defineHandler({
  param: { '~standard': type({ siteId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      type: type("'branch' | 'commit' | 'tag'").describe(
        'Type of reference passed. Allowed values are: branch, commit',
      ),
      reference: type('string').describe(
        'VCS reference to create deployment from. Depending on type this can be: branch name, commit hash',
      ),
      'activate?': type('boolean').describe(
        'Automatically activate the deployment when it is finished building.',
      ),
    })['~standard'],
  },
  response: { '~standard': DeploymentSchema['~standard'] },
})

export const getSitesSiteIdDeploymentsDeploymentIdHandler = defineHandler({
  param: { '~standard': type({ siteId: 'string', deploymentId: 'string' })['~standard'] },
  response: { '~standard': DeploymentSchema['~standard'] },
})

export const deleteSitesSiteIdDeploymentsDeploymentIdHandler = defineHandler({
  param: { '~standard': type({ siteId: 'string', deploymentId: 'string' })['~standard'] },
})

export const getSitesSiteIdDeploymentsDeploymentIdDownloadHandler = defineHandler({
  param: { '~standard': type({ siteId: 'string', deploymentId: 'string' })['~standard'] },
  query: { '~standard': type({ 'type?': "'source' | 'output'" })['~standard'] },
})

export const patchSitesSiteIdDeploymentsDeploymentIdStatusHandler = defineHandler({
  param: { '~standard': type({ siteId: 'string', deploymentId: 'string' })['~standard'] },
  response: { '~standard': DeploymentSchema['~standard'] },
})

export const getSitesSiteIdLogsHandler = defineHandler({
  param: { '~standard': type({ siteId: 'string' })['~standard'] },
  query: { '~standard': type({ 'queries?': 'string' })['~standard'] },
  response: { '~standard': ExecutionListSchema['~standard'] },
})

export const getSitesSiteIdLogsLogIdHandler = defineHandler({
  param: { '~standard': type({ siteId: 'string', logId: 'string' })['~standard'] },
  response: { '~standard': ExecutionSchema['~standard'] },
})

export const deleteSitesSiteIdLogsLogIdHandler = defineHandler({
  param: { '~standard': type({ siteId: 'string', logId: 'string' })['~standard'] },
})

export const getSitesSiteIdVariablesHandler = defineHandler({
  param: { '~standard': type({ siteId: 'string' })['~standard'] },
  response: { '~standard': VariableListSchema['~standard'] },
})

export const postSitesSiteIdVariablesHandler = defineHandler({
  param: { '~standard': type({ siteId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      key: type('string').describe('Variable key. Max length: 255 chars.'),
      value: type('string').describe('Variable value. Max length: 8192 chars.'),
      'secret?': type('boolean').describe(
        'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
      ),
    })['~standard'],
  },
  response: { '~standard': VariableSchema['~standard'] },
})

export const getSitesSiteIdVariablesVariableIdHandler = defineHandler({
  param: { '~standard': type({ siteId: 'string', variableId: 'string' })['~standard'] },
  response: { '~standard': VariableSchema['~standard'] },
})

export const putSitesSiteIdVariablesVariableIdHandler = defineHandler({
  param: { '~standard': type({ siteId: 'string', variableId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      key: type('string').describe('Variable key. Max length: 255 chars.'),
      'value?': type('string').describe('Variable value. Max length: 8192 chars.'),
      'secret?': type('boolean').describe(
        'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
      ),
    })['~standard'],
  },
  response: { '~standard': VariableSchema['~standard'] },
})

export const deleteSitesSiteIdVariablesVariableIdHandler = defineHandler({
  param: { '~standard': type({ siteId: 'string', variableId: 'string' })['~standard'] },
})

export const getStorageBucketsHandler = defineHandler({
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': BucketListSchema['~standard'] },
})

export const postStorageBucketsHandler = defineHandler({
  json: {
    '~standard': type({
      bucketId: type('string').describe(
        "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Bucket name'),
      'permissions?': type('string[]').describe(
        'An array of permission strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
      'fileSecurity?': type('boolean').describe(
        'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
      'enabled?': type('boolean').describe(
        "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
      ),
      'maximumFileSize?': type('number.integer').describe(
        'Maximum file size allowed in bytes. Maximum allowed value is 30MB.',
      ),
      'allowedFileExtensions?': type('string[]').describe(
        'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
      ),
      'compression?': type("'none' | 'gzip' | 'zstd'").describe(
        "Compression algorithm choosen for compression. Can be one of none,  [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
      ),
      'encryption?': type('boolean').describe(
        "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
      ),
      'antivirus?': type('boolean').describe(
        "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
      ),
    })['~standard'],
  },
  response: { '~standard': BucketSchema['~standard'] },
})

export const getStorageBucketsBucketIdHandler = defineHandler({
  param: { '~standard': type({ bucketId: 'string' })['~standard'] },
  response: { '~standard': BucketSchema['~standard'] },
})

export const putStorageBucketsBucketIdHandler = defineHandler({
  param: { '~standard': type({ bucketId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('Bucket name'),
      'permissions?': type('string[]').describe(
        'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
      'fileSecurity?': type('boolean').describe(
        'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
      'enabled?': type('boolean').describe(
        "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
      ),
      'maximumFileSize?': type('number.integer').describe(
        'Maximum file size allowed in bytes. Maximum allowed value is 30MB.',
      ),
      'allowedFileExtensions?': type('string[]').describe(
        'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
      ),
      'compression?': type("'none' | 'gzip' | 'zstd'").describe(
        "Compression algorithm choosen for compression. Can be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
      ),
      'encryption?': type('boolean').describe(
        "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
      ),
      'antivirus?': type('boolean').describe(
        "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
      ),
    })['~standard'],
  },
  response: { '~standard': BucketSchema['~standard'] },
})

export const deleteStorageBucketsBucketIdHandler = defineHandler({
  param: { '~standard': type({ bucketId: 'string' })['~standard'] },
})

export const getStorageBucketsBucketIdFilesHandler = defineHandler({
  param: { '~standard': type({ bucketId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': FileListSchema['~standard'] },
})

export const postStorageBucketsBucketIdFilesHandler = defineHandler({
  param: { '~standard': type({ bucketId: 'string' })['~standard'] },
  form: {
    '~standard': type({
      fileId: type('string').describe(
        "File ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      file: type('string').describe(
        'Binary file. Appwrite SDKs provide helpers to handle file input. [Learn about file input](https://appwrite.io/docs/products/storage/upload-download#input-file).',
      ),
      'permissions?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'An array of permission strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
    })['~standard'],
  },
  response: { '~standard': FileSchema['~standard'] },
})

export const getStorageBucketsBucketIdFilesFileIdHandler = defineHandler({
  param: { '~standard': type({ bucketId: 'string', fileId: 'string' })['~standard'] },
  response: { '~standard': FileSchema['~standard'] },
})

export const putStorageBucketsBucketIdFilesFileIdHandler = defineHandler({
  param: { '~standard': type({ bucketId: 'string', fileId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe('Name of the file'),
      'permissions?': type('string[]').describe(
        'An array of permission string. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
    })['~standard'],
  },
  response: { '~standard': FileSchema['~standard'] },
})

export const deleteStorageBucketsBucketIdFilesFileIdHandler = defineHandler({
  param: { '~standard': type({ bucketId: 'string', fileId: 'string' })['~standard'] },
})

export const getStorageBucketsBucketIdFilesFileIdDownloadHandler = defineHandler({
  param: { '~standard': type({ bucketId: 'string', fileId: 'string' })['~standard'] },
  query: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const getStorageBucketsBucketIdFilesFileIdPreviewHandler = defineHandler({
  param: { '~standard': type({ bucketId: 'string', fileId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'gravity?':
        "'center' | 'top-left' | 'top' | 'top-right' | 'left' | 'right' | 'bottom-left' | 'bottom' | 'bottom-right'",
      'quality?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'borderWidth?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'borderColor?': 'string',
      'borderRadius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'opacity?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'rotation?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'background?': 'string',
      'output?': "'jpg' | 'jpeg' | 'png' | 'webp' | 'heic' | 'avif' | 'gif'",
      'token?': 'string',
    })['~standard'],
  },
})

export const getStorageBucketsBucketIdFilesFileIdViewHandler = defineHandler({
  param: { '~standard': type({ bucketId: 'string', fileId: 'string' })['~standard'] },
  query: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const getTeamsHandler = defineHandler({
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': TeamListSchema['~standard'] },
})

export const postTeamsHandler = defineHandler({
  json: {
    '~standard': type({
      teamId: type('string').describe(
        "Team ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Team name. Max length: 128 chars.'),
      'roles?': type('string[]').describe(
        'Array of strings. Use this param to set the roles in the team for the user who created it. The default role is **owner**. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
      ),
    })['~standard'],
  },
  response: { '~standard': TeamSchema['~standard'] },
})

export const getTeamsTeamIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  response: { '~standard': TeamSchema['~standard'] },
})

export const putTeamsTeamIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  json: {
    '~standard': type({ name: type('string').describe('New team name. Max length: 128 chars.') })[
      '~standard'
    ],
  },
  response: { '~standard': TeamSchema['~standard'] },
})

export const deleteTeamsTeamIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
})

export const getTeamsTeamIdMembershipsHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': MembershipListSchema['~standard'] },
})

export const postTeamsTeamIdMembershipsHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'email?': type('string').describe('Email of the new team member.'),
      'userId?': type('string').describe('ID of the user to be added to a team.'),
      'phone?': type('string').describe(
        "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      ),
      roles: type('string[]').describe(
        'Array of strings. Use this param to set the user roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
      ),
      'url?': type('string').describe(
        'URL to redirect the user back to your app from the invitation email. This parameter is not required when an API key is supplied. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
      ),
      'name?': type('string').describe('Name of the new team member. Max length: 128 chars.'),
    })['~standard'],
  },
  response: { '~standard': MembershipSchema['~standard'] },
})

export const getTeamsTeamIdMembershipsMembershipIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string', membershipId: 'string' })['~standard'] },
  response: { '~standard': MembershipSchema['~standard'] },
})

export const deleteTeamsTeamIdMembershipsMembershipIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string', membershipId: 'string' })['~standard'] },
})

export const patchTeamsTeamIdMembershipsMembershipIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string', membershipId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      roles: type('string[]').describe(
        "An array of strings. Use this param to set the user's roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.",
      ),
    })['~standard'],
  },
  response: { '~standard': MembershipSchema['~standard'] },
})

export const patchTeamsTeamIdMembershipsMembershipIdStatusHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string', membershipId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      userId: type('string').describe('User ID.'),
      secret: type('string').describe('Secret key.'),
    })['~standard'],
  },
  response: { '~standard': MembershipSchema['~standard'] },
})

export const getTeamsTeamIdPrefsHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  response: { '~standard': PreferencesSchema['~standard'] },
})

export const putTeamsTeamIdPrefsHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  json: {
    '~standard': type({ prefs: type({}).describe('Prefs key-value JSON object.') })['~standard'],
  },
  response: { '~standard': PreferencesSchema['~standard'] },
})

export const getTokensBucketsBucketIdFilesFileIdHandler = defineHandler({
  param: { '~standard': type({ bucketId: 'string', fileId: 'string' })['~standard'] },
  query: { '~standard': type({ 'queries?': 'string' })['~standard'] },
  response: { '~standard': ResourceTokenListSchema['~standard'] },
})

export const postTokensBucketsBucketIdFilesFileIdHandler = defineHandler({
  param: { '~standard': type({ bucketId: 'string', fileId: 'string' })['~standard'] },
  json: {
    '~standard': type({ 'expire?': type('string').describe('Token expiry date') })['~standard'],
  },
  response: { '~standard': ResourceTokenSchema['~standard'] },
})

export const getTokensTokenIdHandler = defineHandler({
  param: { '~standard': type({ tokenId: 'string' })['~standard'] },
  response: { '~standard': ResourceTokenSchema['~standard'] },
})

export const deleteTokensTokenIdHandler = defineHandler({
  param: { '~standard': type({ tokenId: 'string' })['~standard'] },
})

export const patchTokensTokenIdHandler = defineHandler({
  param: { '~standard': type({ tokenId: 'string' })['~standard'] },
  json: {
    '~standard': type({ 'expire?': type('string').describe('File token expiry date') })[
      '~standard'
    ],
  },
  response: { '~standard': ResourceTokenSchema['~standard'] },
})

export const getUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserListSchema['~standard'] },
})

export const postUsersHandler = defineHandler({
  json: {
    '~standard': type({
      userId: type('string').describe(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      'email?': type('string').describe('User email.'),
      'phone?': type('string').describe(
        "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      ),
      'password?': type('string').describe('Plain text user password. Must be at least 8 chars.'),
      'name?': type('string').describe('User name. Max length: 128 chars.'),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const postUsersArgon2Handler = defineHandler({
  json: {
    '~standard': type({
      userId: type('string').describe(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      email: type('string').describe('User email.'),
      password: type('string').describe('User password hashed using Argon2.'),
      'name?': type('string').describe('User name. Max length: 128 chars.'),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const postUsersBcryptHandler = defineHandler({
  json: {
    '~standard': type({
      userId: type('string').describe(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      email: type('string').describe('User email.'),
      password: type('string').describe('User password hashed using Bcrypt.'),
      'name?': type('string').describe('User name. Max length: 128 chars.'),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const getUsersIdentitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': IdentityListSchema['~standard'] },
})

export const deleteUsersIdentitiesIdentityIdHandler = defineHandler({
  param: { '~standard': type({ identityId: 'string' })['~standard'] },
})

export const postUsersMd5Handler = defineHandler({
  json: {
    '~standard': type({
      userId: type('string').describe(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      email: type('string').describe('User email.'),
      password: type('string').describe('User password hashed using MD5.'),
      'name?': type('string').describe('User name. Max length: 128 chars.'),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const postUsersPhpassHandler = defineHandler({
  json: {
    '~standard': type({
      userId: type('string').describe(
        "User ID. Choose a custom ID or pass the string `ID.unique()`to auto generate it. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      email: type('string').describe('User email.'),
      password: type('string').describe('User password hashed using PHPass.'),
      'name?': type('string').describe('User name. Max length: 128 chars.'),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const postUsersScryptHandler = defineHandler({
  json: {
    '~standard': type({
      userId: type('string').describe(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      email: type('string').describe('User email.'),
      password: type('string').describe('User password hashed using Scrypt.'),
      passwordSalt: type('string').describe('Optional salt used to hash password.'),
      passwordCpu: type('number.integer').describe('Optional CPU cost used to hash password.'),
      passwordMemory: type('number.integer').describe(
        'Optional memory cost used to hash password.',
      ),
      passwordParallel: type('number.integer').describe(
        'Optional parallelization cost used to hash password.',
      ),
      passwordLength: type('number.integer').describe(
        'Optional hash length used to hash password.',
      ),
      'name?': type('string').describe('User name. Max length: 128 chars.'),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const postUsersScryptModifiedHandler = defineHandler({
  json: {
    '~standard': type({
      userId: type('string').describe(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      email: type('string').describe('User email.'),
      password: type('string').describe('User password hashed using Scrypt Modified.'),
      passwordSalt: type('string').describe('Salt used to hash password.'),
      passwordSaltSeparator: type('string').describe('Salt separator used to hash password.'),
      passwordSignerKey: type('string').describe('Signer key used to hash password.'),
      'name?': type('string').describe('User name. Max length: 128 chars.'),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const postUsersShaHandler = defineHandler({
  json: {
    '~standard': type({
      userId: type('string').describe(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      email: type('string').describe('User email.'),
      password: type('string').describe('User password hashed using SHA.'),
      'passwordVersion?': type(
        "'sha1' | 'sha224' | 'sha256' | 'sha384' | 'sha512/224' | 'sha512/256' | 'sha512' | 'sha3-224' | 'sha3-256' | 'sha3-384' | 'sha3-512'",
      ).describe(
        "Optional SHA version used to hash password. Allowed values are: 'sha1', 'sha224', 'sha256', 'sha384', 'sha512/224', 'sha512/256', 'sha512', 'sha3-224', 'sha3-256', 'sha3-384', 'sha3-512'",
      ),
      'name?': type('string').describe('User name. Max length: 128 chars.'),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const getUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const deleteUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
})

export const patchUsersUserIdEmailHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: { '~standard': type({ email: type('string').describe('User email.') })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const postUsersUserIdJwtsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'sessionId?': type('string').describe(
        "Session ID. Use the string 'recent' to use the most recent session. Defaults to the most recent session.",
      ),
      'duration?': type('number.integer').describe(
        'Time in seconds before JWT expires. Default duration is 900 seconds, and maximum is 3600 seconds.',
      ),
    })['~standard'],
  },
  response: { '~standard': JwtSchema['~standard'] },
})

export const putUsersUserIdLabelsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      labels: type('string[]').describe(
        'Array of user labels. Replaces the previous labels. Maximum of 1000 labels are allowed, each up to 36 alphanumeric characters long.',
      ),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const getUsersUserIdLogsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': LogListSchema['~standard'] },
})

export const getUsersUserIdMembershipsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': MembershipListSchema['~standard'] },
})

export const patchUsersUserIdMfaHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: {
    '~standard': type({ mfa: type('boolean').describe('Enable or disable MFA.') })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const deleteUsersUserIdMfaAuthenticatorsTypeHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', type: "'totp'" })['~standard'] },
})

export const getUsersUserIdMfaFactorsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': MfaFactorsSchema['~standard'] },
})

export const getUsersUserIdMfaRecoveryCodesHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': MfaRecoveryCodesSchema['~standard'] },
})

export const putUsersUserIdMfaRecoveryCodesHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': MfaRecoveryCodesSchema['~standard'] },
})

export const patchUsersUserIdMfaRecoveryCodesHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': MfaRecoveryCodesSchema['~standard'] },
})

export const patchUsersUserIdNameHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: {
    '~standard': type({ name: type('string').describe('User name. Max length: 128 chars.') })[
      '~standard'
    ],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const patchUsersUserIdPasswordHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      password: type('string').describe('New user password. Must be at least 8 chars.'),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const patchUsersUserIdPhoneHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: {
    '~standard': type({ number: type('string').describe('User phone number.') })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const getUsersUserIdPrefsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': PreferencesSchema['~standard'] },
})

export const patchUsersUserIdPrefsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: {
    '~standard': type({ prefs: type({}).describe('Prefs key-value JSON object.') })['~standard'],
  },
  response: { '~standard': PreferencesSchema['~standard'] },
})

export const getUsersUserIdSessionsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': SessionListSchema['~standard'] },
})

export const postUsersUserIdSessionsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': SessionSchema['~standard'] },
})

export const deleteUsersUserIdSessionsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
})

export const deleteUsersUserIdSessionsSessionIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', sessionId: 'string' })['~standard'] },
})

export const patchUsersUserIdStatusHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      status: type('boolean').describe(
        'User Status. To activate the user pass `true` and to block the user pass `false`.',
      ),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const getUsersUserIdTargetsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': TargetListSchema['~standard'] },
})

export const postUsersUserIdTargetsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      targetId: type('string').describe(
        "Target ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      providerType: type("'email' | 'sms' | 'push'").describe(
        'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
      ),
      identifier: type('string').describe('The target identifier (token, email, phone etc.)'),
      'providerId?': type('string').describe(
        'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
      ),
      'name?': type('string').describe(
        'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
      ),
    })['~standard'],
  },
  response: { '~standard': TargetSchema['~standard'] },
})

export const getUsersUserIdTargetsTargetIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', targetId: 'string' })['~standard'] },
  response: { '~standard': TargetSchema['~standard'] },
})

export const deleteUsersUserIdTargetsTargetIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', targetId: 'string' })['~standard'] },
})

export const patchUsersUserIdTargetsTargetIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', targetId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'identifier?': type('string').describe('The target identifier (token, email, phone etc.)'),
      'providerId?': type('string').describe(
        'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
      ),
      'name?': type('string').describe(
        'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
      ),
    })['~standard'],
  },
  response: { '~standard': TargetSchema['~standard'] },
})

export const postUsersUserIdTokensHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'length?': type('number.integer').describe(
        'Token length in characters. The default length is 6 characters',
      ),
      'expire?': type('number.integer').describe(
        'Token expiration period in seconds. The default expiration is 15 minutes.',
      ),
    })['~standard'],
  },
  response: { '~standard': TokenSchema['~standard'] },
})

export const patchUsersUserIdVerificationHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      emailVerification: type('boolean').describe('User email verification status.'),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const patchUsersUserIdVerificationPhoneHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      phoneVerification: type('boolean').describe('User phone verification status.'),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})
