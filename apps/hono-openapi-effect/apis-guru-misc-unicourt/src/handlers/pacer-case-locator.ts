import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ExceptionSchema, PCLCaseSchema, PCLPartySchema } from '../components'

export const pacerCaseLocatorHandler = new Hono()
  .get(
    '/pacerCaseLocator/caseSearch/allCourts',
    describeRoute({
      description: 'PACER Case Locator Case Search API for All Courts.',
      operationId: 'AllCourtsPacerCaseLocatorCaseSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLCase: { $ref: '#/components/examples/PCLCase' } },
              schema: resolver(Schema.toStandardSchemaV1(PCLCaseSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormat',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredCaseSearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldCaseSearch',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pacerUserId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 6, {
              expected: 'a string of at least 6 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['johndoe'] }),
          pacerClientCode: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['john'] }),
          caseNumber: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 3, {
                  expected: 'a string of at least 3 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['12-1234'] }),
          ),
          pacerCaseId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseTitle: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
          caseOffice: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseSequenceNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseYear: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          caseTypeArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          courtRegionIdArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          caseFiledStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseFiledEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          sortParameterQuery: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 5, {
                expected: 'a string of at least 5 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('sort=caseYear,DESC'))),
          caseStatus: Schema.optionalKey(Schema.NullOr(Schema.Literals(['open', 'closed']))),
          pageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pacerCaseLocator/caseSearch/appealCourts',
    describeRoute({
      description: 'PACER Case Locator Case Search API for Appeal Courts.',
      operationId: 'AppealCourtsPacerCaseLocatorCaseSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLCase: { $ref: '#/components/examples/PCLCase' } },
              schema: resolver(Schema.toStandardSchemaV1(PCLCaseSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormatForAppeal',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidNatureOfSuit: {
                  $ref: '#/components/examples/FailureInvalidNatureOfSuitAppeal',
                },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredCaseSearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldCaseSearch',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pacerUserId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 6, {
              expected: 'a string of at least 6 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['johndoe'] }),
          pacerClientCode: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['john'] }),
          caseNumber: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 3, {
                  expected: 'a string of at least 3 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['12-1234'] }),
          ),
          pacerCaseId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseTitle: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
          caseOffice: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          caseSequenceNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseYear: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseTypeArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          natureOfSuitsArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          courtRegionIdArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          caseFiledStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseFiledEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          sortParameterQuery: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 5, {
                expected: 'a string of at least 5 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('sort=caseYear,DESC'))),
          caseStatus: Schema.optionalKey(Schema.NullOr(Schema.Literals(['open', 'closed']))),
          pageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pacerCaseLocator/caseSearch/bankruptcyCourts',
    describeRoute({
      description: 'PACER Case Locator Case Search API for Bankruptcy Courts.',
      operationId: 'BankruptcyCourtsPacerCaseLocatorCaseSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLCase: { $ref: '#/components/examples/PCLCase' } },
              schema: resolver(Schema.toStandardSchemaV1(PCLCaseSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormatForAppeal',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidFederalBankruptcyChapter: {
                  $ref: '#/components/examples/FailureInvalidFederalBankruptcyChapterArray',
                },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidStartAndEndDischargedDate: {
                  $ref: '#/components/examples/FailurePCLCaseDischargedDateValidation',
                },
                InvalidStartAndEndDismissedDate: {
                  $ref: '#/components/examples/FailurePCLCaseDismissedDateValidation',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredCaseSearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldCaseSearch',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'PACER Case Locator Search API for Bankruptcy Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pacerUserId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 6, {
              expected: 'a string of at least 6 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['johndoe'] }),
          pacerClientCode: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['john'] }),
          caseNumber: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 3, {
                  expected: 'a string of at least 3 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['12-1234'] }),
          ),
          pacerCaseId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseTitle: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
          caseOffice: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseSequenceNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseYear: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseTypeArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          federalBankruptcyChapterArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          courtRegionIdArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          caseFiledStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseFiledEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseDischargedStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseDischargedEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseDismissedStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseDismissedEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          sortParameterQuery: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 5, {
                expected: 'a string of at least 5 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('sort=caseYear,DESC'))),
          caseStatus: Schema.optionalKey(Schema.NullOr(Schema.Literals(['open', 'closed']))),
          pageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pacerCaseLocator/caseSearch/civilCourts',
    describeRoute({
      description: 'PACER Case Locator Case Search API for Civil Courts.',
      operationId: 'CivilCourtsPacerCaseLocatorCaseSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLCase: { $ref: '#/components/examples/PCLCase' } },
              schema: resolver(Schema.toStandardSchemaV1(PCLCaseSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormatForAppeal',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidNatureOfSuit: {
                  $ref: '#/components/examples/FailureInvalidNatureOfSuitCivil',
                },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredCaseSearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldCaseSearch',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pacerUserId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 6, {
              expected: 'a string of at least 6 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['johndoe'] }),
          pacerClientCode: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['john'] }),
          caseNumber: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 3, {
                  expected: 'a string of at least 3 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['12-1234'] }),
          ),
          pacerCaseId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseTitle: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
          caseOffice: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseSequenceNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseYear: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseTypeArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          natureOfSuitsArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          courtRegionIdArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          caseFiledStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseFiledEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          sortParameterQuery: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 5, {
                expected: 'a string of at least 5 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('sort=caseYear,DESC'))),
          caseStatus: Schema.optionalKey(Schema.NullOr(Schema.Literals(['open', 'closed']))),
          pageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pacerCaseLocator/caseSearch/criminalCourts',
    describeRoute({
      description: 'PACER Case Locator Case Search API for Criminal Courts.',
      operationId: 'CriminalCourtsPacerCaseLocatorCaseSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLCase: { $ref: '#/components/examples/PCLCase' } },
              schema: resolver(Schema.toStandardSchemaV1(PCLCaseSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormatForAppeal',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredCaseSearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldCaseSearch',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pacerUserId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 6, {
              expected: 'a string of at least 6 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['johndoe'] }),
          pacerClientCode: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['john'] }),
          caseNumber: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 3, {
                  expected: 'a string of at least 3 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['12-1234'] }),
          ),
          pacerCaseId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseTitle: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
          caseOffice: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseSequenceNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseYear: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseTypeArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          courtRegionIdArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          caseFiledStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseFiledEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          sortParameterQuery: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 5, {
                expected: 'a string of at least 5 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('sort=caseYear,DESC'))),
          caseStatus: Schema.optionalKey(Schema.NullOr(Schema.Literals(['open', 'closed']))),
          pageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pacerCaseLocator/caseSearch/multiDistrictCourts',
    describeRoute({
      description: 'PACER Case Locator Case Search API for MultiDistrict Courts.',
      operationId: 'MultiDistrictCourtsPacerCaseLocatorCaseSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLCase: { $ref: '#/components/examples/PCLCase' } },
              schema: resolver(Schema.toStandardSchemaV1(PCLCaseSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormatForAppeal',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidJPMLNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidJPMLNumber',
                },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredCaseSearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldCaseSearch',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pacerUserId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 6, {
              expected: 'a string of at least 6 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['johndoe'] }),
          pacerClientCode: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['john'] }),
          caseNumber: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 3, {
                  expected: 'a string of at least 3 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['12-1234'] }),
          ),
          jpmlNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pacerCaseId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseTitle: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
          caseOffice: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseSequenceNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseYear: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseTypeArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          courtRegionIdArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          caseFiledStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseFiledEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          sortParameterQuery: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 5, {
                expected: 'a string of at least 5 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('sort=caseYear,DESC'))),
          caseStatus: Schema.optionalKey(Schema.NullOr(Schema.Literals(['open', 'closed']))),
          pageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pacerCaseLocator/partySearch/allCourts',
    describeRoute({
      description: 'PACER Case Locator Search API for All Courts.',
      operationId: 'AllCourtsPacerCaseLocatorPartySearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLParty: { $ref: '#/components/examples/PCLParty' } },
              schema: resolver(Schema.toStandardSchemaV1(PCLPartySchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormat',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidPartyExactNameMatch: {
                  $ref: '#/components/examples/FailureInvalidPartyExactNameMatch',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                LastNameNotPassedWhenFirstOrMiddlePassed: {
                  $ref: '#/components/examples/FailureLastNameNotPassedWhenFirstOrMiddlePassed',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredPartySearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldPartySearch',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pacerUserId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 6, {
              expected: 'a string of at least 6 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['johndoe'] }),
          pacerClientCode: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['john'] }),
          caseNumber: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 3, {
                  expected: 'a string of at least 3 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['12-1234'] }),
          ),
          pacerCaseId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          lastName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['John'] }),
          ),
          firstName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['John'] }),
          ),
          middleName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['Doe'] }),
          ),
          generation: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 5, {
                  expected: 'a string of at most 5 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['III'] }),
          ),
          partyType: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['ptf'] }),
          ),
          partyExactNameMatch: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          partyRoleArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ),
                  ).annotate({ jsonSchemaExamples: ['plantiff'] }),
                ),
              ),
            ),
          ),
          caseTitle: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
          caseOffice: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseSequenceNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseYear: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseTypeArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          courtRegionIdArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          caseYearFrom: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseYearTo: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseFiledStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseFiledEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          sortParameterQuery: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 5, {
                expected: 'a string of at least 5 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('sort=caseYear,DESC'))),
          caseStatus: Schema.optionalKey(Schema.NullOr(Schema.Literals(['open', 'closed']))),
          pageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pacerCaseLocator/partySearch/appealCourts',
    describeRoute({
      description: 'PACER Case Locator Party Search API for Appeal Courts.',
      operationId: 'AppealCourtsPacerCaseLocatorPartySearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLParty: { $ref: '#/components/examples/PCLParty' } },
              schema: resolver(Schema.toStandardSchemaV1(PCLPartySchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormatForAppeal',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidPartyExactNameMatch: {
                  $ref: '#/components/examples/FailureInvalidPartyExactNameMatch',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                LastNameNotPassedWhenFirstOrMiddlePassed: {
                  $ref: '#/components/examples/FailureLastNameNotPassedWhenFirstOrMiddlePassed',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredPartySearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldPartySearch',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pacerUserId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 6, {
              expected: 'a string of at least 6 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['johndoe'] }),
          pacerClientCode: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['john'] }),
          caseNumber: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 3, {
                  expected: 'a string of at least 3 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['12-1234'] }),
          ),
          pacerCaseId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          lastName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['John'] }),
          ),
          firstName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['John'] }),
          ),
          middleName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['Doe'] }),
          ),
          generation: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 5, {
                  expected: 'a string of at most 5 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['III'] }),
          ),
          partyType: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['ptf'] }),
          ),
          partyExactNameMatch: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          partyRoleArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ),
                  ).annotate({ jsonSchemaExamples: ['plantiff'] }),
                ),
              ),
            ),
          ),
          caseTitle: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
          caseOffice: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseSequenceNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseYear: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseTypeArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          courtRegionIdArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          caseYearFrom: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseYearTo: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseFiledStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseFiledEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          sortParameterQuery: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 5, {
                expected: 'a string of at least 5 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('sort=caseYear,DESC'))),
          caseStatus: Schema.optionalKey(Schema.NullOr(Schema.Literals(['open', 'closed']))),
          pageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pacerCaseLocator/partySearch/bankruptcyCourts',
    describeRoute({
      description: 'PACER Case Locator Party Search API for Bankruptcy Courts.',
      operationId: 'BankruptcyCourtsPacerCaseLocatorPartySearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLParty: { $ref: '#/components/examples/PCLParty' } },
              schema: resolver(Schema.toStandardSchemaV1(PCLPartySchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormatForAppeal',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidFourDigitSsnFormat: {
                  $ref: '#/components/examples/FailureInvalidFourDigitSsnFormat',
                },
                InvalidFourDigitSsnLength: {
                  $ref: '#/components/examples/FailureInvalidFourDigitSsnLength',
                },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidPartyExactNameMatch: {
                  $ref: '#/components/examples/FailureInvalidPartyExactNameMatch',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidSsnOrEinFormat: {
                  $ref: '#/components/examples/FailureInvalidSsnOrEinFormat',
                },
                InvalidStartAndEndDischargedDate: {
                  $ref: '#/components/examples/FailurePCLCaseDismissedDateValidation',
                },
                InvalidStartAndEndDismissedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                LastNameNotPassedWhenFirstOrMiddlePassed: {
                  $ref: '#/components/examples/FailureLastNameNotPassedWhenFirstOrMiddlePassed',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredPartySearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldPartySearch',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pacerUserId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 6, {
              expected: 'a string of at least 6 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['johndoe'] }),
          pacerClientCode: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['john'] }),
          caseNumber: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 3, {
                  expected: 'a string of at least 3 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['12-1234'] }),
          ),
          pacerCaseId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          lastName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['John'] }),
          ),
          firstName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['John'] }),
          ),
          middleName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['Doe'] }),
          ),
          generation: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 5, {
                  expected: 'a string of at most 5 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['III'] }),
          ),
          partyType: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['ptf'] }),
          ),
          partyExactNameMatch: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          partyRoleArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ),
                  ).annotate({ jsonSchemaExamples: ['plantiff'] }),
                ),
              ),
            ),
          ),
          caseTitle: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
          caseOffice: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseSequenceNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseYear: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseTypeArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          courtRegionIdArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          caseYearFrom: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseYearTo: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          ssnOrEin: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 9, {
                  expected: 'a string of at most 9 characters',
                }),
              ),
            ),
          ),
          fourDigitSsn: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4, {
                  expected: 'a string of at most 4 characters',
                }),
              ),
            ),
          ),
          caseFiledStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseFiledEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseDischargedStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseDischargedEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseDismissedStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseDismissedEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          sortParameterQuery: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 5, {
                expected: 'a string of at least 5 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('sort=caseYear,DESC'))),
          caseStatus: Schema.optionalKey(Schema.NullOr(Schema.Literals(['open', 'closed']))),
          pageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pacerCaseLocator/partySearch/civilCourts',
    describeRoute({
      description: 'PACER Case Locator Party Search API for Civil Courts.',
      operationId: 'CivilCourtsPacerCaseLocatorPartySearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLParty: { $ref: '#/components/examples/PCLParty' } },
              schema: resolver(Schema.toStandardSchemaV1(PCLPartySchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormatForAppeal',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidPartyExactNameMatch: {
                  $ref: '#/components/examples/FailureInvalidPartyExactNameMatch',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                LastNameNotPassedWhenFirstOrMiddlePassed: {
                  $ref: '#/components/examples/FailureLastNameNotPassedWhenFirstOrMiddlePassed',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredPartySearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldPartySearch',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pacerUserId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 6, {
              expected: 'a string of at least 6 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['johndoe'] }),
          pacerClientCode: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['john'] }),
          caseNumber: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 3, {
                  expected: 'a string of at least 3 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['12-1234'] }),
          ),
          pacerCaseId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          lastName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['John'] }),
          ),
          firstName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['John'] }),
          ),
          middleName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['Doe'] }),
          ),
          generation: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 5, {
                  expected: 'a string of at most 5 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['III'] }),
          ),
          partyType: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['ptf'] }),
          ),
          partyExactNameMatch: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          partyRoleArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ),
                  ).annotate({ jsonSchemaExamples: ['plantiff'] }),
                ),
              ),
            ),
          ),
          caseTitle: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
          caseOffice: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseSequenceNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseYear: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseTypeArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          courtRegionIdArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          caseYearFrom: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseYearTo: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseFiledStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseFiledEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          sortParameterQuery: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 5, {
                expected: 'a string of at least 5 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('sort=caseYear,DESC'))),
          caseStatus: Schema.optionalKey(Schema.NullOr(Schema.Literals(['open', 'closed']))),
          pageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pacerCaseLocator/partySearch/criminalCourts',
    describeRoute({
      description: 'PACER Case Locator Party Search API for Criminal Courts.',
      operationId: 'CriminalCourtsPacerCaseLocatorPartySearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLParty: { $ref: '#/components/examples/PCLParty' } },
              schema: resolver(Schema.toStandardSchemaV1(PCLPartySchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormatForAppeal',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidPartyExactNameMatch: {
                  $ref: '#/components/examples/FailureInvalidPartyExactNameMatch',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                LastNameNotPassedWhenFirstOrMiddlePassed: {
                  $ref: '#/components/examples/FailureLastNameNotPassedWhenFirstOrMiddlePassed',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredPartySearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldPartySearch',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pacerUserId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 6, {
              expected: 'a string of at least 6 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['johndoe'] }),
          pacerClientCode: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['john'] }),
          caseNumber: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 3, {
                  expected: 'a string of at least 3 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['12-1234'] }),
          ),
          pacerCaseId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          lastName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['John'] }),
          ),
          firstName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['John'] }),
          ),
          middleName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['Doe'] }),
          ),
          generation: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 5, {
                  expected: 'a string of at most 5 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['III'] }),
          ),
          partyType: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['ptf'] }),
          ),
          partyExactNameMatch: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          partyRoleArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ),
                  ).annotate({ jsonSchemaExamples: ['plantiff'] }),
                ),
              ),
            ),
          ),
          caseTitle: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
          caseOffice: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseSequenceNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseYear: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseTypeArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          courtRegionIdArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          caseYearFrom: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseYearTo: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseFiledStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseFiledEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          sortParameterQuery: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 5, {
                expected: 'a string of at least 5 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('sort=caseYear,DESC'))),
          caseStatus: Schema.optionalKey(Schema.NullOr(Schema.Literals(['open', 'closed']))),
          pageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pacerCaseLocator/partySearch/multiDistrictCourts',
    describeRoute({
      description: 'PACER Case Locator Party Search API for MultiDistrict Courts.',
      operationId: 'MultiDistrictCourtsPacerCaseLocatorPartySearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLParty: { $ref: '#/components/examples/PCLParty' } },
              schema: resolver(Schema.toStandardSchemaV1(PCLPartySchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormatForAppeal',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidJPMLNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidJPMLNumber',
                },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidPartyExactNameMatch: {
                  $ref: '#/components/examples/FailureInvalidPartyExactNameMatch',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                LastNameNotPassedWhenFirstOrMiddlePassed: {
                  $ref: '#/components/examples/FailureLastNameNotPassedWhenFirstOrMiddlePassed',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredPartySearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldPartySearch',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pacerUserId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 6, {
              expected: 'a string of at least 6 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['johndoe'] }),
          pacerClientCode: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['john'] }),
          caseNumber: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 3, {
                  expected: 'a string of at least 3 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['12-1234'] }),
          ),
          jpmlNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pacerCaseId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          lastName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['John'] }),
          ),
          firstName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['John'] }),
          ),
          middleName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['Doe'] }),
          ),
          generation: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 5, {
                  expected: 'a string of at most 5 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['III'] }),
          ),
          partyType: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['ptf'] }),
          ),
          partyExactNameMatch: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          partyRoleArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ),
                  ).annotate({ jsonSchemaExamples: ['plantiff'] }),
                ),
              ),
            ),
          ),
          caseTitle: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
          ),
          caseOffice: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseSequenceNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseYear: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseTypeArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          courtRegionIdArray: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          caseYearFrom: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseYearTo: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          caseFiledStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseFiledEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedStartDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          caseTerminatedEndDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.makeFilter((input) => [...input].length === 25, {
                  expected: 'a string of 25 characters',
                }),
              ),
            ),
          ),
          sortParameterQuery: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 5, {
                expected: 'a string of at least 5 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('sort=caseYear,DESC'))),
          caseStatus: Schema.optionalKey(Schema.NullOr(Schema.Literals(['open', 'closed']))),
          pageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
