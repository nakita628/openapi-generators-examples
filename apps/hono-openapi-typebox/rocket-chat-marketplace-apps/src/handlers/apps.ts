import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AuthorizationErrorResponse } from '../components'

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

export const appsHandler = new Hono()
  .get(
    '/apps/count',
    describeRoute({
      summary: 'Get Apps Count',
      tags: ['Manage Apps'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    totalMarketplaceEnabled: Type.Optional(Type.Integer()),
                    totalPrivateEnabled: Type.Optional(Type.Integer()),
                    maxMarketplaceApps: Type.Optional(Type.Integer()),
                    maxPrivateApps: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'Total app count ': {
                  value: {
                    totalMarketplaceEnabled: 8,
                    totalPrivateEnabled: 3,
                    maxMarketplaceApps: -1,
                    maxPrivateApps: -1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-apps-count',
      description:
        'Get a total count of apps in your workspace including private and public apps.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.0.0     | Added       |',
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/buildExternalAppRequest',
    describeRoute({
      summary: 'Generate External App Request Form',
      tags: ['Manage Apps'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    url: Type.Optional(Type.String()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'External URL to request app': {
                  value: {
                    url: 'https://marketplace.rocket.chat/apps/ce0e318b-ffc0-4ce4-832b-f1b464beb22a/requestAccess?workspaceId=64df890111e1f20001d201b4&frameworkVersion=1.59.0&requester=eyJpZCI6ImtiMldCa2prdXQ0WUpwRlFrIiwidXNlcm5hbWUiOiJhZ2VudDIiLCJuYW1lIjoiVGVzdCBVc2VyIDUiLCJlbWFpbHMiOlsiYWdlbnQyQGFnZW50LmNvbSJdfQ%3D%3D&admins=W3siaWQiOiJQMmRnV1BQdzV2ZWlnd2NkSyIsInVzZXJuYW1lIjoiZnVua2Uub2xhc3VwbyIsIm5hbWUiOiJUZXN0IFVzZXIgMyJ9LHsiaWQiOiJxSFdob0p3d2drNGJ3Y29OcSIsInVzZXJuYW1lIjoib2x1ZnVua2UiLCJuYW1lIjoiT2x1ZnVua2UifSx7ImlkIjoiTUVwc3dGZnI1dTNXUGVYcWIiLCJ1c2VybmFtZSI6ImZhcmlhIiwibmFtZSI6IkZhcmlhIn0seyJpZCI6IkMzOFdTU3pyR2QyTkNqenFKIiwidXNlcm5hbWUiOiJ0ZXN0LmNhdCIsIm5hbWUiOiJ0ZXN0IGNhdCIsIm5pY2tuYW1lIjoiY2FrZSJ9LHsiaWQiOiJhblpDalQzeUpDTmphUGtvbyIsInVzZXJuYW1lIjoia2V2aW4uc3VwZXJtYW4iLCJuYW1lIjoia2V2aW4uc3VwZXJtYW4ifSx7ImlkIjoiY2tON3BuOHFrS3BQb0hZUXkiLCJ1c2VybmFtZSI6InRlc3QuZ3VzdGF2byIsIm5hbWUiOiJHdXN0YXZvIn0seyJpZCI6Ik1mYnZtRE12Y1d6eHdpakFzIiwidXNlcm5hbWUiOiJ1c2VyMTEiLCJuYW1lIjoidXNlciBqb24ifSx7ImlkIjoiQWhnZjVrOUNhNFlFZE1qd1giLCJ1c2VybmFtZSI6ImF5dGFqIiwibmFtZSI6IkF5dGFqIn0seyJpZCI6ImFQaHJQWndlVDk2cUxuUjdNIiwidXNlcm5hbWUiOiJzYXJhaC53aWxsaWFtcyIsIm5hbWUiOiJTYXJhaCBXaWxsaWFtcyJ9LHsiaWQiOiJqdmdXbWpjOFRCdDVMWWFqRiIsInVzZXJuYW1lIjoieW9uZy5oaW5keSIsIm5hbWUiOiJZb25nIEhpbmR5In1d',
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-apps-buildExternalAppRequest',
      description:
        'Build an external app request form. This endpoint returns a link that workspace users can use to request an app externally without being in Rocket.Chat. ',
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
