import { t } from 'elysia'

export const GoogleExampleLibraryagentV1BookSchema = t.Object(
  {
    author: t.Optional(t.String({ description: 'The name of the book author.' })),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the book. Book names have the form `shelves/{shelf_id}/books/{book_id}`. The name is ignored when creating a book.',
      }),
    ),
    read: t.Optional(
      t.Boolean({ description: 'Value indicating whether the book has been read.' }),
    ),
    title: t.Optional(t.String({ description: 'The title of the book.' })),
  },
  { description: 'A single book in the library.' },
)

export const GoogleExampleLibraryagentV1ListBooksResponseSchema = t.Object(
  {
    books: t.Optional(
      t.Array(GoogleExampleLibraryagentV1BookSchema, { description: 'The list of books.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve next page of results. Pass this value in the ListBooksRequest.page_token field in the subsequent call to `ListBooks` method to retrieve the next page of results.',
      }),
    ),
  },
  { description: 'Response message for LibraryAgent.ListBooks.' },
)

export const GoogleExampleLibraryagentV1ShelfSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Output only. The resource name of the shelf. Shelf names have the form `shelves/{shelf_id}`. The name is ignored when creating a shelf.',
      }),
    ),
    theme: t.Optional(t.String({ description: 'The theme of the shelf' })),
  },
  { description: 'A Shelf contains a collection of books with a theme.' },
)

export const GoogleExampleLibraryagentV1ListShelvesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve next page of results. Pass this value in the ListShelvesRequest.page_token field in the subsequent call to `ListShelves` method to retrieve the next page of results.',
      }),
    ),
    shelves: t.Optional(
      t.Array(GoogleExampleLibraryagentV1ShelfSchema, { description: 'The list of shelves.' }),
    ),
  },
  { description: 'Response message for LibraryAgent.ListShelves.' },
)
