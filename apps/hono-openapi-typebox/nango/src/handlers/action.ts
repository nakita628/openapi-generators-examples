import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const actionHandler = new Hono()
  .get(
    '/action/:actionId',
    describeRoute({
      deprecated: true,
      summary: 'Get action result (deprecated)',
      description:
        'Retrieves the result of an asynchronous action. See [Asynchronous action documentation](/guides/platform/functions/action-functions#trigger-asynchronously) for more details.',
      responses: {
        '200': {
          description: 'The action has completed successfully (output cannot exceed 2MB)',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      'your-properties': Type.Optional(
                        Type.String({
                          description: 'The data returned by the action',
                          examples: ['The data returned by the action'],
                        }),
                      ),
                    },
                    { description: 'The data returned by the action' },
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'No results. The action has not completed yet',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Object({
                        message: Type.Optional(
                          Type.String({ examples: ['Action not completed yet'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'The action has completed with an error',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Object({
                        message: Type.Optional(Type.String()),
                        code: Type.Optional(Type.String()),
                        payload: Type.Optional(Type.Object({})),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ actionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/action/trigger',
    describeRoute({
      deprecated: true,
      summary: 'Trigger an action (deprecated)',
      description:
        'Legacy action execution. Use POST /connections/{connectionId}/tools/{name}/calls for new synchronous callers. Existing async callers can continue using this endpoint.',
      responses: {
        '200': {
          description: 'The result of the action.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object(
                      {
                        'your-properties': Type.Optional(
                          Type.Object(
                            {},
                            {
                              description: 'The data returned by the action',
                              examples: ['The data returned by the action'],
                            },
                          ),
                        ),
                      },
                      {
                        description:
                          'The result of the legacy action when triggered synchronously (cannot exceed 2 MB).',
                      },
                    ),
                    Type.Object(
                      {
                        statusUrl: Type.String({
                          description: 'URL to poll for the action result',
                          examples: ['/action/35f461d4-e681-4957-ab14-c0ae1609431d'],
                        }),
                        id: Type.String({
                          description: 'Unique identifier for the asynchronous action',
                          examples: ['35f461d4-e681-4957-ab14-c0ae1609431d'],
                        }),
                      },
                      {
                        description:
                          'The ID and the status URL of the action to poll for the result when triggered asynchronously.',
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
        },
        '424': {
          description: 'Action http error',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Object({
                      message: Type.String(),
                      code: Type.String(),
                      payload: Type.Object({}),
                      upstream: Type.Optional(
                        Type.Object({
                          status: Type.Optional(Type.Integer()),
                          headers: Type.Optional(
                            Type.Object(
                              { 'content-type': Type.Optional(Type.String()) },
                              { patternProperties: { '^x-rate': Type.String() } },
                            ),
                          ),
                          body: Type.Optional(Type.Any()),
                        }),
                      ),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Action error',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Object({
                      message: Type.String(),
                      code: Type.String(),
                      payload: Type.Object({}),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connection-id': Type.String(),
          'provider-config-key': Type.String(),
          'x-async': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'x-max-retries': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          action_name: Type.String({ description: 'The name of the action to trigger.' }),
          input: Type.Optional(
            Type.Object(
              {},
              { description: "The necessary input for your action's 'exec' function." },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
