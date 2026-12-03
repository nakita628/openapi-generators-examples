import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          'image/svg+xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          'image/png': { schema: resolver(toStandardSchemaV1(Type.String())) },
          'image/jpeg': { schema: resolver(toStandardSchemaV1(Type.String())) },
        },
      },
      '304': { description: 'Not Modified' },
      '404': { description: 'Not Found' },
    },
  }),
  validator('param', toStandardSchemaV1(Type.Object({ contactId: Type.String() }))),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        rc_uid: Type.Optional(Type.String()),
        rc_token: Type.Optional(Type.String()),
        format: Type.Optional(Type.String({ examples: ['png'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
