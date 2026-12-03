import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const datasetHandler = new Hono()
  .get(
    '/:dataset/:version/fields',
    tbValidator('param', Type.Object({ dataset: Type.String(), version: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:dataset/:version/records',
    tbValidator(
      'param',
      Type.Object({
        version: Type.Optional(Type.String({ default: 'v1' })),
        dataset: Type.Optional(Type.String({ default: 'oa_citations' })),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        criteria: Type.Optional(
          Type.String({
            description:
              "Uses Lucene Query Syntax in the format of propertyName:value, propertyName:[num1 TO num2] and date range format: propertyName:[yyyyMMdd TO yyyyMMdd]. In the response please see the 'docs' element which has the list of record objects. Each record structure would consist of all the fields and their corresponding values.",
            default: '*:*',
          }),
        ),
        start: Type.Optional(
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
        rows: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
