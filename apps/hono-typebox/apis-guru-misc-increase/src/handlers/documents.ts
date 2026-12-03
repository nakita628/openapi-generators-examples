import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const documentsHandler = new Hono()
  .get(
    '/documents',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.String({ description: 'Return the page of entries after this one.' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        entity_id: Type.Optional(
          Type.String({
            description: 'Filter Documents to ones belonging to the specified Entity.',
          }),
        ),
        'category.in': Type.Optional(
          Type.Array(Type.Literal('form_1099_int'), {
            description:
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          }),
        ),
        'created_at.after': Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          }),
        ),
        'created_at.before': Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          }),
        ),
        'created_at.on_or_after': Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          }),
        ),
        'created_at.on_or_before': Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id',
    tbValidator(
      'param',
      Type.Object({
        document_id: Type.String({ description: 'The identifier of the Document to retrieve.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
