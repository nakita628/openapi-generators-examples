import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DocReqsListRequirementTypesResponseResponse,
  DocReqsRequirementTypeResponseResponse,
  GenericErrorResponseResponse,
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

export const requirementTypesHandler = new Hono()
  .get(
    '/requirement_types',
    describeRoute({
      description: 'List all requirement types ordered by created_at descending',
      operationId: 'docReqsListRequirementTypes',
      responses: {
        '200': DocReqsListRequirementTypesResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'List all requirement types',
      tags: ['Requirement Types'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'filter[name][contains]': Type.Optional(Type.String({ examples: ['utility bill'] })),
          'sort[]': Type.Optional(
            Type.Union(
              [Type.Literal('created_at'), Type.Literal('name'), Type.Literal('updated_at')],
              { examples: ['country_code'] },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requirement_types/:id',
    describeRoute({
      description: 'Retrieve a requirement type by id',
      operationId: 'docReqsRetrieveRequirementType',
      responses: {
        '200': DocReqsRequirementTypeResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a requirement types',
      tags: ['Requirement Types'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
