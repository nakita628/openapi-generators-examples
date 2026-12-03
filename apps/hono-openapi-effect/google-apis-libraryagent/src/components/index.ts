import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleExampleLibraryagentV1BookSchema = Schema.Struct({
  author: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the book author.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the book. Book names have the form `shelves/{shelf_id}/books/{book_id}`. The name is ignored when creating a book.',
    }),
  ),
  read: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Value indicating whether the book has been read.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the book.' })),
})
  .annotate({ description: 'A single book in the library.' })
  .annotate({ identifier: 'GoogleExampleLibraryagentV1Book' })

export type GoogleExampleLibraryagentV1Book = Schema.Schema.Type<
  typeof GoogleExampleLibraryagentV1BookSchema
>

export const GoogleExampleLibraryagentV1ListBooksResponseSchema = Schema.Struct({
  books: Schema.optionalKey(
    Schema.Array(GoogleExampleLibraryagentV1BookSchema).annotate({
      description: 'The list of books.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve next page of results. Pass this value in the ListBooksRequest.page_token field in the subsequent call to `ListBooks` method to retrieve the next page of results.',
    }),
  ),
})
  .annotate({ description: 'Response message for LibraryAgent.ListBooks.' })
  .annotate({ identifier: 'GoogleExampleLibraryagentV1ListBooksResponse' })

export type GoogleExampleLibraryagentV1ListBooksResponse = Schema.Schema.Type<
  typeof GoogleExampleLibraryagentV1ListBooksResponseSchema
>

export const GoogleExampleLibraryagentV1ShelfSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the shelf. Shelf names have the form `shelves/{shelf_id}`. The name is ignored when creating a shelf.',
    }),
  ),
  theme: Schema.optionalKey(Schema.String.annotate({ description: 'The theme of the shelf' })),
})
  .annotate({ description: 'A Shelf contains a collection of books with a theme.' })
  .annotate({ identifier: 'GoogleExampleLibraryagentV1Shelf' })

export type GoogleExampleLibraryagentV1Shelf = Schema.Schema.Type<
  typeof GoogleExampleLibraryagentV1ShelfSchema
>

export const GoogleExampleLibraryagentV1ListShelvesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve next page of results. Pass this value in the ListShelvesRequest.page_token field in the subsequent call to `ListShelves` method to retrieve the next page of results.',
    }),
  ),
  shelves: Schema.optionalKey(
    Schema.Array(GoogleExampleLibraryagentV1ShelfSchema).annotate({
      description: 'The list of shelves.',
    }),
  ),
})
  .annotate({ description: 'Response message for LibraryAgent.ListShelves.' })
  .annotate({ identifier: 'GoogleExampleLibraryagentV1ListShelvesResponse' })

export type GoogleExampleLibraryagentV1ListShelvesResponse = Schema.Schema.Type<
  typeof GoogleExampleLibraryagentV1ListShelvesResponseSchema
>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
