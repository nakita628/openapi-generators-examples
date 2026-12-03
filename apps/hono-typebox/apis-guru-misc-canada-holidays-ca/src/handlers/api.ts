import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiHandler = new Hono()
  .get('/api/v1', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/holidays',
    tbValidator(
      'query',
      Type.Object({
        year: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2023' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 2016,
                () => 'must be >= 2016',
              ),
              (value) => Number(value) <= 2029,
              () => 'must be <= 2029',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        federal: Type.Optional(
          Type.Union([
            Type.Literal('1'),
            Type.Literal('0'),
            Type.Literal('true'),
            Type.Literal('false'),
          ]),
        ),
        optional: Type.Optional(
          Type.Union(
            [Type.Literal('1'), Type.Literal('0'), Type.Literal('true'), Type.Literal('false')],
            { default: 'false' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/holidays/:holidayId',
    tbValidator(
      'param',
      Type.Object({
        holidayId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 32,
            () => 'must be <= 32',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        year: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2023' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 2016,
                () => 'must be >= 2016',
              ),
              (value) => Number(value) <= 2029,
              () => 'must be <= 2029',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        optional: Type.Optional(
          Type.Union(
            [Type.Literal('1'), Type.Literal('0'), Type.Literal('true'), Type.Literal('false')],
            { default: 'false' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/provinces',
    tbValidator(
      'query',
      Type.Object({
        year: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2023' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 2016,
                () => 'must be >= 2016',
              ),
              (value) => Number(value) <= 2029,
              () => 'must be <= 2029',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        optional: Type.Optional(
          Type.Union(
            [Type.Literal('1'), Type.Literal('0'), Type.Literal('true'), Type.Literal('false')],
            { default: 'false' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/provinces/:provinceId',
    tbValidator(
      'param',
      Type.Object({
        provinceId: Type.Union(
          [
            Type.Literal('AB'),
            Type.Literal('BC'),
            Type.Literal('MB'),
            Type.Literal('NB'),
            Type.Literal('NL'),
            Type.Literal('NS'),
            Type.Literal('NT'),
            Type.Literal('NU'),
            Type.Literal('ON'),
            Type.Literal('PE'),
            Type.Literal('QC'),
            Type.Literal('SK'),
            Type.Literal('YT'),
          ],
          { examples: ['MB'] },
        ),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        year: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2023' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 2016,
                () => 'must be >= 2016',
              ),
              (value) => Number(value) <= 2029,
              () => 'must be <= 2029',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        optional: Type.Optional(
          Type.Union(
            [Type.Literal('1'), Type.Literal('0'), Type.Literal('true'), Type.Literal('false')],
            { default: 'false' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/spec', (c) => { throw new Error('Not implemented') })
