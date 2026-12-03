import { Type, Codec, type Static } from 'typebox'

export const GoogleExampleLibraryagentV1BookSchema = Type.Object(
  {
    author: Type.Optional(Type.String({ description: 'The name of the book author.' })),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the book. Book names have the form `shelves/{shelf_id}/books/{book_id}`. The name is ignored when creating a book.',
      }),
    ),
    read: Type.Optional(
      Type.Boolean({ description: 'Value indicating whether the book has been read.' }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the book.' })),
  },
  { description: 'A single book in the library.' },
)

export type GoogleExampleLibraryagentV1Book = Static<typeof GoogleExampleLibraryagentV1BookSchema>

export const GoogleExampleLibraryagentV1ListBooksResponseSchema = Type.Object(
  {
    books: Type.Optional(
      Type.Array(GoogleExampleLibraryagentV1BookSchema, { description: 'The list of books.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve next page of results. Pass this value in the ListBooksRequest.page_token field in the subsequent call to `ListBooks` method to retrieve the next page of results.',
      }),
    ),
  },
  { description: 'Response message for LibraryAgent.ListBooks.' },
)

export type GoogleExampleLibraryagentV1ListBooksResponse = Static<
  typeof GoogleExampleLibraryagentV1ListBooksResponseSchema
>

export const GoogleExampleLibraryagentV1ShelfSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the shelf. Shelf names have the form `shelves/{shelf_id}`. The name is ignored when creating a shelf.',
      }),
    ),
    theme: Type.Optional(Type.String({ description: 'The theme of the shelf' })),
  },
  { description: 'A Shelf contains a collection of books with a theme.' },
)

export type GoogleExampleLibraryagentV1Shelf = Static<typeof GoogleExampleLibraryagentV1ShelfSchema>

export const GoogleExampleLibraryagentV1ListShelvesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve next page of results. Pass this value in the ListShelvesRequest.page_token field in the subsequent call to `ListShelves` method to retrieve the next page of results.',
      }),
    ),
    shelves: Type.Optional(
      Type.Array(GoogleExampleLibraryagentV1ShelfSchema, { description: 'The list of shelves.' }),
    ),
  },
  { description: 'Response message for LibraryAgent.ListShelves.' },
)

export type GoogleExampleLibraryagentV1ListShelvesResponse = Static<
  typeof GoogleExampleLibraryagentV1ListShelvesResponseSchema
>

export const XgafvParamsSchema = Type.Union([Type.Literal('1'), Type.Literal('2')])
export const AccessTokenParamsSchema = Type.String()
export const AltParamsSchema = Type.Union([
  Type.Literal('json'),
  Type.Literal('media'),
  Type.Literal('proto'),
])
export const CallbackParamsSchema = Type.String()
export const FieldsParamsSchema = Type.String()
export const KeyParamsSchema = Type.String()
export const OauthTokenParamsSchema = Type.String()
export const PrettyPrintParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const QuotaUserParamsSchema = Type.String()
export const UploadTypeParamsSchema = Type.String()
export const UploadProtocolParamsSchema = Type.String()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
