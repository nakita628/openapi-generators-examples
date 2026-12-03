import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
          'image/svg+xml': { schema: resolver(type('File')) },
          'image/png': { schema: resolver(type('File')) },
          'image/jpeg': { schema: resolver(type('File')) },
        },
      },
      '304': { description: 'Not Modified' },
      '404': { description: 'Not Found' },
    },
  }),
  validator('param', type({ contactId: 'string' })),
  validator('query', type({ 'rc_uid?': 'string', 'rc_token?': 'string', 'format?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
