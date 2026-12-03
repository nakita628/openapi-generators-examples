import { Elysia } from 'elysia'
import {
  ParseErrorSchema,
  SourcePositionSchema,
  CheckOplSyntaxResultSchema,
  ErrorGenericSchema,
  GenericErrorSchema,
} from '../../components/schemas'
import { OplModel } from './model'

export const opl = new Elysia()
  .model({
    ParseError: ParseErrorSchema,
    SourcePosition: SourcePositionSchema,
    CheckOplSyntaxResult: CheckOplSyntaxResultSchema,
    ErrorGeneric: ErrorGenericSchema,
    GenericError: GenericErrorSchema,
  })
  .post('/opl/syntax/check', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CheckOplSyntaxResult', 400: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['relationship'],
      summary: 'Check the syntax of an OPL file',
      description: 'The OPL file is expected in the body of the request.',
      operationId: 'checkOplSyntax',
    },
  })
