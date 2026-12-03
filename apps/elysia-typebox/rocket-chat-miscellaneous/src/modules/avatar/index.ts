import { Elysia, t } from 'elysia'
import { AvatarModel } from './model'

export const avatar = new Elysia().get('/avatar/contact/:contactId', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: AvatarModel.getAvatarContactContactIdParams,
  query: AvatarModel.getAvatarContactContactIdQuery,
  response: { 200: t.Void(), 304: t.Void(), 404: t.Void() },
  detail: {
    tags: ['Contacts'],
    summary: 'Get Contact Avatar',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nReturn the avatar image for a personal contact. This route sits outside `/api/v1`, like user avatars.\n\nOnly the contact owner can fetch the image. Authenticate with `rc_uid` and `rc_token` as query parameters or cookies. Auth headers are not accepted.\n\nIf the contact has an uploaded avatar, that file is returned. Otherwise Rocket.Chat generates an SVG from the contact\'s `displayName` initials. Unknown contacts and contacts owned by another user return `404`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
    operationId: 'get-avatar-contact-contactId',
  },
})
