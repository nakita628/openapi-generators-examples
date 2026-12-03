import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { CheckOplSyntaxResultSchema, ErrorGenericSchema } from '../components'

export const oplHandler = new Hono().post(
  '/opl/syntax/check',
  describeRoute({
    description: 'The OPL file is expected in the body of the request.',
    operationId: 'checkOplSyntax',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(CheckOplSyntaxResultSchema) } },
        description: 'checkOplSyntaxResult',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
        description: 'errorGeneric',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
        description: 'errorGeneric',
      },
    },
    summary: 'Check the syntax of an OPL file',
    tags: ['relationship'],
  }),
  (c) => { throw new Error('Not implemented') },
)
