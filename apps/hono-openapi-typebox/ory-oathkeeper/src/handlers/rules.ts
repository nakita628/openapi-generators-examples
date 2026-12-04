import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GenericErrorSchema, RuleResponse, RulesResponse } from '../components'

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

export const rulesHandler = new Hono()
  .get(
    '/rules',
    describeRoute({
      description:
        'This method returns an array of all rules that are stored in the backend. This is useful if you want to get a full\nview of what rules you have currently in place.',
      operationId: 'listRules',
      responses: {
        '200': RulesResponse,
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'genericError',
        },
      },
      summary: 'List All Rules',
      tags: ['api'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rules/:id',
    describeRoute({
      description:
        'Use this method to retrieve a rule from the storage. If it does not exist you will receive a 404 error.',
      operationId: 'getRule',
      responses: {
        '200': RuleResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'genericError',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'genericError',
        },
      },
      summary: 'Retrieve a Rule',
      tags: ['api'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
