import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErrorJsonResponseResponse,
  ErrorTextResponseResponse,
  SuccessfulDateTimeJsonResponseResponse,
  SuccessfulDateTimeTextResponseResponse,
} from '../components'

export const ipHandler = new Hono()
  .get(
    '/ip',
    describeRoute({
      responses: {
        '200': SuccessfulDateTimeJsonResponseResponse,
        default: ErrorJsonResponseResponse,
      },
      summary:
        'request the current time based on the ip of the request. note: this is a "best guess" obtained from open-source data.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ip/:ipv4',
    describeRoute({
      responses: {
        '200': SuccessfulDateTimeJsonResponseResponse,
        default: ErrorJsonResponseResponse,
      },
      summary:
        'request the current time based on the ip of the request. note: this is a "best guess" obtained from open-source data.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ipv4: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ip/:ipv4.txt',
    describeRoute({
      responses: {
        '200': SuccessfulDateTimeTextResponseResponse,
        default: ErrorTextResponseResponse,
      },
      summary:
        'request the current time based on the ip of the request. note: this is a "best guess" obtained from open-source data.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ipv4: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
