import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ComputerVisionErrorSchema, TextOperationResultSchema } from '../components'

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

export const textOperationsHandler = new Hono().get(
  '/textOperations/:operationId',
  describeRoute({
    description:
      "This interface is used for getting text operation result. The URL to this interface should be retrieved from 'Operation-Location' field returned from Recognize Text interface.",
    operationId: 'GetTextOperationResult',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'Successful Get Text Operation Result request': {
                $ref: '#/components/examples/Successful_Get_Text_Operation_Result_request',
              },
            },
            schema: resolver(toStandardSchemaV1(TextOperationResultSchema)),
          },
        },
        description: 'Returns the operation status.',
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
