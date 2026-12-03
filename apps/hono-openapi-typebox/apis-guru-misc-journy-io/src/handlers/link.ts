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

export const linkHandler = new Hono().post(
  '/link',
  describeRoute({
    description:
      '💡 You don\'t need to use this endpoint if you use our JavaScript snippet in your application.\n\nThis endpoint is used to link web activity to a user in your application. This will help you discover which channels and campaigns work best.\n\nWhen our JavaScript snippet is embedded on your website, blog or landing pages, a cookie named "__journey" will be set.\n\nThis will only work if your website and application are under the same top level domain.\n\nWebsite, blog or landing pages\n* www.my-domain.tld\n* blog.my-domain.tld\n* landing-page.my-domain.tld\n\nApplication\n* app.my-domain.tld\n\nThe cookie on my-domain.tld will also be send to your app domain.\n\nYou should call this endpoint after the user succesfully logged in (so that you know the user\'s ID). Use the value of the cookie as device ID.',
    operationId: 'link',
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
                    { message: Type.String() },
                    { description: 'The message specifies what is done' },
                  ),
                ]),
              ),
            ),
          },
        },
        description: 'Object was created',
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
                          description: 'Map that sums up all received values that seemed incorrect',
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
    summary: 'Link web activity to user',
    tags: ['Users'],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object(
        {
          deviceId: Type.String(),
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
        { description: 'Link web activity to user' },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
