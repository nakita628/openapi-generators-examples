import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AliasModelSchema,
  CreateAliasModelSchema,
  CreateAliasResponseModelSchema,
  GetAliasesModelSchema,
} from '../components'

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
            'application/json': { schema: resolver(toStandardSchemaV1(AliasModelSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          domainName: Type.Optional(Type.String({ default: 'short.fyi' })),
          aliasName: Type.String(),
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
      toStandardSchemaV1(
        Type.Object({
          domainName: Type.Optional(Type.String({ default: 'short.fyi' })),
          aliasName: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateAliasModelSchema)),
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
              schema: resolver(toStandardSchemaV1(CreateAliasResponseModelSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          domainName: Type.Optional(Type.String({ default: 'short.fyi' })),
          aliasName: Type.Optional(Type.String({ default: '@rnd' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateAliasModelSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          domainName: Type.Optional(Type.String({ default: 'short.fyi' })),
          aliasName: Type.String(),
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
            'application/json': { schema: resolver(toStandardSchemaV1(GetAliasesModelSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          domainName: Type.Optional(Type.String({ default: 'short.fyi' })),
          continueFrom: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
