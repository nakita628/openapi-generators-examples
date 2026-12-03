import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const customersHandler = new Hono()
  .get(
    '/customers',
    describeRoute({
      responses: {
        '302': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ location: Schema.optionalKey(Schema.String) }),
                ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    address: Schema.optionalKey(Schema.String),
                    balance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    city: Schema.optionalKey(Schema.String),
                    company_name: Schema.optionalKey(Schema.String),
                    company_website: Schema.optionalKey(Schema.String),
                    country: Schema.optionalKey(Schema.String),
                    creditlimit: Schema.optionalKey(Schema.String),
                    email: Schema.optionalKey(Schema.String),
                    fax: Schema.optionalKey(Schema.String),
                    firstname: Schema.optionalKey(Schema.String),
                    lastname: Schema.optionalKey(Schema.String),
                    phone: Schema.optionalKey(Schema.String),
                    postcode: Schema.optionalKey(Schema.String),
                    state: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    list: Schema.optionalKey(
                      Schema.Array(
                        Paths1announcementsPostResponses201ContentApplication1jsonSchema,
                      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ error: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Not found',
        },
      },
      summary: 'Represents an announcement audio file',
      tags: ['announcements'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ announcement_id: Schema.String })),
    ),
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
