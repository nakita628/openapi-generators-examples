import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const GoogleExampleLibraryagentV1BookSchema = z
  .object({
    author: z.string().meta({ description: 'The name of the book author.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the book. Book names have the form `shelves/{shelf_id}/books/{book_id}`. The name is ignored when creating a book.',
      })
      .exactOptional(),
    read: z
      .boolean()
      .meta({ description: 'Value indicating whether the book has been read.' })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the book.' }).exactOptional(),
  })
  .meta({ description: 'A single book in the library.' })
  .meta({ ref: 'GoogleExampleLibraryagentV1Book' })

export type GoogleExampleLibraryagentV1Book = z.infer<typeof GoogleExampleLibraryagentV1BookSchema>

export const GoogleExampleLibraryagentV1ListBooksResponseSchema = z
  .object({
    books: z
      .array(GoogleExampleLibraryagentV1BookSchema)
      .meta({ description: 'The list of books.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve next page of results. Pass this value in the ListBooksRequest.page_token field in the subsequent call to `ListBooks` method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for LibraryAgent.ListBooks.' })
  .meta({ ref: 'GoogleExampleLibraryagentV1ListBooksResponse' })

export type GoogleExampleLibraryagentV1ListBooksResponse = z.infer<
  typeof GoogleExampleLibraryagentV1ListBooksResponseSchema
>

export const GoogleExampleLibraryagentV1ShelfSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the shelf. Shelf names have the form `shelves/{shelf_id}`. The name is ignored when creating a shelf.',
      })
      .exactOptional(),
    theme: z.string().meta({ description: 'The theme of the shelf' }).exactOptional(),
  })
  .meta({ description: 'A Shelf contains a collection of books with a theme.' })
  .meta({ ref: 'GoogleExampleLibraryagentV1Shelf' })

export type GoogleExampleLibraryagentV1Shelf = z.infer<
  typeof GoogleExampleLibraryagentV1ShelfSchema
>

export const GoogleExampleLibraryagentV1ListShelvesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve next page of results. Pass this value in the ListShelvesRequest.page_token field in the subsequent call to `ListShelves` method to retrieve the next page of results.',
      })
      .exactOptional(),
    shelves: z
      .array(GoogleExampleLibraryagentV1ShelfSchema)
      .meta({ description: 'The list of shelves.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for LibraryAgent.ListShelves.' })
  .meta({ ref: 'GoogleExampleLibraryagentV1ListShelvesResponse' })

export type GoogleExampleLibraryagentV1ListShelvesResponse = z.infer<
  typeof GoogleExampleLibraryagentV1ListShelvesResponseSchema
>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())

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
