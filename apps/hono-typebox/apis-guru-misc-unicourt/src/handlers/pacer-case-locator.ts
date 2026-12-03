import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const pacerCaseLocatorHandler = new Hono()
  .get(
    '/pacerCaseLocator/caseSearch/allCourts',
    tbValidator(
      'query',
      Type.Object({
        pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
        pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
        caseNumber: Type.Optional(
          Type.Union([
            Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
            Type.Null(),
          ]),
        ),
        pacerCaseId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        caseOffice: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseSequenceNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseYear: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        caseTypeArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        courtRegionIdArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        caseFiledStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseFiledEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        sortParameterQuery: Type.Optional(
          Type.Union([
            Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
            Type.Null(),
          ]),
        ),
        caseStatus: Type.Optional(
          Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
  .get(
    '/pacerCaseLocator/caseSearch/appealCourts',
    tbValidator(
      'query',
      Type.Object({
        pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
        pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
        caseNumber: Type.Optional(
          Type.Union([
            Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
            Type.Null(),
          ]),
        ),
        pacerCaseId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        caseOffice: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        caseSequenceNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseYear: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseTypeArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        natureOfSuitsArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        courtRegionIdArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        caseFiledStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseFiledEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        sortParameterQuery: Type.Optional(
          Type.Union([
            Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
            Type.Null(),
          ]),
        ),
        caseStatus: Type.Optional(
          Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
  .get(
    '/pacerCaseLocator/caseSearch/bankruptcyCourts',
    tbValidator(
      'query',
      Type.Object({
        pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
        pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
        caseNumber: Type.Optional(
          Type.Union([
            Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
            Type.Null(),
          ]),
        ),
        pacerCaseId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        caseOffice: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseSequenceNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseYear: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseTypeArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        federalBankruptcyChapterArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        courtRegionIdArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        caseFiledStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseFiledEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseDischargedStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseDischargedEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseDismissedStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseDismissedEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        sortParameterQuery: Type.Optional(
          Type.Union([
            Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
            Type.Null(),
          ]),
        ),
        caseStatus: Type.Optional(
          Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
  .get(
    '/pacerCaseLocator/caseSearch/civilCourts',
    tbValidator(
      'query',
      Type.Object({
        pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
        pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
        caseNumber: Type.Optional(
          Type.Union([
            Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
            Type.Null(),
          ]),
        ),
        pacerCaseId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        caseOffice: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseSequenceNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseYear: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseTypeArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        natureOfSuitsArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        courtRegionIdArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        caseFiledStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseFiledEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        sortParameterQuery: Type.Optional(
          Type.Union([
            Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
            Type.Null(),
          ]),
        ),
        caseStatus: Type.Optional(
          Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
  .get(
    '/pacerCaseLocator/caseSearch/criminalCourts',
    tbValidator(
      'query',
      Type.Object({
        pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
        pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
        caseNumber: Type.Optional(
          Type.Union([
            Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
            Type.Null(),
          ]),
        ),
        pacerCaseId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        caseOffice: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseSequenceNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseYear: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseTypeArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        courtRegionIdArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        caseFiledStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseFiledEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        sortParameterQuery: Type.Optional(
          Type.Union([
            Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
            Type.Null(),
          ]),
        ),
        caseStatus: Type.Optional(
          Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
  .get(
    '/pacerCaseLocator/caseSearch/multiDistrictCourts',
    tbValidator(
      'query',
      Type.Object({
        pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
        pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
        caseNumber: Type.Optional(
          Type.Union([
            Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
            Type.Null(),
          ]),
        ),
        jpmlNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pacerCaseId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        caseOffice: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseSequenceNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseYear: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseTypeArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        courtRegionIdArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        caseFiledStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseFiledEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        sortParameterQuery: Type.Optional(
          Type.Union([
            Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
            Type.Null(),
          ]),
        ),
        caseStatus: Type.Optional(
          Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
  .get(
    '/pacerCaseLocator/partySearch/allCourts',
    tbValidator(
      'query',
      Type.Object({
        pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
        pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
        caseNumber: Type.Optional(
          Type.Union([
            Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
            Type.Null(),
          ]),
        ),
        pacerCaseId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        lastName: Type.Optional(
          Type.Union([Type.String({ maxLength: 50, examples: ['John'] }), Type.Null()]),
        ),
        firstName: Type.Optional(
          Type.Union([Type.String({ maxLength: 100, examples: ['John'] }), Type.Null()]),
        ),
        middleName: Type.Optional(
          Type.Union([Type.String({ maxLength: 100, examples: ['Doe'] }), Type.Null()]),
        ),
        generation: Type.Optional(
          Type.Union([Type.String({ maxLength: 5, examples: ['III'] }), Type.Null()]),
        ),
        partyType: Type.Optional(
          Type.Union([Type.String({ maxLength: 50, examples: ['ptf'] }), Type.Null()]),
        ),
        partyExactNameMatch: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        partyRoleArray: Type.Optional(
          Type.Array(
            Type.Union([Type.String({ maxLength: 50, examples: ['plantiff'] }), Type.Null()]),
          ),
        ),
        caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        caseOffice: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseSequenceNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseYear: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseTypeArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        courtRegionIdArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        caseYearFrom: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseYearTo: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseFiledStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseFiledEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        sortParameterQuery: Type.Optional(
          Type.Union([
            Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
            Type.Null(),
          ]),
        ),
        caseStatus: Type.Optional(
          Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
  .get(
    '/pacerCaseLocator/partySearch/appealCourts',
    tbValidator(
      'query',
      Type.Object({
        pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
        pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
        caseNumber: Type.Optional(
          Type.Union([
            Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
            Type.Null(),
          ]),
        ),
        pacerCaseId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        lastName: Type.Optional(
          Type.Union([Type.String({ maxLength: 50, examples: ['John'] }), Type.Null()]),
        ),
        firstName: Type.Optional(
          Type.Union([Type.String({ maxLength: 100, examples: ['John'] }), Type.Null()]),
        ),
        middleName: Type.Optional(
          Type.Union([Type.String({ maxLength: 100, examples: ['Doe'] }), Type.Null()]),
        ),
        generation: Type.Optional(
          Type.Union([Type.String({ maxLength: 5, examples: ['III'] }), Type.Null()]),
        ),
        partyType: Type.Optional(
          Type.Union([Type.String({ maxLength: 50, examples: ['ptf'] }), Type.Null()]),
        ),
        partyExactNameMatch: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        partyRoleArray: Type.Optional(
          Type.Array(
            Type.Union([Type.String({ maxLength: 50, examples: ['plantiff'] }), Type.Null()]),
          ),
        ),
        caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        caseOffice: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseSequenceNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseYear: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseTypeArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        courtRegionIdArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        caseYearFrom: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseYearTo: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseFiledStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseFiledEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        sortParameterQuery: Type.Optional(
          Type.Union([
            Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
            Type.Null(),
          ]),
        ),
        caseStatus: Type.Optional(
          Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
  .get(
    '/pacerCaseLocator/partySearch/bankruptcyCourts',
    tbValidator(
      'query',
      Type.Object({
        pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
        pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
        caseNumber: Type.Optional(
          Type.Union([
            Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
            Type.Null(),
          ]),
        ),
        pacerCaseId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        lastName: Type.Optional(
          Type.Union([Type.String({ maxLength: 50, examples: ['John'] }), Type.Null()]),
        ),
        firstName: Type.Optional(
          Type.Union([Type.String({ maxLength: 100, examples: ['John'] }), Type.Null()]),
        ),
        middleName: Type.Optional(
          Type.Union([Type.String({ maxLength: 100, examples: ['Doe'] }), Type.Null()]),
        ),
        generation: Type.Optional(
          Type.Union([Type.String({ maxLength: 5, examples: ['III'] }), Type.Null()]),
        ),
        partyType: Type.Optional(
          Type.Union([Type.String({ maxLength: 50, examples: ['ptf'] }), Type.Null()]),
        ),
        partyExactNameMatch: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        partyRoleArray: Type.Optional(
          Type.Array(
            Type.Union([Type.String({ maxLength: 50, examples: ['plantiff'] }), Type.Null()]),
          ),
        ),
        caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        caseOffice: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseSequenceNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseYear: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseTypeArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        courtRegionIdArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        caseYearFrom: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseYearTo: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ssnOrEin: Type.Optional(Type.Union([Type.String({ maxLength: 9 }), Type.Null()])),
        fourDigitSsn: Type.Optional(Type.Union([Type.String({ maxLength: 4 }), Type.Null()])),
        caseFiledStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseFiledEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseDischargedStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseDischargedEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseDismissedStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseDismissedEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        sortParameterQuery: Type.Optional(
          Type.Union([
            Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
            Type.Null(),
          ]),
        ),
        caseStatus: Type.Optional(
          Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
  .get(
    '/pacerCaseLocator/partySearch/civilCourts',
    tbValidator(
      'query',
      Type.Object({
        pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
        pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
        caseNumber: Type.Optional(
          Type.Union([
            Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
            Type.Null(),
          ]),
        ),
        pacerCaseId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        lastName: Type.Optional(
          Type.Union([Type.String({ maxLength: 50, examples: ['John'] }), Type.Null()]),
        ),
        firstName: Type.Optional(
          Type.Union([Type.String({ maxLength: 100, examples: ['John'] }), Type.Null()]),
        ),
        middleName: Type.Optional(
          Type.Union([Type.String({ maxLength: 100, examples: ['Doe'] }), Type.Null()]),
        ),
        generation: Type.Optional(
          Type.Union([Type.String({ maxLength: 5, examples: ['III'] }), Type.Null()]),
        ),
        partyType: Type.Optional(
          Type.Union([Type.String({ maxLength: 50, examples: ['ptf'] }), Type.Null()]),
        ),
        partyExactNameMatch: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        partyRoleArray: Type.Optional(
          Type.Array(
            Type.Union([Type.String({ maxLength: 50, examples: ['plantiff'] }), Type.Null()]),
          ),
        ),
        caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        caseOffice: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseSequenceNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseYear: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseTypeArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        courtRegionIdArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        caseYearFrom: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseYearTo: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseFiledStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseFiledEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        sortParameterQuery: Type.Optional(
          Type.Union([
            Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
            Type.Null(),
          ]),
        ),
        caseStatus: Type.Optional(
          Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
  .get(
    '/pacerCaseLocator/partySearch/criminalCourts',
    tbValidator(
      'query',
      Type.Object({
        pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
        pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
        caseNumber: Type.Optional(
          Type.Union([
            Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
            Type.Null(),
          ]),
        ),
        pacerCaseId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        lastName: Type.Optional(
          Type.Union([Type.String({ maxLength: 50, examples: ['John'] }), Type.Null()]),
        ),
        firstName: Type.Optional(
          Type.Union([Type.String({ maxLength: 100, examples: ['John'] }), Type.Null()]),
        ),
        middleName: Type.Optional(
          Type.Union([Type.String({ maxLength: 100, examples: ['Doe'] }), Type.Null()]),
        ),
        generation: Type.Optional(
          Type.Union([Type.String({ maxLength: 5, examples: ['III'] }), Type.Null()]),
        ),
        partyType: Type.Optional(
          Type.Union([Type.String({ maxLength: 50, examples: ['ptf'] }), Type.Null()]),
        ),
        partyExactNameMatch: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        partyRoleArray: Type.Optional(
          Type.Array(
            Type.Union([Type.String({ maxLength: 50, examples: ['plantiff'] }), Type.Null()]),
          ),
        ),
        caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        caseOffice: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseSequenceNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseYear: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseTypeArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        courtRegionIdArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        caseYearFrom: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseYearTo: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseFiledStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseFiledEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        sortParameterQuery: Type.Optional(
          Type.Union([
            Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
            Type.Null(),
          ]),
        ),
        caseStatus: Type.Optional(
          Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
  .get(
    '/pacerCaseLocator/partySearch/multiDistrictCourts',
    tbValidator(
      'query',
      Type.Object({
        pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
        pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
        caseNumber: Type.Optional(
          Type.Union([
            Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
            Type.Null(),
          ]),
        ),
        jpmlNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pacerCaseId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        lastName: Type.Optional(
          Type.Union([Type.String({ maxLength: 50, examples: ['John'] }), Type.Null()]),
        ),
        firstName: Type.Optional(
          Type.Union([Type.String({ maxLength: 100, examples: ['John'] }), Type.Null()]),
        ),
        middleName: Type.Optional(
          Type.Union([Type.String({ maxLength: 100, examples: ['Doe'] }), Type.Null()]),
        ),
        generation: Type.Optional(
          Type.Union([Type.String({ maxLength: 5, examples: ['III'] }), Type.Null()]),
        ),
        partyType: Type.Optional(
          Type.Union([Type.String({ maxLength: 50, examples: ['ptf'] }), Type.Null()]),
        ),
        partyExactNameMatch: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        partyRoleArray: Type.Optional(
          Type.Array(
            Type.Union([Type.String({ maxLength: 50, examples: ['plantiff'] }), Type.Null()]),
          ),
        ),
        caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        caseOffice: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseSequenceNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseYear: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseTypeArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        courtRegionIdArray: Type.Optional(
          Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
        ),
        caseYearFrom: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseYearTo: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseFiledStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseFiledEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedStartDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        caseTerminatedEndDate: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
            Type.Null(),
          ]),
        ),
        sortParameterQuery: Type.Optional(
          Type.Union([
            Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
            Type.Null(),
          ]),
        ),
        caseStatus: Type.Optional(
          Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
