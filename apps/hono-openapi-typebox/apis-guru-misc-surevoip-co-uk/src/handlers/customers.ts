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

export const customersHandler = new Hono()
  .get(
    '/customers',
    describeRoute({
      responses: {
        '302': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ location: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Found',
          headers: {
            Location: { description: 'URL of customer account', schema: { type: 'string' } },
          },
          links: {
            GetCustomer: {
              description: "The 'location' URL contains the customer account\n",
              operationId: 'getCustomer',
              parameters: { account: '$response.body#/location' },
            },
          },
        },
      },
      summary: 'List all customers or find your own account',
      tags: ['customers'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:account',
    describeRoute({
      operationId: 'getCustomer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    address: Type.Optional(Type.String()),
                    balance: Type.Optional(Type.Integer()),
                    city: Type.Optional(Type.String()),
                    company_name: Type.Optional(Type.String()),
                    company_website: Type.Optional(Type.String()),
                    country: Type.Optional(Type.String()),
                    creditlimit: Type.Optional(Type.String()),
                    email: Type.Optional(Type.String()),
                    fax: Type.Optional(Type.String()),
                    firstname: Type.Optional(Type.String()),
                    lastname: Type.Optional(Type.String()),
                    phone: Type.Optional(Type.String()),
                    postcode: Type.Optional(Type.String()),
                    state: Type.Optional(Type.String()),
                    username: Type.Optional(Type.Integer()),
                  }),
                ),
              ),
            },
          },
          description: 'Found',
        },
      },
      summary: 'Represents a customer',
      tags: ['customers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:account/announcements',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    list: Type.Optional(
                      Type.Array(Paths1announcementsPostResponses201ContentApplication1jsonSchema),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1announcements/post/responses/403/content/application~1json/schema',
              },
            },
          },
          description: 'Not found',
        },
      },
      summary: 'List of announcement audio files',
      tags: ['announcements'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:account/announcements/:announcement_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1announcements/post/responses/201/content/application~1json/schema',
              },
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ error: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Not found',
        },
      },
      summary: 'Represents an announcement audio file',
      tags: ['announcements'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ announcement_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:account/announcements/:announcement_id',
    describeRoute({
      responses: {
        '404': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1announcements/post/responses/403/content/application~1json/schema',
              },
            },
          },
          description: 'Not found',
        },
        '410': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1announcements/post/responses/403/content/application~1json/schema',
              },
            },
          },
          description: 'Gone',
        },
      },
      summary: 'Delete an announcement audio file',
      tags: ['announcements'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
