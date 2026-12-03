import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AppWithLastVersionSchema, EmbedTokenResponseSchema, GuestEntrySchema } from '../components'

export const appsUHandler = new Hono()
  .get(
    '/apps_u/guest_entry_by_custom_path/:custom_path',
    describeRoute({
      summary: 'whether the app behind a custom path admits guests',
      description:
        "The custom-path counterpart of `getGuestEntry`. Unauthenticated; 404 unless the app's execution mode is `guest`, and never on a deployment where guests are unavailable (the shared cloud). Returns the workspace too, since a custom URL may not carry it.",
      operationId: 'getGuestEntryByCustomPath',
      tags: ['app'],
      responses: {
        '200': {
          description: 'the app is open to guests',
          content: { 'application/json': { schema: resolver(GuestEntrySchema) } },
        },
      },
    }),
    validator('param', z.object({ custom_path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps_u/public_app_by_custom_path/:custom_path',
    describeRoute({
      summary: 'get public app by custom path',
      operationId: 'getPublicAppByCustomPath',
      tags: ['app'],
      responses: {
        '200': {
          description: 'app details',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  AppWithLastVersionSchema,
                  z.object({ workspace_id: z.string().exactOptional() }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ custom_path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps_u/embed_token_by_custom_path/:custom_path',
    describeRoute({
      summary: 'get app embed token by custom path',
      operationId: 'getAppEmbedTokenByCustomPath',
      tags: ['app'],
      responses: {
        '200': {
          description: 'embed token',
          content: { 'application/json': { schema: resolver(EmbedTokenResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ custom_path: z.string() })),
    validator('query', z.object({ sdk_consent: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
