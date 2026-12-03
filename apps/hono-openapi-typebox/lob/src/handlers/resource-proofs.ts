import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResPrfIdSchema,
  ResourceProofUpdatableSchema,
  ResourceProofEditableSchema,
  MailpieceErrorResponse,
  PostResourceProofResponse,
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

export const resourceProofsHandler = new Hono()
  .get(
    '/resource_proofs/:res_prf_id',
    describeRoute({
      operationId: 'resource_proof_retrieve',
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing resource proof. You need only supply the unique resource proof identifier.',
      tags: ['Resource Proofs'],
      responses: {
        '200': {
          description: 'Returns a resource proof object',
          content: { $ref: '#/components/mediaTypes/resource_proof' },
        },
        default: MailpieceErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ res_prf_id: ResPrfIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/resource_proofs/:res_prf_id',
    describeRoute({
      operationId: 'resource_proof_update',
      summary: 'Update',
      description: 'Updates the specified resource proof.',
      tags: ['Resource Proofs'],
      responses: {
        '200': {
          description: 'Returns an updated resource proof object',
          content: { $ref: '#/components/mediaTypes/resource_proof' },
        },
        default: MailpieceErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ res_prf_id: ResPrfIdSchema }))),
    validator('json', toStandardSchemaV1(ResourceProofUpdatableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resource_proofs',
    describeRoute({
      operationId: 'resource_proof_create',
      summary: 'Create',
      description: 'Creates a new resource proof with the provided properties.',
      tags: ['Resource Proofs'],
      responses: { '201': PostResourceProofResponse, default: MailpieceErrorResponse },
    }),
    validator('json', toStandardSchemaV1(ResourceProofEditableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
