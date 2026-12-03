import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  PutUserApplicationSetByApplicationSetIdParams: t.Object({
    applicationSetId: t.String({ format: 'uuid' }),
  }),
  PutUserApplicationSetByApplicationSetIdHeaders: t.Object({
    authorization: t.String({ pattern: '^Bearer\\s[\\w-]+$', example: 'Bearer <TOKEN>' }),
    accept: t.String({ example: 'application/json;version=2018-01-01' }),
    'if-match': t.Optional(t.String()),
  }),
  PutUserApplicationSetByApplicationSetIdResponse400: t.Intersect([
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
  PutUserApplicationSetByApplicationSetIdResponse401: t.Object({
    message: t.Optional(t.String({ example: 'Authorization has been denied for this request.' })),
  }),
  PutUserApplicationSetByApplicationSetIdResponse403: t.Object({
    message: t.Optional(
      t.String({
        example:
          'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
      }),
    ),
  }),
  PutUserApplicationSetByApplicationSetIdResponse409: t.Object({
    content: t.Optional(t.Object({})),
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
  }),
  DeleteUserApplicationSetByApplicationSetIdParams: t.Object({
    applicationSetId: t.String({ format: 'uuid' }),
  }),
  DeleteUserApplicationSetByApplicationSetIdHeaders: t.Object({
    authorization: t.String({ pattern: '^Bearer\\s[\\w-]+$', example: 'Bearer <TOKEN>' }),
    accept: t.String({ example: 'application/json;version=2018-01-01' }),
    'if-match': t.Optional(t.String()),
  }),
  DeleteUserApplicationSetByApplicationSetIdResponse200: t.Intersect([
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
  DeleteUserApplicationSetByApplicationSetIdResponse400: t.Intersect([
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
  DeleteUserApplicationSetByApplicationSetIdResponse401: t.Object({
    message: t.Optional(t.String({ example: 'Authorization has been denied for this request.' })),
  }),
  DeleteUserApplicationSetByApplicationSetIdResponse403: t.Object({
    message: t.Optional(
      t.String({
        example:
          'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
      }),
    ),
  }),
  GetInitiatedWorkflowsByBearerTokenQuery: t.Object({
    filter: t.Optional(t.String({ example: 'cancellationPeriodTimeUnit.key eq 4' })),
    orderBy: t.Optional(
      t.String({ pattern: '^-?\\w+(,-?\\w+)*$', example: '-companyName,address.houseNumber' }),
    ),
    pageNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 2,
        default: 1,
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 20,
        default: 250,
      }),
    ),
  }),
  GetInitiatedWorkflowsByBearerTokenHeaders: t.Object({
    authorization: t.String({ pattern: '^Bearer\\s[\\w-]+$', example: 'Bearer <TOKEN>' }),
    accept: t.String({ example: 'application/json;version=2018-01-01' }),
  }),
  GetInitiatedWorkflowsByBearerTokenResponse400: t.Intersect([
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
  GetInitiatedWorkflowsByBearerTokenResponse401: t.Object({
    message: t.Optional(t.String({ example: 'Authorization has been denied for this request.' })),
  }),
  GetInitiatedWorkflowsByBearerTokenResponse403: t.Object({
    message: t.Optional(
      t.String({
        example:
          'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
      }),
    ),
  }),
  GetIntegrationsByBearerTokenHeaders: t.Object({
    authorization: t.String({ pattern: '^Bearer\\s[\\w-]+$', example: 'Bearer <TOKEN>' }),
    accept: t.String({ example: 'application/json;version=2018-01-01' }),
  }),
  GetIntegrationsByBearerTokenResponse400: t.Intersect([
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
  GetIntegrationsByBearerTokenResponse401: t.Object({
    message: t.Optional(t.String({ example: 'Authorization has been denied for this request.' })),
  }),
  GetIntegrationsByBearerTokenResponse403: t.Object({
    message: t.Optional(
      t.String({
        example:
          'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
      }),
    ),
  }),
  GetApplicationsetsByUserIdParams: t.Object({ userId: t.String({ format: 'uuid' }) }),
  GetApplicationsetsByUserIdQuery: t.Object({
    filter: t.Optional(t.String({ example: 'cancellationPeriodTimeUnit.key eq 4' })),
    orderBy: t.Optional(
      t.String({ pattern: '^-?\\w+(,-?\\w+)*$', example: '-companyName,address.houseNumber' }),
    ),
    pageNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 2,
        default: 1,
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 20,
        default: 250,
      }),
    ),
  }),
  GetApplicationsetsByUserIdHeaders: t.Object({
    authorization: t.String({ pattern: '^Bearer\\s[\\w-]+$', example: 'Bearer <TOKEN>' }),
    accept: t.String({ example: 'application/json;version=2018-01-01' }),
  }),
  GetApplicationsetsByUserIdResponse400: t.Intersect([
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
  GetApplicationsetsByUserIdResponse401: t.Object({
    message: t.Optional(t.String({ example: 'Authorization has been denied for this request.' })),
  }),
  GetApplicationsetsByUserIdResponse403: t.Object({
    message: t.Optional(
      t.String({
        example:
          'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
      }),
    ),
  }),
  PostApplicationSetByUserIdParams: t.Object({ userId: t.String({ format: 'uuid' }) }),
  PostApplicationSetByUserIdHeaders: t.Object({
    authorization: t.String({ pattern: '^Bearer\\s[\\w-]+$', example: 'Bearer <TOKEN>' }),
    accept: t.String({ example: 'application/json;version=2018-01-01' }),
  }),
  PostApplicationSetByUserIdResponse400: t.Intersect([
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
  PostApplicationSetByUserIdResponse401: t.Object({
    message: t.Optional(t.String({ example: 'Authorization has been denied for this request.' })),
  }),
  PostApplicationSetByUserIdResponse403: t.Object({
    message: t.Optional(
      t.String({
        example:
          'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
      }),
    ),
  }),
  GetYourcampusUrlByUserIdParams: t.Object({ userId: t.String({ format: 'uuid' }) }),
  GetYourcampusUrlByUserIdHeaders: t.Object({
    authorization: t.String({ pattern: '^Bearer\\s[\\w-]+$', example: 'Bearer <TOKEN>' }),
    accept: t.String({ example: 'application/json;version=2018-01-01' }),
  }),
  GetYourcampusUrlByUserIdResponse400: t.Intersect([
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
  GetYourcampusUrlByUserIdResponse401: t.Object({
    message: t.Optional(t.String({ example: 'Authorization has been denied for this request.' })),
  }),
  GetYourcampusUrlByUserIdResponse403: t.Object({
    message: t.Optional(
      t.String({
        example:
          'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
      }),
    ),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
