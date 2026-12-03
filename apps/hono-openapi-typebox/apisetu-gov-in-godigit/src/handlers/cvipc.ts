import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConsentArtifactSchemaSchema,
  _400ErrorResponse,
  _401ErrorResponse,
  _404ErrorResponse,
  _500ErrorResponse,
  _502ErrorResponse,
  _503ErrorResponse,
  _504ErrorResponse,
} from '../components'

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

export const cvipcHandler = new Hono().post(
  '/cvipc/certificate',
  describeRoute({
    description: 'API to verify Insurance Policy - Commercial Vehicle.',
    operationId: 'cvipc',
    responses: {
      '200': {
        content: {
          'application/pdf': {
            example: 'Response body contains contents of the certificate in PDF format.',
          },
        },
        description:
          'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
      },
      '400': _400ErrorResponse,
      '401': _401ErrorResponse,
      '404': _404ErrorResponse,
      '500': _500ErrorResponse,
      '502': _502ErrorResponse,
      '503': _503ErrorResponse,
      '504': _504ErrorResponse,
    },
    security: [{ apiKey: [], clientId: [] }],
    summary: 'Insurance Policy - Commercial Vehicle',
    tags: ['APIs'],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        certificateParameters: Type.Optional(
          Type.Object({
            DOB: Type.String({
              description: 'Date of birth in DD-MM-YYYY format',
              examples: ['31-12-1980'],
            }),
            DocumentNumber: Type.String({
              description: 'Enter Value',
              examples: ['01234567890/12345678901234567/AA11AA1111'],
            }),
            FullName: Type.String({ description: 'Full name', examples: ['Sunil Kumar'] }),
            GENDER: Type.String({
              description: 'Gender - M for male, F for female and O for other',
              examples: ['M'],
            }),
            PolicyNumber: Type.String({ description: 'PolicyNumber', examples: ['D0123456789'] }),
            SearchDocument: Type.String({
              description: 'Select Any one form the list',
              examples: ['Mobile Number,Chassis Number,Vehicle Registration Number'],
            }),
          }),
        ),
        consentArtifact: Type.Optional(ConsentArtifactSchemaSchema),
        format: Type.Literal('pdf', { description: 'The format of the certificate in response.' }),
        txnId: Type.String({
          format: 'uuid',
          description:
            'A unique transaction id for this request in UUID format. It is used for tracking the request.',
          examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
