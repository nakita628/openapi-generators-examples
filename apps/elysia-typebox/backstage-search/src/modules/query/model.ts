import { t, type UnwrapSchema } from 'elysia'
import { JsonObjectSchema } from '../../components/schemas'

export const QueryModel = {
  QueryQuery: t.Object({
    term: t.Optional(t.String({ default: '' })),
    filters: t.Optional(JsonObjectSchema),
    types: t.Optional(t.Array(t.String())),
    pageCursor: t.Optional(t.String()),
    pageLimit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    unknown: t.Optional(t.Record(t.String(), t.Unknown())),
  }),
  QueryResponse200: t.Object({
    results: t.Array(
      t.Object(
        {
          type: t.String({ description: 'The "type" of the given document.' }),
          document: t.Object(
            {
              title: t.Optional(
                t.String({
                  description:
                    'The primary name of the document (e.g. name, title, identifier, etc).',
                }),
              ),
              text: t.Optional(
                t.String({
                  description: 'Free-form text of the document (e.g. description, content, etc).',
                }),
              ),
              location: t.Optional(
                t.String({
                  description:
                    'The relative or absolute URL of the document (target when a search result is clicked).',
                }),
              ),
            },
            { description: 'The raw value of the document, as indexed.' },
          ),
          highlight: t.Optional(
            t.Object(
              {},
              {
                description:
                  'Optional result highlight. Useful for improving the search result\ndisplay/experience.',
              },
            ),
          ),
          rank: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Optional result rank, where 1 is the first/top result returned. \nUseful for understanding search effectiveness in analytics.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    nextPageCursor: t.Optional(t.String()),
    previousPageCursor: t.Optional(t.String()),
    numberOfResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type QueryModel = { [k in keyof typeof QueryModel]: UnwrapSchema<(typeof QueryModel)[k]> }
