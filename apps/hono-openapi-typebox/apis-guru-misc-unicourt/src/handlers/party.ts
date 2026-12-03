import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ExceptionSchema, PartySchema, PartyAttorneyAssociationsSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const partyHandler = new Hono()
  .get(
    '/party/:partyId',
    describeRoute({
      description: 'Retrieve the party with the specified partyId value.',
      operationId: 'getPartyById',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                AllPartiesForACase: { $ref: '#/components/examples/CaseApiPartyResponse' },
              },
              schema: resolver(toStandardSchemaV1(PartySchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                RequestedPartyIdIsInvalid: { $ref: '#/components/examples/FailureInvalidPartyId' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets details for a requested Party ID.',
      tags: ['Case Docket API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ partyId: Type.String({ minLength: 18, maxLength: 18 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/party/:partyId/associatedAttorneys',
    describeRoute({
      description: 'Retrieve the attorneys in the case with the specified partyId value.',
      operationId: 'getPartyAssociatedAttorneys',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                AttorneyAssociationsForAParty: {
                  $ref: '#/components/examples/CaseApiAttorneyAssociatedForPartyResponse',
                },
              },
              schema: resolver(toStandardSchemaV1(PartyAttorneyAssociationsSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                RequestedPartyIdIsInvalid: { $ref: '#/components/examples/FailureInvalidPartyId' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets Associated Attorney details for a requested Party ID.',
      tags: ['Case Docket API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ partyId: Type.String({ minLength: 18, maxLength: 18 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
