import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ContentSnippetCreateRequestSchema,
  ContentSnippetUpdateRequestSchema,
  IntercomVersionSchema,
} from '../components'

export const contentSnippetsHandler = new Hono()
  .get(
    '/content_snippets',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/content_snippets',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', ContentSnippetCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/content_snippets/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['123'] }) })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/content_snippets/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['123'] }) })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', ContentSnippetUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/content_snippets/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['123'] }) })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/content_snippets/:content_snippet_id/tags',
    sValidator('param', z.object({ content_snippet_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        id: z
          .string()
          .meta({
            description: 'The unique identifier of the tag to apply, as given by Intercom.',
            examples: ['7522907'],
          }),
        admin_id: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
            examples: ['1234'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/content_snippets/:content_snippet_id/tags/:id',
    sValidator('param', z.object({ content_snippet_id: z.string(), id: z.string() })),
    sValidator('query', z.object({ admin_id: z.string().exactOptional() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
