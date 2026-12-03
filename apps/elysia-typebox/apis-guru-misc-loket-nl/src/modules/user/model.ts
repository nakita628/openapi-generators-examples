import { t, type UnwrapSchema } from 'elysia'

export const UserModel = {
  GetUserByTokenHeaders: t.Object({
    authorization: t.String({ pattern: '^Bearer\\s[\\w-]+$', example: 'Bearer <TOKEN>' }),
    accept: t.String({ example: 'application/json;version=2018-01-01' }),
  }),
  GetUserByTokenResponse400: t.Intersect([
    t.Object(
      {
        currentPage: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 2,
            description: 'Current page returned in the response',
          }),
        ),
        pageSize: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 250,
            description: 'Number of records in the response',
          }),
        ),
        totalPages: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 3,
            description: 'Number of pages available',
          }),
        ),
        totalSize: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 650,
            description: 'Total number of records, taking into account the given filter.',
          }),
        ),
      },
      { description: 'data to be used for paging' },
    ),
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
    t.Object({ _embedded: t.Optional(t.Array(t.Object({}))) }),
  ]),
  GetUserByTokenResponse401: t.Object({
    message: t.Optional(t.String({ example: 'Authorization has been denied for this request.' })),
  }),
  GetUserByTokenResponse403: t.Object({
    message: t.Optional(
      t.String({
        example:
          'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
      }),
    ),
  }),
  PutUserByTokenHeaders: t.Object({
    authorization: t.String({ pattern: '^Bearer\\s[\\w-]+$', example: 'Bearer <TOKEN>' }),
    accept: t.String({ example: 'application/json;version=2018-01-01' }),
  }),
  PutUserByTokenResponse400: t.Intersect([
    t.Object(
      {
        currentPage: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 2,
            description: 'Current page returned in the response',
          }),
        ),
        pageSize: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 250,
            description: 'Number of records in the response',
          }),
        ),
        totalPages: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 3,
            description: 'Number of pages available',
          }),
        ),
        totalSize: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 650,
            description: 'Total number of records, taking into account the given filter.',
          }),
        ),
      },
      { description: 'data to be used for paging' },
    ),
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
    t.Object({ _embedded: t.Optional(t.Array(t.Object({}))) }),
  ]),
  PutUserByTokenResponse401: t.Object({
    message: t.Optional(t.String({ example: 'Authorization has been denied for this request.' })),
  }),
  PutUserByTokenResponse403: t.Object({
    message: t.Optional(
      t.String({
        example:
          'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
      }),
    ),
  }),
  GetUserFilterSettingsByEmployerIdParams: t.Object({ employerId: t.String() }),
  GetUserFilterSettingsByEmployerIdHeaders: t.Object({
    authorization: t.String({ pattern: '^Bearer\\s[\\w-]+$', example: 'Bearer <TOKEN>' }),
    accept: t.String({ example: 'application/json;version=2018-01-01' }),
  }),
  GetUserFilterSettingsByEmployerIdResponse400: t.Intersect([
    t.Object(
      {
        currentPage: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 2,
            description: 'Current page returned in the response',
          }),
        ),
        pageSize: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 250,
            description: 'Number of records in the response',
          }),
        ),
        totalPages: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 3,
            description: 'Number of pages available',
          }),
        ),
        totalSize: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 650,
            description: 'Total number of records, taking into account the given filter.',
          }),
        ),
      },
      { description: 'data to be used for paging' },
    ),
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
    t.Object({ _embedded: t.Optional(t.Array(t.Object({}))) }),
  ]),
  GetUserFilterSettingsByEmployerIdResponse401: t.Object({
    message: t.Optional(t.String({ example: 'Authorization has been denied for this request.' })),
  }),
  GetUserFilterSettingsByEmployerIdResponse403: t.Object({
    message: t.Optional(
      t.String({
        example:
          'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
      }),
    ),
  }),
  PutUserFilterSettingsByEmployerIdParams: t.Object({ employerId: t.String() }),
  PutUserFilterSettingsByEmployerIdHeaders: t.Object({
    authorization: t.String({ pattern: '^Bearer\\s[\\w-]+$', example: 'Bearer <TOKEN>' }),
    accept: t.String({ example: 'application/json;version=2018-01-01' }),
  }),
  PutUserFilterSettingsByEmployerIdResponse400: t.Intersect([
    t.Object(
      {
        currentPage: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 2,
            description: 'Current page returned in the response',
          }),
        ),
        pageSize: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 250,
            description: 'Number of records in the response',
          }),
        ),
        totalPages: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 3,
            description: 'Number of pages available',
          }),
        ),
        totalSize: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 650,
            description: 'Total number of records, taking into account the given filter.',
          }),
        ),
      },
      { description: 'data to be used for paging' },
    ),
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
    t.Object({ _embedded: t.Optional(t.Array(t.Object({}))) }),
  ]),
  PutUserFilterSettingsByEmployerIdResponse401: t.Object({
    message: t.Optional(t.String({ example: 'Authorization has been denied for this request.' })),
  }),
  PutUserFilterSettingsByEmployerIdResponse403: t.Object({
    message: t.Optional(
      t.String({
        example:
          'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
      }),
    ),
  }),
  GetUserPhotoByTokenHeaders: t.Object({
    authorization: t.String({ pattern: '^Bearer\\s[\\w-]+$', example: 'Bearer <TOKEN>' }),
    accept: t.String({ example: 'application/json;version=2018-01-01' }),
  }),
  GetUserPhotoByTokenResponse401: t.Object({
    message: t.Optional(t.String({ example: 'Authorization has been denied for this request.' })),
  }),
  GetUserPhotoByTokenResponse403: t.Object({
    message: t.Optional(
      t.String({
        example:
          'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
      }),
    ),
  }),
  PostUserPhotoByTokenHeaders: t.Object({
    authorization: t.String({ pattern: '^Bearer\\s[\\w-]+$', example: 'Bearer <TOKEN>' }),
    accept: t.String({ example: 'application/json;version=2018-01-01' }),
  }),
  PostUserPhotoByTokenResponse401: t.Object({
    message: t.Optional(t.String({ example: 'Authorization has been denied for this request.' })),
  }),
  PostUserPhotoByTokenResponse403: t.Object({
    message: t.Optional(
      t.String({
        example:
          'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
      }),
    ),
  }),
  DeleteUserPhotoByTokenHeaders: t.Object({
    authorization: t.String({ pattern: '^Bearer\\s[\\w-]+$', example: 'Bearer <TOKEN>' }),
    accept: t.String({ example: 'application/json;version=2018-01-01' }),
  }),
  DeleteUserPhotoByTokenResponse200: t.Intersect([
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
  DeleteUserPhotoByTokenResponse400: t.Intersect([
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
  DeleteUserPhotoByTokenResponse401: t.Object({
    message: t.Optional(t.String({ example: 'Authorization has been denied for this request.' })),
  }),
  DeleteUserPhotoByTokenResponse403: t.Object({
    message: t.Optional(
      t.String({
        example:
          'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
      }),
    ),
  }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
