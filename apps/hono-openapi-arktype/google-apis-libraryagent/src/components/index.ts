import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const GoogleExampleLibraryagentV1BookSchema = type({
  'author?': type('string').describe('The name of the book author.'),
  'name?': type('string').describe(
    'The resource name of the book. Book names have the form `shelves/{shelf_id}/books/{book_id}`. The name is ignored when creating a book.',
  ),
  'read?': type('boolean').describe('Value indicating whether the book has been read.'),
  'title?': type('string').describe('The title of the book.'),
})
  .describe('A single book in the library.')
  .configure({ ref: 'GoogleExampleLibraryagentV1Book' })

export type GoogleExampleLibraryagentV1Book = typeof GoogleExampleLibraryagentV1BookSchema.infer

export const GoogleExampleLibraryagentV1ListBooksResponseSchema = type({
  'books?': type(GoogleExampleLibraryagentV1BookSchema).array().describe('The list of books.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve next page of results. Pass this value in the ListBooksRequest.page_token field in the subsequent call to `ListBooks` method to retrieve the next page of results.',
  ),
})
  .describe('Response message for LibraryAgent.ListBooks.')
  .configure({ ref: 'GoogleExampleLibraryagentV1ListBooksResponse' })

export type GoogleExampleLibraryagentV1ListBooksResponse =
  typeof GoogleExampleLibraryagentV1ListBooksResponseSchema.infer

export const GoogleExampleLibraryagentV1ShelfSchema = type({
  'name?': type('string').describe(
    'Output only. The resource name of the shelf. Shelf names have the form `shelves/{shelf_id}`. The name is ignored when creating a shelf.',
  ),
  'theme?': type('string').describe('The theme of the shelf'),
})
  .describe('A Shelf contains a collection of books with a theme.')
  .configure({ ref: 'GoogleExampleLibraryagentV1Shelf' })

export type GoogleExampleLibraryagentV1Shelf = typeof GoogleExampleLibraryagentV1ShelfSchema.infer

export const GoogleExampleLibraryagentV1ListShelvesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token to retrieve next page of results. Pass this value in the ListShelvesRequest.page_token field in the subsequent call to `ListShelves` method to retrieve the next page of results.',
  ),
  'shelves?': type(GoogleExampleLibraryagentV1ShelfSchema).array().describe('The list of shelves.'),
})
  .describe('Response message for LibraryAgent.ListShelves.')
  .configure({ ref: 'GoogleExampleLibraryagentV1ListShelvesResponse' })

export type GoogleExampleLibraryagentV1ListShelvesResponse =
  typeof GoogleExampleLibraryagentV1ListShelvesResponseSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))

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
