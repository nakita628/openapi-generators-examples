import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ComputerVisionErrorSchema, ImageUrlSchema, ReadOperationResultSchema } from '../components'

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

export const readHandler = new Hono()
  .post(
    '/read/core/asyncBatchAnalyze',
    describeRoute({
      description:
        "Use this interface to get the result of a Read operation, employing the state-of-the-art Optical Character Recognition (OCR) algorithms optimized for text-heavy documents. When you use the Read File interface, the response contains a field called 'Operation-Location'. The 'Operation-Location' field contains the URL that you must use for your 'GetReadOperationResult' operation to access OCR results.​",
      operationId: 'BatchReadFile',
      responses: {
        '202': {
          description: 'The service has accepted the request and will start processing later.',
          headers: {
            'Operation-Location': {
              description:
                'URL to query for status of the operation. The operation ID will expire in 48 hours. ',
              schema: { type: 'string' },
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ComputerVisionErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('json', toStandardSchemaV1(ImageUrlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/read/operations/:operationId',
    describeRoute({
      description:
        "This interface is used for getting OCR results of Read operation. The URL to this interface should be retrieved from 'Operation-Location' field returned from Batch Read File interface.",
      operationId: 'GetReadOperationResult',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful Get Read Operation Result request': {
                  $ref: '#/components/examples/Successful_Get_Read_Operation_Result_request',
                },
              },
              schema: resolver(toStandardSchemaV1(ReadOperationResultSchema)),
            },
          },
          description: 'Returns the read operation status.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ComputerVisionErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ operationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
