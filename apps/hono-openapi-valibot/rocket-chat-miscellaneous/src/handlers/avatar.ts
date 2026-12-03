import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const avatarHandler = new Hono().get(
  '/avatar/contact/:contactId',
  describeRoute({
    summary: 'Get Contact Avatar',
    tags: ['Contacts'],
    operationId: 'get-avatar-contact-contactId',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nReturn the avatar image for a personal contact. This route sits outside `/api/v1`, like user avatars.\n\nOnly the contact owner can fetch the image. Authenticate with `rc_uid` and `rc_token` as query parameters or cookies. Auth headers are not accepted.\n\nIf the contact has an uploaded avatar, that file is returned. Otherwise Rocket.Chat generates an SVG from the contact\'s `displayName` initials. Unknown contacts and contacts owned by another user return `404`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'image/svg+xml': { schema: resolver(v.file()) },
          'image/png': { schema: resolver(v.file()) },
          'image/jpeg': { schema: resolver(v.file()) },
        },
      },
      '304': { description: 'Not Modified' },
      '404': { description: 'Not Found' },
    },
  }),
  validator('param', v.object({ contactId: v.string() })),
  validator(
    'query',
    v.partial(
      v.object({
        rc_uid: v.string(),
        rc_token: v.string(),
        format: v.pipe(v.string(), v.metadata({ examples: ['png'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
