import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ListimagerecipesModel = {
  ListImageRecipesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListImageRecipesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListImageRecipesBody: t.Object({
    owner: t.Optional(
      t.UnionEnum(['Self', 'Shared', 'Amazon', 'ThirdParty'], {
        description:
          'The owner defines which image recipes you want to list. By default, this request will only show image recipes owned by your account. You can use this field to specify if you want to view image recipes owned by yourself, by Amazon, or those image recipes that have been shared with you by other customers.',
        default: undefined,
      }),
    ),
    filters: t.Optional(
      t.Array(FilterSchema, {
        minItems: 1,
        maxItems: 10,
        description:
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 25,
        description: 'The maximum items to return in a request.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 65535,
        description:
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
      }),
    ),
  }),
} as const

export type ListimagerecipesModel = {
  [k in keyof typeof ListimagerecipesModel]: UnwrapSchema<(typeof ListimagerecipesModel)[k]>
}
