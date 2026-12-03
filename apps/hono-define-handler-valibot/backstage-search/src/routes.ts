import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ErrorSchema = v.object({
  error: v.object({ name: v.string(), message: v.string() }),
  request: v.object({ method: v.string(), url: v.string() }),
  response: v.object({ statusCode: v.number() }),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const JsonObjectSchema = v.pipe(
  v.partial(v.looseObject({})),
  v.check((input) => Object.values(input).every((value) => v.safeParse(v.any(), value).success)),
)

export type JsonObject = v.InferOutput<typeof JsonObjectSchema>

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: ErrorSchema } },
}

export const getQueryHandler = defineHandler({
  query: v.object({
    term: v.optional(v.string(), ''),
    filters: v.optional(JsonObjectSchema),
    types: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    pageCursor: v.optional(v.string()),
    pageLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    unknown: v.optional(v.record(v.string(), v.any())),
  }),
  response: v.object({
    results: v.array(
      v.strictObject({
        type: v.pipe(v.string(), v.description('The "type" of the given document.')),
        document: v.pipe(
          v.partial(
            v.object({
              title: v.pipe(
                v.string(),
                v.description(
                  'The primary name of the document (e.g. name, title, identifier, etc).',
                ),
              ),
              text: v.pipe(
                v.string(),
                v.description('Free-form text of the document (e.g. description, content, etc).'),
              ),
              location: v.pipe(
                v.string(),
                v.description(
                  'The relative or absolute URL of the document (target when a search result is clicked).',
                ),
              ),
            }),
          ),
          v.description('The raw value of the document, as indexed.'),
        ),
        highlight: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Optional result highlight. Useful for improving the search result\ndisplay/experience.',
            ),
          ),
        ),
        rank: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Optional result rank, where 1 is the first/top result returned. \nUseful for understanding search effectiveness in analytics.',
            ),
          ),
        ),
      }),
    ),
    nextPageCursor: v.optional(v.string()),
    previousPageCursor: v.optional(v.string()),
    numberOfResults: v.optional(v.pipe(v.number(), v.integer())),
  }),
})
