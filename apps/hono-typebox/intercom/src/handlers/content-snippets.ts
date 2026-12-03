import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ContentSnippetCreateRequestSchema,
  ContentSnippetUpdateRequestSchema,
  IntercomVersionSchema,
} from '../components'

export const contentSnippetsHandler = new Hono()
  .get(
    '/content_snippets',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/content_snippets',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', ContentSnippetCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/content_snippets/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['123'] }) })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/content_snippets/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['123'] }) })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', ContentSnippetUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/content_snippets/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['123'] }) })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/content_snippets/:content_snippet_id/tags',
    tbValidator('param', Type.Object({ content_snippet_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        id: Type.String({
          description: 'The unique identifier of the tag to apply, as given by Intercom.',
          examples: ['7522907'],
        }),
        admin_id: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
              examples: ['1234'],
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/content_snippets/:content_snippet_id/tags/:id',
    tbValidator('param', Type.Object({ content_snippet_id: Type.String(), id: Type.String() })),
    tbValidator('query', Type.Object({ admin_id: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
