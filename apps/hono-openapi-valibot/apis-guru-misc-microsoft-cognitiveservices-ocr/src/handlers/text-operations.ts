import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ComputerVisionErrorSchema, TextOperationResultSchema } from '../components'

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
            schema: resolver(TextOperationResultSchema),
          },
        },
        description: 'Returns the operation status.',
      },
      default: {
        content: { 'application/json': { schema: resolver(ComputerVisionErrorSchema) } },
        description: 'Error response.',
      },
    },
  }),
  validator('param', v.object({ operationId: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
