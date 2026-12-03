import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateAFileParametersSchema } from '../components'

export const filesHandler = new Hono()
  .get(
    '/files',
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
        'purpose.in': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('check_image_front'),
              Type.Literal('check_image_back'),
              Type.Literal('form_1099_int'),
              Type.Literal('form_ss_4'),
              Type.Literal('identity_document'),
              Type.Literal('increase_statement'),
              Type.Literal('other'),
              Type.Literal('trust_formation_document'),
              Type.Literal('digital_wallet_artwork'),
              Type.Literal('digital_wallet_app_icon'),
              Type.Literal('entity_supplemental_document'),
            ]),
            {
              description:
                'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/files', tbValidator('form', CreateAFileParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/files/:file_id',
    tbValidator(
      'param',
      Type.Object({ file_id: Type.String({ description: 'The identifier of the File.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
