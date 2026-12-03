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

export const usersHandler = new Hono()
  .delete(
    '/users',
    describeRoute({
      description: 'Endpoint to delete a user.',
      operationId: 'deleteUser',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      { meta: Type.Object({ requestId: Type.String(), status: Type.Number() }) },
                      {
                        description:
                          'The basic response containing the unique ID of the request and the response status',
                      },
                    ),
                    Type.Object(
                      { message: Type.String() },
                      { description: 'The message specifies what is done' },
                    ),
                  ]),
                ),
              ),
            },
          },
          description: 'Accepted',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Intersect([
                      Type.Object(
                        { meta: Type.Object({ requestId: Type.String(), status: Type.Number() }) },
                        {
                          description:
                            'The basic response containing the unique ID of the request and the response status',
                        },
                      ),
                      Type.Object(
                        { message: Type.String() },
                        { description: 'The message specifies what is done' },
                      ),
                    ]),
                    Type.Object(
                      {
                        errors: Type.Object(
                          {
                            fields: Type.Optional(
                              Type.Record(Type.String(), Type.String(), {
                                description: 'All input fields that seemed incorrect',
                              }),
                            ),
                            parameters: Type.Optional(
                              Type.Object(
                                {
                                  header: Type.Optional(Type.Record(Type.String(), Type.String())),
                                  path: Type.Optional(Type.Record(Type.String(), Type.String())),
                                  query: Type.Optional(Type.Record(Type.String(), Type.String())),
                                },
                                {
                                  description:
                                    'All query-, header- and path- parameters that seemed incorrect',
                                },
                              ),
                            ),
                          },
                          {
                            description:
                              'Map that sums up all received values that seemed incorrect',
                          },
                        ),
                      },
                      { description: 'Specify the fields and/ or parameters that had errors' },
                    ),
                  ]),
                ),
              ),
            },
          },
          description: 'Bad request, some fields or parameters are incorrect',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      { meta: Type.Object({ requestId: Type.String(), status: Type.Number() }) },
                      {
                        description:
                          'The basic response containing the unique ID of the request and the response status',
                      },
                    ),
                    Type.Object(
                      { message: Type.String() },
                      { description: 'The message specifies what is done' },
                    ),
                  ]),
                ),
              ),
            },
          },
          description: 'No API Key was provided or the key is not authorised to perform the action',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      { meta: Type.Object({ requestId: Type.String(), status: Type.Number() }) },
                      {
                        description:
                          'The basic response containing the unique ID of the request and the response status',
                      },
                    ),
                    Type.Object(
                      { message: Type.String() },
                      { description: 'The message specifies what is done' },
                    ),
                  ]),
                ),
              ),
            },
          },
          description: 'The API Key provided is currently not enabled',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      { meta: Type.Object({ requestId: Type.String(), status: Type.Number() }) },
                      {
                        description:
                          'The basic response containing the unique ID of the request and the response status',
                      },
                    ),
                    Type.Object(
                      { message: Type.String() },
                      { description: 'The message specifies what is done' },
                    ),
                  ]),
                ),
              ),
            },
          },
          description: 'Too many API requests were send',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      { meta: Type.Object({ requestId: Type.String(), status: Type.Number() }) },
                      {
                        description:
                          'The basic response containing the unique ID of the request and the response status',
                      },
                    ),
                    Type.Object(
                      { message: Type.String() },
                      { description: 'The message specifies what is done' },
                    ),
                  ]),
                ),
              ),
            },
          },
          description: 'An unexpected error occurred',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Delete user',
      tags: ['Users'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            identification: Type.Object(
              {
                email: Type.Optional(
                  Type.String({ format: 'email', description: 'Email address of the user' }),
                ),
                userId: Type.Optional(
                  Type.String({ description: 'Unique identifier for the user in your database' }),
                ),
              },
              {
                minProperties: 1,
                description: 'User identification requires a userId, email or both',
              },
            ),
          },
          { description: 'Delete a user' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/upsert',
    describeRoute({
      description: 'Endpoint to create or update a user.',
      operationId: 'upsertUser',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      { meta: Type.Object({ requestId: Type.String(), status: Type.Number() }) },
                      {
                        description:
                          'The basic response containing the unique ID of the request and the response status',
                      },
                    ),
                    Type.Object(
                      { message: Type.String({ examples: ['User will be created or updated'] }) },
                      { description: 'The message specifies what is done' },
                    ),
                    Type.Object(
                      {
                        rejected: Type.Optional(
                          Type.Record(Type.String(), Type.String(), {
                            description:
                              'If validation fails, specifies property name and error description',
                            examples: [{ created_at: 'Expected a date but found a boolean.' }],
                          }),
                        ),
                      },
                      {
                        description:
                          'Specifies if any warnings occurred when validating the properties',
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
          description: 'User will be created',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Intersect([
                      Type.Object(
                        { meta: Type.Object({ requestId: Type.String(), status: Type.Number() }) },
                        {
                          description:
                            'The basic response containing the unique ID of the request and the response status',
                        },
                      ),
                      Type.Object(
                        { message: Type.String() },
                        { description: 'The message specifies what is done' },
                      ),
                    ]),
                    Type.Object(
                      {
                        errors: Type.Object(
                          {
                            fields: Type.Optional(
                              Type.Record(Type.String(), Type.String(), {
                                description: 'All input fields that seemed incorrect',
                              }),
                            ),
                            parameters: Type.Optional(
                              Type.Object(
                                {
                                  header: Type.Optional(Type.Record(Type.String(), Type.String())),
                                  path: Type.Optional(Type.Record(Type.String(), Type.String())),
                                  query: Type.Optional(Type.Record(Type.String(), Type.String())),
                                },
                                {
                                  description:
                                    'All query-, header- and path- parameters that seemed incorrect',
                                },
                              ),
                            ),
                          },
                          {
                            description:
                              'Map that sums up all received values that seemed incorrect',
                          },
                        ),
                      },
                      { description: 'Specify the fields and/ or parameters that had errors' },
                    ),
                  ]),
                ),
              ),
            },
          },
          description: 'Bad request, some fields or parameters are incorrect',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      { meta: Type.Object({ requestId: Type.String(), status: Type.Number() }) },
                      {
                        description:
                          'The basic response containing the unique ID of the request and the response status',
                      },
                    ),
                    Type.Object(
                      { message: Type.String() },
                      { description: 'The message specifies what is done' },
                    ),
                  ]),
                ),
              ),
            },
          },
          description: 'No API Key was provided or the key is not authorised to perform the action',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      { meta: Type.Object({ requestId: Type.String(), status: Type.Number() }) },
                      {
                        description:
                          'The basic response containing the unique ID of the request and the response status',
                      },
                    ),
                    Type.Object(
                      { message: Type.String() },
                      { description: 'The message specifies what is done' },
                    ),
                  ]),
                ),
              ),
            },
          },
          description: 'The API Key provided is currently not enabled',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      { meta: Type.Object({ requestId: Type.String(), status: Type.Number() }) },
                      {
                        description:
                          'The basic response containing the unique ID of the request and the response status',
                      },
                    ),
                    Type.Object(
                      { message: Type.String() },
                      { description: 'The message specifies what is done' },
                    ),
                  ]),
                ),
              ),
            },
          },
          description: 'Too many API requests were send',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      { meta: Type.Object({ requestId: Type.String(), status: Type.Number() }) },
                      {
                        description:
                          'The basic response containing the unique ID of the request and the response status',
                      },
                    ),
                    Type.Object(
                      { message: Type.String() },
                      { description: 'The message specifies what is done' },
                    ),
                  ]),
                ),
              ),
            },
          },
          description: 'An unexpected error occurred',
          headers: {
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Create or update user',
      tags: ['Users'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            identification: Type.Object(
              {
                email: Type.Optional(
                  Type.String({ format: 'email', description: 'Email address of the user' }),
                ),
                userId: Type.Optional(
                  Type.String({ description: 'Unique identifier for the user in your database' }),
                ),
              },
              {
                minProperties: 1,
                description: 'User identification requires a userId, email or both',
              },
            ),
            properties: Type.Optional(
              Type.Record(
                Type.String(),
                Type.Union([
                  Type.Union([Type.String(), Type.Null()]),
                  Type.Boolean(),
                  Type.Number(),
                  Type.Array(Type.String()),
                ]),
                {
                  description:
                    'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
                },
              ),
            ),
          },
          { description: 'Update properties of a user' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
