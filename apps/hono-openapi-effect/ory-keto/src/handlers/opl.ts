import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { CheckOplSyntaxResultSchema, ErrorGenericSchema } from '../components'

export const oplHandler = new Hono().post(
  '/opl/syntax/check',
  describeRoute({
    description: 'The OPL file is expected in the body of the request.',
    operationId: 'checkOplSyntax',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CheckOplSyntaxResultSchema)),
          },
        },
        description: 'checkOplSyntaxResult',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
        },
        description: 'errorGeneric',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
        },
        description: 'errorGeneric',
      },
    },
    summary: 'Check the syntax of an OPL file',
    tags: ['relationship'],
  }),
  (c) => { throw new Error('Not implemented') },
)
