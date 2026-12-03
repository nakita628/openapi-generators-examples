import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateCallRequestAnswerUrlSchema,
  CreateCallRequestNccoSchema,
  ConversationUuidSchema,
} from '../components'

export const rootHandler = new Hono()
  .get(
    '/',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union(
            [
              Type.Literal('started'),
              Type.Literal('ringing'),
              Type.Literal('answered'),
              Type.Literal('machine'),
              Type.Literal('completed'),
              Type.Literal('busy'),
              Type.Literal('cancelled'),
              Type.Literal('failed'),
              Type.Literal('rejected'),
              Type.Literal('timeout'),
              Type.Literal('unanswered'),
            ],
            { examples: ['started'] },
          ),
        ),
        date_start: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2016-11-14T07:45:14Z'] }),
        ),
        date_end: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2016-11-14T07:45:14Z'] }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        record_index: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'asc' }),
        ),
        conversation_uuid: Type.Optional(ConversationUuidSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/',
    tbValidator(
      'json',
      Type.Union([CreateCallRequestNccoSchema, CreateCallRequestAnswerUrlSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
