import { t, type UnwrapSchema } from 'elysia'

export const PostcodesModel = {
  PostcodesParams: t.Object({
    postcode: t.String({
      minLength: 6,
      maxLength: 8,
      example: 'SW1A 2AA',
      title: 'Postcode',
      description: 'Correctly formatted postcode. Capitalised and spaced.',
    }),
  }),
  PostcodesQuery: t.Object({
    api_key: t.Optional(
      t.String({
        example: 'ak_test',
        title: 'API Key',
        description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
      }),
    ),
    filter: t.Optional(
      t.String({
        example: 'line_1,line_2,line_3',
        title: 'Filter',
        description:
          'Comma separated whitelist of address elements to return. \n\nE.g. `filter=line_1,line_2,line_3` returns only `line_1`, `line_2` and `line_3` address elements in your response\n',
      }),
    ),
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: 0,
        title: 'Page',
        description:
          '0 indexed indicator of the page of results to receive. Virtually all postcode results are returned on page 0. \n\nA small number of Multiple Residence postcodes may need pagination (i.e. have more than 100 premises).\n',
        default: 0,
      }),
    ),
  }),
} as const

export type PostcodesModel = {
  [k in keyof typeof PostcodesModel]: UnwrapSchema<(typeof PostcodesModel)[k]>
}
