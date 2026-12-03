import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const GoogleExampleLibraryagentV1BookSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        author: v.pipe(v.string(), v.description('The name of the book author.')),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the book. Book names have the form `shelves/{shelf_id}/books/{book_id}`. The name is ignored when creating a book.',
          ),
        ),
        read: v.pipe(
          v.boolean(),
          v.description('Value indicating whether the book has been read.'),
        ),
        title: v.pipe(v.string(), v.description('The title of the book.')),
      }),
    ),
    v.description('A single book in the library.'),
  ),
  v.metadata({ ref: 'GoogleExampleLibraryagentV1Book' }),
)

export type GoogleExampleLibraryagentV1Book = v.InferOutput<
  typeof GoogleExampleLibraryagentV1BookSchema
>

export const GoogleExampleLibraryagentV1ListBooksResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        books: v.pipe(
          v.array(GoogleExampleLibraryagentV1BookSchema),
          v.description('The list of books.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'A token to retrieve next page of results. Pass this value in the ListBooksRequest.page_token field in the subsequent call to `ListBooks` method to retrieve the next page of results.',
          ),
        ),
      }),
    ),
    v.description('Response message for LibraryAgent.ListBooks.'),
  ),
  v.metadata({ ref: 'GoogleExampleLibraryagentV1ListBooksResponse' }),
)

export type GoogleExampleLibraryagentV1ListBooksResponse = v.InferOutput<
  typeof GoogleExampleLibraryagentV1ListBooksResponseSchema
>

export const GoogleExampleLibraryagentV1ShelfSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Output only. The resource name of the shelf. Shelf names have the form `shelves/{shelf_id}`. The name is ignored when creating a shelf.',
          ),
        ),
        theme: v.pipe(v.string(), v.description('The theme of the shelf')),
      }),
    ),
    v.description('A Shelf contains a collection of books with a theme.'),
  ),
  v.metadata({ ref: 'GoogleExampleLibraryagentV1Shelf' }),
)

export type GoogleExampleLibraryagentV1Shelf = v.InferOutput<
  typeof GoogleExampleLibraryagentV1ShelfSchema
>

export const GoogleExampleLibraryagentV1ListShelvesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'A token to retrieve next page of results. Pass this value in the ListShelvesRequest.page_token field in the subsequent call to `ListShelves` method to retrieve the next page of results.',
          ),
        ),
        shelves: v.pipe(
          v.array(GoogleExampleLibraryagentV1ShelfSchema),
          v.description('The list of shelves.'),
        ),
      }),
    ),
    v.description('Response message for LibraryAgent.ListShelves.'),
  ),
  v.metadata({ ref: 'GoogleExampleLibraryagentV1ListShelvesResponse' }),
)

export type GoogleExampleLibraryagentV1ListShelvesResponse = v.InferOutput<
  typeof GoogleExampleLibraryagentV1ListShelvesResponseSchema
>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
