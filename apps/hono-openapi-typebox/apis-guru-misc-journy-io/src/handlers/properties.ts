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

export const propertiesHandler = new Hono()
  .get(
    '/properties/accounts',
    describeRoute({
      description: 'Endpoint to list account properties.',
      operationId: 'getAccountProperties',
      responses: {
        '200': {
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
                    Type.Object({
                      data: Type.Array(
                        Type.Object(
                          {
                            group: Type.Optional(
                              Type.Object(
                                { id: Type.String(), name: Type.String() },
                                { description: 'Property group details' },
                              ),
                            ),
                            isComputed: Type.Boolean(),
                            label: Type.String(),
                            name: Type.String(),
                          },
                          { description: 'Properties details' },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
          description: 'Account Properties',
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
      summary: 'Get account properties',
      tags: ['Properties'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/properties/users',
    describeRoute({
      description: 'Endpoint to list user properties.',
      operationId: 'getUserProperties',
      responses: {
        '200': {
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
                    Type.Object({
                      data: Type.Array(
                        Type.Object(
                          {
                            group: Type.Optional(
                              Type.Object(
                                { id: Type.String(), name: Type.String() },
                                { description: 'Property group details' },
                              ),
                            ),
                            isComputed: Type.Boolean(),
                            label: Type.String(),
                            name: Type.String(),
                          },
                          { description: 'Properties details' },
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
          description: 'User Properties',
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
      summary: 'Get user properties',
      tags: ['Properties'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
