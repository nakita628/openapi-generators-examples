import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  FaxLineAddUserRequestSchema,
  FaxLineCreateRequestSchema,
  FaxLineDeleteRequestSchema,
  FaxLineRemoveUserRequestSchema,
  ErrorResponseSchema,
  FaxLineResponseSchema,
  FaxLineAreaCodeGetResponseSchema,
  FaxLineListResponseSchema,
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

export const faxLineHandler = new Hono()
  .put(
    '/fax_line/add_user',
    describeRoute({
      tags: ['Fax Line'],
      summary: 'Add Fax Line User',
      description: 'Grants a user access to the specified Fax Line.',
      operationId: 'faxLineAddUser',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FaxLineResponseSchema)),
              examples: { example: { $ref: '#/components/examples/FaxLineResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }],
    }),
    validator('json', toStandardSchemaV1(FaxLineAddUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fax_line/area_codes',
    describeRoute({
      tags: ['Fax Line'],
      summary: 'Get Available Fax Line Area Codes',
      description: 'Returns a list of available area codes for a given state/province and city',
      operationId: 'faxLineAreaCodeGet',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FaxLineAreaCodeGetResponseSchema)),
              examples: { example: { $ref: '#/components/examples/FaxLineAreaCodeGetResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          country: Type.Union([Type.Literal('CA'), Type.Literal('US'), Type.Literal('UK')], {
            examples: ['US'],
          }),
          state: Type.Optional(
            Type.Union([
              Type.Literal('AK'),
              Type.Literal('AL'),
              Type.Literal('AR'),
              Type.Literal('AZ'),
              Type.Literal('CA'),
              Type.Literal('CO'),
              Type.Literal('CT'),
              Type.Literal('DC'),
              Type.Literal('DE'),
              Type.Literal('FL'),
              Type.Literal('GA'),
              Type.Literal('HI'),
              Type.Literal('IA'),
              Type.Literal('ID'),
              Type.Literal('IL'),
              Type.Literal('IN'),
              Type.Literal('KS'),
              Type.Literal('KY'),
              Type.Literal('LA'),
              Type.Literal('MA'),
              Type.Literal('MD'),
              Type.Literal('ME'),
              Type.Literal('MI'),
              Type.Literal('MN'),
              Type.Literal('MO'),
              Type.Literal('MS'),
              Type.Literal('MT'),
              Type.Literal('NC'),
              Type.Literal('ND'),
              Type.Literal('NE'),
              Type.Literal('NH'),
              Type.Literal('NJ'),
              Type.Literal('NM'),
              Type.Literal('NV'),
              Type.Literal('NY'),
              Type.Literal('OH'),
              Type.Literal('OK'),
              Type.Literal('OR'),
              Type.Literal('PA'),
              Type.Literal('RI'),
              Type.Literal('SC'),
              Type.Literal('SD'),
              Type.Literal('TN'),
              Type.Literal('TX'),
              Type.Literal('UT'),
              Type.Literal('VA'),
              Type.Literal('VT'),
              Type.Literal('WA'),
              Type.Literal('WI'),
              Type.Literal('WV'),
              Type.Literal('WY'),
            ]),
          ),
          province: Type.Optional(
            Type.Union([
              Type.Literal('AB'),
              Type.Literal('BC'),
              Type.Literal('MB'),
              Type.Literal('NB'),
              Type.Literal('NL'),
              Type.Literal('NT'),
              Type.Literal('NS'),
              Type.Literal('NU'),
              Type.Literal('ON'),
              Type.Literal('PE'),
              Type.Literal('QC'),
              Type.Literal('SK'),
              Type.Literal('YT'),
            ]),
          ),
          city: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fax_line/create',
    describeRoute({
      tags: ['Fax Line'],
      summary: 'Purchase Fax Line',
      description: 'Purchases a new Fax Line',
      operationId: 'faxLineCreate',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FaxLineResponseSchema)),
              examples: { example: { $ref: '#/components/examples/FaxLineResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }],
    }),
    validator('json', toStandardSchemaV1(FaxLineCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fax_line',
    describeRoute({
      tags: ['Fax Line'],
      summary: 'Get Fax Line',
      description: 'Returns the properties and settings of a Fax Line.',
      operationId: 'faxLineGet',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FaxLineResponseSchema)),
              examples: { example: { $ref: '#/components/examples/FaxLineResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ number: Type.String({ examples: ['123-123-1234'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fax_line',
    describeRoute({
      tags: ['Fax Line'],
      summary: 'Delete Fax Line',
      description: 'Deletes the specified Fax Line from the subscription.',
      operationId: 'faxLineDelete',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: { 'application/json': {} },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }],
    }),
    validator('json', toStandardSchemaV1(FaxLineDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fax_line/list',
    describeRoute({
      tags: ['Fax Line'],
      summary: 'List Fax Lines',
      description: 'Returns the properties and settings of multiple Fax Lines.',
      operationId: 'faxLineList',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FaxLineListResponseSchema)),
              examples: { example: { $ref: '#/components/examples/FaxLineListResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          account_id: Type.Optional(
            Type.String({ examples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'] }),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          show_team_lines: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fax_line/remove_user',
    describeRoute({
      tags: ['Fax Line'],
      summary: 'Remove Fax Line Access',
      description: "Removes a user's access to the specified Fax Line",
      operationId: 'faxLineRemoveUser',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FaxLineResponseSchema)),
              examples: { example: { $ref: '#/components/examples/FaxLineResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }],
    }),
    validator('json', toStandardSchemaV1(FaxLineRemoveUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
