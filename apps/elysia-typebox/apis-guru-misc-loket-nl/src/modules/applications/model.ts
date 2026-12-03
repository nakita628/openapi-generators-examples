import { t, type UnwrapSchema } from 'elysia'

export const ApplicationsModel = {
  GetApplicationAuthorizationsByApplicationIdParams: t.Object({
    applicationId: t.String({ format: 'uuid' }),
  }),
  GetApplicationAuthorizationsByApplicationIdHeaders: t.Object({
    authorization: t.String({ pattern: '^Bearer\\s[\\w-]+$', example: 'Bearer <TOKEN>' }),
    accept: t.String({ example: 'application/json;version=2018-01-01' }),
  }),
  GetApplicationAuthorizationsByApplicationIdResponse400: t.Intersect([
    t.Object(
      {
        version: t.Optional(
          t.Object({
            obsoleteDate: t.Optional(
              t.Union([
                t.Date({
                  description:
                    'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                }),
                t.Null(),
              ]),
            ),
            resourceVersion: t.Optional(
              t.Date({
                example: '2018-12-31',
                description: 'The resource version of the object in the response',
              }),
            ),
          }),
        ),
      },
      { description: 'The version of the resource' },
    ),
    t.Object(
      {
        messages: t.Optional(
          t.Array(
            t.Object({
              code: t.Optional(
                t.Integer({
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                  example: 12,
                  description: 'Identifying code for the message',
                }),
              ),
              description: t.Optional(
                t.String({
                  example: 'Invalid value for <field>',
                  description: 'Describes the message',
                }),
              ),
              id: t.Optional(
                t.Union([
                  t.String({
                    format: 'uuid',
                    example: '904d6856-6034-4624-bcbc-886188c115c5',
                    description:
                      'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                  }),
                  t.Null(),
                ]),
              ),
              properties: t.Optional(
                t.Array(t.String(), {
                  description: 'An array that can contain additional information',
                }),
              ),
              type: t.Optional(
                t.String({
                  example: 'BrokenBusinessRule',
                  description:
                    'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                }),
              ),
            }),
          ),
        ),
      },
      { description: 'a broken business rule indacateds that the given payload is not valide' },
    ),
    t.Object({ content: t.Optional(t.Object({})) }),
  ]),
  GetApplicationAuthorizationsByApplicationIdResponse401: t.Object({
    message: t.Optional(t.String({ example: 'Authorization has been denied for this request.' })),
  }),
  GetApplicationAuthorizationsByApplicationIdResponse403: t.Object({
    message: t.Optional(
      t.String({
        example:
          'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
      }),
    ),
  }),
  GetApplicationLogoParams: t.Object({ applicationId: t.String({ format: 'uuid' }) }),
  GetApplicationLogoHeaders: t.Object({
    authorization: t.String({ pattern: '^Bearer\\s[\\w-]+$', example: 'Bearer <TOKEN>' }),
    accept: t.String({ example: 'application/json;version=2018-01-01' }),
  }),
  GetApplicationLogoResponse401: t.Object({
    message: t.Optional(t.String({ example: 'Authorization has been denied for this request.' })),
  }),
  GetApplicationLogoResponse403: t.Object({
    message: t.Optional(
      t.String({
        example:
          'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
      }),
    ),
  }),
} as const

export type ApplicationsModel = {
  [k in keyof typeof ApplicationsModel]: UnwrapSchema<(typeof ApplicationsModel)[k]>
}
