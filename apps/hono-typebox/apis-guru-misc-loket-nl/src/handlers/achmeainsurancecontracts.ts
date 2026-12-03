import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const achmeainsurancecontractsHandler = new Hono()
  .get(
    '/achmeainsurancecontracts',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/achmeainsurancecontracts/:achmeaInsuranceContractId/insuredwagecalculationpercentages',
    tbValidator(
      'param',
      Type.Object({ achmeaInsuranceContractId: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
