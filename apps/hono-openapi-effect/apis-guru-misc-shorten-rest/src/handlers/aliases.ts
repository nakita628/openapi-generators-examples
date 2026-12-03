import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AliasModelSchema,
  CreateAliasModelSchema,
  CreateAliasResponseModelSchema,
  GetAliasesModelSchema,
} from '../components'

export const aliasesHandler = new Hono()
  .get(
    '/aliases',
    describeRoute({
      description:
        'Get detailed information for a single alias by providing its alias and domain name',
      operationId: 'GetAlias',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AliasModelSchema)) },
          },
          description: 'Alias model or **null**',
        },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Get alias',
      tags: ['Alias'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('short.fyi')),
          ),
          aliasName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/aliases',
    describeRoute({
      description:
        "Update a single short URL by providing its alias and domain as a parameter, and the data you wish to update in the body of the request. If no domain is provided you will receive the alias found attached to the Short.fyi domain (if it exists and is linked to your account!)\n\n ### NOTE: \n\n ( * )If you add a metatag or a snippet with a same name to an alias and the domain it's related to, the value will be taken from the alias and not the domain \n\n ( ** ) When you update any array property (like destinations) the block is updated **completely** so you have to specify the old records to avoid deleting them\n\n ( *** ) The method updates only the specified properties so if there was no change in one of them you don't have to send it.",
      operationId: 'UpdateAlias',
      responses: { '200': { description: 'Empty response' } },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Update alias',
      tags: ['Alias'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('short.fyi')),
          ),
          aliasName: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateAliasModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aliases',
    describeRoute({
      description:
        'This POST method creates a new alias under a specified domain. If no domain is specified in the request the alias will be attached to the default domain Short.fyi \n\n **NOTE:** You can override the domain level Meta Tags and Tracking Snippets by specifying them for each URL. Any variables you add to a specific URL will always override domain level settings.',
      operationId: 'CreateAlias',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateAliasResponseModelSchema)),
            },
          },
          description: 'Response contains aliasName, domainName and full generated short link',
        },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Create alias',
      tags: ['Alias'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('short.fyi')),
          ),
          aliasName: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('@rnd'))),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateAliasModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/aliases',
    describeRoute({
      description:
        'Deletes a single alias by providing alias and domain. If no domain is provided the API will search for the matching alias within the Short.fyi domain',
      operationId: 'DeleteAlias',
      responses: { '200': { description: 'Empty response' } },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Delete alias',
      tags: ['Alias'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('short.fyi')),
          ),
          aliasName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aliases/all',
    describeRoute({
      description:
        'Obtain a list of all alias names associated with your account and given domain. Result array is in descending order by creation date. \n\n If no domain is specified you will receive a list of all the alias names you have created using the Short.fyi domain. \n\n If there are more results than the limit for the request the response will return you a value in lastId property you can specify it in the continueFrom query parameter to get the next batch of records.',
      operationId: 'GetAliases',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetAliasesModelSchema)),
            },
          },
          description: 'returns Array of aliases with lastId',
        },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Get aliases by domain',
      tags: ['Alias'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('short.fyi')),
          ),
          continueFrom: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
