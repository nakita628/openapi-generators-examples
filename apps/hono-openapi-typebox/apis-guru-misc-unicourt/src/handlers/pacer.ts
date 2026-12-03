import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ExceptionSchema, PACERImportCaseSchema } from '../components'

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

export const pacerHandler = new Hono().get(
  '/pacer/importCaseByCourtUsingCaseNumber',
  describeRoute({
    description:
      'Importing a Case in PACER using the court id and case number. \n\n\tWorkflow: \n\n\t\t1.This API will return the Find Case results from the court site in a form of array of UniCourt Case Objects. These case objects will consists only Meta information of the case if not already present in the UniCourt Database. \n\n\t\t2.To get the full updated case information one will have to request the caseUpdate API by passing the caseId. \n\n\tNote: \n\n\t\t1.Charges for Find Case in District, Bankruptcy and National Courts is free. Find case for Appeal Courts will be charged at minimum rate of $0.1. The fee charged by the court for find case can be found in the response of this API in the field courtFee. \n\n\t\t2.The results of the search has less Meta information in case objects compared to the Meta information of cases found using the PCL search APIs.',
    operationId: 'importPacerCaseByCourtUsingCaseNumber',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { PACERImportCase: { $ref: '#/components/examples/PACERImportCase' } },
            schema: resolver(toStandardSchemaV1(PACERImportCaseSchema)),
          },
        },
        description: 'The request is recieved.',
      },
      '400': {
        content: {
          'application/json': {
            examples: {
              ClientCodeNotEntered: {
                $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
              },
              InvalidCaseNumberFormat: {
                $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormat',
              },
              InvalidClientCodeEntered: { $ref: '#/components/examples/FailureInvalidClientCode' },
              InvalidClientCodeFormat: { $ref: '#/components/examples/FailureClientCodeIsInvalid' },
              InvalidCourtIdFormat: {
                $ref: '#/components/examples/FailurePCLInvalidCourtIdFormat',
              },
              InvalidPacerUserIdFormat: {
                $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
              },
              InvalidPacerUserIdOrPassword: {
                $ref: '#/components/examples/FailurePacerUserIdOrPassword',
              },
              PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
              PacerCredentialsNotFound: {
                $ref: '#/components/examples/FailurePacerCredentialsNotFound',
              },
              PasswordIsNotMinLength: {
                $ref: '#/components/examples/FailurePasswordIsNotMinLength',
              },
              TooManyLoginAttempts: { $ref: '#/components/examples/FailureTooManyLoginAttempts' },
              UsernameIsNotMinLength: {
                $ref: '#/components/examples/FailureUsernameIsNotMinLength',
              },
            },
            schema: resolver(toStandardSchemaV1(ExceptionSchema)),
          },
        },
        description: 'Invalid Input Parameter',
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
    summary: 'Find PACER Case for a requested Case Number and Court.',
    tags: ['PACER API'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
        pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
        caseNumber: Type.String({ minLength: 3, maxLength: 50, examples: ['2:15-mc-12345'] }),
        courtId: Type.String({ minLength: 18, maxLength: 18 }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
