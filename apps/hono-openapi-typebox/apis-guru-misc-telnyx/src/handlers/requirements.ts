import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DocReqsRequirementResponseResponse,
  GenericErrorResponseResponse,
  ListRequirementsResponseResponse,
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

export const requirementsHandler = new Hono()
  .get(
    '/requirements',
    describeRoute({
      description: 'List all requirements with filtering, sorting, and pagination',
      operationId: 'listRequirements',
      responses: { '200': ListRequirementsResponseResponse, default: GenericErrorResponseResponse },
      summary: 'List all requirements',
      tags: ['Requirements'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'filter[country_code]': Type.Optional(Type.String({ examples: ['US'] })),
          'filter[phone_number_type]': Type.Optional(
            Type.Union(
              [Type.Literal('local'), Type.Literal('national'), Type.Literal('toll-free')],
              { examples: ['local'] },
            ),
          ),
          'filter[action]': Type.Optional(
            Type.Union([Type.Literal('ordering'), Type.Literal('porting')], {
              examples: ['porting'],
            }),
          ),
          'sort[]': Type.Optional(
            Type.Union(
              [
                Type.Literal('action'),
                Type.Literal('country_code'),
                Type.Literal('locality'),
                Type.Literal('phone_number_type'),
              ],
              { examples: ['country_code'] },
            ),
          ),
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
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
  .get(
    '/requirements/:id',
    describeRoute({
      description: 'Retrieve a document requirement record',
      operationId: 'docReqsRetrieveDocumentRequirements',
      responses: {
        '200': DocReqsRequirementResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a document requirement',
      tags: ['Requirements'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
