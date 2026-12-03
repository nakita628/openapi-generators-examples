import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ExceptionSchema, PACERImportCaseSchema } from '../components'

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
            schema: resolver(PACERImportCaseSchema),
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
            schema: resolver(ExceptionSchema),
          },
        },
        description: 'Invalid Input Parameter',
      },
      '500': {
        content: {
          'application/json': {
            examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
            schema: resolver(ExceptionSchema),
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
    v.object({
      pacerUserId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
        v.metadata({ examples: ['johndoe'] }),
      ),
      pacerClientCode: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.metadata({ examples: ['john'] }),
      ),
      caseNumber: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
        v.metadata({ examples: ['2:15-mc-12345'] }),
      ),
      courtId: v.pipe(v.string(), v.codePoints(18)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
