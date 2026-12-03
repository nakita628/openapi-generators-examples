import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { StatementResponseSchema, YodleeErrorSchema } from '../components'

export const statementsHandler = new Hono().get(
  '/statements',
  describeRoute({
    deprecated: false,
    description:
      'The statements service is used to get the list of statement related information. <br>By default, all the latest statements of active and to be closed accounts are retrieved for the user. <br>Certain sites do not have both a statement date and a due date. When a fromDate is passed as an input, all the statements that have the due date on or after the passed date are retrieved. <br>For sites that do not have the due date, statements that have the statement date on or after the passed date are retrieved. <br>The default value of "isLatest" is true. To retrieve historical statements isLatest needs to be set to false.<br>',
    operationId: 'getStatements',
    responses: {
      '200': {
        content: {
          'application/json;charset=UTF-8': {
            schema: resolver(Schema.toStandardSchemaV1(StatementResponseSchema)),
          },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json;charset=UTF-8': {
            schema: resolver(Schema.toStandardSchemaV1(YodleeErrorSchema)),
          },
        },
        description:
          'Y800 : Invalid value for accountId<br>Y800 : Invalid value for status<br>Y805 : Multiple containers not supported<br>Y800 : Invalid value for container<br>Y800 : Invalid value for isLatest<br>Y800 : Invalid value for fromDate<br>',
      },
      '401': { content: {}, description: 'Unauthorized' },
      '404': { content: {}, description: 'Not Found' },
    },
    summary: 'Get Statements',
    tags: ['Statements'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.optionalKey(Schema.String),
        container: Schema.optionalKey(Schema.String),
        fromDate: Schema.optionalKey(Schema.String),
        isLatest: Schema.optionalKey(Schema.String),
        status: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
